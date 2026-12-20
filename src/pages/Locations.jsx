import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CalendarClock, CheckCircle2, Compass, MapPin, Navigation } from "lucide-react";
import { useLang } from "../lib/i18n";
import { geoRegions, rolloutPhases } from "../data/geoExpansion";
import { services } from "../data/services";
import { Action, InlineNotice, PageHero, SectionHeading } from "../components/ui";
import { Reveal } from "../components/Reveal";
import { seoCopy, useSeo } from "../lib/useSeo";

export default function Locations() {
  const { t, pick } = useLang();
  const [selectedPhase, setSelectedPhase] = useState("all");

  useSeo({
    ...seoCopy.locations,
    faqs: [
      {
        q: {
          en: "Where does Maa Shiva Sewa Sansthan Trust start its public outreach?",
          hi: "माँ शिवा सेवा संस्थान ट्रस्ट अपना सार्वजनिक कार्य कहाँ से प्रारंभ कर रहा है?",
        },
        a: {
          en: "Public outreach launches from the registered headquarters in Gaddopur, Faizabad, Ayodhya, Uttar Pradesh (PIN 224001), expanding week-by-week into neighbouring Uttar Pradesh districts and across India.",
          hi: "सार्वजनिक कार्य गद्दोपुर, फैजाबाद, अयोध्या, उत्तर प्रदेश (पिन 224001) स्थित पंजीकृत मुख्यालय से प्रारंभ होकर सप्ताह-दर-सप्ताह आसपास के उत्तर प्रदेश जनपदों और सम्पूर्ण भारत में विस्तृत हो रहा है।",
        },
      },
    ],
  });

  const filteredRegions = useMemo(() => {
    if (selectedPhase === "all") return geoRegions;
    return geoRegions.filter((region) => String(region.phase) === selectedPhase);
  }, [selectedPhase]);

  const statusBadge = (status) => {
    if (status === "active") {
      return {
        label: pick({ en: "Active Hub", hi: "सक्रिय केंद्र" }),
        cls: "border-emerald-700/25 bg-emerald-50 text-emerald-800",
      };
    }
    if (status === "upcoming") {
      return {
        label: pick({ en: "Week 2 Rollout", hi: "सप्ताह 2 विस्तार" }),
        cls: "border-gold/50 bg-ivory text-gold-dark",
      };
    }
    return {
      label: pick({ en: "Planned Scale", hi: "प्रस्तावित विस्तार" }),
      cls: "border-line bg-paper text-muted",
    };
  };

  return (
    <>
      <PageHero
        eyebrow={pick({ en: "Scalable Regional Rollout · Ayodhya to India", hi: "चरणबद्ध क्षेत्रीय विस्तार · अयोध्या से सम्पूर्ण भारत" })}
        title={pick({ en: "Rooted in Ayodhya & Faizabad. Scaling across Uttar Pradesh and India.", hi: "अयोध्या एवं फैजाबाद से शुरुआत। उत्तर प्रदेश और भारत में विस्तार।" })}
        intro={pick({
          en: "Our public outreach begins at our registered headquarters in Gaddopur, Faizabad, Ayodhya (Uttar Pradesh – 224001) and expands week-by-week into surrounding districts as local volunteer hubs and verified service schedules are added.",
          hi: "हमारा सार्वजनिक सेवा कार्य गद्दोपुर, फैजाबाद, अयोध्या (उत्तर प्रदेश – 224001) स्थित पंजीकृत कार्यालय से आरंभ होकर स्थानीय स्वयंसेवक केंद्रों और सत्यापित कार्यक्रमों के जुड़ने के साथ सप्ताह-दर-सप्ताह आसपास के जनपदों में विस्तृत हो रहा है।",
        })}
        image="/assets/images/activities/volunteers-team.jpg"
        imageAlt="Illustrative photograph of community volunteers coordinating regional outreach"
        breadcrumb={t("locations")}
      >
        <Action to="/locations/ayodhya-faizabad" variant="gold">
          {pick({ en: "Ayodhya & Faizabad Hub", hi: "अयोध्या एवं फैजाबाद केंद्र" })}
        </Action>
        <Action to="/volunteer" variant="light">
          {t("joinVolunteer")}
        </Action>
      </PageHero>

      <section className="border-b border-line bg-ivory py-10">
        <div className="container-page">
          <div className="border border-gold/40 bg-white p-6 sm:p-8" data-aeo-summary>
            <div className="flex flex-wrap items-center gap-2 text-[9px] font-bold uppercase tracking-[0.16em] text-gold-dark">
              <Compass size={13} aria-hidden="true" />
              {pick({ en: "Regional Overview · Quick Summary", hi: "क्षेत्रीय परिचय · त्वरित सार" })}
            </div>
            <p className="mt-3 text-[0.94rem] leading-7 text-navy">
              {pick({
                en: "Maa Shiva Sewa Sansthan Trust (maasevatrust.org) is a public charitable trust established in 2026 in Ayodhya, Uttar Pradesh. Phase 1 focuses on Ayodhya & Faizabad (PIN 224001), followed in Week 2 by neighbouring Avadh districts — Lucknow, Barabanki, Sultanpur, Ambedkar Nagar, Gonda and Basti — and Phase 3 expansion across Uttar Pradesh and India.",
                hi: "माँ शिवा सेवा संस्थान ट्रस्ट (maasevatrust.org) वर्ष 2026 में अयोध्या, उत्तर प्रदेश में स्थापित एक सार्वजनिक धर्मार्थ ट्रस्ट है। चरण 1 में अयोध्या व फैजाबाद (पिन 224001) केंद्र में हैं, जिसके बाद सप्ताह 2 में लखनऊ, बाराबंकी, सुल्तानपुर, अंबेडकरनगर, गोंडा व बस्ती और चरण 3 में सम्पूर्ण उत्तर प्रदेश एवं भारत में विस्तार होगा।",
              })}
            </p>
          </div>
        </div>
      </section>

      <section className="section-pad bg-paper">
        <div className="container-page">
          <SectionHeading
            eyebrow={pick({ en: "Phased expansion architecture", hi: "चरणबद्ध विस्तार योजना" })}
            title={pick({ en: "Week-by-week community growth.", hi: "सप्ताह-दर-सप्ताह सेवा विस्तार।" })}
            intro={pick({
              en: "Each phase connects local volunteers, verified needs and the 30 Trust Deed service objectives without overclaiming unconfirmed activity.",
              hi: "प्रत्येक चरण स्थानीय स्वयंसेवकों, सत्यापित आवश्यकताओं और ट्रस्ट डीड के 30 सेवा उद्देश्यों को बिना किसी अपुष्ट दावे के जोड़ता है।",
            })}
          />

          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {rolloutPhases.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.06}>
                <article
                  className={`flex h-full flex-col border p-6 ${
                    item.status === "active"
                      ? "border-gold/60 bg-navy text-ivory"
                      : "border-line bg-white text-navy"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-[9px] font-bold uppercase tracking-[0.16em] ${
                        item.status === "active" ? "text-gold-soft" : "text-gold-dark"
                      }`}
                    >
                      {pick(item.window)}
                    </span>
                    {item.status === "active" ? (
                      <CheckCircle2 size={16} className="text-gold" aria-hidden="true" />
                    ) : (
                      <CalendarClock size={16} className="text-gold-dark" aria-hidden="true" />
                    )}
                  </div>
                  <h3
                    className={`mt-4 font-display text-[1.5rem] leading-tight ${
                      item.status === "active" ? "text-ivory" : "text-navy"
                    }`}
                  >
                    {pick(item.title)}
                  </h3>
                  <p
                    className={`mt-3 text-[0.82rem] leading-6 ${
                      item.status === "active" ? "text-ivory/70" : "text-muted"
                    }`}
                  >
                    {pick(item.summary)}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-ivory">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow={pick({ en: "Service hubs & districts", hi: "सेवा केंद्र एवं जनपद" })}
              title={pick({ en: "Explore regional service hubs.", hi: "क्षेत्रीय सेवा केंद्र देखें।" })}
            />
            <div className="flex flex-wrap gap-2" role="group" aria-label={pick({ en: "Filter by rollout phase", hi: "चरण के अनुसार छाँटें" })}>
              {[
                { id: "all", label: { en: "All Regions", hi: "सभी क्षेत्र" } },
                { id: "1", label: { en: "Phase 1 · Active", hi: "चरण 1 · सक्रिय" } },
                { id: "2", label: { en: "Phase 2 · Week 2", hi: "चरण 2 · सप्ताह 2" } },
                { id: "3", label: { en: "Phase 3 · Wider Scale", hi: "चरण 3 · व्यापक विस्तार" } },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSelectedPhase(tab.id)}
                  aria-pressed={selectedPhase === tab.id}
                  className={`border px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.12em] transition ${
                    selectedPhase === tab.id
                      ? "border-navy bg-navy text-ivory"
                      : "border-line bg-white text-navy hover:border-gold"
                  }`}
                >
                  {pick(tab.label)}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-9 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredRegions.map((region, idx) => {
              const badge = statusBadge(region.status);
              const priorityList = region.priorityServices
                .map((slug) => services.find((s) => s.slug === slug))
                .filter(Boolean)
                .slice(0, 3);

              return (
                <Reveal key={region.slug} delay={idx * 0.04}>
                  <article className="group flex h-full flex-col border border-line bg-white p-6 transition hover:-translate-y-1 hover:border-gold/70">
                    <div className="flex items-center justify-between gap-2">
                      <span className={`border px-2.5 py-1 text-[8.5px] font-bold uppercase tracking-[0.12em] ${badge.cls}`}>
                        {badge.label}
                      </span>
                      <span className="text-[9px] font-semibold uppercase tracking-[0.12em] text-muted">
                        {pick(region.launchWindow)}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-[1.6rem] leading-tight text-navy transition group-hover:text-maroon">
                      <Link to={`/locations/${region.slug}`}>{pick(region.name)}</Link>
                    </h3>
                    <p className="mt-1 flex items-center gap-1.5 text-[11px] font-medium text-gold-dark">
                      <MapPin size={12} aria-hidden="true" />
                      {pick(region.district)} · {pick(region.state)}
                    </p>

                    <p className="mt-3 line-clamp-3 text-[0.81rem] leading-6 text-muted">
                      {pick(region.aeoSummary)}
                    </p>

                    {region.pinCodes?.length ? (
                      <p className="mt-3 text-[10px] text-muted">
                        <strong className="text-navy">{pick({ en: "PIN:", hi: "पिन:" })}</strong>{" "}
                        {region.pinCodes.slice(0, 4).join(", ")}
                        {region.pinCodes.length > 4 ? "…" : ""}
                      </p>
                    ) : null}

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {priorityList.map((srv) => (
                        <span key={srv.slug} className="border border-line bg-ivory px-2 py-0.5 text-[9px] font-medium text-navy">
                          {pick(srv.title)}
                        </span>
                      ))}
                    </div>

                    <div className="mt-auto flex items-center justify-between border-t border-line pt-4 pt-5">
                      <Link to={`/locations/${region.slug}`} className="link-arrow">
                        {pick({ en: "Open regional hub", hi: "क्षेत्रीय केंद्र खोलें" })} <ArrowRight size={13} aria-hidden="true" />
                      </Link>
                      <Navigation size={13} className="text-gold-dark" aria-hidden="true" />
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-8">
            <InlineNotice>
              {pick({
                en: "Regional hub pages help local communities, volunteers and search engines find accurate service information. Upcoming hubs indicate planned weekly expansion and do not claim completed local events.",
                hi: "क्षेत्रीय केंद्र पृष्ठ स्थानीय समुदायों और स्वयंसेवकों को सटीक सेवा जानकारी प्रदान करने के लिए हैं। आगामी केंद्र प्रस्तावित साप्ताहिक विस्तार दर्शाते हैं और किसी पूर्ण स्थानीय आयोजन का दावा नहीं करते।",
              })}
            </InlineNotice>
          </div>
        </div>
      </section>
    </>
  );
}
