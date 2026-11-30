import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Banknote,
  CheckCircle2,
  CreditCard,
  Heart,
  Landmark,
  Lock,
  QrCode,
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
import { seoCopy, useSeo } from "../lib/useSeo";

const initialForm = {
  purpose: "meals",
  amount: 1100,
  customAmount: "",
  name: "",
  email: "",
  phone: "",
  city: "",
  terms: false,
};

const paymentPlaceholders = [
  { icon: Landmark, label: { en: "Bank account", hi: "बैंक खाता" }, value: { en: "Not verified / not published", hi: "सत्यापित नहीं / प्रकाशित नहीं" } },
  { icon: Smartphone, label: { en: "UPI ID", hi: "UPI आईडी" }, value: { en: "Awaiting verification", hi: "सत्यापन प्रतीक्षित" } },
  { icon: QrCode, label: { en: "QR code", hi: "QR कोड" }, value: { en: "Not published", hi: "प्रकाशित नहीं" } },
  { icon: CreditCard, label: { en: "Payment gateway", hi: "भुगतान गेटवे" }, value: { en: "Razorpay integration not configured", hi: "Razorpay एकीकरण कॉन्फ़िगर नहीं" } },
];

export default function Donate() {
  useSeo(seoCopy.donate);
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

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = t("nameRequired");
    if (!form.email.trim()) next.email = t("emailRequired");
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = t("emailInvalid");
    if (!form.phone.trim()) next.phone = t("phoneRequired");
    else if (!/^[6-9]\d{9}$/.test(form.phone.replace(/\s/g, ""))) next.phone = t("phoneInvalid");
    if (!form.customAmount && !form.amount) next.customAmount = t("amountRequired");
    if (form.customAmount && Number(form.customAmount) < 100) next.customAmount = t("amountInvalid");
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
    const amount = form.customAmount ? Number(form.customAmount) : form.amount;
    try {
      const result = await api.submitDonationIntent({
        donorName: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        city: form.city.trim(),
        purpose: pick(selectedPurpose.title),
        amount,
        termsAccepted: form.terms,
        paymentStatus: "demo-intent-only-no-payment",
      });
      setAck({ amount, purpose: pick(selectedPurpose.title), local: Boolean(result?.source) });
      setStatus("success");
      window.scrollTo({ top: document.getElementById("donation-form")?.offsetTop - 120 || 0, behavior: "smooth" });
    } catch {
      setStatus("error");
      setFormMessage(t("errorTitle"));
    }
  };

  const reset = () => {
    setForm(initialForm);
    setErrors({});
    setStatus("idle");
    setAck(null);
  };

  return (
    <>
      <PageHero
        eyebrow={pick({ en: "Give with confidence", hi: "विश्वास के साथ सहयोग दें" })}
        title={pick({ en: "Your kindness deserves a transparent path.", hi: "आपकी करुणा पारदर्शी मार्ग की अधिकारी है।" })}
        intro={pick({
          en: "Support is invited with complete honesty about status. The Trust's online payment system is not live yet. This page shows how a future donation journey will work and what has not been verified — so you can decide with clarity, not pressure.",
          hi: "सहयोग स्थिति के पूर्ण स्पष्टीकरण के साथ आमंत्रित है। ट्रस्ट की ऑनलाइन भुगतान प्रणाली अभी सक्रिय नहीं है। यह पृष्ठ बताता है कि भविष्य की दान प्रक्रिया कैसे काम करेगी और क्या सत्यापित नहीं है — ताकि आप दबाव के बिना स्पष्टता से निर्णय लें।",
        })}
        image="/assets/images/services/food-distribution.jpg"
        imageAlt="Illustrative photograph of a warm community meal being served respectfully"
        breadcrumb={t("donate")}
      >
        <a href="#donation-form" className="btn btn-gold">{pick({ en: "View giving options", hi: "सहयोग विकल्प देखें" })} <ArrowRight size={14} /></a>
        <Action to="/transparency" variant="light">{t("viewTransparency")}</Action>
      </PageHero>

      <section className="bg-ivory py-6">
        <div className="container-page">
          <InlineNotice variant="caution" title={t("paymentPending")}>
            {pick({
              en: "No payment is accepted through this website at present. No bank account, UPI ID, QR code or gateway credential is published. Submitting this demonstration form does not create a donation, official receipt or tax benefit.",
              hi: "वर्तमान में इस वेबसाइट के माध्यम से कोई भुगतान स्वीकार नहीं किया जाता। कोई बैंक खाता, UPI आईडी, QR कोड या गेटवे क्रेडेंशियल प्रकाशित नहीं है। यह प्रदर्शन फॉर्म जमा करने से दान, आधिकारिक रसीद या कर लाभ उत्पन्न नहीं होता।",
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
              en: "Suggested purposes reflect the Trust's service areas. Amounts are illustrative planning suggestions only; they are not live payment options and do not claim a fixed outcome.",
              hi: "प्रस्तावित उद्देश्य ट्रस्ट के सेवा क्षेत्रों पर आधारित हैं। राशियाँ केवल उदाहरणात्मक नियोजन सुझाव हैं; ये लाइव भुगतान विकल्प नहीं हैं और किसी निश्चित परिणाम का दावा नहीं करतीं।",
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
                      setForm((current) => ({ ...current, purpose: purpose.id, amount: purpose.amounts[0], customAmount: "" }));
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
                      {purpose.amounts.map((amount) => (
                        <span key={amount} className="border border-line bg-paper px-2 py-1 text-[9px] font-semibold text-muted">₹{amount.toLocaleString("en-IN")}</span>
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
                    <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/50 text-gold"><CheckCircle2 size={21} /></span>
                    <div>
                      <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-gold">{t("acknowledgement")}</p>
                      <h2 className="mt-1 font-display text-2xl text-ivory">{pick({ en: "Your intent has been recorded locally.", hi: "आपका संकल्प स्थानीय रूप से दर्ज हुआ है।" })}</h2>
                    </div>
                  </div>
                </div>
                <div className="p-6 sm:p-8">
                  <dl className="grid gap-4 border-b border-line pb-5 sm:grid-cols-2">
                    <div>
                      <dt className="text-[9px] font-bold uppercase tracking-[0.12em] text-muted">{pick({ en: "Selected purpose", hi: "चयनित उद्देश्य" })}</dt>
                      <dd className="mt-1 text-[0.9rem] font-semibold text-navy">{ack.purpose}</dd>
                    </div>
                    <div>
                      <dt className="text-[9px] font-bold uppercase tracking-[0.12em] text-muted">{pick({ en: "Demonstration amount", hi: "प्रदर्शन राशि" })}</dt>
                      <dd className="mt-1 font-display text-2xl text-navy">₹{ack.amount.toLocaleString("en-IN")}</dd>
                    </div>
                  </dl>
                  <div className="mt-5 border border-maroon/25 bg-[#fbf2ee] p-4 text-[11px] leading-6 text-maroon">
                    <p className="font-bold">{pick({ en: "This is not a payment receipt.", hi: "यह भुगतान रसीद नहीं है।" })}</p>
                    <p className="mt-1">
                      {pick({
                        en: "No money has been collected. No donation is complete. No official receipt or tax acknowledgement has been issued. The acknowledgement above simply confirms that this demonstration form was completed in your browser.",
                        hi: "कोई धन नहीं लिया गया। कोई दान पूर्ण नहीं हुआ। कोई आधिकारिक रसीद या कर पावती जारी नहीं हुई। ऊपर की पावती केवल पुष्टि करती है कि यह प्रदर्शन फॉर्म आपके ब्राउज़र में पूरा हुआ।",
                      })}
                    </p>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <button type="button" onClick={reset} className="btn btn-navy">{pick({ en: "Start another intent", hi: "नया संकल्प दर्ज करें" })}</button>
                    <Action to="/volunteer" variant="outline">{t("volunteerShort")}</Action>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="border border-line bg-white p-6 sm:p-8">
                <div className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.14em] text-gold-dark">
                  <Heart size={13} aria-hidden="true" /> {pick({ en: "One-time contribution · Demonstration", hi: "एक बार का सहयोग · प्रदर्शन" })}
                </div>
                <h2 className="mt-3 font-display text-[1.9rem] text-navy">{pick({ en: "Tell us how you would like to help.", hi: "बताएं आप कैसे सहयोग करना चाहेंगे।" })}</h2>
                <p className="mt-2 text-[0.8rem] leading-6 text-muted">
                  {pick({ en: "This form records a demonstration intent only. It does not process payment or create a donation.", hi: "यह फॉर्म केवल प्रदर्शनात्मक संकल्प दर्ज करता है। यह भुगतान नहीं करता और न दान बनाता है।" })}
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
                          className={`border px-2 py-3 font-display text-lg transition ${form.amount === amount && form.customAmount === "" ? "border-gold bg-ivory text-navy" : "border-line bg-white text-muted hover:border-gold/60"}`}
                        >
                          ₹{amount.toLocaleString("en-IN")}
                        </button>
                      ))}
                    </div>
                    <div className="mt-2">
                      <label htmlFor="customAmount" className="mb-1 block text-[10px] text-muted">{t("customAmount")} (₹)</label>
                      <input
                        id="customAmount"
                        name="customAmount"
                        type="number"
                        inputMode="numeric"
                        min="100"
                        step="1"
                        value={form.customAmount}
                        onChange={(event) => update("customAmount", event.target.value)}
                        placeholder={pick({ en: "Enter amount (min. ₹100)", hi: "राशि दर्ज करें (न्यूनतम ₹100)" })}
                        className="field"
                        aria-invalid={Boolean(errors.customAmount)}
                        aria-describedby={errors.customAmount ? "customAmount-error" : undefined}
                      />
                      {errors.customAmount ? <p id="customAmount-error" className="mt-1 text-[10px] font-medium text-maroon">{errors.customAmount}</p> : null}
                    </div>
                  </fieldset>
                </div>

                <div className="mt-6 border-t border-line pt-5">
                  <h3 className="font-display text-xl text-navy">{t("donorInformation")}</h3>
                  <p className="mt-1 text-[10px] text-muted">{pick({ en: "Your information is stored only in this browser during the demonstration.", hi: "प्रदर्शन के दौरान आपकी जानकारी केवल इस ब्राउज़र में सहेजी जाती है।" })}</p>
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
                      en: "I understand that this is a demonstration only, no payment will be taken, no official receipt will be issued and no tax benefit is claimed. I agree to the donation terms and privacy policy.",
                      hi: "मैं समझता/समझती हूँ कि यह केवल प्रदर्शन है, कोई भुगतान नहीं लिया जाएगा, कोई आधिकारिक रसीद जारी नहीं होगी और किसी कर लाभ का दावा नहीं है। मैं दान शर्तों और गोपनीयता नीति से सहमत हूँ।",
                    })}
                  </CheckboxField>
                </div>
                <button type="submit" disabled={status === "submitting"} className="btn btn-gold mt-6 w-full disabled:cursor-wait disabled:opacity-60">
                  {status === "submitting" ? t("submitting") : pick({ en: "Record donation intent (demo)", hi: "दान संकल्प दर्ज करें (डेमो)" })}
                  <Lock size={13} aria-hidden="true" />
                </button>
                <p className="mt-3 text-center text-[9px] leading-4 text-muted">
                  {pick({ en: "No payment page opens. No money is collected.", hi: "कोई भुगतान पृष्ठ नहीं खुलता। कोई धन नहीं लिया जाता।" })}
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
                <h3 className="mt-4 font-display text-2xl text-ivory">{pick({ en: "Clarity before contribution.", hi: "सहयोग से पहले स्पष्टता।" })}</h3>
                <ul className="mt-4 space-y-3">
                  {[
                    { en: "Verified channels only, or no giving at all.", hi: "केवल सत्यापित माध्यम, अन्यथा कोई सहयोग नहीं।" },
                    { en: "No fabricated bank details, QR codes or receipts.", hi: "कोई काल्पनिक बैंक विवरण, QR कोड या रसीद नहीं।" },
                    { en: "No 80G, FCRA or other approval claimed.", hi: "80G, FCRA या अन्य स्वीकृति का दावा नहीं।" },
                    { en: "Donor and beneficiary privacy respected.", hi: "दानकर्ता एवं लाभार्थी की गोपनीयता का सम्मान।" },
                  ].map((item) => (
                    <li key={item.en} className="flex items-start gap-2 text-[11px] leading-5 text-ivory/65">
                      <CheckCircle2 size={13} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" /> {pick(item)}
                    </li>
                  ))}
                </ul>
                <Link to="/transparency" className="mt-5 inline-flex items-center gap-2 border-b border-gold/40 pb-1 text-[9px] font-bold uppercase tracking-[0.12em] text-gold-soft">
                  {t("viewTransparency")} <ArrowRight size={11} />
                </Link>
              </div>

              <div className="border border-line bg-white p-6">
                <div className="flex items-center gap-2 text-navy">
                  <CreditCard size={17} className="text-maroon" aria-hidden="true" />
                  <h3 className="font-display text-xl">{pick({ en: "Payment integration status", hi: "भुगतान एकीकरण स्थिति" })}</h3>
                </div>
                <p className="mt-2 text-[10px] leading-5 text-muted">
                  {pick({ en: "The interface is prepared for a future Razorpay integration, but no keys, account or payment endpoint are connected.", hi: "इंटरफ़ेस भविष्य के Razorpay एकीकरण के लिए तैयार है, लेकिन कोई कुंजी, खाता या भुगतान एंडपॉइंट जुड़ा नहीं है।" })}
                </p>
                <div className="mt-4 divide-y divide-line border-y border-line">
                  {paymentPlaceholders.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.label.en} className="flex items-center justify-between gap-3 py-2.5">
                        <span className="flex items-center gap-2 text-[10px] text-muted"><Icon size={12} aria-hidden="true" /> {pick(item.label)}</span>
                        <span className="text-right text-[9px] font-semibold text-maroon">{pick(item.value)}</span>
                      </div>
                    );
                  })}
                </div>
                <p className="mt-3 flex items-start gap-2 text-[9px] leading-4 text-muted">
                  <Lock size={11} className="mt-0.5 shrink-0" aria-hidden="true" />
                  {pick({ en: "No financial credential should be entered on this page.", hi: "इस पृष्ठ पर कोई वित्तीय क्रेडेंशियल दर्ज न करें।" })}
                </p>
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
