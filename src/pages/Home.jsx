import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Keyboard, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Building2,
  CalendarDays,
  Camera,
  ChevronDown,
  FileCheck2,
  Heart,
  HeartHandshake,
  Landmark,
  MapPin,
  Quote,
  ReceiptText,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { useLang } from "../lib/i18n";
import { services } from "../data/services";
import { geoRegions, rolloutPhases } from "../data/geoExpansion";
import {
  campaigns,
  faqs,
  featuredInitiatives,
  galleryItems,
  impactFacts,
  missionPillars,
  trustValues,
} from "../data/site";
import { Action, InlineNotice, Ornament, SampleBadge, SectionHeading } from "../components/ui";
import { Reveal } from "../components/Reveal";
import { BrandSeal } from "../components/Brand";
import ServiceIcon from "../components/ServiceIcon";
import CampaignCard from "../components/CampaignCard";
import CharterExplorer from "../components/CharterExplorer";
import { seoCopy, useSeo } from "../lib/useSeo";

const helpCards = [
  {
    number: "01",
    icon: Heart,
    title: { en: "Give with care", hi: "समझदारी से सहयोग दें" },
    text: {
      en: "Your contribution can help a shared meal, a school kit, medicine support or a family in need. Verified payment details will be published before live giving begins.",
      hi: "आपका सहयोग एक साझा भोजन, स्कूल किट, दवा सहायता या जरूरतमंद परिवार की मदद कर सकता है। लाइव दान शुरू होने से पहले सत्यापित भुगतान विवरण प्रकाशित किए जाएँगे।",
    },
    cta: { en: "Explore giving", hi: "दान विकल्प देखें" },
    to: "/donate",
  },
  {
    number: "02",
    icon: Users,
    title: { en: "Give your time", hi: "अपना समय दें" },
    text: {
      en: "Teachers, doctors, students, organisers and compassionate people can offer skills, time or local knowledge. Every serious offer begins with a conversation.",
      hi: "शिक्षक, चिकित्सक, विद्यार्थी, आयोजक और संवेदनशील लोग अपना कौशल, समय या स्थानीय जानकारी दे सकते हैं। हर गंभीर सहयोग की शुरुआत संवाद से होती है।",
    },
    cta: { en: "Join as a volunteer", hi: "स्वयंसेवक बनें" },
    to: "/volunteer",
  },
  {
    number: "03",
    icon: HeartHandshake,
    title: { en: "Build with us", hi: "हमारे साथ बनाएँ" },
    text: {
      en: "Institutions, local organisations and responsible businesses can help shape a programme, contribute materials or support a specific service area.",
      hi: "संस्थान, स्थानीय संगठन और जिम्मेदार व्यवसाय कार्यक्रम को आकार देने, सामग्री देने या किसी विशेष सेवा क्षेत्र के सहयोग में भाग ले सकते हैं।",
    },
    cta: { en: "Talk to the Trust", hi: "ट्रस्ट से संपर्क करें" },
    to: "/contact",
  },
];

