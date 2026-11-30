import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Building2, Globe2, Landmark, MapPin, ShieldCheck } from "lucide-react";
import { useLang } from "../lib/i18n";
import { services } from "../data/services";
import { missionPillars, trustValues } from "../data/site";
import { Action, InlineNotice, Ornament, PageHero, SectionHeading } from "../components/ui";
import { Reveal } from "../components/Reveal";
import { BrandSeal } from "../components/Brand";
import ServiceIcon from "../components/ServiceIcon";
import { seoCopy, useSeo } from "../lib/useSeo";

const identityFacts = [
  { icon: Building2, title: { en: "Legal character", hi: "कानूनी स्वरूप" }, value: { en: "Public charitable & non-profit trust", hi: "सार्वजनिक धर्मार्थ एवं गैर-लाभकारी न्यास" } },
  { icon: Landmark, title: { en: "Established", hi: "स्थापना वर्ष" }, value: { en: "2026", hi: "2026" } },
  { icon: Globe2, title: { en: "Geographic scope", hi: "भौगोलिक क्षेत्र" }, value: { en: "Entire India", hi: "सम्पूर्ण भारत" } },
  { icon: ShieldCheck, title: { en: "Guiding principle", hi: "मार्गदर्शक सिद्धांत" }, value: { en: "Sewa Paramo Dharma", hi: "सेवा परमो धर्मः" } },
];

