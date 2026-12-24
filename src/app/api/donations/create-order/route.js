import { NextResponse } from "next/server";
import Razorpay from "razorpay";

const MIN_DONATION_AMOUNT = 11;

export async function POST(request) {
  try {
    const keyId = process.env.RAZORPAY_API_KEY;
    const keySecret = process.env.RAZORPAY_SECRET;

    if (!keyId || !keySecret) {
      return NextResponse.json(
        { error: "Razorpay API credentials are not configured on the server." },
        { status: 500 }
      );
    }

    const body = await request.json();
    const amount = Number(body.amount);
    const donorName = String(body.donorName || "").trim();
    const email = String(body.email || "").trim();
    const phone = String(body.phone || "").trim();
    const city = String(body.city || "").trim();
    const purpose = String(body.purpose || "General Seva").trim();

    if (!Number.isFinite(amount) || amount < MIN_DONATION_AMOUNT) {
      return NextResponse.json(
        { error: `Minimum donation amount is ₹${MIN_DONATION_AMOUNT}.` },
        { status: 400 }
      );
    }
    if (!donorName || !email || !phone) {
      return NextResponse.json(
        { error: "Donor name, email, and mobile number are required." },
        { status: 400 }
      );
    }

    const razorpay = new Razorpay({
      key_id: keyId,
      key_secret: keySecret,
    });

    const receiptRef = `msst_${Date.now()}`;
    const order = await razorpay.orders.create({
      amount: Math.round(amount * 100),
      currency: "INR",
      receipt: receiptRef,
      notes: {
        donorName,
        email,
        phone,
        city: city || "Not specified",
        purpose,
      },
    });

    return NextResponse.json({
      ok: true,
      keyId,
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      receiptRef,
    });
  } catch (error) {
    console.error("Create Razorpay order error:", error);
    return NextResponse.json(
      { error: error?.error?.description || error?.message || "Unable to create payment order." },
      { status: 500 }
    );
  }
}
