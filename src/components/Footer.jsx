"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, MapPin, ShieldCheck } from "lucide-react";
import { useLang } from "../lib/i18n";
import { services } from "../data/services";
import { Brand } from "./Brand";

export default function Footer() {
  const { t, pick } = useLang();
  const year = new Date().getFullYear();

  const quickLinks = [
    { to: "/", key: "home" },
    { to: "/about", key: "about" },
    { to: "/our-work", key: "ourWork" },
    { to: "/locations", key: "locations" },
    { to: "/trustees", key: "trustees" },
    { to: "/activities", key: "activities" },
    { to: "/gallery", key: "gallery" },
    { to: "/transparency", key: "transparency" },
    { to: "/volunteer", key: "volunteerShort" },
  ];

  const legalLinks = [
    { to: "/contact", key: "contact" },
    { to: "/faq", key: "faq" },
    { to: "/privacy-policy", key: "privacy" },
    { to: "/terms", key: "terms" },
  ];

  return (
    <footer className="relative overflow-hidden bg-navy-deep text-ivory">
      <div className="h-[3px] bg-gradient-to-r from-gold-dark via-gold to-gold-dark" />
      <div className="pointer-events-none absolute -right-16 -top-20 h-72 w-72 rounded-full border border-gold/10" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-4 -top-4 h-40 w-40 rounded-full border border-gold/10" aria-hidden="true" />
      <div className="grain pointer-events-none absolute inset-0 opacity-[0.06]" aria-hidden="true" />

      <div className="container-page relative py-14 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Brand dark />
            <p className="mt-5 max-w-sm text-[0.82rem] leading-6 text-ivory/60">{t("footerIntro")}</p>
            <div className="mt-5 flex items-start gap-2.5 border-l border-gold/40 pl-3">
              <ShieldCheck size={15} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" />
              <p className="text-[10px] leading-5 text-ivory/45">{t("registrationCaution")}</p>
            </div>
            <p className="mt-5 font-hi text-[18px] text-gold-soft">॥ {t("motto")} ॥</p>
          </div>

          <div className="lg:col-span-2">
            <h2 className="font-sans text-[9px] font-bold uppercase tracking-[0.18em] text-gold">{t("quickLinks")}</h2>
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link href={link.to} className="group inline-flex items-center gap-1 text-[0.78rem] text-ivory/60 transition hover:text-gold-soft">
                    {t(link.key)}
                    <ArrowUpRight size={10} className="opacity-0 transition group-hover:opacity-100" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-sans text-[9px] font-bold uppercase tracking-[0.18em] text-gold">{t("serviceLinks")}</h2>
            <ul className="mt-4 space-y-2.5">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link href={`/our-work/${service.slug}`} className="inline-flex gap-2 text-[0.78rem] leading-5 text-ivory/60 transition hover:text-gold-soft">
                    <span className="mt-px font-display text-[9px] text-gold/60">{service.number}</span>
                    <span>{pick(service.title)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-sans text-[9px] font-bold uppercase tracking-[0.18em] text-gold">{t("registeredOffice")}</h2>
            <div className="mt-4 flex items-start gap-2.5 text-[0.78rem] leading-6 text-ivory/65">
              <MapPin size={15} className="mt-1 shrink-0 text-gold" aria-hidden="true" />
              <address className="not-italic">{t("registeredAddress")}</address>
            </div>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[10px]">
              <Link href="/locations/ayodhya-faizabad" className="text-gold-soft underline decoration-gold/40 underline-offset-4 hover:text-gold">
                {pick({ en: "Ayodhya & Faizabad Hub", hi: "अयोध्या एवं फैजाबाद केंद्र" })}
              </Link>
              <Link href="/locations/uttar-pradesh" className="text-gold-soft underline decoration-gold/40 underline-offset-4 hover:text-gold">
                {pick({ en: "Uttar Pradesh Rollout", hi: "उत्तर प्रदेश विस्तार" })}
              </Link>
            </div>
            <p className="mt-3 text-[10px] leading-5 text-ivory/45">{t("contactPending")}</p>
            <Link href="/contact" className="mt-4 inline-flex border-b border-gold/40 pb-1 text-[10px] font-bold uppercase tracking-[0.12em] text-gold-soft transition hover:text-gold">
              {t("contactUs")}
            </Link>

            <h2 className="mt-7 font-sans text-[9px] font-bold uppercase tracking-[0.18em] text-gold">{t("legalPages")}</h2>
            <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
              {legalLinks.map((link) => (
                <li key={link.to}>
                  <Link href={link.to} className="text-[10px] text-ivory/55 transition hover:text-gold-soft">
                    {t(link.key)}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-4 max-w-xs text-[9px] leading-4 text-ivory/35">{t("socialPending")}</p>
          </div>
        </div>

        <div className="mt-10 border-t border-ivory/12 pt-5">
          <p className="text-[9px] leading-4 text-ivory/35">{t("imageNote")}</p>
          <div className="mt-4 flex flex-col justify-between gap-3 text-[9px] text-ivory/40 sm:flex-row sm:items-center">
            <p>© {year > 2026 ? year : 2026} {t("copyright")}</p>
            <div className="flex items-center gap-4">
              <span className="uppercase tracking-[0.12em]">{t("trustType")}</span>
              <Link href="/admin" className="border border-ivory/15 px-2.5 py-1 transition hover:border-gold/50 hover:text-gold-soft">
                {pick({ en: "Admin · Demo", hi: "प्रशासन · डेमो" })}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