export default function About() {
  useSeo(seoCopy.about);
  const { t, pick } = useLang();

  return (
    <>
      <PageHero
        eyebrow={pick({ en: "Our story, mission & values", hi: "हमारी कहानी, मिशन एवं मूल्य" })}
        title={pick({ en: "An institution built on the belief that service is the highest duty.", hi: "इस विश्वास पर बना संस्थान कि सेवा सबसे बड़ा धर्म है।" })}
        intro={pick({
          en: "Maa Shiva Sewa Sansthan Trust is a public charitable and non-profit trust established in 2026. Its work begins with a commitment to humanity and extends into education, healthcare, social welfare, women's empowerment and care for the environment.",
          hi: "माँ शिवा सेवा संस्थान ट्रस्ट वर्ष 2026 में स्थापित एक सार्वजनिक धर्मार्थ एवं गैर-लाभकारी ट्रस्ट है। इसका कार्य मानवता की प्रतिबद्धता से आरंभ होकर शिक्षा, स्वास्थ्य, सामाजिक कल्याण, महिला सशक्तीकरण और पर्यावरण की देखभाल तक विस्तृत है।",
        })}
        breadcrumb={t("about")}
      >
        <Action to="/our-work" variant="gold">
          {t("exploreOurWork")}
        </Action>
        <Action to="/transparency" variant="light">
          {t("viewTransparency")}
        </Action>
      </PageHero>

      <section className="section-pad bg-paper">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow">{pick({ en: "Who we are", hi: "हम कौन हैं" })}</p>
            <h2 className="display mt-4 text-[2.2rem] text-navy sm:text-[2.8rem]">
              माँ शिवा सेवा संस्थान ट्रस्ट
            </h2>
            <p className="mt-2 font-display text-2xl text-maroon">Maa Shiva Sewa Sansthan Trust</p>
            <div className="mt-6 space-y-4 text-[0.93rem] leading-7 text-muted">
              <p>
                {pick({
                  en: "Established in 2026, Maa Shiva Sewa Sansthan Trust is a public charitable and non-profit trust dedicated to humanity, social welfare, public service, education, healthcare and support for underprivileged people. Its objects are national in spirit and its stated geographic scope is the entire country.",
                  hi: "वर्ष 2026 में स्थापित माँ शिवा सेवा संस्थान ट्रस्ट मानवता, सामाजिक कल्याण, जनसेवा, शिक्षा, स्वास्थ्य सेवा और वंचित लोगों की सहायता को समर्पित एक सार्वजनिक धर्मार्थ एवं गैर-लाभकारी ट्रस्ट है। इसके उद्देश्य राष्ट्रीय भावना से प्रेरित हैं और घोषित भौगोलिक क्षेत्र सम्पूर्ण देश है।",
                })}
              </p>
              <p>
                {pick({
                  en: "The Trust is intended as a structured, accountable way to respond to human need — whether that is a family facing hunger, a child at risk of leaving school, a patient trying to reach a hospital, a woman seeking a livelihood, an elder who needs company or a community working for a cleaner environment. Every service area is drawn from the Trust Deed.",
                  hi: "ट्रस्ट का उद्देश्य मानवीय आवश्यकता का एक सुव्यवस्थित और जवाबदेह उत्तर है — चाहे वह भूख से जूझता परिवार हो, विद्यालय छोड़ने के जोखिम में बच्चा हो, अस्पताल पहुँचने का प्रयास करता मरीज हो, आजीविका चाहती महिला हो, साथ की आवश्यकता वाला वृद्ध व्यक्ति हो या स्वच्छ पर्यावरण के लिए काम करता समुदाय हो। प्रत्येक सेवा क्षेत्र ट्रस्ट डीड से लिया गया है।",
                })}
              </p>
              <p>
                {pick({
                  en: "The Trust does not claim a completed history of activities. This website presents its objects, intended approach and public information honestly. Activities, outcomes and verified documents will be added as they are confirmed and approved.",
                  hi: "ट्रस्ट पूर्ण गतिविधियों के इतिहास का दावा नहीं करता। यह वेबसाइट अपने उद्देश्यों, प्रस्तावित कार्य-प्रणाली और सार्वजनिक जानकारी को ईमानदारी से प्रस्तुत करती है। गतिविधियाँ, परिणाम और सत्यापित दस्तावेज़ पुष्टि एवं अनुमोदन के बाद जोड़े जाएँगे।",
                })}
              </p>
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              <Action to="/our-work" variant="navy">
                {t("ourServices")}
              </Action>
              <Action to="/trustees" variant="outline">
                {t("trustees")}
              </Action>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="relative flex h-full flex-col items-center justify-center overflow-hidden border border-gold/40 bg-navy px-7 py-10 text-center text-ivory">
              <div className="grain absolute inset-0 opacity-10" aria-hidden="true" />
              <div className="absolute inset-4 border border-gold/15" aria-hidden="true" />
              <BrandSeal className="relative h-52 w-52 sm:h-64 sm:w-64" />
              <p className="relative mt-4 font-hi text-xl text-gold-soft">॥ सेवा परमो धर्मः ॥</p>
              <p className="relative mt-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-ivory/50">
                {t("trustType")}
              </p>
              <div className="relative mt-6 grid w-full grid-cols-2 gap-px bg-ivory/15">
                <div className="bg-navy px-3 py-3">
                  <p className="font-display text-2xl text-ivory">2026</p>
                  <p className="mt-1 text-[8px] uppercase tracking-[0.14em] text-ivory/45">{pick({ en: "Established", hi: "स्थापना" })}</p>
                </div>
                <div className="bg-navy px-3 py-3">
                  <p className="font-hi text-lg leading-6 text-ivory">सम्पूर्ण भारत</p>
                  <p className="mt-1 text-[8px] uppercase tracking-[0.14em] text-ivory/45">{pick({ en: "Stated scope", hi: "घोषित क्षेत्र" })}</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-ivory py-14">
        <div className="container-page grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {identityFacts.map((fact, index) => {
            const Icon = fact.icon;
            return (
              <Reveal key={fact.title.en} delay={index * 0.05}>
                <div className="h-full border border-line bg-white p-5">
                  <Icon size={18} className="text-gold-dark" strokeWidth={1.6} aria-hidden="true" />
                  <p className="mt-4 text-[9px] font-bold uppercase tracking-[0.14em] text-muted">{pick(fact.title)}</p>
                  <p className="mt-1 font-display text-lg leading-6 text-navy">{pick(fact.value)}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="section-pad bg-paper">
        <div className="container-page">
          <SectionHeading
            eyebrow={pick({ en: "Mission & vision", hi: "मिशन एवं दृष्टि" })}
            title={pick({ en: "A clear purpose, held with humility.", hi: "स्पष्ट उद्देश्य, विनम्रता के साथ।" })}
            intro={pick({
              en: "The Trust's mission and vision are statements of intention and principle. They do not claim any milestone, beneficiary count or completed impact.",
              hi: "ट्रस्ट का मिशन और दृष्टि उद्देश्य तथा सिद्धांत के कथन हैं। ये किसी उपलब्धि, लाभार्थी संख्या या पूर्ण प्रभाव का दावा नहीं करते।",
            })}
          />
          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            <Reveal>
              <article className="relative h-full overflow-hidden border border-navy/20 bg-navy p-7 text-ivory sm:p-9">
                <div className="grain absolute inset-0 opacity-10" aria-hidden="true" />
                <p className="relative text-[9px] font-bold uppercase tracking-[0.18em] text-gold">{pick({ en: "Our mission", hi: "हमारा मिशन" })}</p>
                <h3 className="relative mt-4 font-display text-[1.75rem] leading-tight text-ivory">
                  {pick({ en: "To serve human need with dignity, and to make responsible service a lasting habit.", hi: "मानवीय आवश्यकता की गरिमा के साथ सेवा करना और जिम्मेदार सेवा को स्थायी अभ्यास बनाना।" })}
                </h3>
                <p className="relative mt-4 text-[0.86rem] leading-7 text-ivory/60">
                  {pick({
                    en: "Through seven service areas, the Trust intends to support underprivileged families and people in difficult circumstances; promote education and health; advance the welfare of women and girls; protect access to cow and animal care; and contribute to a cleaner environment.",
                    hi: "सात सेवा क्षेत्रों के माध्यम से ट्रस्ट वंचित परिवारों और कठिन परिस्थितियों में जी रहे लोगों की सहायता; शिक्षा एवं स्वास्थ्य को बढ़ावा; महिलाओं एवं बालिकाओं के कल्याण; गौ एवं पशु देखभाल तथा स्वच्छ पर्यावरण में योगदान करना चाहता है।",
                  })}
                </p>
                <Ornament light className="relative mt-7 !justify-start" />
              </article>
            </Reveal>
            <Reveal delay={0.08}>
              <article className="h-full border border-line bg-white p-7 sm:p-9">
                <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-gold-dark">{pick({ en: "Our vision", hi: "हमारी दृष्टि" })}</p>
                <h3 className="mt-4 font-display text-[1.75rem] leading-tight text-navy">
                  {pick({ en: "A society where a person's dignity is never conditional on their income, gender, ability or circumstance.", hi: "ऐसा समाज जहाँ व्यक्ति की गरिमा उसकी आय, लिंग, क्षमता या परिस्थिति पर निर्भर न हो।" })}
                </h3>
                <p className="mt-4 text-[0.86rem] leading-7 text-muted">
                  {pick({
                    en: "We envisage trust built not on slogans but on consistent, lawful and compassionate action. Local needs should be met locally, support should preserve privacy, and every rupee or material entrusted to the Trust should be handled responsibly.",
                    hi: "हमारी कल्पना ऐसे विश्वास की है जो नारों पर नहीं, निरंतर, विधिसम्मत और करुणापूर्ण कार्य पर बने। स्थानीय आवश्यकताएँ स्थानीय स्तर पर पूरी हों, सहायता गोपनीयता बनाए रखे, और ट्रस्ट को सौंपा गया प्रत्येक रुपया या सामग्री जिम्मेदारी से संभाली जाए।",
                  })}
                </p>
                <div className="mt-7 border-t border-line pt-5">
                  <p className="font-hi text-lg text-maroon">॥ सेवा परमो धर्मः ॥</p>
                  <p className="mt-1 text-[10px] text-muted">{pick({ en: "Serving others is the highest duty.", hi: "सेवा सबसे बड़ा धर्म है।" })}</p>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-pad bg-ivory">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-4">
              <p className="eyebrow">{pick({ en: "What guides us", hi: "हमारा मार्गदर्शन" })}</p>
              <h2 className="display mt-4 text-[2.2rem] text-navy sm:text-[2.7rem]">{pick({ en: "Values that stay visible in every decision.", hi: "मूल्य जो हर निर्णय में दिखाई दें।" })}</h2>
              <p className="mt-5 text-[0.9rem] leading-7 text-muted">
                {pick({
                  en: "A value written on a wall has little meaning. These four principles are intended as working standards for how the Trust listens, spends, partners and communicates.",
                  hi: "दीवार पर लिखा मूल्य स्वयं में अर्थहीन है। ये चार सिद्धांत ट्रस्ट के सुनने, खर्च करने, साझेदारी करने और संवाद करने के कार्य-मानदंड हैं।",
                })}
              </p>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-8">
              <div className="grid gap-px border border-line bg-line sm:grid-cols-2">
                {trustValues.map((value) => (
                  <div key={value.title.en} className="bg-white p-6">
                    <ServiceIcon name={value.icon} size={21} className="text-gold-dark" />
                    <h3 className="mt-4 font-display text-xl text-navy">{pick(value.title)}</h3>
                    <p className="mt-2 text-[0.82rem] leading-6 text-muted">{pick(value.text)}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {missionPillars.map((pillar, index) => (
              <Reveal key={pillar.title.en} delay={index * 0.04}>
                <div className="flex h-full items-start gap-3 border border-line bg-paper p-4">
                  <span className="font-display text-[11px] text-gold-dark">0{index + 1}</span>
                  <div>
                    <h3 className="text-[12px] font-semibold text-navy">{pick(pillar.title)}</h3>
                    <p className="mt-1 line-clamp-2 text-[10px] leading-5 text-muted">{pick(pillar.text)}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-paper">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow">{pick({ en: "Registered office", hi: "पंजीकृत कार्यालय" })}</p>
            <h2 className="display mt-4 text-[2.1rem] text-navy sm:text-[2.6rem]">{pick({ en: "Rooted in Ayodhya. Committed to India.", hi: "अयोध्या में जड़ें, भारत के लिए संकल्प।" })}</h2>
            <p className="mt-5 text-[0.9rem] leading-7 text-muted">
              {pick({
                en: "The Trust's stated geographic scope is the entire country. Its registered office, as provided in the deed materials, is listed here. This address is presented for official correspondence and should not be understood as a personal residential address.",
                hi: "ट्रस्ट का घोषित भौगोलिक क्षेत्र सम्पूर्ण देश है। डीड सामग्री में दिया गया इसका पंजीकृत कार्यालय यहाँ दिया गया है। यह पता आधिकारिक पत्राचार के लिए है और इसे किसी व्यक्तिगत आवासीय पते के रूप में नहीं समझा जाना चाहिए।",
              })}
            </p>
            <div className="mt-6 flex gap-4 border border-line bg-white p-5">
              <MapPin size={20} className="mt-0.5 shrink-0 text-maroon" strokeWidth={1.6} aria-hidden="true" />
              <address className="not-italic">
                <p className="text-[10px] font-bold uppercase tracking-[0.13em] text-gold-dark">{t("registeredOffice")}</p>
                <p className="mt-2 font-hi text-[0.95rem] leading-7 text-navy">{t("registeredAddress")}</p>
              </address>
            </div>
            <div className="mt-4">
              <InlineNotice>
                {pick({
                  en: "Direct telephone and email details have not been verified or supplied. Please use the enquiry form until official contact details are published.",
                  hi: "सीधे टेलीफोन और ईमेल विवरण सत्यापित या प्रदान नहीं किए गए हैं। आधिकारिक संपर्क जानकारी प्रकाशित होने तक पूछताछ फॉर्म का उपयोग करें।",
                })}
              </InlineNotice>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="border border-line bg-white">
              <div className="flex items-center justify-between border-b border-line px-6 py-5">
                <div>
                  <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-gold-dark">{pick({ en: "The deed's seven areas", hi: "डीड के सात क्षेत्र" })}</p>
                  <h3 className="mt-1 font-display text-2xl text-navy">{pick({ en: "One trust, seven commitments.", hi: "एक न्यास, सात प्रतिबद्धताएँ।" })}</h3>
                </div>
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 font-display text-lg text-gold-dark">07</span>
              </div>
              <ol className="divide-y divide-line">
                {services.map((service) => (
                  <li key={service.slug}>
                    <Link to={`/our-work/${service.slug}`} className="group flex items-center gap-4 px-5 py-3.5 transition hover:bg-ivory/60 sm:px-6">
                      <span className="font-display text-[11px] text-gold-dark">{service.number}</span>
                      <span className="flex-1 text-[0.83rem] font-medium leading-5 text-navy group-hover:text-maroon">{pick(service.title)}</span>
                      <ArrowRight size={14} className="shrink-0 text-gold-dark transition group-hover:translate-x-1" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-navy py-16 text-ivory">
        <div className="container-page grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="font-hi text-xl text-gold-soft">॥ सेवा परमो धर्मः ॥</p>
            <h2 className="display mt-2 text-[2rem] text-ivory sm:text-[2.5rem]">{pick({ en: "Learn where service can begin for you.", hi: "जानें आपकी सेवा कहाँ से शुरू हो सकती है।" })}</h2>
            <p className="mt-3 max-w-xl text-[0.85rem] leading-6 text-ivory/55">
              {pick({
                en: "Explore the seven service areas, offer your time as a volunteer, or ask a question through the enquiry form.",
                hi: "सातों सेवा क्षेत्र देखें, स्वयंसेवक के रूप में अपना समय दें, या पूछताछ फॉर्म के माध्यम से प्रश्न पूछें।",
              })}
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
            <Action to="/volunteer" variant="gold">{t("volunteerShort")}</Action>
            <Action to="/contact" variant="light">{t("contactUs")}</Action>
          </div>
        </div>
      </section>
    </>
  );
}
