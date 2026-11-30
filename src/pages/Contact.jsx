import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Clock3,
  ExternalLink,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { useLang } from "../lib/i18n";
import { contactSubjects } from "../data/site";
import { Action, InlineNotice, PageHero, SectionHeading } from "../components/ui";
import { CheckboxField, FormErrorSummary, SelectInput, SuccessPanel, TextArea, TextInput } from "../components/FormField";
import { api } from "../services/api";
import { seoCopy, useSeo } from "../lib/useSeo";

const initialForm = { name: "", email: "", phone: "", subject: "", message: "", consent: false };

export default function Contact() {
  useSeo(seoCopy.contact);
  const { t, pick } = useLang();
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [formMessage, setFormMessage] = useState("");

  const addressQuery = encodeURIComponent("C/o Shri Jagdish Prasad Yadav, Gaddopur, Faizabad, Ayodhya, Uttar Pradesh 224001, India");

  const update = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: "" }));
    setFormMessage("");
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = t("nameRequired");
    if (!form.email.trim()) next.email = t("emailRequired");
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = t("emailInvalid");
    if (form.phone.trim() && !/^[6-9]\d{9}$/.test(form.phone.replace(/\s/g, ""))) next.phone = t("phoneInvalid");
    if (!form.subject) next.subject = t("subjectRequired");
    if (!form.message.trim()) next.message = t("messageRequired");
    else if (form.message.trim().length < 10) next.message = t("messageShort");
    if (!form.consent) next.consent = t("consentRequired");
    return next;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      setFormMessage(t("fixErrors"));
      window.scrollTo({ top: document.getElementById("contact-form")?.offsetTop - 100 || 0, behavior: "smooth" });
      return;
    }
    try {
      setStatus("submitting");
      await api.submitEnquiry({ ...form, subjectLabel: pick(contactSubjects.find((item) => item.value === form.subject)?.label || { en: form.subject, hi: form.subject }) });
      setStatus("success");
      window.scrollTo({ top: document.getElementById("contact-form")?.offsetTop - 100 || 0, behavior: "smooth" });
    } catch {
      setStatus("error");
      setFormMessage(t("errorTitle"));
    }
  };

  const reset = () => {
    setForm(initialForm);
    setErrors({});
    setStatus("idle");
    setFormMessage("");
  };

  return (
    <>
      <PageHero
        eyebrow={pick({ en: "Contact the trust", hi: "ट्रस्ट से संपर्क करें" })}
        title={pick({ en: "Begin with a thoughtful conversation.", hi: "विचारपूर्ण संवाद से शुरुआत करें।" })}
        intro={pick({
          en: "Use the enquiry form for questions about services, volunteering, transparency or responsible participation. For your protection, do not submit payment details, identity documents or another person's private information.",
          hi: "सेवाओं, स्वयंसेवा, पारदर्शिता या जिम्मेदार सहभागिता से जुड़े प्रश्नों के लिए पूछताछ फॉर्म का उपयोग करें। अपनी सुरक्षा के लिए भुगतान विवरण, पहचान दस्तावेज़ या किसी अन्य व्यक्ति की निजी जानकारी प्रस्तुत न करें।",
        })}
        image="/assets/images/services/social-welfare.jpg"
        imageAlt="Illustrative photograph of a volunteer visiting an elderly couple"
        breadcrumb={t("contact")}
      >
        <a href="#contact-form" className="btn btn-gold">{pick({ en: "Write to the trust", hi: "ट्रस्ट को लिखें" })} <ArrowRight size={14} /></a>
        <Action to="/faq" variant="light">{t("faq")}</Action>
      </PageHero>

      <section className="bg-ivory py-6">
        <div className="container-page">
          <InlineNotice title={pick({ en: "Current contact status", hi: "वर्तमान संपर्क स्थिति" })}>
            {t("contactPending")} {t("demoFormNote")}
          </InlineNotice>
        </div>
      </section>

      <section className="section-pad bg-paper">
        <div className="container-page grid gap-9 lg:grid-cols-12">
          <div id="contact-form" className="lg:col-span-7">
            {status === "success" ? (
              <SuccessPanel
                title={pick({ en: "Your enquiry has been recorded locally.", hi: "आपका अनुरोध स्थानीय रूप से दर्ज हो गया है।" })}
                onReset={reset}
                resetLabel={pick({ en: "Send another enquiry", hi: "अन्य पूछताछ भेजें" })}
              >
                <p>{pick({ en: "The demonstration form is working as designed, but no message has reached the Trust.", hi: "प्रदर्शन फॉर्म अपने डिज़ाइन के अनुसार काम कर रहा है, लेकिन कोई संदेश ट्रस्ट तक नहीं पहुँचा है।" })}</p>
                <p>{pick({ en: "When a verified backend and official contact process are connected, the Trust will announce it on this website. Please do not send payment or urgent safety information through this demo.", hi: "जब सत्यापित बैकएंड और आधिकारिक संपर्क प्रक्रिया जुड़ेगी, ट्रस्ट इसकी घोषणा वेबसाइट पर करेगा। कृपया इस डेमो से भुगतान या तत्काल सुरक्षा संबंधी जानकारी न भेजें।" })}</p>
              </SuccessPanel>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="border border-line bg-white p-6 sm:p-8">
                <div className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.14em] text-gold-dark">
                  <MessageSquare size={13} aria-hidden="true" /> {pick({ en: "Enquiry form", hi: "पूछताछ फॉर्म" })}
                </div>
                <h2 className="mt-2 font-display text-[2rem] text-navy">{pick({ en: "How can we help?", hi: "हम कैसे सहायता कर सकते हैं?" })}</h2>
                <p className="mt-2 text-[0.8rem] leading-6 text-muted">{pick({ en: "Please provide enough detail to understand your question. Fields marked * are required.", hi: "कृपया अपना प्रश्न समझने के लिए पर्याप्त विवरण दें। * चिह्नित फ़ील्ड आवश्यक हैं।" })}</p>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <TextInput id="contact-name" label={t("fullName")} required value={form.name} onChange={(event) => update("name", event.target.value)} error={errors.name} autoComplete="name" placeholder={pick({ en: "Your full name", hi: "आपका पूरा नाम" })} />
                  <TextInput id="contact-email" label={t("email")} required type="email" value={form.email} onChange={(event) => update("email", event.target.value)} error={errors.email} autoComplete="email" placeholder="name@example.com" />
                  <TextInput id="contact-phone" label={t("phone")} type="tel" inputMode="numeric" value={form.phone} onChange={(event) => update("phone", event.target.value)} error={errors.phone} autoComplete="tel" placeholder={pick({ en: "10-digit mobile number", hi: "10 अंकों का मोबाइल नंबर" })} hint={t("optional")} />
                  <SelectInput id="contact-subject" label={t("subject")} required value={form.subject} onChange={(event) => update("subject", event.target.value)} error={errors.subject}>
                    <option value="">{t("selectPlaceholder")}</option>
                    {contactSubjects.map((subject) => <option key={subject.value} value={subject.value}>{pick(subject.label)}</option>)}
                  </SelectInput>
                </div>
                <div className="mt-4">
                  <TextArea id="contact-message" label={t("message")} required value={form.message} onChange={(event) => update("message", event.target.value)} error={errors.message} rows={6} placeholder={pick({ en: "Write your question or message…", hi: "अपना प्रश्न या संदेश लिखें…" })} maxLength={1500} hint={pick({ en: "Please do not include sensitive documents or financial details.", hi: "कृपया संवेदनशील दस्तावेज़ या वित्तीय विवरण शामिल न करें।" })} />
                </div>
                <div className="mt-5"><FormErrorSummary message={formMessage} errors={errors} /></div>
                <div className="mt-5">
                  <CheckboxField id="contact-consent" checked={form.consent} onChange={(event) => update("consent", event.target.checked)} error={errors.consent}>{t("privacyConsent")}</CheckboxField>
                </div>
                <button type="submit" disabled={status === "submitting"} className="btn btn-gold mt-6 w-full disabled:cursor-wait disabled:opacity-60">
                  {status === "submitting" ? t("submitting") : t("submitEnquiry")} <ArrowRight size={14} aria-hidden="true" />
                </button>
                <p className="mt-3 text-center text-[9px] leading-4 text-muted">{t("demoFormNote")}</p>
              </form>
            )}
          </div>

          <aside className="lg:col-span-5">
            <div className="space-y-5">
              <div className="border border-gold/35 bg-navy p-6 text-ivory">
                <div className="flex items-center gap-2 text-gold"><MapPin size={17} aria-hidden="true" /><p className="text-[9px] font-bold uppercase tracking-[0.14em]">{t("registeredOffice")}</p></div>
                <address className="mt-4 font-hi text-[0.95rem] not-italic leading-7 text-ivory/80">{t("registeredAddress")}</address>
                <p className="mt-3 border-t border-ivory/15 pt-3 text-[9px] leading-5 text-ivory/45">
                  {pick({ en: "This address is published as the Trust's registered office for correspondence. It is not presented as a personal residential address.", hi: "यह पता पत्राचार के लिए ट्रस्ट के पंजीकृत कार्यालय के रूप में प्रकाशित है। इसे व्यक्तिगत आवासीय पते के रूप में प्रस्तुत नहीं किया गया है।" })}
                </p>
              </div>

              <div className="border border-line bg-white p-6">
                <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-gold-dark">{pick({ en: "Direct contact", hi: "सीधा संपर्क" })}</p>
                <div className="mt-4 space-y-3">
                  <div className="flex items-center gap-3 border-b border-line pb-3 text-muted">
                    <Phone size={15} className="text-navy/40" aria-hidden="true" />
                    <div>
                      <p className="text-[9px] uppercase tracking-[0.1em]">{pick({ en: "Telephone", hi: "टेलीफोन" })}</p>
                      <p className="text-[11px]">{pick({ en: "Pending verification", hi: "सत्यापन प्रतीक्षित" })}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 border-b border-line pb-3 text-muted">
                    <Mail size={15} className="text-navy/40" aria-hidden="true" />
                    <div>
                      <p className="text-[9px] uppercase tracking-[0.1em]">{pick({ en: "Email", hi: "ईमेल" })}</p>
                      <p className="text-[11px]">{pick({ en: "Official address not yet supplied", hi: "आधिकारिक पता अभी नहीं" })}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-muted">
                    <Clock3 size={15} className="text-navy/40" aria-hidden="true" />
                    <div>
                      <p className="text-[9px] uppercase tracking-[0.1em]">{pick({ en: "Office hours", hi: "कार्यालय समय" })}</p>
                      <p className="text-[11px]">{pick({ en: "To be published on verification", hi: "सत्यापन पर प्रकाशित" })}</p>
                    </div>
                  </div>
                </div>
                <p className="mt-4 text-[9px] leading-4 text-muted">{pick({ en: "No telephone number or email address has been invented for this website.", hi: "इस वेबसाइट के लिए कोई टेलीफोन नंबर या ईमेल पता गढ़ा नहीं गया है।" })}</p>
              </div>

              <div className="border border-line bg-white p-5">
                <div className="flex items-center gap-2 text-navy"><ShieldCheck size={16} className="text-gold-dark" aria-hidden="true" /><p className="text-[9px] font-bold uppercase tracking-[0.13em]">{pick({ en: "Important", hi: "महत्वपूर्ण" })}</p></div>
                <p className="mt-2 text-[10px] leading-5 text-muted">{pick({ en: "This website is not an emergency service. For medical, safety or legal emergencies, contact the appropriate public emergency service directly.", hi: "यह वेबसाइट आपातकालीन सेवा नहीं है। चिकित्सीय, सुरक्षा या कानूनी आपात स्थिति में सीधे उपयुक्त सार्वजनिक आपातकालीन सेवा से संपर्क करें।" })}</p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="section-pad bg-ivory">
        <div className="container-page">
          <SectionHeading
            eyebrow={pick({ en: "Visit & map", hi: "भेंट एवं मानचित्र" })}
            title={pick({ en: "The registered office in Ayodhya.", hi: "अयोध्या में पंजीकृत कार्यालय।" })}
            intro={pick({ en: "An interactive Google Maps embed will be enabled only after the registered-office coordinates are verified. Until then, you can search the published address on Google Maps.", hi: "पंजीकृत कार्यालय के निर्देशांक सत्यापित होने के बाद ही Google Maps एम्बेड सक्रिय किया जाएगा। तब तक आप प्रकाशित पते को Google Maps पर खोज सकते हैं।" })}
          />
          <div className="mt-8 grid overflow-hidden border border-line bg-white lg:grid-cols-12">
            <div className="relative min-h-[310px] overflow-hidden bg-[#e9e5d8] lg:col-span-8">
              <div className="absolute inset-0 opacity-60" aria-hidden="true">
                <svg viewBox="0 0 800 400" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
                  <rect width="800" height="400" fill="#e8e3d3" />
                  <g stroke="#c9c0a7" strokeWidth="2">
                    <path d="M-20 110 C150 140 290 45 450 90 S740 130 830 80" fill="none" />
                    <path d="M-20 260 C170 210 310 290 500 245 S700 210 830 270" fill="none" />
                    <path d="M120 -20 C160 100 110 220 190 420" fill="none" />
                    <path d="M500 -20 C470 120 540 220 510 420" fill="none" />
                    <path d="M690 -20 C660 120 720 260 660 420" fill="none" />
                    <path d="M0 340 C200 320 420 360 800 330" fill="none" />
                  </g>
                  <g fill="#d7d0bd">
                    <rect x="220" y="130" width="110" height="65" rx="2" />
                    <rect x="360" y="140" width="90" height="45" rx="2" />
                    <rect x="220" y="270" width="140" height="45" rx="2" />
                    <rect x="550" y="120" width="90" height="55" rx="2" />
                    <rect x="570" y="285" width="120" height="40" rx="2" />
                  </g>
                  <path d="M420 190 C440 160 480 160 500 190 C520 220 500 250 470 275 C440 250 400 220 420 190Z" fill="#0b1d4d" opacity=".9" />
                  <circle cx="460" cy="204" r="12" fill="#fff8e6" />
                  <circle cx="460" cy="204" r="5" fill="#d4af37" />
                  <text x="460" y="305" textAnchor="middle" fontFamily="Georgia" fontSize="17" fill="#0b1d4d">Ayodhya</text>
                  <text x="460" y="326" textAnchor="middle" fontFamily="sans-serif" fontSize="11" letterSpacing="3" fill="#6e6a5e">AYODHYA</text>
                </svg>
              </div>
            </div>
            <div className="flex flex-col justify-center border-t border-line p-7 lg:col-span-4 lg:border-l lg:border-t-0">
              <MapPin size={22} className="text-maroon" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="mt-3 font-display text-2xl text-navy">{pick({ en: "Registered office", hi: "पंजीकृत कार्यालय" })}</h3>
              <address className="mt-2 font-hi text-[0.85rem] not-italic leading-6 text-muted">{t("registeredAddress")}</address>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${addressQuery}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline mt-5 w-full !min-h-[42px]"
              >
                {pick({ en: "Search this address in Google Maps", hi: "Google Maps में यह पता खोजें" })} <ExternalLink size={13} aria-hidden="true" />
              </a>
              <p className="mt-3 text-[9px] leading-4 text-muted">{pick({ en: "Map results are provided by a third party and the exact pin location has not been verified by the Trust.", hi: "मानचित्र परिणाम तीसरे पक्ष द्वारा दिए जाते हैं और सटीक पिन स्थान ट्रस्ट द्वारा सत्यापित नहीं है।" })}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-navy py-14 text-ivory">
        <div className="container-page grid items-center gap-6 md:grid-cols-12">
          <div className="md:col-span-8">
            <p className="font-hi text-lg text-gold-soft">॥ सेवा परमो धर्मः ॥</p>
            <h2 className="display mt-2 text-[1.9rem] text-ivory sm:text-[2.35rem]">{pick({ en: "A question asked with care is the start of responsible service.", hi: "सावधानी से पूछा गया प्रश्न जिम्मेदार सेवा की शुरुआत है।" })}</h2>
          </div>
          <div className="flex flex-wrap gap-3 md:col-span-4 md:justify-end">
            <Action to="/transparency" variant="gold">{t("viewTransparency")}</Action>
          </div>
        </div>
      </section>
    </>
  );
}
