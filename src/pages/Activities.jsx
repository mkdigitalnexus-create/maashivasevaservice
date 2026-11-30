import React, { useMemo, useState } from "react";
import { CalendarDays, Filter, Info, RotateCcw } from "lucide-react";
import { useLang } from "../lib/i18n";
import { activityCategories, activityPeriods, campaigns } from "../data/site";
import { Action, EmptyState, InlineNotice, PageHero, SampleBadge, SectionHeading } from "../components/ui";
import { Reveal } from "../components/Reveal";
import CampaignCard from "../components/CampaignCard";
import { seoCopy, useSeo } from "../lib/useSeo";

export default function Activities() {
  useSeo(seoCopy.activities);
  const { t, pick } = useLang();
  const [category, setCategory] = useState("all");
  const [period, setPeriod] = useState("all");

  const filtered = useMemo(
    () =>
      campaigns.filter(
        (campaign) =>
          (category === "all" || campaign.category === category) &&
          (period === "all" || campaign.datePeriod === period)
      ),
    [category, period]
  );

  const hasFilters = category !== "all" || period !== "all";
  const reset = () => {
    setCategory("all");
    setPeriod("all");
  };

  return (
    <>
      <PageHero
        eyebrow={pick({ en: "Activities & campaigns", hi: "गतिविधियाँ एवं अभियान" })}
        title={pick({ en: "Plans held to a high standard of care.", hi: "सावधानी के उच्च मानक पर आधारित योजनाएँ।" })}
        intro={pick({
          en: "Explore proposed activities across the Trust's seven service areas. Every listing is clearly marked as a planning preview until its date, permissions, partners and arrangements are confirmed.",
          hi: "ट्रस्ट के सात सेवा क्षेत्रों में प्रस्तावित गतिविधियाँ देखें। तिथि, अनुमतियाँ, साझेदार और व्यवस्था पुष्ट होने तक प्रत्येक सूची नियोजन पूर्वावलोकन के रूप में स्पष्ट रूप से चिह्नित है।",
        })}
        image="/assets/images/services/medical-camp.jpg"
        imageAlt="Illustrative photograph of a rural health support camp"
        breadcrumb={t("activities")}
      >
        <Action to="/volunteer" variant="gold">{t("volunteerShort")}</Action>
        <Action to="/contact" variant="light">{t("contactUs")}</Action>
      </PageHero>

      <section className="bg-ivory py-6">
        <div className="container-page">
          <InlineNotice title={pick({ en: "What you are seeing", hi: "आप क्या देख रहे हैं" })}>
            {t("campaignNote")}
          </InlineNotice>
        </div>
      </section>

      <section className="section-pad bg-paper">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow={pick({ en: "Explore by category & date", hi: "श्रेणी एवं तिथि से देखें" })}
              title={pick({ en: "Find a proposed activity.", hi: "प्रस्तावित गतिविधि खोजें।" })}
              intro={pick({
                en: "Use the filters to explore planning previews. Nothing on this page represents a completed campaign, confirmed beneficiary count or verified outcome.",
                hi: "नियोजन पूर्वावलोकन देखने के लिए फ़िल्टर का उपयोग करें। इस पृष्ठ पर कुछ भी पूर्ण अभियान, पुष्ट लाभार्थी संख्या या सत्यापित परिणाम नहीं दर्शाता।",
              })}
            />
            <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.1em] text-navy">
              <CalendarDays size={14} className="text-gold-dark" aria-hidden="true" />
              {campaigns.length} {pick({ en: "planning previews", hi: "नियोजन पूर्वावलोकन" })}
            </div>
          </div>

          <div className="mt-8 border border-line bg-white p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.14em] text-gold-dark">
                <Filter size={13} aria-hidden="true" /> {pick({ en: "Filter activities", hi: "गतिविधियाँ छाँटें" })}
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <label className="flex items-center gap-2 text-[10px] text-muted">
                  <span className="sr-only">{pick({ en: "Filter by category", hi: "श्रेणी से छाँटें" })}</span>
                  <select value={category} onChange={(event) => setCategory(event.target.value)} className="field !min-h-[38px] !w-auto !py-1.5 !text-[11px]">
                    {activityCategories.map((item) => (
                      <option key={item.id} value={item.id}>{pick(item.label)}</option>
                    ))}
                  </select>
                </label>
                <label className="flex items-center gap-2 text-[10px] text-muted">
                  <span className="sr-only">{pick({ en: "Filter by period", hi: "अवधि से छाँटें" })}</span>
                  <select value={period} onChange={(event) => setPeriod(event.target.value)} className="field !min-h-[38px] !w-auto !py-1.5 !text-[11px]">
                    {activityPeriods.map((item) => (
                      <option key={item.id} value={item.id}>{pick(item.label)}</option>
                    ))}
                  </select>
                </label>
                {hasFilters ? (
                  <button type="button" onClick={reset} className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-maroon underline underline-offset-4">
                    <RotateCcw size={11} aria-hidden="true" /> {t("resetFilters")}
                  </button>
                ) : null}
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2 border-t border-line pt-4">
              {activityCategories.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setCategory(item.id)}
                  aria-pressed={category === item.id}
                  className={`border px-3 py-1.5 text-[10px] font-medium transition ${
                    category === item.id ? "border-navy bg-navy text-ivory" : "border-line bg-paper text-muted hover:border-gold hover:text-navy"
                  }`}
                >
                  {pick(item.label)}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-2">
            <p className="text-[10px] text-muted">
              {pick({ en: "Showing", hi: "दिखाया जा रहा है" })} <strong className="text-navy">{filtered.length}</strong>{" "}
              {pick({ en: "of", hi: "में से" })} {campaigns.length}
            </p>
            <SampleBadge>{t("demoData")}</SampleBadge>
          </div>

          {filtered.length ? (
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((campaign, index) => (
                <Reveal key={campaign.slug} delay={index * 0.04}>
                  <CampaignCard campaign={campaign} />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="mt-5">
              <EmptyState text={t("noResults")} onReset={reset} />
            </div>
          )}
        </div>
      </section>

      <section className="bg-navy py-14 text-ivory">
        <div className="container-page flex flex-col items-center gap-5 text-center">
          <Info size={22} className="text-gold" strokeWidth={1.5} aria-hidden="true" />
          <h2 className="display max-w-2xl text-[1.9rem] text-ivory sm:text-[2.35rem]">
            {pick({ en: "An activity becomes public only when it is responsible to publish it.", hi: "गतिविधि तभी सार्वजनिक होती है जब उसे प्रकाशित करना जिम्मेदार हो।" })}
          </h2>
          <p className="max-w-2xl text-[0.84rem] leading-6 text-ivory/55">
            {pick({ en: "That means confirmed permissions, adequate preparation, respect for participants and no invented outcomes. If you would like to support a proposed activity, register your interest through the volunteer or contact form.", hi: "इसका अर्थ है पुष्ट अनुमतियाँ, पर्याप्त तैयारी, प्रतिभागियों का सम्मान और कोई काल्पनिक परिणाम नहीं। यदि आप किसी प्रस्तावित गतिविधि का सहयोग करना चाहते हैं, तो स्वयंसेवक या संपर्क फॉर्म के माध्यम से रुचि दर्ज करें।" })}
          </p>
          <div className="mt-2 flex flex-wrap justify-center gap-3">
            <Action to="/volunteer" variant="gold">{t("volunteerShort")}</Action>
            <Action to="/contact" variant="light">{t("contactUs")}</Action>
          </div>
        </div>
      </section>
    </>
  );
}
