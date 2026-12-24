"use client";

import React, { useId, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Info,
  Minus,
  Plus,
  ShieldCheck,
} from "lucide-react";
import { useLang } from "../lib/i18n";

const variants = {
  gold: "btn btn-gold",
  navy: "btn btn-navy",
  outline: "btn btn-outline",
  light: "btn btn-outline-light",
};

export function Action({
  to,
  href,
  children,
  variant = "gold",
  icon = "arrow",
  className = "",
  ...props
}) {
  const classes = `${variants[variant] || variants.gold} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-dark ${className}`;
  const content = (
    <>
      <span>{children}</span>
      {icon === "up" ? (
        <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
      ) : icon === "none" ? null : (
        <ArrowRight size={15} strokeWidth={1.8} aria-hidden="true" />
      )}
    </>
  );
  if (to) {
    return (
      <Link href={to} className={classes} {...props}>
        {content}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {content}
      </a>
    );
  }
  return (
    <button className={classes} {...props}>
      {content}
    </button>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  light = false,
  className = "",
  children,
}) {
  const isCenter = align === "center";
  return (
    <div
      className={`${isCenter ? "mx-auto max-w-2xl text-center" : "max-w-2xl"} ${className}`}
    >
      {eyebrow ? (
        <p className={`eyebrow ${isCenter ? "eyebrow-center" : ""} ${light ? "!text-gold-soft" : ""}`}>
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={`display mt-4 text-[2.2rem] sm:text-[2.7rem] lg:text-[3.25rem] ${
          light ? "text-ivory" : "text-navy"
        }`}
      >
        {title}
      </h2>
      {intro ? (
        <p
          className={`mt-5 text-[0.94rem] leading-7 ${
            light ? "text-ivory/72" : "text-muted"
          }`}
        >
          {intro}
        </p>
      ) : null}
      {children}
    </div>
  );
}

export function Ornament({ className = "", light = false }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span className={`h-px w-14 ${light ? "bg-gold/50" : "bg-gold-dark/35"}`} />
      <svg viewBox="0 0 26 26" className={`h-4 w-4 ${light ? "text-gold" : "text-gold-dark"}`} fill="none">
        <path d="M13 2c2.4 5 5.5 8.1 11 11-5.5 2.9-8.6 6-11 11-2.4-5-5.5-8.1-11-11 5.5-2.9 8.6-6 11-11Z" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="13" cy="13" r="2.1" fill="currentColor" />
      </svg>
      <span className={`h-px w-14 ${light ? "bg-gold/50" : "bg-gold-dark/35"}`} />
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  intro,
  image,
  imageAlt = "",
  children,
  compact = false,
  breadcrumb,
}) {
  const { t } = useLang();
  return (
    <section className={`relative isolate overflow-hidden bg-navy ${compact ? "min-h-[330px]" : "min-h-[420px]"}`}>
      {image ? (
        <img
          src={image}
          alt={imageAlt}
          className="absolute inset-0 h-full w-full object-cover object-center opacity-45"
          fetchPriority="high"
        />
      ) : (
        <div className="grain absolute inset-0 opacity-20" />
      )}
      <div className="absolute inset-0 bg-gradient-to-r from-navy-deep via-navy-deep/92 to-navy/50" />
      <div className="absolute inset-y-0 left-0 w-px bg-gold/30" aria-hidden="true" />
      <div className="container-page relative z-10 flex min-h-[420px] flex-col justify-end pb-12 pt-32 lg:min-h-[470px] lg:pb-16">
        {breadcrumb ? (
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.15em] text-ivory/60">
            <Link href="/" className="transition hover:text-gold">
              {t("home")}
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-gold-soft">{breadcrumb}</span>
          </nav>
        ) : null}
        <div className="max-w-3xl">
          {eyebrow ? <p className="eyebrow !text-gold-soft">{eyebrow}</p> : null}
          <h1 className="display mt-4 text-balance text-[2.6rem] text-ivory sm:text-[3.4rem] lg:text-[4.25rem]">
            {title}
          </h1>
          {intro ? (
            <p className="mt-6 max-w-2xl text-[0.95rem] leading-7 text-ivory/75">{intro}</p>
          ) : null}
          {children ? <div className="mt-8 flex flex-wrap gap-3">{children}</div> : null}
        </div>
      </div>
      <div className="absolute bottom-0 right-0 hidden h-36 w-36 translate-x-1/3 translate-y-1/3 rounded-full border border-gold/30 lg:block" aria-hidden="true" />
      <div className="absolute bottom-0 right-0 hidden h-24 w-24 translate-x-1/4 translate-y-1/4 rounded-full border border-gold/20 lg:block" aria-hidden="true" />
    </section>
  );
}

