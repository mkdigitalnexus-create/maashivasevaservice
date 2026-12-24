"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  CreditCard,
  Heart,
  Landmark,
  Lock,
  MailCheck,
  Printer,
  ReceiptText,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { useLang } from "../lib/i18n";
import { donationPurposes, donationTerms } from "../data/site";
import { Action, InlineNotice, PageHero, SectionHeading } from "../components/ui";
import { Reveal } from "../components/Reveal";
import ServiceIcon from "../components/ServiceIcon";
import { CheckboxField, FormErrorSummary, TextInput } from "../components/FormField";
import { api } from "../services/api";

const MIN_DONATION_AMOUNT = 11;
const RECEIPT_THRESHOLD = 10000;

const initialForm = {
  purpose: "meals",
  amount: 501,
  customAmount: "",
  name: "",
  email: "",
  phone: "",
  city: "",
  terms: false,
};

function loadRazorpayScript() {
  if (typeof window === "undefined") return Promise.resolve(false);
  if (window.Razorpay) return Promise.resolve(true);
  return new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export default function Donate() {
  const { t, pick } = useLang();
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [ack, setAck] = useState(null);
  const [formMessage, setFormMessage] = useState("");

  const update = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: "" }));
    setFormMessage("");
  };

  const selectedPurpose = donationPurposes.find((item) => item.id === form.purpose) || donationPurposes[0];
  const effectiveAmount = form.customAmount ? Number(form.customAmount) : Number(form.amount);
  const isReceiptEligible = Number.isFinite(effectiveAmount) && effectiveAmount >= RECEIPT_THRESHOLD;

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = t("nameRequired");
    if (!form.email.trim()) next.email = t("emailRequired");
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = t("emailInvalid");
    if (!form.phone.trim()) next.phone = t("phoneRequired");
    else if (!/^[6-9]\d{9}$/.test(form.phone.replace(/\s/g, ""))) next.phone = t("phoneInvalid");
    if (!form.customAmount && !form.amount) next.customAmount = t("amountRequired");
    if (!Number.isFinite(effectiveAmount) || effectiveAmount < MIN_DONATION_AMOUNT) {
      next.customAmount = t("amountInvalid");
    }
    if (!form.terms) next.terms = t("termsRequired");
    return next;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      setFormMessage(t("fixErrors"));
      return;
    }

    setStatus("submitting");
    setFormMessage("");

    try {
      const sdkLoaded = await loadRazorpayScript();
      if (!sdkLoaded || !window.Razorpay) {
        throw new Error(
          pick({
            en: "Unable to load Razorpay payment gateway. Please check your internet connection.",
            hi: "Razorpay भुगतान गेटवे लोड नहीं हो सका। कृपया इंटरनेट कनेक्शन जांचें।",
          })
        );
      }

      const purposeLabel = pick(selectedPurpose.title);
      const orderData = await api.createDonationOrder({
        amount: effectiveAmount,
        donorName: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        city: form.city.trim(),
        purpose: purposeLabel,
      });

      const options = {
        key: orderData.keyId,
        amount: orderData.amount,
        currency: orderData.currency || "INR",
        name: "Maa Shiva Sewa Sansthan Trust",
        description: `${purposeLabel} · Sewa Paramo Dharma`,
        image: "/assets/brand/logo.png",
        order_id: orderData.orderId,
        prefill: {
          name: form.name.trim(),
          email: form.email.trim(),
          contact: form.phone.trim(),
        },
        notes: {
          purpose: purposeLabel,
          city: form.city.trim() || "India",
        },
        theme: {
          color: "#0b1d4d",
        },
        modal: {
          ondismiss: () => {
            setStatus("idle");
          },
        },
        handler: async (response) => {
          try {
            setStatus("verifying");
            const verified = await api.verifyDonationPayment({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              donorName: form.name.trim(),
              email: form.email.trim(),
              phone: form.phone.trim(),
              city: form.city.trim(),
              purpose: purposeLabel,
              amount: effectiveAmount,
              termsAccepted: form.terms,
            });
            setAck(verified.donation);
            setStatus("success");
            window.scrollTo({
              top: (document.getElementById("donation-form")?.offsetTop || 120) - 110,
              behavior: "smooth",
            });
          } catch (verifyErr) {
            setStatus("error");
            setFormMessage(verifyErr?.message || t("errorTitle"));
          }
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.on("payment.failed", (response) => {
        setStatus("error");
        setFormMessage(
          response?.error?.description ||
            pick({
              en: "Payment failed or was cancelled. Please try again.",
              hi: "भुगतान असफल रहा या रद्द किया गया। कृपया पुनः प्रयास करें।",
            })
        );
      });
      rzp.open();
    } catch (err) {
      setStatus("error");
      setFormMessage(err?.message || t("errorTitle"));
    }
  };

  const reset = () => {
    setForm(initialForm);
    setErrors({});
    setStatus("idle");
    setAck(null);
    setFormMessage("");
  };

  const printReceipt = () => {
    if (!ack) return;
    const win = window.open("", "_blank", "width=760,height=720");
    if (!win) return;
    const formattedAmount = Number(ack.amount || 0).toLocaleString("en-IN");
    const dateStr = new Date(ack.createdAt || Date.now()).toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      dateStyle: "long",
      timeStyle: "short",
    });
    win.document.write(`<!doctype html><html><head><title>Receipt ${ack.receiptNumber}</title></head><body style="font-family:Arial,sans-serif;padding:32px;color:#182033;"><div style="max-width:640px;margin:0 auto;border:1px solid #d4af37;padding:28px;"><h1 style="margin:0;color:#0b1d4d;">Maa Shiva Sewa Sansthan Trust</h1><p style="margin:4px 0 20px;color:#870b2b;">माँ शिवा सेवा संस्थान ट्रस्ट · Official Donation Receipt</p><table style="width:100%;border-collapse:collapse;font-size:14px;"><tr><td style="padding:8px 0;border-bottom:1px solid #eee;">Receipt No.</td><td style="padding:8px 0;border-bottom:1px solid #eee;font-weight:bold;">${ack.receiptNumber}</td></tr><tr><td style="padding:8px 0;border-bottom:1px solid #eee;">Transaction ID</td><td style="padding:8px 0;border-bottom:1px solid #eee;font-family:monospace;">${ack.transactionId}</td></tr><tr><td style="padding:8px 0;border-bottom:1px solid #eee;">Order ID</td><td style="padding:8px 0;border-bottom:1px solid #eee;font-family:monospace;">${ack.razorpayOrderId}</td></tr><tr><td style="padding:8px 0;border-bottom:1px solid #eee;">Donor Name</td><td style="padding:8px 0;border-bottom:1px solid #eee;">${ack.donorName}</td></tr><tr><td style="padding:8px 0;border-bottom:1px solid #eee;">Email / Mobile</td><td style="padding:8px 0;border-bottom:1px solid #eee;">${ack.email} · ${ack.phone}</td></tr><tr><td style="padding:8px 0;border-bottom:1px solid #eee;">Purpose</td><td style="padding:8px 0;border-bottom:1px solid #eee;">${ack.purpose}</td></tr><tr><td style="padding:8px 0;border-bottom:1px solid #eee;">Amount</td><td style="padding:8px 0;border-bottom:1px solid #eee;font-weight:bold;font-size:18px;color:#870b2b;">₹${formattedAmount} INR</td></tr><tr><td style="padding:8px 0;">Date (IST)</td><td style="padding:8px 0;">${dateStr}</td></tr></table><p style="margin-top:20px;font-size:12px;color:#5e6576;">Registered Office: C/o Shri Jagdish Prasad Yadav, Gaddopur, Faizabad, Ayodhya, Uttar Pradesh – 224001, India · https://maasevatrust.org</p></div><script>window.print();</script></body></html>`);
    win.document.close();
  };

  return (
    <>
      <PageHero
        eyebrow={pick({ en: "Give with confidence", hi: "विश्वास के साथ सहयोग दें" })}
        title={pick({ en: "Your kindness creates lasting dignity.", hi: "आपकी करुणा स्थायी गरिमा का निर्माण करती है।" })}
        intro={pick({
          en: "Contribute any amount starting from ₹11 securely via Razorpay (UPI, Cards, Netbanking). Official donation receipt emails are sent automatically for contributions of ₹10,000 or more, and every transaction is recorded transparently in the Trust ledger.",
          hi: "Razorpay (UPI, कार्ड, नेटबैंकिंग) के माध्यम से ₹11 से शुरू होकर कोई भी राशि सुरक्षित रूप से दान करें। ₹10,000 या उससे अधिक के योगदान पर आधिकारिक रसीद ईमेल द्वारा भेजी जाती है और प्रत्येक लेन-देन ट्रस्ट अभिलेख में पारदर्शी रूप से दर्ज होता है।",
        })}
        image="/assets/images/services/food-distribution.jpg"
        imageAlt="Illustrative photograph of a warm community meal being served respectfully"
        breadcrumb={t("donate")}
      >
        <a href="#donation-form" className="btn btn-gold">
          {pick({ en: "Donate securely", hi: "सुरक्षित दान करें" })} <ArrowRight size={14} />
        </a>
        <Action to="/transparency" variant="light">{t("viewTransparency")}</Action>
      </PageHero>

      <section className="bg-ivory py-6">
        <div className="container-page">
          <InlineNotice variant="legal" title={pick({ en: "Contribution & Receipt Policy", hi: "सहयोग एवं रसीद नीति" })}>
            {pick({
              en: "Minimum online contribution is ₹11 (donate any amount ₹11+). Official receipt emails are sent automatically for donations of ₹10,000 or more. Contributions below ₹10,000 are verified and saved with full Transaction ID in the Trust ledger without sending a receipt email.",
              hi: "ऑनलाइन न्यूनतम सहयोग राशि ₹11 है (आप ₹11 या उससे अधिक कोई भी राशि दान कर सकते हैं)। ₹10,000 या उससे अधिक के दान पर आधिकारिक रसीद ईमेल द्वारा स्वतः भेजी जाती है। ₹10,000 से कम के दान पर ईमेल रसीद नहीं भेजी जाती, परंतु ट्रांज़ैक्शन आईडी सहित पूरा विवरण ट्रस्ट अभिलेख में सहेजा जाता है।",
            })}
          </InlineNotice>
        </div>
      </section>

      <section className="section-pad bg-paper">
        <div className="container-page">
          <SectionHeading
            eyebrow={pick({ en: "Choose a purpose", hi: "उद्देश्य चुनें" })}
            title={pick({ en: "What would you like to support?", hi: "आप किस कार्य का सहयोग करना चाहेंगे?" })}
            intro={pick({
              en: "Select a service area below or contribute toward any amount starting from ₹11.",
              hi: "नीचे किसी सेवा क्षेत्र का चयन करें या ₹11 से शुरू होकर अपनी इच्छानुसार राशि का सहयोग दें।",
            })}
          />
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {donationPurposes.map((purpose, index) => {
              const active = form.purpose === purpose.id;
              return (
                <Reveal key={purpose.id} delay={index * 0.05}>
                  <button
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => {
                      setForm((current) => ({
                        ...current,
                        purpose: purpose.id,
                        amount: purpose.amounts.includes(current.amount) ? current.amount : purpose.amounts[2],
                        customAmount: "",
                      }));
                      setErrors((current) => ({ ...current, customAmount: "" }));
                      setFormMessage("");
                    }}
                    className={`flex h-full w-full flex-col border p-5 text-left transition ${
                      active ? "border-gold bg-ivory shadow-[0_16px_35px_-30px_rgba(212,175,55,0.8)]" : "border-line bg-white hover:border-gold/60"
                    }`}
                  >
                    <div className="flex w-full items-start justify-between">
                      <span className={`flex h-10 w-10 items-center justify-center border ${active ? "border-gold bg-gold text-navy" : "border-line text-gold-dark"}`}>
                        <ServiceIcon name={purpose.icon} size={19} />
                      </span>
                      <span className={`flex h-5 w-5 items-center justify-center rounded-full border ${active ? "border-gold-dark bg-gold text-navy" : "border-line"}`}>
                        {active ? <CheckCircle2 size={13} aria-hidden="true" /> : null}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-xl leading-6 text-navy">{pick(purpose.title)}</h3>
                    <p className="mt-2 flex-1 text-[0.78rem] leading-5 text-muted">{pick(purpose.text)}</p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {purpose.amounts.slice(0, 4).map((amount) => (
                        <span key={amount} className="border border-line bg-paper px-2 py-1 text-[9px] font-semibold text-muted">
                          ₹{amount.toLocaleString("en-IN")}
                        </span>
                      ))}
                    </div>
                  </button>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section id="donation-form" className="section-pad bg-ivory">
        <div className="container-page grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            {status === "success" && ack ? (
              <div className="border border-gold/40 bg-white">
                <div className="border-b border-line bg-navy p-6 text-ivory sm:p-8">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/50 text-gold">
                      <CheckCircle2 size={21} />
                    </span>
                    <div>
                      <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-gold">
                        {pick({ en: "Payment Verified & Recorded", hi: "भुगतान सत्यापित एवं दर्ज" })}
                      </p>
                      <h2 className="mt-1 font-display text-2xl text-ivory">
                        {pick({ en: "Thank you for your contribution.", hi: "आपके सहयोग के लिए हार्दिक धन्यवाद।" })}
                      </h2>
                    </div>
                  </div>
                </div>
                <div className="p-6 sm:p-8">
                  <dl className="grid gap-4 border-b border-line pb-5 sm:grid-cols-2">
                    <div>
                      <dt className="text-[9px] font-bold uppercase tracking-[0.12em] text-muted">{pick({ en: "Donor Name", hi: "दानकर्ता" })}</dt>
                      <dd className="mt-1 text-[0.9rem] font-semibold text-navy">{ack.donorName}</dd>
                    </div>
                    <div>
                      <dt className="text-[9px] font-bold uppercase tracking-[0.12em] text-muted">{pick({ en: "Amount Paid", hi: "भुगतान राशि" })}</dt>
                      <dd className="mt-1 font-display text-2xl text-maroon">₹{Number(ack.amount).toLocaleString("en-IN")}</dd>
                    </div>
                    <div>
                      <dt className="text-[9px] font-bold uppercase tracking-[0.12em] text-muted">{pick({ en: "Transaction ID", hi: "ट्रांज़ैक्शन आईडी" })}</dt>
                      <dd className="mt-1 break-all font-mono text-[0.8rem] font-semibold text-navy">{ack.transactionId}</dd>
                    </div>
                    <div>
                      <dt className="text-[9px] font-bold uppercase tracking-[0.12em] text-muted">{pick({ en: "Reference / Receipt No.", hi: "संदर्भ / रसीद संख्या" })}</dt>
                      <dd className="mt-1 font-mono text-[0.8rem] text-navy">{ack.receiptNumber}</dd>
                    </div>
                    <div>
                      <dt className="text-[9px] font-bold uppercase tracking-[0.12em] text-muted">{pick({ en: "Purpose", hi: "उद्देश्य" })}</dt>
                      <dd className="mt-1 text-[0.86rem] text-navy">{ack.purpose}</dd>
                    </div>
                    <div>
                      <dt className="text-[9px] font-bold uppercase tracking-[0.12em] text-muted">{pick({ en: "Order ID", hi: "ऑर्डर आईडी" })}</dt>
                      <dd className="mt-1 break-all font-mono text-[0.75rem] text-muted">{ack.razorpayOrderId}</dd>
                    </div>
                  </dl>

                  {ack.receiptEligible ? (
                    <div className="mt-5 border border-emerald-700/25 bg-emerald-50 p-4 text-[11px] leading-6 text-emerald-900">
                      <p className="flex items-center gap-2 font-bold">
                        <MailCheck size={15} aria-hidden="true" />
                        {ack.receiptEmailSent
                          ? pick({
                              en: `Official donation receipt emailed to ${ack.email}.`,
                              hi: `आधिकारिक दान रसीद ${ack.email} पर ईमेल कर दी गई है।`,
                            })
                          : pick({
                              en: "Eligible for ₹10,000+ receipt. You can print or save your receipt below.",
                              hi: "₹10,000+ रसीद पात्र। आप नीचे से अपनी रसीद प्रिंट या सहेज सकते हैं।",
                            })}
                      </p>
                      {ack.receiptEmailError ? (
                        <p className="mt-1 text-[10px] text-amber-800">
                          {pick({
                            en: `Email delivery note: ${ack.receiptEmailError}. Your donation is safely recorded in our database.`,
                            hi: `ईमेल सूचना: ${ack.receiptEmailError}। आपका दान डेटाबेस में सुरक्षित दर्ज है।`,
                          })}
                        </p>
                      ) : null}
                    </div>
                  ) : (
                    <div className="mt-5 border border-gold/40 bg-ivory p-4 text-[11px] leading-6 text-navy">
                      <p className="font-semibold">
                        {pick({
                          en: "Your donation has been verified and saved in the Trust ledger with your Transaction ID.",
                          hi: "आपका दान सत्यापित होकर ट्रांज़ैक्शन आईडी के साथ ट्रस्ट अभिलेख में सुरक्षित सहेजा गया है।",
                        })}
                      </p>
                      <p className="mt-1 text-muted">
                        {pick({
                          en: "Note: Receipt emails are dispatched automatically only for contributions of ₹10,000 or more.",
                          hi: "नोट: ईमेल द्वारा रसीद केवल ₹10,000 या उससे अधिक के दान पर भेजी जाती है।",
                        })}
                      </p>
                    </div>
                  )}

                  <div className="mt-5 flex flex-wrap gap-3">
                    {ack.receiptEligible ? (
                      <button type="button" onClick={printReceipt} className="btn btn-gold">
                        <Printer size={14} aria-hidden="true" />
                        {pick({ en: "Print / Save Receipt", hi: "रसीद प्रिंट / सहेजें" })}
                      </button>
                    ) : null}
                    <button type="button" onClick={reset} className="btn btn-navy">
                      {pick({ en: "Make another contribution", hi: "अन्य सहयोग करें" })}
                    </button>
                    <Action to="/volunteer" variant="outline">{t("volunteerShort")}</Action>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="border border-line bg-white p-6 sm:p-8">
                <div className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.14em] text-gold-dark">
                  <Heart size={13} aria-hidden="true" /> {pick({ en: "Secure Razorpay Contribution · Min ₹11", hi: "सुरक्षित Razorpay सहयोग · न्यूनतम ₹11" })}
                </div>
                <h2 className="mt-3 font-display text-[1.9rem] text-navy">{pick({ en: "Tell us how you would like to help.", hi: "बताएं आप कैसे सहयोग करना चाहेंगे।" })}</h2>
                <p className="mt-2 text-[0.8rem] leading-6 text-muted">
                  {pick({
                    en: "Choose a preset or enter any custom amount from ₹11 upwards. Receipt emails are sent automatically for ₹10,000+ donations.",
                    hi: "दी गई राशियों में से चुनें या ₹11 या अधिक कोई भी राशि दर्ज करें। ₹10,000+ के दान पर रसीद ईमेल द्वारा भेजी जाएगी।",
                  })}
                </p>

                <div className="mt-6">
                  <fieldset>
                    <legend className="field-label">{t("contributionAmount")}</legend>
                    <div className="mt-2 grid grid-cols-3 gap-2">
                      {selectedPurpose.amounts.map((amount) => (
                        <button
                          key={amount}
                          type="button"
                          onClick={() => {
                            update("amount", amount);
                            update("customAmount", "");
                          }}
                          aria-pressed={form.amount === amount && form.customAmount === ""}
                          className={`border px-2 py-3 font-display text-lg transition ${
                            form.amount === amount && form.customAmount === ""
                              ? "border-gold bg-ivory text-navy"
                              : "border-line bg-white text-muted hover:border-gold/60"
                          }`}
                        >
                          ₹{amount.toLocaleString("en-IN")}
                        </button>
                      ))}
                    </div>
                    <div className="mt-3">
                      <label htmlFor="customAmount" className="mb-1 block text-[10px] text-muted">
                        {t("customAmount")} (₹) — {pick({ en: "Minimum ₹11", hi: "न्यूनतम ₹11" })}
                      </label>
                      <input
                        id="customAmount"
                        name="customAmount"
                        type="number"
                        inputMode="numeric"
                        min={MIN_DONATION_AMOUNT}
                        step="1"
                        value={form.customAmount}
                        onChange={(event) => update("customAmount", event.target.value)}
                        placeholder={pick({ en: "Enter any amount (min. ₹11)", hi: "कोई भी राशि दर्ज करें (न्यूनतम ₹11)" })}
                        className="field"
                        aria-invalid={Boolean(errors.customAmount)}
                        aria-describedby={errors.customAmount ? "customAmount-error" : undefined}
                      />
                      {errors.customAmount ? (
                        <p id="customAmount-error" className="mt-1 text-[10px] font-medium text-maroon">
                          {errors.customAmount}
                        </p>
                      ) : null}
                    </div>
                  </fieldset>

                  <div
                    className={`mt-3 border px-3.5 py-2.5 text-[10.5px] leading-5 ${
                      isReceiptEligible
                        ? "border-emerald-700/25 bg-emerald-50 text-emerald-900"
                        : "border-line bg-paper text-muted"
                    }`}
                  >
                    {isReceiptEligible
                      ? pick({
                          en: `₹${effectiveAmount.toLocaleString("en-IN")} qualifies for an automatic official receipt email sent to your email address.`,
                          hi: `₹${effectiveAmount.toLocaleString("en-IN")} के लिए आपकी ईमेल पर आधिकारिक दान रसीद स्वतः भेजी जाएगी।`,
                        })
                      : pick({
                          en: "Donations below ₹10,000 do not trigger a receipt email, but your Transaction ID & full details are saved in the Trust ledger.",
                          hi: "₹10,000 से कम के दान पर रसीद ईमेल नहीं भेजा जाता, परंतु ट्रांज़ैक्शन आईडी सहित पूरा विवरण ट्रस्ट अभिलेख में सहेजा जाएगा।",
                        })}
                  </div>
                </div>

                <div className="mt-6 border-t border-line pt-5">
                  <h3 className="font-display text-xl text-navy">{t("donorInformation")}</h3>
                  <p className="mt-1 text-[10px] text-muted">
                    {pick({
                      en: "Your name, contact details and Transaction ID are stored securely in the Trust database.",
                      hi: "आपका नाम, संपर्क विवरण और ट्रांज़ैक्शन आईडी ट्रस्ट डेटाबेस में सुरक्षित सहेजे जाते हैं।",
                    })}
                  </p>
                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    <TextInput id="donor-name" label={t("fullName")} required value={form.name} onChange={(event) => update("name", event.target.value)} error={errors.name} autoComplete="name" placeholder={pick({ en: "Your full name", hi: "आपका पूरा नाम" })} />
                    <TextInput id="donor-email" label={t("email")} required type="email" value={form.email} onChange={(event) => update("email", event.target.value)} error={errors.email} autoComplete="email" placeholder="name@example.com" />
                    <TextInput id="donor-phone" label={t("phone")} required type="tel" inputMode="numeric" value={form.phone} onChange={(event) => update("phone", event.target.value)} error={errors.phone} autoComplete="tel" placeholder={pick({ en: "10-digit mobile number", hi: "10 अंकों का मोबाइल नंबर" })} />
                    <TextInput id="donor-city" label={t("city")} value={form.city} onChange={(event) => update("city", event.target.value)} autoComplete="address-level2" placeholder={pick({ en: "Your city", hi: "आपका शहर" })} />
                  </div>
                </div>

                <div className="mt-6">
                  <FormErrorSummary message={formMessage} errors={errors} />
                </div>
                <div className="mt-6">
                  <CheckboxField id="donation-terms" checked={form.terms} onChange={(event) => update("terms", event.target.checked)} error={errors.terms}>
                    {pick({
                      en: "I confirm the contribution details, understand that receipt emails are issued for ₹10,000+ donations, and agree to the donation terms and privacy policy.",
                      hi: "मैं सहयोग विवरण की पुष्टि करता/करती हूँ, समझता/समझती हूँ कि रसीद ईमेल ₹10,000+ के दान पर भेजी जाती है, तथा दान शर्तों व गोपनीयता नीति से सहमत हूँ।",
                    })}
                  </CheckboxField>
                </div>
                <button
                  type="submit"
                  disabled={status === "submitting" || status === "verifying"}
                  className="btn btn-gold mt-6 w-full disabled:cursor-wait disabled:opacity-60"
                >
                  {status === "verifying"
                    ? pick({ en: "Verifying payment & recording…", hi: "भुगतान सत्यापित हो रहा है…" })
                    : status === "submitting"
                      ? pick({ en: "Opening Razorpay checkout…", hi: "Razorpay खुल रहा है…" })
                      : pick({
                          en: `Pay ₹${(Number.isFinite(effectiveAmount) && effectiveAmount >= MIN_DONATION_AMOUNT ? effectiveAmount : MIN_DONATION_AMOUNT).toLocaleString("en-IN")} via Razorpay`,
                          hi: `Razorpay से ₹${(Number.isFinite(effectiveAmount) && effectiveAmount >= MIN_DONATION_AMOUNT ? effectiveAmount : MIN_DONATION_AMOUNT).toLocaleString("en-IN")} दान करें`,
                        })}
                  <Lock size={13} aria-hidden="true" />
                </button>
                <p className="mt-3 text-center text-[9px] leading-4 text-muted">
                  {pick({
                    en: "Secured by Razorpay · UPI, Debit/Credit Cards, Netbanking & Wallets",
                    hi: "Razorpay द्वारा सुरक्षित · UPI, डेबिट/क्रेडिट कार्ड, नेटबैंकिंग",
                  })}
                </p>
              </form>
            )}
          </div>

          <aside className="lg:col-span-5">
            <div className="space-y-5">
              <div className="border border-gold/35 bg-navy p-6 text-ivory">
                <div className="flex items-center gap-2 text-gold">
                  <ShieldCheck size={18} aria-hidden="true" />
                  <p className="text-[9px] font-bold uppercase tracking-[0.14em]">{t("transparencyPromise")}</p>
                </div>
                <h3 className="mt-4 font-display text-2xl text-ivory">{pick({ en: "Clarity in every contribution.", hi: "हर सहयोग में स्पष्टता।" })}</h3>
                <ul className="mt-4 space-y-3">
                  {[
                    { en: "Donate any amount starting from ₹11.", hi: "₹11 से शुरू होकर कोई भी राशि दान करें।" },
                    { en: "Official receipt emailed automatically for ₹10,000+ donations.", hi: "₹10,000+ के दान पर ईमेल द्वारा आधिकारिक रसीद।" },
                    { en: "Every verified Transaction ID & donor record saved in Trust ledger.", hi: "प्रत्येक सत्यापित ट्रांज़ैक्शन आईडी ट्रस्ट अभिलेख में सुरक्षित।" },
                    { en: "Donor and beneficiary privacy respected.", hi: "दानकर्ता एवं लाभार्थी की गोपनीयता का सम्मान।" },
                  ].map((item) => (
                    <li key={item.en} className="flex items-start gap-2 text-[11px] leading-5 text-ivory/65">
                      <CheckCircle2 size={13} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" /> {pick(item)}
                    </li>
                  ))}
                </ul>
                <Link href="/transparency" className="mt-5 inline-flex items-center gap-2 border-b border-gold/40 pb-1 text-[9px] font-bold uppercase tracking-[0.12em] text-gold-soft">
                  {t("viewTransparency")} <ArrowRight size={11} />
                </Link>
              </div>

              <div className="border border-line bg-white p-6">
                <div className="flex items-center gap-2 text-navy">
                  <CreditCard size={17} className="text-maroon" aria-hidden="true" />
                  <h3 className="font-display text-xl">{pick({ en: "Payment & receipt rules", hi: "भुगतान एवं रसीद नियम" })}</h3>
                </div>
                <div className="mt-4 divide-y divide-line border-y border-line">
                  {[
                    { icon: Landmark, label: { en: "Gateway", hi: "पेमेंट गेटवे" }, value: { en: "Razorpay (Active)", hi: "Razorpay (सक्रिय)" } },
                    { icon: Smartphone, label: { en: "Minimum donation", hi: "न्यूनतम दान" }, value: { en: "₹11 INR", hi: "₹11 INR" } },
                    { icon: MailCheck, label: { en: "Receipt email threshold", hi: "ईमेल रसीद सीमा" }, value: { en: "₹10,000+ INR", hi: "₹10,000+ INR" } },
                    { icon: ReceiptText, label: { en: "Below ₹10,000", hi: "₹10,000 से कम" }, value: { en: "Saved in Admin ledger (no email)", hi: "एडमिन में सहेजा (बिना ईमेल)" } },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.label.en} className="flex items-center justify-between gap-3 py-2.5">
                        <span className="flex items-center gap-2 text-[10px] text-muted"><Icon size={12} aria-hidden="true" /> {pick(item.label)}</span>
                        <span className="text-right text-[9.5px] font-semibold text-navy">{pick(item.value)}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="border border-line bg-ivory p-5">
                <div className="flex items-center gap-2 text-gold-dark">
                  <ReceiptText size={16} aria-hidden="true" />
                  <p className="text-[9px] font-bold uppercase tracking-[0.13em]">{t("donationTerms")}</p>
                </div>
                <ul className="mt-3 space-y-2.5">
                  {donationTerms.map((term, index) => (
                    <li key={index} className="flex items-start gap-2 text-[10px] leading-5 text-muted">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold-dark" aria-hidden="true" /> {pick(term)}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-navy py-14 text-ivory">
        <div className="container-page grid items-center gap-6 md:grid-cols-12">
          <div className="md:col-span-8">
            <p className="font-hi text-lg text-gold-soft">॥ सेवा परमो धर्मः ॥</p>
            <h2 className="display mt-2 text-[1.9rem] text-ivory sm:text-[2.35rem]">{pick({ en: "Giving is an act of trust. It deserves our full respect.", hi: "दान विश्वास का कार्य है। यह हमारे पूर्ण सम्मान का अधिकारी है।" })}</h2>
          </div>
          <div className="flex flex-wrap gap-3 md:col-span-4 md:justify-end">
            <Action to="/contact" variant="gold">{pick({ en: "Ask about giving", hi: "दान के बारे में पूछें" })}</Action>
            <Action to="/volunteer" variant="light">{t("volunteerShort")}</Action>
          </div>
        </div>
      </section>
    </>
  );
}
