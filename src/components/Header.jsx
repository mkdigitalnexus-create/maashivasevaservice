"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  Globe2,
  Heart,
  MapPin,
  Menu,
  X,
} from "lucide-react";
import { useLang } from "../lib/i18n";
import { services } from "../data/services";
import { Brand } from "./Brand";

function LanguageSwitch({ dark = false, compact = false }) {
  const { lang, setLang, t } = useLang();
  return (
    <div
      className={`inline-flex items-center gap-0.5 border p-0.5 ${
        dark ? "border-ivory/20 bg-ivory/5" : "border-line bg-white"
      }`}
      role="group"
      aria-label={t("selectedLanguage")}
    >
      {!compact ? (
        <Globe2 size={13} className={`ml-1.5 ${dark ? "text-gold-soft" : "text-gold-dark"}`} aria-hidden="true" />
      ) : null}
      <button
        type="button"
        onClick={() => setLang("en")}
        aria-pressed={lang === "en"}
        className={`px-2 py-1 text-[10px] font-bold uppercase tracking-[0.08em] transition ${
          lang === "en"
            ? "bg-navy text-ivory"
            : dark
              ? "text-ivory/70 hover:text-ivory"
              : "text-muted hover:text-navy"
        }`}
        lang="en"
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLang("hi")}
        aria-pressed={lang === "hi"}
        className={`px-2 py-1 text-[11px] font-semibold transition ${
          lang === "hi"
            ? "bg-gold text-navy"
            : dark
              ? "text-ivory/70 hover:text-ivory"
              : "text-muted hover:text-navy"
        }`}
        lang="hi"
      >
        हिं
      </button>
    </div>
  );
}

