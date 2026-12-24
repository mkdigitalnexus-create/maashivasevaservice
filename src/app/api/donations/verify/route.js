import crypto from "node:crypto";
import { NextResponse } from "next/server";
import Razorpay from "razorpay";
import { getDb } from "@/lib/mongodb";
import { RECEIPT_MIN_AMOUNT, sendDonationReceiptEmail } from "@/lib/receiptMailer";

export async function POST(request) {
  try {
    const keyId = process.env.RAZORPAY_API_KEY;
    const keySecret = process.env.RAZORPAY_SECRET;

    if (!keyId || !keySecret) {
      return NextResponse.json(
        { error: "Razorpay credentials are missing on the server." },
        { status: 500 }
      );
    }

    const body = await request.json();
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      donorName,
      email,
      phone,
      city,
      purpose,
      amount,
      termsAccepted,
    } = body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return NextResponse.json(
        { error: "Missing Razorpay payment verification parameters." },
        { status: 400 }
      );
    }

    const expectedSignature = crypto
      .createHmac("sha256", keySecret)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");

    if (expectedSignature !== razorpay_signature) {
      return NextResponse.json(
        { error: "Payment signature verification failed." },
        { status: 400 }
      );
    }

    let verifiedAmount = Number(amount || 0);
    let paymentMethod = "online";
    let gatewayStatus = "captured";

    try {
      const razorpay = new Razorpay({ key_id: keyId, key_secret: keySecret });
      const payment = await razorpay.payments.fetch(razorpay_payment_id);
      if (payment?.amount) {
        verifiedAmount = Number(payment.amount) / 100;
      }
      if (payment?.method) paymentMethod = payment.method;
      if (payment?.status) gatewayStatus = payment.status;
    } catch (fetchErr) {
      console.warn("Razorpay payment fetch fallback:", fetchErr?.message);
    }

    const now = new Date();
    const receiptNumber = `MSST-${now.getFullYear()}-${String(Date.now()).slice(-6)}`;
    const receiptEligible = verifiedAmount >= RECEIPT_MIN_AMOUNT;

    const donationDoc = {
      receiptNumber,
      transactionId: razorpay_payment_id,
      razorpayPaymentId: razorpay_payment_id,
      razorpayOrderId: razorpay_order_id,
      paymentMethod,
      gatewayStatus,
      donorName: String(donorName || "").trim(),
      donor: String(donorName || "").trim(),
      email: String(email || "").trim(),
      phone: String(phone || "").trim(),
      city: String(city || "").trim(),
      purpose: String(purpose || "General Seva").trim(),
      amount: verifiedAmount,
      currency: "INR",
      status: "Paid",
      payment: `Razorpay (${paymentMethod}) · ${razorpay_payment_id}`,
      receiptEligible,
      receiptEmailSent: false,
      receiptEmailError: null,
      termsAccepted: Boolean(termsAccepted),
      source: "razorpay",
      date: now.toISOString().slice(0, 10),
      createdAt: now,
    };

    if (receiptEligible) {
      try {
        const mailResult = await sendDonationReceiptEmail(donationDoc);
        donationDoc.receiptEmailSent = Boolean(mailResult.sent);
        if (!mailResult.sent && mailResult.error) {
          donationDoc.receiptEmailError = mailResult.error;
        }
      } catch (mailErr) {
        console.error("Receipt email failed:", mailErr);
        donationDoc.receiptEmailSent = false;
        donationDoc.receiptEmailError = mailErr?.message || "Failed to send receipt email";
      }
    }

    const db = await getDb();
    const existing = await db
      .collection("donations")
      .findOne({ transactionId: razorpay_payment_id });

    if (existing) {
      return NextResponse.json({
        ok: true,
        donation: { ...existing, id: String(existing._id) },
      });
    }

    const inserted = await db.collection("donations").insertOne(donationDoc);

    return NextResponse.json({
      ok: true,
      donation: {
        ...donationDoc,
        id: String(inserted.insertedId),
      },
    });
  } catch (error) {
    console.error("Verify Razorpay payment error:", error);
    return NextResponse.json(
      { error: error?.message || "Failed to verify and record donation." },
      { status: 500 }
    );
  }
}
