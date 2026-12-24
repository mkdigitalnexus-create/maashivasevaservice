"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Landmark,
  MapPin,
  Pause,
  Play,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useLang } from "../lib/i18n";
import ServiceIcon from "./ServiceIcon";

export const heroServiceSlides = [
  {
    id: "last-rites",
    number: "01",
    featured: true,
    icon: "Flame",
    image: "/assets/images/hero/slide-01-last-rites.jpg",
    imageAlt:
      "Volunteer respectfully placing marigold flowers and tulsi on a white shroud beside a brass diya on a peaceful river ghat at dusk",
    slug: "/our-work/dignified-last-rites",
    badge: {
      en: "Primary Featured Seva · 01 / 08",
      hi: "प्रमुख विशेष सेवा · 01 / 08",
    },
    shortTab: {
      en: "Daah Sanskar Seva",
      hi: "दाह संस्कार सेवा",
    },
    eyebrow: {
      en: "Lavaris Laash ka Daah Sanskar Seva",
      hi: "लावारिस शवों का सम्मानपूर्वक अंतिम संस्कार",
    },
    title: {
      en: "Dignified Last Rites for Unclaimed & Helpless Souls.",
      hi: "लावारिस एवं अज्ञात शवों का सम्मानपूर्वक दाह संस्कार सेवा।",
    },
    subtitle: {
      en: "Serving Humanity Even in Final Farewell",
      hi: "अंतिम विदाई में भी कोई अकेला न रहे — निःशुल्क कफन, सामग्री एवं प्रशासनिक समन्वय",
    },
    description: {
      en: "With police & administrative permissions, we support respectful cremation or religious last rites for unclaimed bodies and provide free kafan, wood, ghee, arthi and financial aid to poor families.",
      hi: "पुलिस प्रशासन एवं सरकारी विभागों से समन्वय कर लावारिस शवों का सम्मानपूर्वक अंतिम संस्कार तथा गरीब परिवारों को निःशुल्क कफन, लकड़ी, घी, अर्थी और श्मशान सहायता।",
    },
    ctaPrimary: {
      en: "Read 10-Point Charter",
      hi: "10-सूत्रीय दाह संस्कार सेवा देखें",
    },
  },
  {
    id: "poor-relief",
    number: "02",
    icon: "HandHeart",
    image: "/assets/images/hero/slide-02-food-relief.jpg",
    imageAlt:
      "Volunteers serving hot nutritious vegetarian meals on steel plates to elderly and needy families in an Ayodhya courtyard",
    slug: "/our-work/poor-needy-assistance",
    badge: {
      en: "Service Pillar · 02 / 08",
      hi: "सेवा क्षेत्र · 02 / 08",
    },
    shortTab: {
      en: "Bhojan & Relief",
      hi: "भोजन एवं सहायता",
    },
    eyebrow: {
      en: "Poor & Needy Assistance · Annapurna Seva",
      hi: "गरीब एवं असहाय लोगों की सहायता",
    },
    title: {
      en: "Food, Clothing & Direct Relief for Families in Hardship.",
      hi: "जरूरतमंद परिवारों को भोजन, वस्त्र, कंबल एवं आर्थिक सहायता।",
    },
    subtitle: {
      en: "Meeting Basic Needs with Respect",
      hi: "भूखे को भोजन, असहाय को सहारा और वृद्ध-दिव्यांग जनों की सेवा",
    },
    description: {
      en: "Supporting economically weaker households, orphans, elderly and differently-abled individuals with community bhandara meals, blankets, clothing and timely assistance.",
      hi: "गरीब परिवारों को आर्थिक मदद, नियमित भोजन वितरण व भंडारा, कंबल-वस्त्र वितरण तथा अनाथ, बेसहारा, वृद्ध एवं दिव्यांग व्यक्तियों का सहयोग।",
    },
    ctaPrimary: {
      en: "Explore Poor Relief",
      hi: "गरीब सहायता देखें",
    },
  },
  {
    id: "education",
    number: "03",
    icon: "GraduationCap",
    image: "/assets/images/hero/slide-03-education.jpg",
    imageAlt:
      "Indian teacher guiding smiling children in school uniforms writing in notebooks in a sunlit classroom",
    slug: "/our-work/education-child-welfare",
    badge: {
      en: "Service Pillar · 03 / 08",
      hi: "सेवा क्षेत्र · 03 / 08",
    },
    shortTab: {
      en: "Shiksha Seva",
      hi: "शिक्षा एवं बाल कल्याण",
    },
    eyebrow: {
      en: "Education & Child Welfare",
      hi: "शिक्षा एवं बाल कल्याण",
    },
    title: {
      en: "Free Education, Books & Scholarships for Every Child.",
      hi: "गरीब एवं अनाथ बच्चों को निःशुल्क शिक्षा, पुस्तकें एवं छात्रवृत्ति।",
    },
    subtitle: {
      en: "Keeping Every Classroom Door Open",
      hi: "किताबें, कॉपी, स्कूल ड्रेस और मेधावी विद्यार्थियों का सहयोग",
    },
    description: {
      en: "Helping underprivileged and orphaned children stay in school with free education access, books, notebooks, school uniforms and need-based scholarships.",
      hi: "निर्धन व अनाथ बच्चों को निःशुल्क शिक्षा, किताबें-कॉपी, स्कूल यूनिफॉर्म वितरण तथा गरीब विद्यार्थियों को छात्रवृत्ति द्वारा भविष्य निर्माण।",
    },
    ctaPrimary: {
      en: "Explore Education Seva",
      hi: "शिक्षा कार्य देखें",
    },
  },
  {
    id: "healthcare",
    number: "04",
    icon: "Stethoscope",
    image: "/assets/images/hero/slide-04-healthcare.jpg",
    imageAlt:
      "Doctor examining an elderly villager at a free rural medical check-up camp under a white canopy",
    slug: "/our-work/healthcare",
    badge: {
      en: "Service Pillar · 04 / 08",
      hi: "सेवा क्षेत्र · 04 / 08",
    },
    shortTab: {
      en: "Swasthya Seva",
      hi: "स्वास्थ्य एवं चिकित्सा",
    },
    eyebrow: {
      en: "Healthcare & Medical Camps",
      hi: "स्वास्थ्य एवं चिकित्सा सेवा",
    },
    title: {
      en: "Free Medical Camps, Medicines & Ambulance Support.",
      hi: "निःशुल्क स्वास्थ्य शिविर, रक्तदान, दवाइयाँ एवं एंबुलेंस सहयोग।",
    },
    subtitle: {
      en: "Bringing Care Closer to Every Home",
      hi: "गरीब मरीजों को दवा, अस्पताल पहुँच और स्वैच्छिक रक्तदान अभियान",
    },
    description: {
      en: "Organising free health check-up camps and blood donation awareness while helping economically weaker patients access essential medicines, hospitals and ambulance transport.",
      hi: "निःशुल्क स्वास्थ्य व रक्तदान शिविर का आयोजन, गरीब मरीजों को आवश्यक दवाइयाँ उपलब्ध कराना तथा अस्पताल और एंबुलेंस सेवा में सहायता।",
    },
    ctaPrimary: {
      en: "Explore Healthcare",
      hi: "स्वास्थ्य सेवा देखें",
    },
  },
  {
    id: "women-welfare",
    number: "05",
    icon: "UsersRound",
    image: "/assets/images/hero/slide-05-women-welfare.jpg",
    imageAlt:
      "Indian women learning tailoring and vocational skills together with a mentor in a bright workshop",
    slug: "/our-work/women-girl-child-welfare",
    badge: {
      en: "Service Pillar · 05 / 08",
      hi: "सेवा क्षेत्र · 05 / 08",
    },
    shortTab: {
      en: "Mahila Kalyan",
      hi: "महिला एवं बालिका",
    },
    eyebrow: {
      en: "Women & Girl Child Welfare",
      hi: "महिला एवं बालिका कल्याण",
    },
    title: {
      en: "Skill Training, Self-Employment & Safety for Women.",
      hi: "महिलाओं को रोजगार प्रशिक्षण, आर्थिक सहायता एवं बालिका शिक्षा।",
    },
    subtitle: {
      en: "Dignity Through Livelihood & Education",
      hi: "स्वरोजगार कौशल, बालिका शिक्षा प्रोत्साहन और महिला सुरक्षा जागरूकता",
    },
    description: {
      en: "Empowering women and girls through vocational tailoring & enterprise training, financial support for distressed women, girls' schooling and safety awareness programmes.",
      hi: "गरीब महिलाओं को रोजगार प्रशिक्षण व आर्थिक सहायता, बालिकाओं की शिक्षा को बढ़ावा तथा महिला सुरक्षा एवं अधिकार जागरूकता कार्यक्रम।",
    },
    ctaPrimary: {
      en: "Explore Women Welfare",
      hi: "महिला कल्याण देखें",
    },
  },
  {
    id: "social-welfare",
    number: "06",
    icon: "HeartHandshake",
    image: "/assets/images/hero/slide-06-social-welfare.jpg",
    imageAlt:
      "Volunteers wrapping a warm woolen shawl around an elderly couple alongside winter blankets and ration supplies",
    slug: "/our-work/social-public-welfare",
    badge: {
      en: "Service Pillar · 06 / 08",
      hi: "सेवा क्षेत्र · 06 / 08",
    },
    shortTab: {
      en: "Samajik Kalyan",
      hi: "सामाजिक जनकल्याण",
    },
    eyebrow: {
      en: "Social & Public Welfare",
      hi: "सामाजिक एवं जनकल्याण",
    },
    title: {
      en: "Standing Beside Elders, Disaster Victims & Families.",
      hi: "वृद्धाश्रम, अनाथालय, आपदा राहत एवं बेटियों के विवाह में सहयोग।",
    },
    subtitle: {
      en: "Collective Strength in Difficult Times",
      hi: "प्राकृतिक आपदा सहायता, पारिवारिक सहयोग और नशा मुक्ति अभियान",
    },
    description: {
      en: "Supporting old-age homes and orphanages, aiding disaster-affected households, assisting poor families with daughters' weddings and leading de-addiction awareness drives.",
      hi: "वृद्धाश्रम व अनाथालयों की सहायता, बाढ़-भूकंप आपदा पीड़ितों की मदद, गरीब परिवारों की बेटियों के विवाह में सहयोग तथा नशा मुक्ति अभियान।",
    },
    ctaPrimary: {
      en: "Explore Social Welfare",
      hi: "सामाजिक कल्याण देखें",
    },
  },
  {
    id: "environment",
    number: "07",
    icon: "Sprout",
    image: "/assets/images/hero/slide-07-environment.jpg",
    imageAlt:
      "Indian school children and volunteers planting a green neem sapling in rich soil with a brass watering pot",
    slug: "/our-work/environment-cleanliness",
    badge: {
      en: "Service Pillar · 07 / 08",
      hi: "सेवा क्षेत्र · 07 / 08",
    },
    shortTab: {
      en: "Paryavaran Seva",
      hi: "पर्यावरण एवं स्वच्छता",
    },
    eyebrow: {
      en: "Environment, Water & Cleanliness",
      hi: "पर्यावरण, स्वच्छता एवं जल संरक्षण",
    },
    title: {
      en: "Tree Plantation, Clean Neighbourhoods & Water Care.",
      hi: "वृक्षारोपण, स्वच्छता अभियान एवं पेयजल संरक्षण।",
    },
    subtitle: {
      en: "Nurturing Nature for Future Generations",
      hi: "एक पेड़, एक जिम्मेदारी — स्वच्छ भारत और सुरक्षित जल व्यवस्था",
    },
    description: {
      en: "Leading sapling plantation drives with long-term care plans, community cleanliness initiatives across schools and towns, rainwater harvesting and safe drinking water arrangements.",
      hi: "वृक्षारोपण एवं पौध संरक्षण अभियान, सार्वजनिक व ग्रामीण क्षेत्रों में स्वच्छता अभियान तथा जल संरक्षण व स्वच्छ पेयजल की व्यवस्था।",
    },
    ctaPrimary: {
      en: "Explore Environment",
      hi: "पर्यावरण कार्य देखें",
    },
  },
  {
    id: "gau-seva",
    number: "08",
    icon: "Heart",
    image: "/assets/images/hero/slide-08-gau-seva.jpg",
    imageAlt:
      "Volunteer and child feeding fresh green fodder to a calm indigenous Indian cow at a traditional gaushala",
    slug: "/activities/gau-seva-animal-care",
    badge: {
      en: "Service Pillar · 08 / 08",
      hi: "सेवा क्षेत्र · 08 / 08",
    },
    shortTab: {
      en: "Gau & Jeev Seva",
      hi: "गौसेवा एवं जीव कल्याण",
    },
    eyebrow: {
      en: "Gau Seva & Animal Welfare",
      hi: "गौसेवा एवं पशु-पक्षियों की देखभाल",
    },
    title: {
      en: "Compassionate Gau Seva & Care for Animals and Birds.",
      hi: "गौसेवा तथा पशु-पक्षियों के भोजन, जल एवं उपचार की व्यवस्था।",
    },
    subtitle: {
      en: "Kindness Toward Every Living Being",
      hi: "गौशाला सहयोग, चारा-पानी व्यवस्था और पशु चिकित्सा सहायता",
    },
    description: {
      en: "Dedicated to cow protection and gaushala partnerships alongside regular food, clean water and veterinary care for stray animals and birds across Ayodhya and Uttar Pradesh.",
      hi: "सत्यापित गौशाला साझेदारी के साथ गौसेवा, तथा अयोध्या व उत्तर प्रदेश में पशु-पक्षियों के लिए भोजन, स्वच्छ जल और उपचार सेवा।",
    },
    ctaPrimary: {
      en: "Explore Gau Seva",
      hi: "गौसेवा कार्यक्रम देखें",
    },
  },
];

