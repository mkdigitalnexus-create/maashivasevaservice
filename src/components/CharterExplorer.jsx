"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ChevronDown, ChevronUp, Layers3, ShieldAlert } from "lucide-react";
import { useLang } from "../lib/i18n";
import { services } from "../data/services";
import ServiceIcon from "./ServiceIcon";

export default function CharterExplorer({ className = "" }) {
  const { pick } = useLang();
  const [activeIndex, setActiveIndex] = useState(0);
  const [showAllLedger, setShowAllLedger] = useState(false);

  const activeService = services[activeIndex] || services[0];
  const firstNum = activeService.objectives[0]?.globalNumber ?? 1;
  const lastNum = activeService.objectives[activeService.objectives.length - 1]?.globalNumber ?? firstNum;

  const goPrev = () => setActiveIndex((idx) => (idx - 1 + services.length) % services.length);
  const goNext = () => setActiveIndex((idx) => (idx + 1) % services.length);

  return (
    <div className={`border border-line bg-white shadow-[0_24px_60px_-42px_rgba(11,29,77,0.35)] ${className}`}>
      <div className="h-[3px] bg-gradient-to-r from-navy via-gold to-navy" />

      <div className="flex flex-col justify-between gap-4 border-b border-line bg-ivory/60 px-6 py-5 sm:flex-row sm:items-center sm:px-8">
        <div>
          <p className="eyebrow">{pick({ en: "Trust Deed Mandate · 01 to 30", hi: "ट्रस्ट डीड कार्यक्षेत्र · 01 से 30" })}</p>
          <h3 className="mt-1.5 font-display text-[1.65rem] leading-tight text-navy sm:text-[2rem]">
            {pick({ en: "30 Major Areas of Social Service", hi: "समाज सेवा के 30 प्रमुख कार्यक्षेत्र" })}
          </h3>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setShowAllLedger((prev) => !prev)}
            aria-expanded={showAllLedger}
            className="inline-flex items-center gap-2 border border-line bg-white px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.12em] text-navy transition hover:border-gold hover:text-maroon"
          >
            <Layers3 size={13} className="text-gold-dark" aria-hidden="true" />
            {showAllLedger
              ? pick({ en: "Interactive view", hi: "इंटरैक्टिव दृश्य" })
              : pick({ en: "View all 30 list", hi: "सभी 30 एक साथ देखें" })}
            {showAllLedger ? <ChevronUp size={13} aria-hidden="true" /> : <ChevronDown size={13} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {showAllLedger ? (
        <div className="grid gap-6 p-6 sm:p-8 md:grid-cols-2">
          {services.map((srv) => (
            <div key={srv.slug} className="border border-line bg-paper">
              <div className="flex items-center justify-between border-b border-line bg-navy px-4 py-3 text-ivory">
                <div className="flex items-center gap-2.5">
                  <span className="font-display text-sm text-gold">{srv.number}</span>
                  <h4 className="font-display text-[1.1rem] text-ivory">{pick(srv.title)}</h4>
                </div>
                <Link
                  href={`/our-work/${srv.slug}`}
                  className="text-[9px] font-bold uppercase tracking-[0.12em] text-gold-soft hover:text-gold"
                >
                  {pick({ en: "Details", hi: "विवरण" })} →
                </Link>
              </div>
              <ul className="divide-y divide-line">
                {srv.objectives.map((obj) => (
                  <li key={obj.globalNumber} className="flex items-start gap-3 px-4 py-2.5 text-[0.8rem] leading-5 text-navy">
                    <span className="mt-0.5 font-display text-[11px] font-semibold text-gold-dark">
                      {String(obj.globalNumber).padStart(2, "0")}.
                    </span>
                    <span>{pick(obj)}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid lg:grid-cols-12">
          <div
            className="divide-y divide-line border-b border-line bg-paper lg:col-span-5 lg:border-b-0 lg:border-r"
            role="tablist"
            aria-label={pick({ en: "Seven service categories", hi: "सात सेवा श्रेणियाँ" })}
          >
            {services.map((srv, index) => {
              const isActive = index === activeIndex;
              const startNum = srv.objectives[0]?.globalNumber ?? 1;
              const endNum = srv.objectives[srv.objectives.length - 1]?.globalNumber ?? startNum;
              return (
                <button
                  key={srv.slug}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(index)}
                  className={`group flex w-full items-center justify-between gap-3 px-5 py-4 text-left transition ${
                    isActive
                      ? "border-l-4 border-l-gold bg-navy text-ivory"
                      : "border-l-4 border-l-transparent hover:bg-ivory/80"
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center border transition ${
                        isActive
                          ? "border-gold/50 bg-navy-deep text-gold"
                          : "border-line bg-white text-gold-dark group-hover:border-gold/60"
                      }`}
                    >
                      <ServiceIcon name={srv.icon} size={16} />
                    </span>
                    <div className="min-w-0">
                      <p
                        className={`text-[8.5px] font-bold uppercase tracking-[0.15em] ${
                          isActive ? "text-gold-soft" : "text-gold-dark"
                        }`}
                      >
                        {pick({ en: "Pillar", hi: "स्तंभ" })} {srv.number}
                      </p>
                      <p
                        className={`truncate font-display text-[1.15rem] leading-snug ${
                          isActive ? "text-ivory" : "text-navy group-hover:text-maroon"
                        }`}
                      >
                        {pick(srv.title)}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`shrink-0 border px-2 py-0.5 text-[9px] font-bold tracking-[0.08em] ${
                      isActive
                        ? "border-gold/40 bg-ivory/10 text-gold-soft"
                        : "border-line bg-white text-muted"
                    }`}
                  >
                    {String(startNum).padStart(2, "0")}–{String(endNum).padStart(2, "0")}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col justify-between bg-white p-6 sm:p-8 lg:col-span-7" role="tabpanel">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.slug}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
              >
                <div className="flex flex-col gap-4 border-b border-line pb-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-4">
                    <img
                      src={activeService.image}
                      alt={activeService.imageAlt}
                      width="96"
                      height="72"
                      loading="lazy"
                      className="h-14 w-20 shrink-0 border border-gold/30 object-cover"
                    />
                    <div>
                      <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-gold-dark">
                        {pick({ en: "Objectives", hi: "उद्देश्य" })} {String(firstNum).padStart(2, "0")}–{String(lastNum).padStart(2, "0")} · {activeService.objectives.length} {pick({ en: "items", hi: "बिंदु" })}
                      </span>
                      <h4 className="mt-1 font-display text-[1.6rem] leading-tight text-navy">
                        {pick(activeService.title)}
                      </h4>
                    </div>
                  </div>
                </div>

                <p className="mt-4 text-[0.83rem] italic leading-6 text-muted">
                  “{pick(activeService.tagline)}”
                </p>

                <ul className="mt-5 space-y-2.5">
                  {activeService.objectives.map((obj) => (
                    <li
                      key={obj.globalNumber}
                      className="flex items-start gap-3.5 border border-line bg-paper px-4 py-3 transition hover:border-gold/60"
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center border border-gold/45 bg-ivory font-display text-[10.5px] font-semibold text-gold-dark">
                        {String(obj.globalNumber).padStart(2, "0")}
                      </span>
                      <span className="text-[0.84rem] leading-6 text-navy">{pick(obj)}</span>
                    </li>
                  ))}
                </ul>

                {activeService.detailedArrangements ? (
                  <div className="mt-4 flex items-start gap-2.5 border border-gold/40 bg-ivory px-4 py-3 text-[11px] leading-5 text-navy">
                    <ShieldAlert size={15} className="mt-0.5 shrink-0 text-maroon" aria-hidden="true" />
                    <span>
                      {pick({
                        en: "Includes the 10-point Dignified Last Rites Arrangement Charter (free kafan, funeral materials, transport & police/administrative coordination).",
                        hi: "इसमें लावारिस शवों के सम्मानपूर्वक अंतिम संस्कार के 10 प्रमुख बिंदु (निःशुल्क कफन, अंतिम संस्कार सामग्री, श्मशान परिवहन और प्रशासनिक समन्वय) शामिल हैं।",
                      })}
                    </span>
                  </div>
                ) : null}
              </motion.div>
            </AnimatePresence>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label={pick({ en: "Previous pillar", hi: "पिछला स्तंभ" })}
                  className="flex h-9 w-9 items-center justify-center border border-line bg-paper text-navy transition hover:border-gold hover:bg-gold"
                >
                  <ArrowLeft size={14} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label={pick({ en: "Next pillar", hi: "अगला स्तंभ" })}
                  className="flex h-9 w-9 items-center justify-center border border-line bg-paper text-navy transition hover:border-gold hover:bg-gold"
                >
                  <ArrowRight size={14} aria-hidden="true" />
                </button>
                <span className="ml-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">
                  {activeIndex + 1} / {services.length}
                </span>
              </div>

              <Link href={`/our-work/${activeService.slug}`} className="btn btn-navy !min-h-[40px] !px-5">
                {pick({ en: "Explore this service", hi: "इस सेवा को विस्तार से देखें" })}
                <ArrowRight size={13} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
