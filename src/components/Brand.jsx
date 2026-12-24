"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useLang } from "../lib/i18n";

export function Brand({ dark = false, compact = false, linked = true, className = "" }) {
  const { t } = useLang();
  const [logoUnavailable, setLogoUnavailable] = useState(false);
  const inner = (
    <span className={`flex items-center ${compact ? "gap-2.5" : "gap-3.5"} ${className}`}>
      {logoUnavailable ? (
        <span
          className={`flex shrink-0 items-center justify-center rounded-full border-2 border-gold bg-navy font-display text-gold ${
            compact ? "h-11 w-11 text-lg" : "h-14 w-14 text-xl"
          }`}
          aria-hidden="true"
        >
          ॐ
        </span>
      ) : (
        <img
          src="/assets/brand/logo.png"
          alt="Maa Shiva Sewa Sansthan Trust emblem"
          width="64"
          height="64"
          className={`${compact ? "h-11 w-11" : "h-[54px] w-[54px] lg:h-[62px] lg:w-[62px]"} shrink-0 object-contain drop-shadow-[0_2px_8px_rgba(11,29,77,0.16)]`}
          onError={() => setLogoUnavailable(true)}
        />
      )}
      <span className="flex min-w-0 flex-col">
        <span
          className={`font-display leading-none tracking-[-0.02em] ${
            compact ? "text-[1.18rem]" : "text-[1.35rem] lg:text-[1.52rem]"
          } ${dark ? "text-ivory" : "text-navy"}`}
        >
          {t("trustNameLine1")}
          <span className="text-gold">.</span>
        </span>
        <span
          className={`mt-1 whitespace-nowrap font-sans font-semibold uppercase leading-none tracking-[0.13em] ${
            compact ? "text-[7px]" : "text-[8px] lg:text-[8.5px]"
          } ${dark ? "text-ivory/60" : "text-muted"}`}
        >
          {t("trustNameLine2")}
        </span>
        <span className={`mt-1 hidden text-[9px] tracking-wide sm:block ${dark ? "text-gold-soft/85" : "text-maroon"}`}>
          माँ शिवा सेवा संस्थान ट्रस्ट
        </span>
      </span>
    </span>
  );

  if (!linked) return inner;
  return (
    <Link
      href="/"
      className="inline-flex shrink-0 items-center rounded-sm focus-visible:outline-offset-4"
      aria-label={`${t("trustName")} — ${t("home")}`}
    >
      {inner}
    </Link>
  );
}

export function BrandSeal({ className = "", alt = "" }) {
  return (
    <img
      src="/assets/brand/logo.png"
      alt={alt || "Maa Shiva Sewa Sansthan Trust emblem"}
      width="640"
      height="640"
      loading="lazy"
      className={`object-contain ${className}`}
    />
  );
}