function WorkDropdown({ onNavigate }) {
  const { t, pick } = useLang();
  const [open, setOpen] = useState(false);
  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <div className="flex items-center gap-1">
        <Link href="/our-work" className="nav-link">
          {t("ourWork")}
        </Link>
        <button
          type="button"
          aria-expanded={open}
          aria-controls="work-menu"
          aria-label={pick({ en: "Open service categories", hi: "सेवा श्रेणियाँ खोलें" })}
          onClick={() => setOpen((current) => !current)}
          className="flex h-6 w-5 items-center justify-center text-gold-dark transition hover:text-maroon"
        >
          <ChevronDown
            size={12}
            strokeWidth={2}
            className={`transition duration-200 ${open ? "rotate-180" : ""}`}
            aria-hidden="true"
          />
        </button>
      </div>
      <AnimatePresence>
        {open ? (
          <motion.div
            id="work-menu"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.18 }}
            className="absolute left-1/2 top-[calc(100%+18px)] z-50 w-[680px] -translate-x-1/2 border border-line bg-paper shadow-[0_30px_70px_-30px_rgba(11,29,77,0.45)]"
          >
            <div className="h-[3px] bg-gradient-to-r from-gold-dark via-gold to-gold-dark" />
            <div className="flex items-center justify-between border-b border-line px-6 py-4">
              <div>
                <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-gold-dark">{t("ourWork")}</p>
                <p className="mt-0.5 font-display text-lg text-navy">{t("ourServices")}</p>
              </div>
              <Link
                href="/our-work"
                onClick={() => {
                  setOpen(false);
                  onNavigate?.();
                }}
                className="link-arrow"
              >
                {t("viewAll")} <ArrowRight size={13} />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-x-2 p-3">
              {services.map((service) => (
                <Link
                  key={service.slug}
                  href={`/our-work/${service.slug}`}
                  onClick={() => {
                    setOpen(false);
                    onNavigate?.();
                  }}
                  className="group flex gap-3 p-3 transition hover:bg-ivory"
                >
                  <span className="mt-0.5 font-display text-[11px] text-gold-dark">{service.number}</span>
                  <span>
                    <span className="block text-[0.8rem] font-semibold leading-5 text-navy group-hover:text-maroon">
                      {pick(service.title)}
                    </span>
                    <span className="mt-1 block line-clamp-1 text-[10px] leading-4 text-muted">
                      {pick(service.short)}
                    </span>
                  </span>
                </Link>
              ))}
            </div>
            <div className="flex items-center justify-between border-t border-line bg-ivory/60 px-6 py-3">
              <Link
                href="/locations"
                onClick={() => {
                  setOpen(false);
                  onNavigate?.();
                }}
                className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-navy transition hover:text-maroon"
              >
                <MapPin size={11} className="text-gold-dark" aria-hidden="true" />
                {pick({ en: "Ayodhya, UP & Expansion Hubs", hi: "अयोध्या, उ.प्र. एवं सेवा विस्तार केंद्र" })}
              </Link>
              <Link
                href="/donate"
                onClick={() => {
                  setOpen(false);
                  onNavigate?.();
                }}
                className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.1em] text-maroon"
              >
                <Heart size={11} /> {t("donateShort")}
              </Link>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export default function Header() {
  const { t, pick } = useLang();
  const pathname = usePathname() || "/";
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileWorkOpen, setMobileWorkOpen] = useState(false);
  const closeRef = useRef(null);

  const primaryNav = [
    { to: "/", key: "home", end: true },
    { to: "/about", key: "about" },
    { work: true, key: "ourWork" },
    { to: "/locations", key: "locations" },
    { to: "/trustees", key: "trustees" },
    { to: "/activities", key: "activities" },
    { to: "/gallery", key: "gallery" },
    { to: "/transparency", key: "transparency" },
    { to: "/contact", key: "contact" },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMobileWorkOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    window.setTimeout(() => closeRef.current?.focus(), 80);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header className="sticky top-0 z-50">
        <div className={`overflow-hidden bg-navy-deep text-ivory transition-all duration-300 ${scrolled ? "max-h-0 opacity-0" : "max-h-10 opacity-100"}`}>
          <div className="container-page flex h-9 items-center justify-between gap-4 text-[9px] font-medium uppercase tracking-[0.14em] text-ivory/70">
            <p className="truncate">
              <span className="text-gold-soft">{t("trustType")}</span>
              <span className="mx-2 text-ivory/30" aria-hidden="true">|</span>
              {t("est")}
            </p>
            <Link
              href="/locations/ayodhya-faizabad"
              className="hidden items-center gap-1.5 transition hover:text-gold-soft sm:flex"
            >
              <MapPin size={10} className="text-gold" aria-hidden="true" />
              {t("ayodhya")}, India
            </Link>
          </div>
        </div>
        <div
          className={`border-b bg-paper transition-all duration-300 ${
            scrolled ? "border-line shadow-[0_12px_28px_-26px_rgba(11,29,77,0.55)]" : "border-transparent"
          }`}
        >
          <div className={`container-page flex items-center justify-between gap-4 transition-all duration-300 ${scrolled ? "h-[68px]" : "h-[82px]"}`}>
            <Brand compact={scrolled} />
            <nav className="hidden items-center gap-6 xl:flex" aria-label="Main navigation">
              {primaryNav.map((item) => {
                if (item.work) return <WorkDropdown key="work" />;
                const isActive = item.end ? pathname === item.to : pathname === item.to || pathname.startsWith(`${item.to}/`);
                return (
                  <Link
                    key={item.to}
                    href={item.to}
                    aria-current={isActive ? "page" : undefined}
                    className="nav-link"
                  >
                    {t(item.key)}
                  </Link>
                );
              })}
            </nav>
            <div className="flex shrink-0 items-center gap-2.5">
              <div className="hidden sm:block">
                <LanguageSwitch />
              </div>
              <Link
                href="/donate"
                className="btn btn-gold !hidden !min-h-[42px] !px-4 sm:!inline-flex"
              >
                {t("donate")}
                <Heart size={13} aria-hidden="true" />
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label={t("openMenu")}
                aria-expanded={mobileOpen}
                className="flex h-10 w-10 items-center justify-center border border-line bg-white text-navy transition hover:border-gold hover:text-maroon xl:hidden"
              >
                <Menu size={20} strokeWidth={1.8} />
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            className="fixed inset-0 z-[90] xl:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <button
              type="button"
              aria-label={t("closeMenu")}
              className="absolute inset-0 h-full w-full bg-navy-deep/65"
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label={t("menu")}
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="absolute right-0 top-0 flex h-full w-[92%] max-w-[400px] flex-col bg-navy text-ivory shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-ivory/12 px-5 py-4">
                <Brand dark compact />
                <button
                  ref={closeRef}
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label={t("closeMenu")}
                  className="flex h-10 w-10 items-center justify-center border border-ivory/20 text-ivory transition hover:border-gold hover:text-gold"
                >
                  <X size={19} />
                </button>
              </div>
              <div className="border-b border-ivory/12 px-5 py-4">
                <p className="mb-2 text-[9px] font-bold uppercase tracking-[0.16em] text-ivory/45">{t("selectedLanguage")}</p>
                <div className="flex items-center justify-between">
                  <LanguageSwitch dark />
                  <span className="font-hi text-[11px] text-gold-soft">सेवा परमो धर्मः</span>
                </div>
              </div>
              <nav className="flex-1 overflow-y-auto px-5 py-5" aria-label="Mobile navigation">
                <ul className="space-y-0.5">
                  {primaryNav.map((item) =>
                    item.work ? (
                      <li key="work">
                        <button
                          type="button"
                          onClick={() => setMobileWorkOpen((v) => !v)}
                          aria-expanded={mobileWorkOpen}
                          className="flex w-full items-center justify-between border-b border-ivory/10 py-3.5 text-left font-display text-[1.3rem] text-ivory transition hover:text-gold"
                        >
                          {t("ourWork")}
                          <ChevronDown size={16} className={`transition ${mobileWorkOpen ? "rotate-180 text-gold" : "text-ivory/50"}`} />
                        </button>
                        <AnimatePresence initial={false}>
                          {mobileWorkOpen ? (
                            <motion.ul
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="overflow-hidden bg-navy-deep/60"
                            >
                              {services.map((service) => (
                                <li key={service.slug}>
                                  <Link
                                    href={`/our-work/${service.slug}`}
                                    onClick={() => setMobileOpen(false)}
                                    className="flex items-start gap-3 border-b border-ivory/7 px-3 py-3 text-[0.78rem] leading-5 text-ivory/70 transition hover:text-gold"
                                  >
                                    <span className="font-display text-[10px] text-gold">{service.number}</span>
                                    <span>{pick(service.title)}</span>
                                  </Link>
                                </li>
                              ))}
                            </motion.ul>
                          ) : null}
                        </AnimatePresence>
                      </li>
                    ) : (
                      <li key={item.to}>
                        <Link
                          href={item.to}
                          onClick={() => setMobileOpen(false)}
                          aria-current={(item.end ? pathname === item.to : pathname === item.to || pathname.startsWith(`${item.to}/`)) ? "page" : undefined}
                          className={`flex items-center justify-between border-b border-ivory/10 py-3.5 font-display text-[1.3rem] transition ${
                            (item.end ? pathname === item.to : pathname === item.to || pathname.startsWith(`${item.to}/`)) ? "text-gold" : "text-ivory hover:text-gold"
                          }`}
                        >
                          {t(item.key)}
                          <ArrowRight size={15} className="text-gold/60" aria-hidden="true" />
                        </Link>
                      </li>
                    )
                  )}
                </ul>
                <div className="mt-5 grid gap-2">
                  <Link href="/donate" onClick={() => setMobileOpen(false)} className="btn btn-gold w-full">
                    {t("donate")} <Heart size={14} />
                  </Link>
                  <Link href="/volunteer" onClick={() => setMobileOpen(false)} className="btn btn-outline-light w-full">
                    {t("volunteer")}
                  </Link>
                </div>
                <div className="mt-8 space-y-2 text-[11px] leading-5 text-ivory/50">
                  <p className="flex items-start gap-2">
                    <MapPin size={13} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" />
                    {t("registeredAddress")}
                  </p>
                  <p className="text-[10px]">{t("contactPending")}</p>
                </div>
              </nav>
            </motion.aside>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
