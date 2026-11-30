import React, { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Clock3,
  HeartHandshake,
  ShieldCheck,
  Users,
} from "lucide-react";
import { useLang } from "../lib/i18n";
import { availabilityOptions, indianStates, volunteerInterests } from "../data/site";
import { Action, InlineNotice, PageHero, SectionHeading } from "../components/ui";
import { Reveal } from "../components/Reveal";
import { CheckboxField, FormErrorSummary, SelectInput, SuccessPanel, TextArea, TextInput } from "../components/FormField";
import { api } from "../services/api";
import { seoCopy, useSeo } from "../lib/useSeo";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  city: "",
  state: "",
  interests: [],
  skills: "",
  availability: "",
  message: "",
  consent: false,
};

export default function Volunteer() {
  useSeo(seoCopy.volunteer);
  const { t, pick } = useLang();
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [formMessage, setFormMessage] = useState("");
  const [savedName, setSavedName] = useState("");

  const update = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: "" }));
    setFormMessage("");
  };

  const toggleInterest = (id) => {
    setForm((current) => ({
      ...current,
      interests: current.interests.includes(id)
        ? current.interests.filter((item) => item !== id)
        : [...current.interests, id],
    }));
    setErrors((current) => ({ ...current, interests: "" }));
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = t("nameRequired");
    if (!form.email.trim()) next.email = t("emailRequired");
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = t("emailInvalid");
    if (!form.phone.trim()) next.phone = t("phoneRequired");
    else if (!/^[6-9]\d{9}$/.test(form.phone.replace(/\s/g, ""))) next.phone = t("phoneInvalid");
    if (!form.city.trim()) next.city = t("cityRequired");
    if (!form.state) next.state = t("stateRequired");
    if (!form.interests.length) next.interests = t("interestsRequired");
    if (!form.availability) next.availability = t("availabilityRequired");
    if (!form.consent) next.consent = t("consentRequired");
    return next;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      setFormMessage(t("fixErrors"));
      window.scrollTo({ top: document.getElementById("volunteer-form")?.offsetTop - 100 || 0, behavior: "smooth" });
      return;
    }
    try {
      setStatus("submitting");
      await api.submitVolunteer({
        ...form,
        interests: form.interests.map((id) => {
          const found = volunteerInterests.find((item) => item.id === id);
          return found ? pick(found.label) : id;
        }),
      });
      setSavedName(form.name.trim());
      setStatus("success");
      window.scrollTo({ top: document.getElementById("volunteer-form")?.offsetTop - 100 || 0, behavior: "smooth" });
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
    setSavedName("");
  };

  return (
    <>
      <PageHero
        eyebrow={pick({ en: "Become a volunteer", hi: "स्वयंसेवक बनें" })}
        title={pick({ en: "Bring your time. Bring your care.", hi: "अपना समय लाएँ। अपनी संवेदना लाएँ।" })}
        intro={pick({
          en: "There is meaningful work for teachers, health professionals, students, organisers, drivers, designers and anyone willing to serve with respect. Register your interest and tell us how you would like to help.",
          hi: "शिक्षकों, स्वास्थ्य पेशेवरों, विद्यार्थियों, आयोजकों, चालकों, डिज़ाइनरों और सम्मान के साथ सेवा की इच्छा रखने वाले हर व्यक्ति के लिए सार्थक कार्य है। अपनी रुचि दर्ज करें और बताएं कि आप कैसे सहयोग करना चाहेंगे।",
        })}
        image="/assets/images/activities/volunteers-team.jpg"
        imageAlt="Illustrative photograph of NGO volunteers sorting essential supplies together"
        breadcrumb={t("volunteer")}
      >
        <a href="#volunteer-form" className="btn btn-gold">{pick({ en: "Start registration", hi: "पंजीकरण शुरू करें" })} <ArrowRight size={14} /></a>
        <Action to="/our-work" variant="light">{t("exploreOurWork")}</Action>
      </PageHero>

      <section className="bg-ivory py-6">
        <div className="container-page">
          <InlineNotice title={pick({ en: "Demo registration process", hi: "डेमो पंजीकरण प्रक्रिया" })}>
            {t("demoFormNote")}
          </InlineNotice>
        </div>
      </section>

      <section className="section-pad bg-paper">
        <div className="container-page">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: HeartHandshake, title: { en: "Serve with respect", hi: "सम्मान के साथ सेवा" }, text: { en: "Every role begins with the dignity of the people we serve.", hi: "हर भूमिका उन लोगों की गरिमा से शुरू होती है जिनकी हम सेवा करते हैं।" } },
              { icon: ClipboardCheck, title: { en: "Prepare properly", hi: "उचित तैयारी" }, text: { en: "Volunteer roles are matched to skills, safety and actual need.", hi: "स्वयंसेवक भूमिकाएँ कौशल, सुरक्षा और वास्तविक आवश्यकता के अनुसार तय होती हैं।" } },
              { icon: Clock3, title: { en: "Offer what is real", hi: "जो वास्तविक है वह दें" }, text: { en: "Choose availability you can honour without pressure.", hi: "वह उपलब्धता चुनें जिसे आप बिना दबाव के निभा सकें।" } },
              { icon: ShieldCheck, title: { en: "Keep it safe", hi: "सुरक्षा बनाए रखें" }, text: { en: "No volunteer should be placed in an unsafe or unlawful situation.", hi: "किसी स्वयंसेवक को असुरक्षित या गैरकानूनी परिस्थिति में नहीं रखा जाना चाहिए।" } },
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <div key={item.title.en} className="border border-line bg-white p-5">
                  <span className="flex h-9 w-9 items-center justify-center border border-gold/30 text-gold-dark"><Icon size={16} strokeWidth={1.6} aria-hidden="true" /></span>
                  <h2 className="mt-3 text-[12px] font-semibold text-navy">{pick(item.title)}</h2>
                  <p className="mt-1 text-[10px] leading-5 text-muted">{pick(item.text)}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            <div id="volunteer-form" className="lg:col-span-8">
              {status === "success" ? (
                <SuccessPanel
                  title={pick({ en: `Thank you, ${savedName}.`, hi: `धन्यवाद, ${savedName}।` })}
                  onReset={reset}
                  resetLabel={pick({ en: "Register another volunteer", hi: "अन्य स्वयंसेवक पंजीकरण" })}
                >
                  <p>{pick({ en: "Your volunteer interest has been recorded in this demonstration workspace.", hi: "आपकी स्वयंसेवा रुचि इस प्रदर्शन कार्यक्षेत्र में दर्ज हो गई है।" })}</p>
                  <p>{pick({ en: "No message has been sent to the Trust and no volunteer onboarding has begun. This data is stored only in this browser until a secure backend and verified contact process are connected.", hi: "ट्रस्ट तक कोई संदेश नहीं भेजा गया है और स्वयंसेवा प्रक्रिया शुरू नहीं हुई है। सुरक्षित बैकएंड और सत्यापित संपर्क प्रक्रिया जुड़ने तक यह डेटा केवल इस ब्राउज़र में है।" })}</p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    <Action to="/our-work" variant="gold" className="!min-h-[40px]">{t("exploreOurWork")}</Action>
                    <Action to="/contact" variant="light" className="!min-h-[40px]">{t("contactUs")}</Action>
                  </div>
                </SuccessPanel>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="border border-line bg-white p-6 sm:p-8">
                  <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-gold-dark">{pick({ en: "Volunteer registration", hi: "स्वयंसेवक पंजीकरण" })}</p>
                  <h2 className="mt-2 font-display text-[2rem] text-navy">{pick({ en: "Tell us about yourself.", hi: "अपने बारे में बताएं।" })}</h2>
                  <p className="mt-2 text-[0.8rem] leading-6 text-muted">{pick({ en: "Fields marked with * are required. Your privacy matters; share only what is necessary.", hi: "चिह्नित फ़ील्ड आवश्यक हैं। आपकी गोपनीयता महत्वपूर्ण है; केवल आवश्यक जानकारी साझा करें।" })}</p>

                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    <TextInput id="volunteer-name" label={t("fullName")} required value={form.name} onChange={(event) => update("name", event.target.value)} error={errors.name} autoComplete="name" placeholder={pick({ en: "Your full name", hi: "आपका पूरा नाम" })} />
                    <TextInput id="volunteer-email" label={t("email")} required type="email" value={form.email} onChange={(event) => update("email", event.target.value)} error={errors.email} autoComplete="email" placeholder="name@example.com" />
                    <TextInput id="volunteer-phone" label={t("phone")} required type="tel" inputMode="numeric" value={form.phone} onChange={(event) => update("phone", event.target.value)} error={errors.phone} autoComplete="tel" placeholder={pick({ en: "10-digit mobile number", hi: "10 अंकों का मोबाइल नंबर" })} />
                    <TextInput id="volunteer-city" label={t("city")} required value={form.city} onChange={(event) => update("city", event.target.value)} error={errors.city} autoComplete="address-level2" placeholder={pick({ en: "Your city", hi: "आपका शहर" })} />
                    <SelectInput id="volunteer-state" label={t("state")} required value={form.state} onChange={(event) => update("state", event.target.value)} error={errors.state}>
                      <option value="">{t("selectPlaceholder")}</option>
                      {indianStates.map((state) => <option key={state} value={state}>{state}</option>)}
                    </SelectInput>
                    <SelectInput id="volunteer-availability" label={t("availability")} required value={form.availability} onChange={(event) => update("availability", event.target.value)} error={errors.availability}>
                      <option value="">{t("selectPlaceholder")}</option>
                      {availabilityOptions.map((item) => <option key={item.id} value={pick(item.label)}>{pick(item.label)}</option>)}
                    </SelectInput>
                  </div>

                  <fieldset className="mt-6">
                    <legend className="field-label">{t("areasInterest")} <span className="text-maroon">*</span></legend>
                    <p className="mt-1 text-[10px] text-muted">{pick({ en: "Select all that apply. These reflect the Trust's service areas.", hi: "लागू होने वाले सभी चुनें। ये ट्रस्ट के सेवा क्षेत्रों पर आधारित हैं।" })}</p>
                    <div className="mt-3 grid gap-2 sm:grid-cols-2">
                      {volunteerInterests.map((interest) => {
                        const active = form.interests.includes(interest.id);
                        return (
                          <label key={interest.id} className={`flex cursor-pointer items-center gap-3 border p-3 transition ${active ? "border-gold bg-ivory" : "border-line bg-paper hover:border-gold/50"}`}>
                            <input type="checkbox" checked={active} onChange={() => toggleInterest(interest.id)} className="h-4 w-4 accent-[#d4af37]" />
                            <span className="text-[11px] font-medium text-navy">{pick(interest.label)}</span>
                          </label>
                        );
                      })}
                    </div>
                    {errors.interests ? <p className="mt-1 text-[10px] font-medium text-maroon" role="alert">{errors.interests}</p> : null}
                  </fieldset>

                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    <TextInput id="volunteer-skills" label={t("skills")} value={form.skills} onChange={(event) => update("skills", event.target.value)} placeholder={pick({ en: "Teaching, first aid, logistics, design…", hi: "शिक्षण, प्राथमिक चिकित्सा, व्यवस्था, डिज़ाइन…" })} hint={pick({ en: "Optional. Skills help us consider suitable roles.", hi: "वैकल्पिक। कौशल उपयुक्त भूमिका विचारने में सहयोग करते हैं।" })} />
                  </div>
                  <div className="mt-4">
                    <TextArea id="volunteer-message" label={t("message")} value={form.message} onChange={(event) => update("message", event.target.value)} rows={4} placeholder={pick({ en: "Tell us why you would like to volunteer…", hi: "बताएं आप स्वयंसेवा क्यों करना चाहते हैं…" })} hint={pick({ en: "Optional. Please do not include identity documents or sensitive personal data.", hi: "वैकल्पिक। कृपया पहचान दस्तावेज़ या संवेदनशील व्यक्तिगत डेटा शामिल न करें।" })} />
                  </div>

                  <div className="mt-5">
                    <FormErrorSummary message={formMessage} errors={errors} />
                  </div>
                  <div className="mt-5">
                    <CheckboxField id="volunteer-consent" checked={form.consent} onChange={(event) => update("consent", event.target.checked)} error={errors.consent}>
                      {t("privacyConsent")}
                    </CheckboxField>
                  </div>
                  <button type="submit" disabled={status === "submitting"} className="btn btn-gold mt-6 w-full disabled:cursor-wait disabled:opacity-60">
                    {status === "submitting" ? t("submitting") : t("submitVolunteer")} <Users size={14} aria-hidden="true" />
                  </button>
                  <p className="mt-3 text-center text-[9px] leading-4 text-muted">{pick({ en: "Registration does not create an employment or contractual relationship.", hi: "पंजीकरण से रोजगार या संविदात्मक संबंध नहीं बनता।" })}</p>
                </form>
              )}
            </div>

            <aside className="lg:col-span-4">
              <div className="sticky top-28 space-y-5">
                <div className="overflow-hidden border border-line bg-white">
                  <img src="/assets/images/services/women-welfare.jpg" alt="Illustrative photograph of women learning skills together" loading="lazy" width="600" height="420" className="aspect-[4/3] w-full object-cover" />
                  <div className="p-5">
                    <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-gold-dark">{pick({ en: "Why volunteer", hi: "स्वयंसेवा क्यों" })}</p>
                    <h2 className="mt-2 font-display text-2xl leading-tight text-navy">{pick({ en: "Your time can become someone's turning point.", hi: "आपका समय किसी का जीवन-मोड़ बन सकता है।" })}</h2>
                    <p className="mt-2 text-[10px] leading-5 text-muted">{pick({ en: "Serving with respect changes both the person who receives and the person who gives.", hi: "सम्मान के साथ सेवा करना सेवा लेने वाले और देने वाले, दोनों को बदलता है।" })}</p>
                  </div>
                </div>
                <div className="border border-gold/35 bg-ivory p-5">
                  <ShieldCheck size={18} className="text-gold-dark" aria-hidden="true" />
                  <h3 className="mt-3 font-display text-xl text-navy">{pick({ en: "Your information", hi: "आपकी जानकारी" })}</h3>
                  <p className="mt-2 text-[10px] leading-5 text-muted">
                    {pick({ en: "Do not share Aadhaar, bank details, passwords, medical records or third-party private data in this form. This demo stores data in your browser only.", hi: "इस फॉर्म में आधार, बैंक विवरण, पासवर्ड, चिकित्सा रिकॉर्ड या किसी तीसरे व्यक्ति की निजी जानकारी साझा न करें। यह डेमो डेटा केवल आपके ब्राउज़र में सहेजता है।" })}
                  </p>
                  <a href="/privacy-policy" className="mt-3 inline-flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-[0.12em] text-maroon">{t("privacy")} <ArrowRight size={11} /></a>
                </div>
                <div className="border border-line bg-white p-5">
                  <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-gold-dark">{pick({ en: "Prefer to ask first?", hi: "पहले पूछना चाहेंगे?" })}</p>
                  <p className="mt-2 text-[10px] leading-5 text-muted">{pick({ en: "Send an enquiry if you would like to understand a role before registering.", hi: "यदि आप पंजीकरण से पहले भूमिका समझना चाहते हैं, तो पूछताछ भेजें।" })}</p>
                  <Action to="/contact" variant="outline" className="mt-4 !min-h-[38px] w-full">{t("contactUs")}</Action>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="bg-navy py-14 text-ivory">
        <div className="container-page grid items-center gap-6 md:grid-cols-12">
          <div className="md:col-span-8">
            <p className="eyebrow !text-gold-soft">{pick({ en: "A shared responsibility", hi: "साझा जिम्मेदारी" })}</p>
            <h2 className="display mt-3 text-[1.9rem] text-ivory sm:text-[2.35rem]">{pick({ en: "Service is better when it is prepared, honest and kind.", hi: "सेवा तब बेहतर होती है जब वह तैयार, ईमानदार और दयालु हो।" })}</h2>
          </div>
          <div className="flex flex-wrap gap-3 md:col-span-4 md:justify-end">
            <Action to="/donate" variant="gold">{t("donateShort")}</Action>
            <Action to="/our-work" variant="light">{t("ourWork")}</Action>
          </div>
        </div>
      </section>
    </>
  );
}
