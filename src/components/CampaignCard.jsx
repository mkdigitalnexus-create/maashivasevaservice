"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, CalendarDays, MapPin } from "lucide-react";
import { useLang } from "../lib/i18n";

export default function CampaignCard({ campaign, className = "" }) {
  const { t, pick } = useLang();
  return (
    <article className={`group flex h-full flex-col overflow-hidden border border-line bg-white transition duration-300 hover:-translate-y-1 hover:border-gold/60 hover:shadow-[0_24px_60px_-42px_rgba(11,29,77,0.5)] ${className}`}>
      <Link href={`/activities/${campaign.slug}`} className="relative block aspect-[16/10] overflow-hidden bg-navy/10">
        <img
          src={campaign.image}
          alt={campaign.imageAlt}
          loading="lazy"
          width="640"
          height="400"
          className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
        />
        <span className="absolute left-3 top-3 border border-gold/50 bg-navy-deep/90 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.12em] text-gold-soft">
          {t("planned")}
        </span>
        <span className="absolute bottom-0 right-0 translate-y-px bg-white px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.1em] text-maroon">
          {pick(campaign.categoryLabel)}
        </span>
      </Link>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-[10px] font-medium text-muted">
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays size={11} className="text-gold-dark" aria-hidden="true" />
            {pick(campaign.date)}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin size={11} className="text-gold-dark" aria-hidden="true" />
            {pick(campaign.location)}
          </span>
        </div>
        <h3 className="mt-3 font-display text-[1.45rem] leading-[1.14] text-navy">
          <Link href={`/activities/${campaign.slug}`} className="transition hover:text-maroon">
            {pick(campaign.title)}
          </Link>
        </h3>
        <p className="mt-3 line-clamp-3 text-[0.81rem] leading-6 text-muted">{pick(campaign.excerpt)}</p>
        <Link href={`/activities/${campaign.slug}`} className="link-arrow mt-auto pt-5">
          {t("viewDetails")} <ArrowRight size={13} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