export default function HeroCarousel() {
  const { t, pick, lang } = useLang();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const slide = heroServiceSlides[activeIndex];
  const total = heroServiceSlides.length;

  useEffect(() => {
    if (isPaused) return undefined;
    const reduceMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return undefined;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 6500);

    return () => window.clearInterval(timer);
  }, [isPaused, total]);

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % total);

  return (
    <section
      className="relative isolate overflow-hidden bg-navy-deep"
      aria-roledescription="carousel"
      aria-label={pick({
        en: "Eight Core Charitable Services of Maa Shiva Sewa Sansthan Trust",
        hi: "माँ शिवा सेवा संस्थान ट्रस्ट की आठ प्रमुख सेवाएँ",
      })}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Background Slide Media */}
      <div className="absolute inset-0">
        <AnimatePresence mode="sync">
          <motion.img
            key={slide.id}
            src={slide.image}
            alt={slide.imageAlt}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 0.72, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        </AnimatePresence>
        <div
          className="absolute inset-0 bg-gradient-to-r from-navy-deep via-navy-deep/85 via-45% to-transparent"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-navy-deep via-transparent to-navy-deep/35"
          aria-hidden="true"
        />
        <div className="grain pointer-events-none absolute inset-0 opacity-10" aria-hidden="true" />
      </div>

      {/* Main Hero Content */}
      <div className="container-page relative z-10 pb-10 pt-10 sm:pt-14 lg:pb-14 lg:pt-16">
        <div className="flex min-h-[470px] items-center">
          <div className="max-w-[680px]">
            {/* Top Trust & Featured Service Pill */}
            <div className="flex flex-wrap items-center gap-2.5">
              <span
                className={`inline-flex items-center gap-2 border px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.15em] ${
                  slide.featured
                    ? "border-gold bg-gold text-navy-deep shadow-[0_6px_20px_-8px_rgba(212,175,55,0.9)]"
                    : "border-gold/45 bg-navy-deep/65 text-gold-soft"
                }`}
              >
                {slide.featured ? (
                  <Sparkles size={11} aria-hidden="true" />
                ) : (
                  <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
                )}
                {pick(slide.badge)}
              </span>
              <span className="inline-flex items-center gap-2 border border-ivory/20 bg-navy-deep/45 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.12em] text-ivory/75">
                {t("trustType")}
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={slide.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="mt-5 flex items-center gap-2.5 font-hi text-[13px] tracking-wide text-gold-soft">
                  <span className="h-px w-7 bg-gold/70" aria-hidden="true" />
                  {pick(slide.eyebrow)}
                </p>

                <h1 className="mt-3 text-balance text-ivory">
                  <span
                    className={`block font-display leading-[1.08] tracking-[-0.025em] ${
                      lang === "hi"
                        ? "text-[2.15rem] sm:text-[3rem] lg:text-[3.55rem]"
                        : "text-[2.35rem] sm:text-[3.25rem] lg:text-[3.95rem]"
                    }`}
                  >
                    {pick(slide.title)}
                  </span>
                  <span className="mt-3 block font-hi text-[1rem] font-normal leading-7 text-gold-soft/95 sm:text-[1.18rem]">
                    {pick(slide.subtitle)}
                  </span>
                </h1>

                <p
                  data-aeo-summary
                  className="mt-4 max-w-xl text-[0.92rem] leading-7 text-ivory/78"
                >
                  {pick(slide.description)}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Link href={slide.slug} className="btn btn-gold">
                    {pick(slide.ctaPrimary)}
                    <ArrowRight size={15} strokeWidth={1.8} aria-hidden="true" />
                  </Link>
                  <Link href="/donate" className="btn btn-outline-light">
                    {t("supportMission")}
                    <ArrowRight size={15} strokeWidth={1.8} aria-hidden="true" />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-ivory/15 pt-4 text-[10px] font-medium text-ivory/65">
              <span className="inline-flex items-center gap-2">
                <ShieldCheck size={13} className="text-gold" aria-hidden="true" /> {t("mottoFull")}
              </span>
              <span className="inline-flex items-center gap-2">
                <Landmark size={13} className="text-gold" aria-hidden="true" /> {t("est")}
              </span>
              <Link
                href="/locations/ayodhya-faizabad"
                className="inline-flex items-center gap-2 transition hover:text-gold-soft"
              >
                <MapPin size={13} className="text-gold" aria-hidden="true" /> {t("ayodhya")}, India
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom 8-Service Interactive Carousel Strip */}
        <div className="mt-8 border border-ivory/15 bg-navy-deep/85 p-2.5 backdrop-blur-md">
          <div className="flex items-center justify-between gap-2 pb-2.5 pl-2 pr-1">
            <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-gold-soft">
              {pick({
                en: "8 Core Services · Select to preview",
                hi: "8 प्रमुख सेवाएँ · देखने के लिए चुनें",
              })}
            </p>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setIsPaused((p) => !p)}
                aria-label={isPaused ? "Play carousel" : "Pause carousel"}
                className="flex h-7 w-7 items-center justify-center border border-ivory/20 text-ivory/75 transition hover:border-gold hover:text-gold"
              >
                {isPaused ? <Play size={11} /> : <Pause size={11} />}
              </button>
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous service slide"
                className="flex h-7 w-7 items-center justify-center border border-ivory/20 text-ivory/75 transition hover:border-gold hover:bg-gold hover:text-navy"
              >
                <ArrowLeft size={12} />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next service slide"
                className="flex h-7 w-7 items-center justify-center border border-ivory/20 text-ivory/75 transition hover:border-gold hover:bg-gold hover:text-navy"
              >
                <ArrowRight size={12} />
              </button>
            </div>
          </div>

          <div
            className="no-scrollbar flex gap-2 overflow-x-auto pb-0.5 lg:grid lg:grid-cols-8"
            role="tablist"
            aria-label="Hero service selector"
          >
            {heroServiceSlides.map((item, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveIndex(idx)}
                  className={`group relative flex min-w-[145px] shrink-0 flex-col justify-between border p-2.5 text-left transition lg:min-w-0 ${
                    active
                      ? "border-gold bg-navy text-ivory shadow-[0_10px_25px_-12px_rgba(212,175,55,0.45)]"
                      : "border-ivory/10 bg-white/[0.03] text-ivory/70 hover:border-gold/40 hover:bg-white/[0.07] hover:text-ivory"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-display text-[11px] font-semibold ${
                        active ? "text-gold" : "text-gold-soft/75"
                      }`}
                    >
                      {item.number}
                    </span>
                    <ServiceIcon
                      name={item.icon}
                      size={13}
                      className={active ? "text-gold" : "text-ivory/45 group-hover:text-gold-soft"}
                    />
                  </div>
                  <span className="mt-2 block truncate text-[10.5px] font-semibold leading-snug">
                    {pick(item.shortTab)}
                  </span>
                  {item.featured ? (
                    <span className="mt-1 block text-[7.5px] font-bold uppercase tracking-[0.14em] text-gold">
                      {pick({ en: "Highlighted", hi: "प्रमुख सेवा" })}
                    </span>
                  ) : null}
                  {active ? (
                    <span
                      className="absolute inset-x-0 bottom-0 h-[2px] bg-gold"
                      aria-hidden="true"
                    />
                  ) : null}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
