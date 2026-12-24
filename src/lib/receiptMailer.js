import nodemailer from "nodemailer";

export const RECEIPT_MIN_AMOUNT = 10000;

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function buildReceiptHtml(donation) {
  const formattedAmount = Number(donation.amount || 0).toLocaleString("en-IN");
  const dateStr = new Date(donation.createdAt || Date.now()).toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "long",
    timeStyle: "short",
  });

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>Donation Receipt ${escapeHtml(donation.receiptNumber)}</title>
</head>
<body style="margin:0;padding:24px;background:#fcfaf4;font-family:Segoe UI,Arial,sans-serif;color:#182033;">
  <div style="max-width:640px;margin:0 auto;background:#ffffff;border:1px solid #e4dac2;">
    <div style="height:4px;background:#d4af37;"></div>
    <div style="background:#0b1d4d;color:#fff8e6;padding:24px 28px;">
      <p style="margin:0;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#ead9a4;">Official Donation Receipt</p>
      <h1 style="margin:8px 0 4px;font-size:24px;font-weight:600;color:#ffffff;">Maa Shiva Sewa Sansthan Trust</h1>
      <p style="margin:0;font-size:14px;color:#ead9a4;">माँ शिवा सेवा संस्थान ट्रस्ट · सेवा परमो धर्मः</p>
    </div>

    <div style="padding:28px;">
      <p style="margin:0 0 18px;font-size:14px;line-height:1.6;">
        Dear <strong>${escapeHtml(donation.donorName)}</strong>,<br />
        Thank you for your generous contribution toward <strong>${escapeHtml(donation.purpose)}</strong>. Your payment has been verified and recorded in the Trust ledger.
      </p>

      <table style="width:100%;border-collapse:collapse;font-size:13px;border:1px solid #e4dac2;">
        <tr style="background:#fff8e6;">
          <td style="padding:10px 14px;border-bottom:1px solid #e4dac2;color:#5e6576;width:42%;">Receipt Number</td>
          <td style="padding:10px 14px;border-bottom:1px solid #e4dac2;font-weight:700;color:#0b1d4d;">${escapeHtml(donation.receiptNumber)}</td>
        </tr>
        <tr>
          <td style="padding:10px 14px;border-bottom:1px solid #e4dac2;color:#5e6576;">Transaction ID</td>
          <td style="padding:10px 14px;border-bottom:1px solid #e4dac2;font-family:monospace;font-weight:600;color:#0b1d4d;">${escapeHtml(donation.transactionId)}</td>
        </tr>
        <tr style="background:#fcfaf4;">
          <td style="padding:10px 14px;border-bottom:1px solid #e4dac2;color:#5e6576;">Order ID</td>
          <td style="padding:10px 14px;border-bottom:1px solid #e4dac2;font-family:monospace;color:#182033;">${escapeHtml(donation.razorpayOrderId)}</td>
        </tr>
        <tr>
          <td style="padding:10px 14px;border-bottom:1px solid #e4dac2;color:#5e6576;">Donor Name</td>
          <td style="padding:10px 14px;border-bottom:1px solid #e4dac2;font-weight:600;">${escapeHtml(donation.donorName)}</td>
        </tr>
        <tr style="background:#fcfaf4;">
          <td style="padding:10px 14px;border-bottom:1px solid #e4dac2;color:#5e6576;">Email / Mobile</td>
          <td style="padding:10px 14px;border-bottom:1px solid #e4dac2;">${escapeHtml(donation.email)} · ${escapeHtml(donation.phone)}</td>
        </tr>
        ${
          donation.city
            ? `<tr>
          <td style="padding:10px 14px;border-bottom:1px solid #e4dac2;color:#5e6576;">City</td>
          <td style="padding:10px 14px;border-bottom:1px solid #e4dac2;">${escapeHtml(donation.city)}</td>
        </tr>`
            : ""
        }
        <tr style="background:#fcfaf4;">
          <td style="padding:10px 14px;border-bottom:1px solid #e4dac2;color:#5e6576;">Donation Purpose</td>
          <td style="padding:10px 14px;border-bottom:1px solid #e4dac2;">${escapeHtml(donation.purpose)}</td>
        </tr>
        <tr style="background:#fff8e6;">
          <td style="padding:12px 14px;border-bottom:1px solid #e4dac2;color:#0b1d4d;font-weight:700;">Amount Received</td>
          <td style="padding:12px 14px;border-bottom:1px solid #e4dac2;font-size:18px;font-weight:700;color:#870b2b;">₹${formattedAmount} INR</td>
        </tr>
        <tr>
          <td style="padding:10px 14px;color:#5e6576;">Date &amp; Time (IST)</td>
          <td style="padding:10px 14px;">${escapeHtml(dateStr)}</td>
        </tr>
      </table>

      <div style="margin-top:20px;padding:14px;background:#fcfaf4;border-left:3px solid #d4af37;font-size:12px;line-height:1.6;color:#5e6576;">
        <strong style="color:#0b1d4d;">Maa Shiva Sewa Sansthan Trust</strong><br />
        Registered Office: C/o Shri Jagdish Prasad Yadav, Gaddopur, Faizabad, Ayodhya, Uttar Pradesh – 224001, India<br />
        Website: https://maasevatrust.org
      </div>
    </div>
  </div>
</body>
</html>`;
}

export async function sendDonationReceiptEmail(donation) {
  const amount = Number(donation.amount || 0);
  if (amount < RECEIPT_MIN_AMOUNT) {
    return { sent: false, skipped: true, reason: "Amount below ₹10,000 receipt email threshold" };
  }

  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || 465);
  const secure = String(process.env.SMTP_SECURE || "true").toLowerCase() === "true";
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!host || !user || !pass) {
    return { sent: false, skipped: false, error: "SMTP credentials are not configured." };
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
  });

  const html = buildReceiptHtml(donation);

  await transporter.sendMail({
    from: `"Maa Shiva Sewa Sansthan Trust" <${user}>`,
    to: donation.email,
    subject: `Donation Receipt (${donation.receiptNumber}) — Maa Shiva Sewa Sansthan Trust`,
    html,
    attachments: [
      {
        filename: `Receipt-${donation.receiptNumber}.html`,
        content: html,
        contentType: "text/html; charset=utf-8",
      },
    ],
  });

  return { sent: true, skipped: false };
}