export function InlineNotice({ children, title, variant = "info", className = "" }) {
  const Icon = variant === "legal" ? ShieldCheck : Info;
  const colors =
    variant === "legal"
      ? "border-gold/45 bg-ivory text-navy"
      : variant === "caution"
        ? "border-maroon/25 bg-[#fbf2ee] text-maroon"
        : "border-navy/15 bg-[#f4f7fa] text-navy";
  return (
    <div className={`border p-5 sm:p-6 ${colors} ${className}`}>
      <div className="flex items-start gap-3">
        <Icon size={18} strokeWidth={1.7} className="mt-0.5 shrink-0" aria-hidden="true" />
        <div>
          {title ? <p className="text-[0.75rem] font-bold uppercase tracking-[0.08em]">{title}</p> : null}
          <div className={`${title ? "mt-2" : ""} text-[0.82rem] leading-6 opacity-90`}>{children}</div>
        </div>
      </div>
    </div>
  );
}

export function SampleBadge({ children }) {
  return (
    <span className="inline-flex items-center gap-1.5 border border-gold-dark/30 bg-gold/10 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.15em] text-gold-dark">
      <span className="h-1 w-1 rounded-full bg-gold-dark" aria-hidden="true" />
      {children}
    </span>
  );
}

export function Accordion({ items, defaultOpen = 0 }) {
  const [open, setOpen] = useState(defaultOpen);
  const baseId = useId();
  return (
    <div className="divide-y divide-line border-y border-line bg-white">
      {items.map((item, index) => {
        const isOpen = open === index;
        return (
          <div key={index}>
            <h3>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? -1 : index)}
                aria-expanded={isOpen}
                aria-controls={`${baseId}-panel-${index}`}
                className="flex w-full items-start justify-between gap-6 px-5 py-5 text-left transition hover:bg-ivory/50 sm:px-7"
              >
                <span className="font-display text-[1.15rem] font-medium leading-6 text-navy">
                  {item.q}
                </span>
                <span className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center border ${isOpen ? "border-gold bg-gold text-navy" : "border-line text-muted"}`}>
                  {isOpen ? <Minus size={14} aria-hidden="true" /> : <Plus size={14} aria-hidden="true" />}
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  id={`${baseId}-panel-${index}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.24, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <p className="px-5 pb-6 pr-12 text-[0.88rem] leading-7 text-muted sm:px-7 sm:pr-20">{item.a}</p>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

export function CheckItem({ children, light = false }) {
  return (
    <li className={`flex items-start gap-3 text-[0.88rem] leading-6 ${light ? "text-ivory/80" : "text-muted"}`}>
      <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${light ? "border-gold/50 text-gold" : "border-gold-dark/35 text-gold-dark"}`}>
        <Check size={11} strokeWidth={2.5} aria-hidden="true" />
      </span>
      <span>{children}</span>
    </li>
  );
}

export function EmptyState({ text, onReset }) {
  return (
    <div className="border border-dashed border-line bg-white p-10 text-center">
      <p className="font-display text-2xl text-navy">{text}</p>
      {onReset ? (
        <button type="button" onClick={onReset} className="mt-4 text-[11px] font-bold uppercase tracking-[0.14em] text-maroon underline underline-offset-4">
          Reset
        </button>
      ) : null}
    </div>
  );
}

export function DemoRibbon({ children }) {
  return (
    <div className="flex items-center gap-2 border border-dashed border-gold-dark/40 bg-gold/[0.06] px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.12em] text-gold-dark">
      <Info size={13} aria-hidden="true" />
      {children}
    </div>
  );
}

export function Prose({ children, className = "" }) {
  return <div className={`space-y-5 text-[0.94rem] leading-7 text-muted ${className}`}>{children}</div>;
}
