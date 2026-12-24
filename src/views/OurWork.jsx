"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpenCheck, ShieldCheck } from "lucide-react";
import { useLang } from "../lib/i18n";
import { services } from "../data/services";
import CharterExplorer from "../components/CharterExplorer";
import { Action, InlineNotice, Ornament, PageHero, SectionHeading } from "../components/ui";
import { Reveal } from "../components/Reveal";
import ServiceIcon from "../components/ServiceIcon";
import DepartmentDirectory from "../components/DepartmentDirectory";

export default function OurWork() {
  const { t, pick } = useLang();

  return (
    <>
      <PageHero
        eyebrow={pick({ en: "Seven service areas · Thirty objectives", hi: "सात सेवा क्षेत्र · तीस उद्देश्य" })}
        title={pick({ en: "Service, organised around real human need.", hi: "सेवा, वास्तविक मानवीय आवश्यकता के अनुसार।" })}
        intro={pick({
          en: "The Trust Deed sets out seven service areas and thirty specific objectives. Each one describes an intended field of service — not a claim that an activity has already been completed.",
          hi: "ट्रस्ट डीड में सात सेवा क्षेत्र और तीस विशिष्ट उद्देश्य दिए गए हैं। प्रत्येक सेवा का प्रस्तावित क्षेत्र बताता है — यह दावा नहीं कि गतिविधि पहले ही पूर्ण हो चुकी है।",
        })}
        image="/assets/images/activities/volunteers-team.jpg"
        imageAlt="Illustrative photograph of volunteers preparing support materials together"
        breadcrumb={t("ourWork")}
      >
        <Action to="/donate" variant="gold">{t("supportMission")}</Action>
        <Action to="/volunteer" variant="light">{t("volunteerShort")}</Action>
      </PageHero>

      <section className="border-b border-line bg-ivory">
        <div className="container-page grid gap-5 py-8 sm:grid-cols-3">
          <div className="flex items-center gap-4">
            <span className="font-display text-3xl text-gold-dark">07</span>
            <span className="text-[10px] font-semibold uppercase leading-4 tracking-[0.1em] text-navy">{pick({ en: "Service areas in the Trust Deed", hi: "ट्रस्ट डीड में सेवा क्षेत्र" })}</span>
          </div>
          <div className="flex items-center gap-4 border-line sm:border-l sm:pl-6">
            <span className="font-display text-3xl text-gold-dark">30</span>
            <span className="text-[10px] font-semibold uppercase leading-4 tracking-[0.1em] text-navy">{pick({ en: "Stated service objectives", hi: "घोषित सेवा उद्देश्य" })}</span>
          </div>
          <div className="flex items-center gap-4 border-line sm:border-l sm:pl-6">
            <ShieldCheck size={26} className="text-maroon" strokeWidth={1.4} aria-hidden="true" />
            <span className="text-[10px] font-semibold uppercase leading-4 tracking-[0.1em] text-navy">{pick({ en: "Drawn directly from the trust deed summary", hi: "ट्रस्ट डीड सारांश से सीधे लिए गए" })}</span>
          </div>
        </div>
      </section>

      <section className="section-pad bg-paper">
        <div className="container-page">
          <div className="grid gap-8 lg:grid-cols-12">
            <SectionHeading
              className="lg:col-span-7"
              eyebrow={pick({ en: "Our work", hi: "हमारा कार्य" })}
              title={pick({ en: "Choose a service area to explore its objectives.", hi: "उद्देश्य जानने के लिए सेवा क्षेत्र चुनें।" })}
              intro={pick({
                en: "Each page includes the exact objectives recorded in the supplied Trust Deed summary, the Trust's intended approach and related service links.",
                hi: "प्रत्येक पृष्ठ में उपलब्ध ट्रस्ट डीड सारांश के सटीक उद्देश्य, ट्रस्ट की प्रस्तावित कार्य-प्रणाली और संबंधित सेवा लिंक दिए गए हैं।",
              })}
            />
            <div className="lg:col-span-5">
              <InlineNotice variant="legal" className="h-full">
                {t("objectiveNote")}
              </InlineNotice>
            </div>
          </div>

          <div className="mt-10 space-y-4">
            {services.map((service, index) => (
              <Reveal key={service.slug} delay={index * 0.03}>
                <article className="group grid overflow-hidden border border-line bg-white transition duration-300 hover:border-gold/60 lg:grid-cols-12">
                  <Link href={`/our-work/${service.slug}`} className={`relative block overflow-hidden bg-navy/5 lg:col-span-4 ${index % 2 ? "lg:order-2" : ""}`} aria-label={pick(service.title)}>
                    <img
                      src={service.image}
                      alt={service.imageAlt}
                      loading="lazy"
                      width="720"
                      height="480"
                      className="aspect-[16/9] h-full w-full object-cover transition duration-700 group-hover:scale-[1.035] lg:aspect-auto lg:min-h-[245px]"
                    />
                    <span className="absolute left-3 top-3 border border-gold/40 bg-ivory/95 px-2 py-1 text-[8px] font-bold uppercase tracking-[0.12em] text-navy">
                      {pick({ en: "Illustrative", hi: "उदाहरणात्मक" })}
                    </span>
                  </Link>
                  <div className="flex flex-col justify-center p-6 lg:col-span-8 lg:p-7">
                    <div className="flex flex-wrap items-center gap-4">
                      <span className="font-display text-[2rem] leading-none text-gold/60">{service.number}</span>
                      <div>
                        <p className="text-[8px] font-bold uppercase tracking-[0.15em] text-gold-dark">{pick({ en: "Service area", hi: "सेवा क्षेत्र" })}</p>
                        <h3 className="mt-0.5 font-display text-[1.65rem] leading-tight text-navy transition group-hover:text-maroon">
                          <Link href={`/our-work/${service.slug}`}>{pick(service.title)}</Link>
                        </h3>
                      </div>
                    </div>
                    <p className="mt-3 max-w-2xl text-[0.85rem] leading-6 text-muted">{pick(service.short)}</p>
                    <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 bg-ivory px-2.5 py-1 text-[9px] font-semibold text-gold-dark">
                          <BookOpenCheck size={11} aria-hidden="true" />
                          {service.objectives.length} {pick({ en: "objectives", hi: "उद्देश्य" })}
                          {service.objectives.length
                            ? ` (#${String(service.objectives[0].globalNumber).padStart(2, "0")}–#${String(service.objectives[service.objectives.length - 1].globalNumber).padStart(2, "0")})`
                            : ""}
                        </span>
                        <span className="inline-flex items-center gap-1.5 px-1 text-[9px] text-muted">
                          <ServiceIcon name={service.icon} size={12} /> {pick({ en: "Trust Deed service", hi: "ट्रस्ट डीड सेवा" })}
                        </span>
                      </div>
                      <Link href={`/our-work/${service.slug}`} className="link-arrow">
                        {t("learnMore")} <ArrowRight size={13} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="mt-14">
            <DepartmentDirectory />
          </div>

          <div className="mt-10">
            <CharterExplorer />
          </div>
        </div>
      </section>

      <section className="bg-ivory py-16">
        <div className="container-page grid items-center gap-9 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow">{pick({ en: "One shared standard", hi: "एक साझा मानदंड" })}</p>
            <h2 className="display mt-3 text-[2rem] text-navy sm:text-[2.5rem]">{pick({ en: "Every objective is approached with dignity, consent and lawful process.", hi: "हर उद्देश्य को गरिमा, सहमति और विधिसम्मत प्रक्रिया के साथ आगे बढ़ाया जाएगा।" })}</h2>
            <p className="mt-4 max-w-2xl text-[0.9rem] leading-7 text-muted">
              {pick({
                en: "The Trust will not manufacture urgency, publish unverified numbers or claim registrations it does not hold. Where assistance requires permission from an authority, it will be obtained first.",
                hi: "ट्रस्ट कृत्रिम आपात स्थिति नहीं बनाएगा, असत्यापित आंकड़े प्रकाशित नहीं करेगा या ऐसे पंजीकरण का दावा नहीं करेगा जो उसके पास नहीं हैं। जहाँ सहायता के लिए किसी प्राधिकरण की अनुमति आवश्यक है, वह पहले प्राप्त की जाएगी।",
              })}
            </p>
            <Ornament className="mt-7 !justify-start" />
          </div>
          <div className="flex flex-col gap-3 lg:col-span-5">
            <Link href="/volunteer" className="group flex items-center justify-between gap-4 border border-line bg-white p-5 transition hover:border-gold">
              <span>
                <span className="block text-[9px] font-bold uppercase tracking-[0.14em] text-gold-dark">{pick({ en: "Offer your time", hi: "अपना समय दें" })}</span>
                <span className="mt-1 block font-display text-xl text-navy">{t("becomeVolunteer")}</span>
              </span>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-line text-gold-dark transition group-hover:bg-gold group-hover:text-navy"><ArrowUpRight size={15} /></span>
            </Link>
            <Link href="/transparency" className="group flex items-center justify-between gap-4 border border-line bg-white p-5 transition hover:border-gold">
              <span>
                <span className="block text-[9px] font-bold uppercase tracking-[0.14em] text-gold-dark">{pick({ en: "Read the public record", hi: "सार्वजनिक अभिलेख पढ़ें" })}</span>
                <span className="mt-1 block font-display text-xl text-navy">{t("transparencyTitle")}</span>
              </span>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-line text-gold-dark transition group-hover:bg-gold group-hover:text-navy"><ArrowUpRight size={15} /></span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
