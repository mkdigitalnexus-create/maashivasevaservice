import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Compass } from "lucide-react";
import { useLang } from "../lib/i18n";
import { Action, Ornament } from "../components/ui";
import { BrandSeal } from "../components/Brand";
import { useSeo } from "../lib/useSeo";

export default function NotFound() {
  const { t, pick } = useLang();
  useSeo({
    title: "Page not found",
    description: "The requested page could not be found. Return to Maa Shiva Sewa Sansthan Trust or explore the Trust's service areas.",
  });

  return (
    <section className="relative flex min-h-[72vh] items-center overflow-hidden bg-navy-deep py-20 text-ivory">
      <div className="grain absolute inset-0 opacity-[0.08]" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-24 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full border border-gold/15" aria-hidden="true" />
      <div className="container-narrow relative text-center">
        <BrandSeal className="mx-auto h-24 w-24" />
        <p className="mt-6 font-display text-7xl leading-none text-gold/70">404</p>
        <h1 className="display mt-3 text-[2.2rem] text-ivory sm:text-[3rem]">{pick({ en: "This page has wandered off.", hi: "यह पृष्ठ कहीं और चला गया है।" })}</h1>
        <p className="mx-auto mt-4 max-w-lg text-[0.87rem] leading-6 text-ivory/55">{t("notFoundText")}</p>
        <Ornament light className="mt-7" />
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Action to="/" variant="gold" icon="none"><ArrowLeft size={14} className="inline" /> {t("backHome")}</Action>
          <Action to="/our-work" variant="light"><Compass size={14} /> {t("exploreOurWork")}</Action>
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-x-5 gap-y-2 text-[10px] text-ivory/40">
          <Link to="/activities" className="hover:text-gold">{t("activities")}</Link>
          <Link to="/gallery" className="hover:text-gold">{t("gallery")}</Link>
          <Link to="/transparency" className="hover:text-gold">{t("transparency")}</Link>
          <Link to="/contact" className="hover:text-gold">{t("contact")}</Link>
        </div>
      </div>
    </section>
  );
}