export default function Home() {
  useSeo({
    ...seoCopy.home,
    faqs: faqs.slice(0, 4),
  });
  const { t, pick, lang } = useLang();
  const heroRef = useRef(null);
  const swiperRef = useRef(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return undefined;
    const context = gsap.context(() => {
      gsap.from("[data-hero-reveal]", {
        opacity: 0,
        y: 26,
        duration: 0.95,
        stagger: 0.1,
        ease: "power3.out",
        delay: 0.12,
      });
      gsap.from("[data-hero-media]", {
        opacity: 0,
        scale: 1.035,
        duration: 1.35,
        ease: "power2.out",
      });
    }, heroRef);
    return () => context.revert();
  }, []);

  const heroH1 = lang === "hi" ? "मानव सेवा ही हमारा सबसे बड़ा धर्म है।" : "Serving Humanity Is Our Greatest Duty.";
  const heroAlt = lang === "hi" ? "Serving Humanity Is Our Greatest Duty." : "मानव सेवा ही हमारा सबसे बड़ा धर्म है।";

  return (
    <>
      <section ref={heroRef} className="relative isolate overflow-hidden bg-navy-deep">
        <img
          data-hero-media
          src="/assets/images/hero/hero-main.jpg"
          alt="Illustrative photograph of Indian volunteers supporting a family with respect and warmth"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-[0.62]"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-deep via-navy-deep/92 to-navy/30" aria-hidden="true" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/80 via-transparent to-navy-deep/25" aria-hidden="true" />
        <div className="grain pointer-events-none absolute inset-0 opacity-10" aria-hidden="true" />

        <div className="container-page relative z-10 pb-24 pt-14 sm:pt-16 lg:pb-28 lg:pt-20">
          <div className="grid min-h-[540px] items-center gap-12 lg:grid-cols-[1fr_330px] xl:grid-cols-[1fr_380px]">
            <div className="max-w-[770px]">
              <div data-hero-reveal className="inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 border border-ivory/20 bg-navy-deep/35 px-3 py-2">
                <span className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
                  <span className="text-[8px] font-bold uppercase tracking-[0.1em] text-gold-soft sm:text-[9px] sm:tracking-[0.16em]">{t("trustType")}</span>
                </span>
                <span className="hidden h-3 w-px bg-ivory/20 sm:block" aria-hidden="true" />
                <span className="text-[8px] font-bold uppercase tracking-[0.1em] text-ivory/55 sm:text-[9px] sm:tracking-[0.14em]">{t("est")}</span>
              </div>

              <p data-hero-reveal className="mt-7 flex items-center gap-3 font-hi text-[13px] tracking-wide text-gold-soft">
                <span className="h-px w-8 bg-gold/60" aria-hidden="true" />
                ॥ सेवा परमो धर्मः ॥
              </p>

              <h1 data-hero-reveal className="mt-4 text-balance text-ivory">
                <span className={`block font-display leading-[1.06] tracking-[-0.025em] ${lang === "hi" ? "text-[2.6rem] sm:text-[3.4rem] lg:text-[4.2rem]" : "text-[2.8rem] sm:text-[3.8rem] lg:text-[4.65rem]"}`}>
                  {heroH1}
                </span>
                <span className={`mt-4 block ${lang === "hi" ? "font-display text-base sm:text-lg" : "font-hi text-lg sm:text-xl"} font-normal leading-7 text-gold-soft/90`}>
                  {heroAlt}
                </span>
              </h1>

              <p data-hero-reveal data-aeo-summary className="mt-6 max-w-xl text-[0.94rem] leading-7 text-ivory/70">
                {pick({
                  en: "Maa Shiva Sewa Sansthan Trust is committed to bringing hope, dignity and support to people in need through meaningful social initiatives across India.",
                  hi: "माँ शिवा सेवा संस्थान ट्रस्ट सम्पूर्ण भारत में सार्थक सामाजिक पहलों के माध्यम से जरूरतमंद लोगों तक आशा, गरिमा और सहयोग पहुँचाने के लिए प्रतिबद्ध है।",
                })}
              </p>

              <div data-hero-reveal className="mt-8 flex flex-wrap gap-3">
                <Action to="/our-work" variant="gold">
                  {t("exploreOurWork")}
                </Action>
                <Action to="/donate" variant="light">
                  {t("supportMission")}
                </Action>
              </div>

              <div data-hero-reveal className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-ivory/15 pt-5 text-[10px] font-medium text-ivory/55">
                <span className="inline-flex items-center gap-2">
                  <ShieldCheck size={13} className="text-gold" aria-hidden="true" /> {t("trustType")}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Landmark size={13} className="text-gold" aria-hidden="true" /> {t("est")}
                </span>
                <span className="inline-flex items-center gap-2">
                  <MapPin size={13} className="text-gold" aria-hidden="true" /> {t("countryScope")}
                </span>
              </div>
            </div>

            <div data-hero-reveal className="relative hidden flex-col items-center lg:flex">
              <div className="relative w-full max-w-[318px]">
                <div className="animate-seal absolute -inset-3 rounded-full border border-dashed border-gold/40" aria-hidden="true" />
                <div className="absolute -inset-7 rounded-full border border-gold/15" aria-hidden="true" />
                <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-full border border-gold/55 bg-ivory p-5 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.6)]">
                  <BrandSeal className="h-full w-full" />
                </div>
              </div>
              <div className="relative z-10 -mt-1 w-full max-w-[270px] border border-gold/45 bg-navy-deep px-5 py-3 text-center">
                <p className="text-[8px] font-bold uppercase tracking-[0.18em] text-ivory/55">{pick({ en: "Established 2026", hi: "स्थापना वर्ष 2026" })}</p>
                <p className="mt-1 font-display text-[12px] tracking-[0.18em] text-gold-soft">{pick({ en: "AYODHYA · INDIA", hi: "अयोध्या · भारत" })}</p>
              </div>
            </div>
          </div>
        </div>

        <a
          href="#introduction"
          className="absolute bottom-6 left-6 z-10 hidden items-center gap-2 text-[8px] font-bold uppercase tracking-[0.2em] text-ivory/45 transition hover:text-gold lg:flex"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-ivory/20">
            <ChevronDown size={13} aria-hidden="true" />
          </span>
          {pick({ en: "Explore", hi: "और देखें" })}
        </a>
      </section>

      <div className="container-page relative z-20 -mt-10">
        <Reveal>
          <dl className="grid grid-cols-2 divide-line border border-line bg-white shadow-[0_22px_50px_-34px_rgba(11,29,77,0.38)] sm:grid-cols-4 sm:divide-x">
            {impactFacts.map((fact) => (
              <div key={fact.value} className="border-line px-5 py-5 first:border-l-0 sm:border-b-0 sm:px-6 sm:py-6 [&:nth-child(-n+2)]:border-b sm:[&:nth-child(-n+2)]:border-b-0">
                <dt className="sr-only">{pick(fact.label)}</dt>
                <dd>
                  <span className={`font-display text-[1.7rem] leading-none text-navy sm:text-[2rem] ${fact.value === "INDIA" ? "tracking-[0.1em]" : ""}`}>
                    {fact.value}
                  </span>
                  <span className="mt-1.5 block text-[9px] font-semibold uppercase leading-4 tracking-[0.08em] text-muted">
                    {pick(fact.label)}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>

      <section id="introduction" className="section-pad scroll-mt-24 bg-paper">
        <div className="container-page grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <div className="relative">
              <div className="absolute -left-3 -top-3 hidden h-full w-full border border-gold/50 sm:block" aria-hidden="true" />
              <div className="relative overflow-hidden border border-line bg-white p-2">
                <img
                  src="/assets/images/services/food-distribution.jpg"
                  alt="Illustrative photograph of volunteers serving a community meal with respect"
                  width="800"
                  height="980"
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-7 -right-1 w-[62%] border-4 border-paper shadow-xl sm:-right-7">
                <img
                  src="/assets/images/activities/volunteers-team.jpg"
                  alt="Illustrative photograph of volunteers organising essential supplies together"
                  width="520"
                  height="360"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <div className="absolute -left-2 bottom-8 flex h-20 w-20 flex-col items-center justify-center border border-gold/50 bg-navy-deep text-center sm:-left-5 sm:h-24 sm:w-24">
                <span className="font-hi text-[10px] text-gold-soft">स्थापना</span>
                <span className="mt-0.5 font-display text-xl leading-none text-ivory sm:text-2xl">2026</span>
                <span className="mt-1 text-[7px] uppercase tracking-[0.16em] text-ivory/45">{pick({ en: "India", hi: "भारत" })}</span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7 lg:pl-4">
            <p className="eyebrow">{pick({ en: "Our identity", hi: "हमारी पहचान" })}</p>
            <div className="mt-4 flex items-start gap-4">
              <div className="hidden h-12 w-px bg-gold sm:block" aria-hidden="true" />
              <div>
                <h2 className="display text-balance text-[2.25rem] text-navy sm:text-[2.8rem] lg:text-[3.2rem]">सेवा परमो धर्मः</h2>
                <p className="mt-2 font-display text-xl text-maroon sm:text-2xl">Serving is the highest duty.</p>
              </div>
            </div>
            <p className="mt-6 text-[0.92rem] leading-7 text-muted">
              {pick({
                en: "Maa Shiva Sewa Sansthan Trust is a public charitable and non-profit trust established in 2026. Its purpose is rooted in humanity, social welfare, public service, education and healthcare — especially for underprivileged families, children, women, elderly people and those facing difficult circumstances.",
                hi: "माँ शिवा सेवा संस्थान ट्रस्ट वर्ष 2026 में स्थापित एक सार्वजनिक धर्मार्थ एवं गैर-लाभकारी ट्रस्ट है। इसका उद्देश्य मानवता, सामाजिक कल्याण, जनसेवा, शिक्षा और स्वास्थ्य सेवा में निहित है — विशेष रूप से वंचित परिवारों, बच्चों, महिलाओं, वृद्धजनों और कठिन परिस्थितियों का सामना करने वाले लोगों के लिए।",
              })}
            </p>
            <p className="mt-4 text-[0.92rem] leading-7 text-muted">
              {pick({
                en: "The Trust's stated geographic scope is the entire country. Its seven service areas translate a simple belief into practical work: that every person deserves to be met with dignity, and that service must be carried out with honesty, sensitivity and responsible stewardship.",
                hi: "ट्रस्ट का घोषित भौगोलिक क्षेत्र सम्पूर्ण देश है। इसके सात सेवा क्षेत्र एक सरल विश्वास को व्यावहारिक कार्य में बदलते हैं: प्रत्येक व्यक्ति गरिमा के साथ सहयोग का अधिकारी है, और सेवा ईमानदारी, संवेदनशीलता तथा जिम्मेदार संचालन के साथ की जानी चाहिए।",
              })}
            </p>
            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {[
                { en: "Entire India — stated scope", hi: "सम्पूर्ण भारत — घोषित क्षेत्र" },
                { en: "Seven service areas", hi: "सात सेवा क्षेत्र" },
                { en: "Public charitable trust", hi: "सार्वजनिक धर्मार्थ न्यास" },
                { en: "Founded in 2026", hi: "स्थापना वर्ष 2026" },
              ].map((item) => (
                <div key={item.en} className="flex items-center gap-2.5 border-l border-gold/50 pl-3 text-[11px] font-medium text-navy">
                  <span className="h-1 w-1 rounded-full bg-gold" aria-hidden="true" />
                  {pick(item)}
                </div>
              ))}
            </div>
            <div className="mt-8">
              <Action to="/about" variant="outline">
                {t("readMore")}
              </Action>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-pad relative overflow-hidden bg-ivory">
        <div className="pointer-events-none absolute right-0 top-0 h-full w-1/3 opacity-[0.04]" aria-hidden="true">
          <img src="/assets/brand/logo.png" alt="" className="h-full w-full object-contain object-right" />
        </div>
        <div className="container-page relative">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow={pick({ en: "The work that guides us", hi: "हमारे कार्य का मार्ग" })}
              title={pick({ en: "A mission expressed through service.", hi: "सेवा के माध्यम से व्यक्त मिशन।" })}
              intro={pick({
                en: "The Trust's objects are commitments — to reach people with practical help, to protect dignity in every interaction and to build a culture of responsible giving.",
                hi: "ट्रस्ट के उद्देश्य प्रतिबद्धताएँ हैं — लोगों तक व्यावहारिक सहायता पहुँचाना, प्रत्येक संवाद में गरिमा की रक्षा करना और जिम्मेदार दान की संस्कृति बनाना।",
              })}
            />
            <div className="hidden shrink-0 items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-gold-dark lg:flex">
              <Sparkles size={14} aria-hidden="true" /> {pick({ en: "Rooted in Indian values", hi: "भारतीय मूल्यों में निहित" })}
            </div>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {missionPillars.map((pillar, index) => (
              <Reveal key={pillar.title.en} delay={index * 0.06}>
                <article className="group h-full border border-line bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-gold/70 hover:shadow-[0_20px_50px_-38px_rgba(11,29,77,0.5)] lg:p-7">
                  <div className="flex items-start justify-between">
                    <span className="flex h-12 w-12 items-center justify-center border border-gold/30 bg-ivory text-gold-dark transition group-hover:bg-gold group-hover:text-navy">
                      <ServiceIcon name={pillar.icon} />
                    </span>
                    <span className="font-display text-lg text-line">0{index + 1}</span>
                  </div>
                  <h3 className="mt-6 font-display text-[1.45rem] leading-6 text-navy">{pick(pillar.title)}</h3>
                  <p className="mt-3 text-[0.81rem] leading-6 text-muted">{pick(pillar.text)}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-paper">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-7 md:flex-row md:items-end">
            <SectionHeading
              eyebrow={pick({ en: "Seven pathways of service", hi: "सेवा के सात मार्ग" })}
              title={pick({ en: "Our work, shaped around human need.", hi: "मानवीय आवश्यकता के अनुसार हमारा कार्य।" })}
              intro={pick({
                en: "Each service area is defined in the Trust Deed. Together, the seven areas set out thirty specific objectives — all available to explore in English and Hindi.",
                hi: "प्रत्येक सेवा क्षेत्र ट्रस्ट डीड में परिभाषित है। सातों क्षेत्र मिलकर तीस विशिष्ट उद्देश्य निर्धारित करते हैं — सभी अंग्रेज़ी और हिन्दी में उपलब्ध हैं।",
              })}
            />
            <Action to="/our-work" variant="outline" className="shrink-0 self-start md:self-auto">
              {t("allAreas")}
            </Action>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <Reveal key={service.slug} delay={index * 0.04} className={index === 0 ? "md:col-span-2" : ""}>
                <article className={`group relative flex h-full flex-col overflow-hidden border border-line bg-white transition duration-300 hover:-translate-y-1 hover:border-gold/60 hover:shadow-[0_24px_55px_-42px_rgba(11,29,77,0.55)] ${index === 0 ? "md:flex-row" : ""}`}>
                  <Link
                    to={`/our-work/${service.slug}`}
                    className={`relative block overflow-hidden bg-navy/5 ${index === 0 ? "md:w-[47%] md:shrink-0" : ""}`}
                    aria-label={pick(service.title)}
                  >
                    <img
                      src={service.image}
                      alt={service.imageAlt}
                      loading="lazy"
                      width="720"
                      height="470"
                      className={`w-full object-cover transition duration-700 group-hover:scale-[1.035] ${index === 0 ? "aspect-[16/10] h-full md:aspect-auto md:min-h-[315px]" : "aspect-[16/10]"}`}
                    />
                    <span className="absolute left-3 top-3 border border-gold/40 bg-ivory/95 px-2 py-1 text-[9px] font-bold uppercase tracking-[0.12em] text-navy">
                      {pick({ en: "Illustrative", hi: "उदाहरणात्मक" })}
                    </span>
                  </Link>
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <div className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.16em] text-gold-dark">
                      <span>{service.number}</span>
                      <span className="h-px w-5 bg-gold/50" aria-hidden="true" />
                      <span className="normal-case tracking-normal text-muted">{pick({ en: "Service area", hi: "सेवा क्षेत्र" })}</span>
                    </div>
                    <h3 className="mt-3 font-display text-[1.5rem] leading-[1.15] text-navy">
                      <Link to={`/our-work/${service.slug}`} className="transition hover:text-maroon">
                        {pick(service.title)}
                      </Link>
                    </h3>
                    <p className="mt-2.5 line-clamp-3 text-[0.81rem] leading-6 text-muted">{pick(service.short)}</p>
                    <div className="mt-auto flex items-center justify-between gap-3 pt-5">
                      <Link to={`/our-work/${service.slug}`} className="link-arrow">
                        {t("learnMore")} <ArrowRight size={13} aria-hidden="true" />
                      </Link>
                      <span className="flex h-7 w-7 items-center justify-center border border-line text-gold-dark transition group-hover:border-gold group-hover:bg-gold group-hover:text-navy">
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
            <Reveal delay={0.2}>
              <Link
                to="/our-work"
                className="group relative flex h-full min-h-[260px] flex-col justify-between overflow-hidden border border-navy bg-navy p-6 text-ivory transition hover:bg-navy-soft"
              >
                <div className="grain absolute inset-0 opacity-10" aria-hidden="true" />
                <div className="relative flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center border border-gold/40 text-gold">
                    <HeartHandshake size={22} strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <ArrowUpRight size={20} className="text-gold transition group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden="true" />
                </div>
                <div className="relative mt-8">
                  <p className="font-hi text-lg text-gold-soft">॥ सेवा परमो धर्मः ॥</p>
                  <p className="mt-2 font-display text-2xl leading-tight text-ivory">{pick({ en: "Seven areas. Thirty objectives. One shared duty.", hi: "सात क्षेत्र। तीस उद्देश्य। एक साझा कर्तव्य।" })}</p>
                  <p className="mt-2 text-[10px] uppercase tracking-[0.12em] text-ivory/50">{pick({ en: "Read the complete service overview", hi: "पूरा सेवा विवरण पढ़ें" })}</p>
                </div>
              </Link>
            </Reveal>
          </div>

          <div className="mt-14">
            <CharterExplorer />
          </div>
        </div>
      </section>

      <section className="section-pad bg-ivory">
        <div className="container-page">
          <SectionHeading
            eyebrow={pick({ en: "Featured social initiatives", hi: "प्रमुख सामाजिक पहलें" })}
            title={pick({ en: "In service, the smallest detail is a matter of dignity.", hi: "सेवा में छोटी-से-छोटी बात गरिमा का विषय है।" })}
            intro={pick({
              en: "These selections reflect the Trust's stated intentions. They are not claims of completed activities, beneficiary numbers or impact. Each initiative will be delivered only with proper approvals, records and respect for the people involved.",
              hi: "ये चयन ट्रस्ट के घोषित इरादों को दर्शाते हैं। ये पूर्ण गतिविधियों, लाभार्थी संख्या या प्रभाव के दावे नहीं हैं। प्रत्येक पहल उचित अनुमतियों, अभिलेखों और संबंधित लोगों के सम्मान के साथ ही क्रियान्वित की जाएगी।",
            })}
          />
          <Reveal className="mt-10">
            <article className="grid overflow-hidden border border-line bg-white lg:grid-cols-12">
              <div className="relative lg:col-span-7">
                <img
                  src={featuredInitiatives[0].image}
                  alt={featuredInitiatives[0].imageAlt}
                  loading="lazy"
                  width="1100"
                  height="760"
                  className="h-full min-h-[300px] w-full object-cover lg:min-h-[470px]"
                />
                <div className="absolute left-4 top-4 flex items-center gap-2 border border-gold/45 bg-ivory/95 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.12em] text-navy">
                  <FlameIcon /> {pick({ en: "Illustrative · Dignity in farewell", hi: "उदाहरणात्मक · विदाई में गरिमा" })}
                </div>
              </div>
              <div className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-5 lg:p-11">
                <p className="eyebrow !text-maroon">{pick(featuredInitiatives[0].kicker)}</p>
                <h3 className="mt-4 font-display text-[1.8rem] leading-[1.12] text-navy sm:text-[2.15rem]">{pick(featuredInitiatives[0].title)}</h3>
                <p className="mt-4 text-[0.84rem] leading-7 text-muted">{pick(featuredInitiatives[0].text)}</p>
                <div className="mt-6">
                  <Action to={`/our-work/${featuredInitiatives[0].slug}`} variant="navy">
                    {pick(featuredInitiatives[0].cta)}
                  </Action>
                </div>
                <p className="mt-5 border-t border-line pt-4 text-[9px] leading-4 text-muted">
                  {pick({
                    en: "Subject to applicable legal procedure and necessary administrative permissions.",
                    hi: "लागू कानूनी प्रक्रिया और आवश्यक प्रशासनिक अनुमतियों के अधीन।",
                  })}
                </p>
              </div>
            </article>
          </Reveal>

          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featuredInitiatives.slice(1).map((item, index) => (
              <Reveal key={item.title.en} delay={index * 0.05}>
                <Link
                  to={`/our-work/${item.slug}`}
                  className="group flex h-full flex-col overflow-hidden border border-line bg-white transition duration-300 hover:-translate-y-1 hover:border-gold/60"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      loading="lazy"
                      width="720"
                      height="420"
                      className="aspect-[16/9] w-full object-cover transition duration-700 group-hover:scale-[1.04]"
                    />
                    <span className="absolute bottom-0 left-0 bg-navy-deep/90 px-3 py-1.5 text-[8px] font-bold uppercase tracking-[0.12em] text-gold-soft">
                      {pick(item.kicker)}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-display text-[1.35rem] leading-tight text-navy transition group-hover:text-maroon">{pick(item.title)}</h3>
                    <p className="mt-2 line-clamp-3 text-[0.79rem] leading-6 text-muted">{pick(item.text)}</p>
                    <span className="link-arrow mt-auto pt-4">
                      {pick(item.cta)} <ArrowRight size={12} aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
            <Reveal delay={0.18}>
              <div className="relative flex h-full min-h-[280px] flex-col justify-between overflow-hidden border border-gold/40 bg-navy p-6 text-ivory">
                <div className="grain absolute inset-0 opacity-10" aria-hidden="true" />
                <Quote size={28} className="relative text-gold/60" strokeWidth={1.2} aria-hidden="true" />
                <div className="relative">
                  <p className="font-hi text-[1.55rem] leading-[1.6] text-gold-soft">“सेवा परमो धर्मः”</p>
                  <p className="mt-3 text-[0.8rem] leading-6 text-ivory/60">
                    {pick({ en: "In every initiative, the guiding question is simple: does this preserve the dignity of the person we are serving?", hi: "हर पहल में मार्गदर्शक प्रश्न सरल है: क्या यह उस व्यक्ति की गरिमा की रक्षा करता है जिसकी हम सेवा कर रहे हैं?" })}
                  </p>
                  <Link to="/about" className="mt-5 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.14em] text-gold transition hover:text-ivory">
                    {t("readMore")} <ArrowRight size={13} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="mt-6">
            <InlineNotice>
              {pick({
                en: "Illustrative photographs are used for design context only. No initiative above is presented as completed and no beneficiary count, partnership or outcome is claimed.",
                hi: "उदाहरणात्मक तस्वीरें केवल डिज़ाइन संदर्भ के लिए हैं। ऊपर दी गई कोई पहल पूर्ण के रूप में प्रस्तुत नहीं की गई है और किसी लाभार्थी संख्या, साझेदारी या परिणाम का दावा नहीं किया गया है।",
              })}
            </InlineNotice>
          </div>
        </div>
      </section>

      <section className="section-pad bg-paper">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow={pick({ en: "Activities & campaigns", hi: "गतिविधियाँ एवं अभियान" })}
              title={pick({ en: "Where intention meets preparation.", hi: "जहाँ संकल्प तैयारी से मिलता है।" })}
              intro={pick({
                en: "A look at proposed activities in the Trust's service areas. Each card is a clearly labelled planning preview until dates, permissions and arrangements are confirmed.",
                hi: "ट्रस्ट के सेवा क्षेत्रों में प्रस्तावित गतिविधियों की झलक। तिथियाँ, अनुमतियाँ और व्यवस्था पुष्ट होने तक प्रत्येक कार्ड स्पष्ट रूप से चिह्नित नियोजन पूर्वावलोकन है।",
              })}
            />
            <div className="flex items-center gap-2 self-start sm:self-auto">
              <button
                type="button"
                onClick={() => swiperRef.current?.slidePrev()}
                aria-label="Previous campaign"
                className="flex h-10 w-10 items-center justify-center border border-line bg-white text-navy transition hover:border-gold hover:bg-gold hover:text-navy"
              >
                <ArrowLeft size={16} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => swiperRef.current?.slideNext()}
                aria-label="Next campaign"
                className="flex h-10 w-10 items-center justify-center border border-line bg-white text-navy transition hover:border-gold hover:bg-gold hover:text-navy"
              >
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="mt-8">
            <Reveal>
              <Swiper
                modules={[A11y, Keyboard, Pagination]}
                onSwiper={(instance) => {
                  swiperRef.current = instance;
                }}
                spaceBetween={16}
                slidesPerView={1}
                breakpoints={{ 640: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}
                pagination={{ clickable: true }}
                keyboard={{ enabled: true }}
                a11y={{ prevSlideMessage: "Previous campaign", nextSlideMessage: "Next campaign" }}
                className="!pb-2"
              >
                {campaigns.map((campaign) => (
                  <SwiperSlide key={campaign.slug} className="h-auto">
                    <CampaignCard campaign={campaign} className="h-full" />
                  </SwiperSlide>
                ))}
              </Swiper>
            </Reveal>
            <div className="mt-6 flex flex-col justify-between gap-3 border-t border-line pt-5 sm:flex-row sm:items-center">
              <div className="flex flex-wrap items-center gap-2">
                <SampleBadge>{pick({ en: "Planning previews only", hi: "केवल नियोजन पूर्वावलोकन" })}</SampleBadge>
                <span className="text-[10px] text-muted">{pick({ en: "Not completed activities", hi: "पूर्ण गतिविधियाँ नहीं" })}</span>
              </div>
              <Action to="/activities" variant="outline" className="!min-h-[40px] self-start !py-2">
                {t("viewAllActivities")}
              </Action>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad relative overflow-hidden bg-ivory">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" aria-hidden="true" />
        <div className="container-page">
          <SectionHeading
            align="center"
            eyebrow={pick({ en: "How you can help", hi: "आप कैसे सहयोग कर सकते हैं" })}
            title={pick({ en: "There is a place for every genuine intention.", hi: "हर सच्चे संकल्प के लिए स्थान है।" })}
            intro={pick({
              en: "Service does not always begin with money. It can begin with a skill, an hour, a listening ear or a thoughtful partnership.",
              hi: "सेवा हमेशा धन से शुरू नहीं होती। यह किसी कौशल, एक घंटे, ध्यान से सुनने या विचारपूर्ण साझेदारी से शुरू हो सकती है।",
            })}
            className="mb-12"
          />
          <div className="grid gap-4 md:grid-cols-3">
            {helpCards.map((card, index) => {
              const Icon = card.icon;
              const styles =
                index === 0
                  ? "bg-navy text-ivory border-navy"
                  : index === 1
                    ? "bg-maroon text-ivory border-maroon"
                    : "bg-[#e8cf86] text-navy border-[#d8bb68]";
              const light = index < 2;
              return (
                <Reveal key={card.number} delay={index * 0.08}>
                  <article className={`group relative flex h-full min-h-[350px] flex-col justify-between overflow-hidden border p-7 transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-8 ${styles}`}>
                    <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full border border-current opacity-[0.12]" aria-hidden="true" />
                    <div className="relative flex items-start justify-between">
                      <span className={`flex h-12 w-12 items-center justify-center border ${light ? "border-gold/40 text-gold" : "border-navy/20 text-navy"}`}>
                        <Icon size={23} strokeWidth={1.5} aria-hidden="true" />
                      </span>
                      <span className={`font-display text-2xl ${light ? "text-ivory/20" : "text-navy/20"}`}>{card.number}</span>
                    </div>
                    <div className="relative mt-12">
                      <h3 className={`font-display text-[1.8rem] leading-tight ${light ? "text-ivory" : "text-navy"}`}>{pick(card.title)}</h3>
                      <p className={`mt-3 text-[0.82rem] leading-6 ${light ? "text-ivory/65" : "text-navy/70"}`}>{pick(card.text)}</p>
                      <Link
                        to={card.to}
                        className={`mt-6 inline-flex items-center gap-2 border-b pb-1 text-[10px] font-bold uppercase tracking-[0.13em] transition group-hover:gap-3 ${
                          light ? "border-gold/50 text-gold-soft" : "border-navy/40 text-navy"
                        }`}
                      >
                        {pick(card.cta)} <ArrowRight size={13} aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-navy-deep py-20 text-ivory lg:py-24">
        <div className="grain pointer-events-none absolute inset-0 opacity-[0.08]" aria-hidden="true" />
        <div className="pointer-events-none absolute right-0 top-1/2 h-[560px] w-[560px] -translate-y-1/2 translate-x-1/3 rounded-full border border-gold/20" aria-hidden="true" />
        <div className="pointer-events-none absolute right-0 top-1/2 h-[380px] w-[380px] -translate-y-1/2 translate-x-1/3 rounded-full border border-gold/10" aria-hidden="true" />
        <div className="container-page relative grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow !text-gold-soft">{pick({ en: "Our guiding principle", hi: "हमारा मार्गदर्शक सिद्धांत" })}</p>
            <p className="mt-5 font-hi text-[2.3rem] leading-[1.45] text-gold-soft sm:text-[2.9rem]">॥ सेवा परमो धर्मः ॥</p>
            <p className="mt-3 font-display text-[1.6rem] italic text-ivory/90">Serving others is the highest duty.</p>
            <Ornament light className="mt-8 !justify-start" />
            <p className="mt-7 max-w-md text-[0.88rem] leading-7 text-ivory/60">
              {pick({
                en: "This is not a slogan to display, but a standard by which every decision is tested. Compassion without dignity can wound. Service without honesty can mislead. Growth without responsibility can divide.",
                hi: "यह प्रदर्शन के लिए कोई नारा नहीं, बल्कि हर निर्णय को परखने का मानदंड है। गरिमा के बिना करुणा चोट पहुँचा सकती है। ईमानदारी के बिना सेवा भ्रमित कर सकती है। जिम्मेदारी के बिना विकास विभाजन पैदा कर सकता है।",
              })}
            </p>
          </Reveal>
          <div className="lg:col-span-7">
            <div className="grid gap-px bg-ivory/10 sm:grid-cols-2">
              {trustValues.map((value, index) => (
                <Reveal key={value.title.en} delay={index * 0.06} className="h-full">
                  <div className="h-full bg-navy-deep p-6 transition hover:bg-navy-soft/45 sm:p-7">
                    <ServiceIcon name={value.icon} size={20} className="text-gold" />
                    <h3 className="mt-5 font-display text-[1.45rem] text-ivory">{pick(value.title)}</h3>
                    <p className="mt-2 text-[0.8rem] leading-6 text-ivory/55">{pick(value.text)}</p>
                  </div>
                </Reveal>
              ))}
            </div>
            <div className="mt-6 border border-gold/25 bg-ivory/[0.04] p-5">
              <div className="flex gap-3">
                <Building2 size={17} className="mt-0.5 shrink-0 text-gold" strokeWidth={1.6} aria-hidden="true" />
                <p className="text-[0.8rem] leading-6 text-ivory/60">
                  {pick({
                    en: "A public charitable and non-profit trust, established in 2026. The Trust's registered office is in Ayodhya, Uttar Pradesh, and its stated scope is the whole of India.",
                    hi: "वर्ष 2026 में स्थापित सार्वजनिक धर्मार्थ एवं गैर-लाभकारी ट्रस्ट। ट्रस्ट का पंजीकृत कार्यालय अयोध्या, उत्तर प्रदेश में है और घोषित क्षेत्र सम्पूर्ण भारत है।",
                  })}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad bg-paper">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow={pick({ en: "A glimpse of the work", hi: "कार्य की एक झलक" })}
              title={pick({ en: "Moments that hold a larger story.", hi: "बड़ी कहानी कहते कुछ क्षण।" })}
              intro={pick({
                en: "Photography can carry empathy across distance. The images here illustrate service themes; they are not documentary proof of Trust activities.",
                hi: "तस्वीरें सहानुभूति को दूरी के पार पहुँचा सकती हैं। यहाँ की तस्वीरें सेवा विषयों को दर्शाती हैं; ये ट्रस्ट की गतिविधियों का प्रमाण नहीं हैं।",
              })}
            />
            <Action to="/gallery" variant="outline" className="shrink-0 self-start sm:self-auto">
              {t("exploreGallery")}
            </Action>
          </div>

          <div className="mt-10 grid gap-3 md:grid-cols-12">
            {galleryItems.slice(0, 6).map((item, index) => {
              const sizing = [
                "md:col-span-5 md:row-span-2",
                "md:col-span-7",
                "md:col-span-7",
                "md:col-span-4",
                "md:col-span-4",
                "md:col-span-4",
              ][index];
              return (
                <Reveal key={item.id} delay={index * 0.04} className={sizing}>
                  <Link
                    to="/gallery"
                    className={`group relative block h-full overflow-hidden border border-line bg-navy ${
                      index === 0 ? "min-h-[340px] md:min-h-[520px]" : "min-h-[200px] md:min-h-[240px]"
                    }`}
                  >
                    <img
                      src={item.src}
                      alt={pick(item.title)}
                      loading="lazy"
                      width="900"
                      height="700"
                      className="h-full w-full object-cover opacity-90 transition duration-700 group-hover:scale-[1.04] group-hover:opacity-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/90 via-navy-deep/10 to-transparent" aria-hidden="true" />
                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 sm:p-5">
                      <div>
                        <span className="text-[8px] font-bold uppercase tracking-[0.16em] text-gold-soft">
                          {pick(galleryCategoriesLabel(item.category))}
                        </span>
                        <p className="mt-1 font-display text-lg leading-tight text-ivory sm:text-xl">{pick(item.title)}</p>
                      </div>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-ivory/30 text-ivory transition group-hover:border-gold group-hover:bg-gold group-hover:text-navy">
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
          <div className="mt-5 flex items-start gap-2 text-[9px] leading-4 text-muted">
            <Camera size={12} className="mt-0.5 shrink-0 text-gold-dark" aria-hidden="true" />
            {t("imageNote")}
          </div>
        </div>
      </section>

      <section className="section-pad border-t border-line bg-paper">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow={pick({ en: "Regional launch & scalable rollout", hi: "क्षेत्रीय शुरुआत एवं चरणबद्ध विस्तार" })}
              title={pick({ en: "Starting in Ayodhya & Faizabad. Scaling across Uttar Pradesh.", hi: "अयोध्या एवं फैजाबाद से शुरुआत। उत्तर प्रदेश में विस्तार।" })}
              intro={pick({
                en: "Anchored at our registered office in Gaddopur, Faizabad, Ayodhya (UP 224001), public outreach expands week-by-week into neighbouring Avadh and Purvanchal districts and across India.",
                hi: "गद्दोपुर, फैजाबाद, अयोध्या (उ.प्र. 224001) स्थित पंजीकृत कार्यालय से प्रारंभ होकर हमारा सेवा नेटवर्क सप्ताह-दर-सप्ताह आसपास के जनपदों और सम्पूर्ण भारत में विस्तृत हो रहा है।",
              })}
            />
            <Action to="/locations" variant="outline" className="shrink-0 self-start md:self-auto">
              {pick({ en: "Explore all regions", hi: "सभी क्षेत्र देखें" })}
            </Action>
          </div>

          <div className="mt-9 grid gap-4 lg:grid-cols-3">
            {rolloutPhases.map((phase) => (
              <div
                key={phase.id}
                className={`flex flex-col border p-6 ${
                  phase.status === "active"
                    ? "border-gold/60 bg-navy text-ivory"
                    : "border-line bg-ivory/70 text-navy"
                }`}
              >
                <span className={`text-[9px] font-bold uppercase tracking-[0.15em] ${phase.status === "active" ? "text-gold-soft" : "text-gold-dark"}`}>
                  {pick(phase.window)}
                </span>
                <h3 className={`mt-3 font-display text-[1.45rem] leading-tight ${phase.status === "active" ? "text-ivory" : "text-navy"}`}>
                  {pick(phase.title)}
                </h3>
                <p className={`mt-2.5 text-[0.8rem] leading-6 ${phase.status === "active" ? "text-ivory/70" : "text-muted"}`}>
                  {pick(phase.summary)}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {geoRegions.slice(0, 4).map((region) => (
              <Link
                key={region.slug}
                to={`/locations/${region.slug}`}
                className="group flex items-center justify-between border border-line bg-white p-4 transition hover:border-gold"
              >
                <div>
                  <p className="text-[8.5px] font-bold uppercase tracking-[0.13em] text-gold-dark">{pick(region.launchWindow)}</p>
                  <p className="mt-1 font-display text-lg text-navy group-hover:text-maroon">{pick(region.name)}</p>
                  <p className="text-[10px] text-muted">{pick(region.state)}</p>
                </div>
                <ArrowUpRight size={15} className="text-gold-dark transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-ivory">
        <div className="container-page grid items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-6">
            <SectionHeading
              eyebrow={t("transparencyTitle")}
              title={pick({ en: "Trust is not claimed. It is demonstrated.", hi: "विश्वास दावे से नहीं, प्रमाण से बनता है।" })}
              intro={pick({
                en: "A charitable trust carries a public responsibility. The Trust is committed to maintaining clear organisational information, responsible financial records and an honest presentation of what is, and is not, yet verified.",
                hi: "एक धर्मार्थ न्यास की सार्वजनिक जिम्मेदारी होती है। ट्रस्ट स्पष्ट संगठनात्मक जानकारी, जिम्मेदार वित्तीय अभिलेख और यह ईमानदारी से बताने के लिए प्रतिबद्ध है कि क्या सत्यापित है और क्या अभी नहीं।",
              })}
            />
            <ul className="mt-7 space-y-3.5">
              {[
                {
                  en: "Public charitable and non-profit identity",
                  hi: "सार्वजनिक धर्मार्थ एवं गैर-लाभकारी पहचान",
                },
                {
                  en: "Financial accountability and responsible stewardship",
                  hi: "वित्तीय जवाबदेही एवं जिम्मेदार संचालन",
                },
                {
                  en: "Intended donation records and acknowledgement practices",
                  hi: "प्रस्तावित दान अभिलेख एवं पावती प्रक्रियाएँ",
                },
                {
                  en: "Publication of documents only after verification and approval",
                  hi: "दस्तावेज़ों का प्रकाशन केवल सत्यापन और अनुमोदन के बाद",
                },
              ].map((line) => (
                <li key={line.en} className="flex items-start gap-3 text-[0.87rem] leading-6 text-navy">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-gold/50 text-gold-dark">
                    <FileCheck2 size={11} aria-hidden="true" />
                  </span>
                  {pick(line)}
                </li>
              ))}
            </ul>
            <div className="mt-7">
              <Action to="/transparency" variant="navy">
                {t("viewTransparency")}
              </Action>
            </div>
            <div className="mt-6">
              <InlineNotice variant="legal">
                {pick({
                  en: "No 80G, 12AB, FCRA, CSR-1, NGO Darpan or other registration is claimed as approved on this website. The Trust Deed will be published only once its public copy is approved for release.",
                  hi: "इस वेबसाइट पर 80G, 12AB, FCRA, CSR-1, NGO दर्पण या किसी अन्य पंजीकरण की स्वीकृति का दावा नहीं है। ट्रस्ट डीड की सार्वजनिक प्रति अनुमोदन के बाद ही प्रकाशित की जाएगी।",
                })}
              </InlineNotice>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6">
            <div className="relative h-full overflow-hidden border border-gold/30 bg-navy p-7 text-ivory sm:p-9">
              <div className="grain absolute inset-0 opacity-10" aria-hidden="true" />
              <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border border-gold/20" aria-hidden="true" />
              <div className="relative flex items-center justify-between border-b border-ivory/15 pb-5">
                <div>
                  <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-gold">{pick({ en: "Accountability at a glance", hi: "एक नज़र में जवाबदेही" })}</p>
                  <p className="mt-1 font-display text-2xl text-ivory">{pick({ en: "Public trust. Clear intent.", hi: "सार्वजनिक न्यास। स्पष्ट संकल्प।" })}</p>
                </div>
                <img src="/assets/brand/logo.png" alt="" className="h-14 w-14 object-contain" loading="lazy" />
              </div>
              <div className="relative mt-2 divide-y divide-ivory/10">
                {[
                  { icon: ShieldCheck, title: { en: "Public charitable nature", hi: "सार्वजनिक धर्मार्थ स्वरूप" }, text: { en: "A public charitable and non-profit trust, established in 2026.", hi: "वर्ष 2026 में स्थापित सार्वजनिक धर्मार्थ एवं गैर-लाभकारी न्यास।" } },
                  { icon: ReceiptText, title: { en: "Financial accountability", hi: "वित्तीय जवाबदेही" }, text: { en: "Annual reports and financial statements will be published after preparation and approval.", hi: "वार्षिक रिपोर्ट और वित्तीय विवरण तैयार व अनुमोदित होने के बाद प्रकाशित किए जाएँगे।" } },
                  { icon: Landmark, title: { en: "Governance documents", hi: "संचालन दस्तावेज़" }, text: { en: "Trust overview and finance notes are available; the approved Deed copy is pending release verification.", hi: "ट्रस्ट परिचय और वित्त नोट उपलब्ध हैं; डीड की अनुमोदित प्रति जारी होने के सत्यापन पर है।" } },
                  { icon: CalendarDays, title: { en: "No unverified claims", hi: "कोई असत्यापित दावा नहीं" }, text: { en: "The publication status of each legal document is shown clearly on the Transparency page.", hi: "प्रत्येक कानूनी दस्तावेज़ की प्रकाशन स्थिति पारदर्शिता पृष्ठ पर स्पष्ट दर्शाई गई है।" } },
                ].map((row) => {
                  const Icon = row.icon;
                  return (
                    <div key={row.title.en} className="flex gap-4 py-4">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-gold/30 text-gold">
                        <Icon size={16} strokeWidth={1.6} aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-[12px] font-semibold text-ivory">{pick(row.title)}</p>
                        <p className="mt-1 text-[10.5px] leading-5 text-ivory/50">{pick(row.text)}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="relative mt-4 flex items-center gap-2 border-t border-ivory/15 pt-4 text-[9px] text-ivory/40">
                <ReceiptText size={11} aria-hidden="true" />
                {pick({ en: "No live payment or donation record system is connected.", hi: "कोई लाइव भुगतान या दान अभिलेख प्रणाली जुड़ी नहीं है।" })}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative overflow-hidden bg-navy-deep py-20 text-center text-ivory lg:py-24">
        <div className="grain absolute inset-0 opacity-[0.08]" aria-hidden="true" />
        <div className="absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-gold to-transparent" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-40 left-1/2 h-[480px] w-[480px] -translate-x-1/2 rounded-full border border-gold/15" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-28 left-1/2 h-[340px] w-[340px] -translate-x-1/2 rounded-full border border-gold/10" aria-hidden="true" />
        <div className="container-narrow relative">
          <img
            src="/assets/brand/logo.png"
            alt=""
            className="mx-auto h-20 w-20 object-contain opacity-95"
            loading="lazy"
            aria-hidden="true"
          />
          <p className="mt-6 font-hi text-[1.6rem] leading-[1.7] text-gold-soft sm:text-[2rem]">
            आपका छोटा सा सहयोग किसी की जिंदगी में बड़ा बदलाव ला सकता है।
          </p>
          <h2 className="display mx-auto mt-3 max-w-2xl text-[2rem] text-ivory sm:text-[2.7rem]">Your small contribution can create a big change.</h2>
          <p className="mx-auto mt-5 max-w-xl text-[0.86rem] leading-6 text-ivory/55">
            {pick({
              en: "Give what you can. Offer what you know. Stand with dignity, transparency and a shared sense of duty.",
              hi: "जितना संभव हो सहयोग दें। जो जानते हैं वह साझा करें। गरिमा, पारदर्शिता और साझा कर्तव्य भाव के साथ खड़े हों।",
            })}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Action to="/donate" variant="gold">
              {t("donateNow")}
            </Action>
            <Action to="/volunteer" variant="light">
              {t("joinVolunteer")}
            </Action>
          </div>
          <p className="mt-5 text-[9px] uppercase tracking-[0.12em] text-ivory/30">
            {pick({ en: "Donation processing is not yet live · No payment is collected", hi: "दान प्रक्रिया अभी सक्रिय नहीं · कोई भुगतान नहीं लिया जा रहा" })}
          </p>
        </div>
      </section>
    </>
  );
}

function FlameIcon() {
  return <span className="h-2 w-2 rounded-full border border-gold-dark bg-gold/30" aria-hidden="true" />;
}

function galleryCategoriesLabel(category) {
  const labels = {
    social: { en: "Social Service", hi: "सामाजिक सेवा" },
    food: { en: "Food Distribution", hi: "भोजन वितरण" },
    medical: { en: "Medical Camps", hi: "चिकित्सा शिविर" },
    education: { en: "Education Support", hi: "शिक्षा सहयोग" },
    women: { en: "Women Empowerment", hi: "महिला सशक्तीकरण" },
    environment: { en: "Environmental Activities", hi: "पर्यावरणीय गतिविधियाँ" },
    animal: { en: "Animal Welfare", hi: "पशु कल्याण" },
    other: { en: "Other Initiatives", hi: "अन्य पहलें" },
  };
  return labels[category] || labels.social;
}
