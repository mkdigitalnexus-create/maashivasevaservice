import React from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, CheckCircle2, FileText, Heart, ShieldAlert, Users } from "lucide-react";
import { useLang } from "../lib/i18n";
import { getService, services } from "../data/services";
import { DOMAIN, canonicalUrl } from "../data/seoConfig";
import { Action, InlineNotice, PageHero, SectionHeading } from "../components/ui";
import { Reveal } from "../components/Reveal";
import ServiceIcon from "../components/ServiceIcon";
import { useSeo } from "../lib/useSeo";

export default function ServiceDetail() {
  const { slug } = useParams();
  const { t, pick, lang } = useLang();
  const service = getService(slug);

  useSeo({
    title: service ? pick(service.title) : "Service area",
    description: service ? (service.aeoAnswer ? pick(service.aeoAnswer) : pick(service.short)) : "Explore the service areas of Maa Shiva Sewa Sansthan Trust.",
    image: service?.image,
    keywords: service?.keywords || [],
    breadcrumbs: service
      ? [
          { name: "Home", path: "/" },
          { name: "Our Work", path: "/our-work" },
          { name: service.title.en, path: `/our-work/${service.slug}` },
        ]
      : [{ name: "Home", path: "/" }, { name: "Our Work", path: "/our-work" }],
    extraSchemas: service
      ? [
          {
            "@type": "Service",
            name: service.title.en,
            alternateName: service.title.hi,
            url: canonicalUrl(`/our-work/${service.slug}`),
            description: service.aeoAnswer?.en || service.short.en,
            provider: { "@id": `${DOMAIN}/#organization` },
            areaServed: ["Ayodhya", "Faizabad", "Uttar Pradesh", "India"],
          },
        ]
      : [],
  });

  if (!service) return <Navigate to="/our-work" replace />;

  const related = services.filter((item) => item.slug !== service.slug);
  const relatedThree = related.slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow={`${pick({ en: "Service area", hi: "सेवा क्षेत्र" })} ${service.number} / 07`}
        title={pick(service.title)}
        intro={pick(service.intro[0])}
        image={service.image}
        imageAlt={service.imageAlt}
        breadcrumb={`${t("ourWork")} / ${pick(service.title)}`}
      >
        <Action to="/volunteer" variant="gold">{t("volunteerShort")}</Action>
        <Action to="/donate" variant="light">{t("supportMission")}</Action>
      </PageHero>

      <section className="bg-ivory py-10">
        <div className="container-page flex flex-wrap items-center justify-between gap-4">
          <Link to="/our-work" className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.14em] text-navy transition hover:text-maroon">
            <ArrowLeft size={13} aria-hidden="true" /> {t("backToWork")}
          </Link>
          <div className="flex flex-wrap items-center gap-3 text-[10px] text-muted">
            <span className="inline-flex items-center gap-1.5 border border-line bg-white px-3 py-1.5">
              <FileText size={11} className="text-gold-dark" aria-hidden="true" />
              {service.objectives.length} {pick({ en: "Trust Deed objectives", hi: "ट्रस्ट डीड उद्देश्य" })}
            </span>
            <span className="inline-flex items-center gap-1.5 border border-line bg-white px-3 py-1.5">
              <Users size={11} className="text-gold-dark" aria-hidden="true" />
              {pick({ en: "Open to participation", hi: "सहभागिता के लिए खुला" })}
            </span>
          </div>
        </div>
      </section>

      <section className="section-pad bg-paper">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-8">
            <p className="eyebrow">{pick({ en: "Understanding the service", hi: "सेवा को समझना" })}</p>
            <h2 className="display mt-4 text-[2rem] text-navy sm:text-[2.5rem]">{pick(service.tagline)}</h2>
            <div className="mt-6 space-y-4 text-[0.93rem] leading-7 text-muted">
              {service.intro.map((paragraph, index) => (
                <p key={index}>{pick(paragraph)}</p>
              ))}
            </div>
            {service.aeoAnswer ? (
              <div className="mt-7 border border-gold/40 bg-ivory p-5" data-aeo-summary>
                <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-gold-dark">
                  {pick({ en: "Quick Summary", hi: "त्वरित सार" })}
                </p>
                <p className="mt-2 text-[0.86rem] leading-6 text-navy">{pick(service.aeoAnswer)}</p>
              </div>
            ) : null}

            {service.sensitive ? (
              <div className="mt-7">
                <InlineNotice variant="caution" title={pick({ en: "A service of particular sensitivity", hi: "विशेष संवेदनशीलता वाली सेवा" })}>
                  <div className="flex items-start gap-2">
                    <ShieldAlert size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
                    <p>
                      {pick({
                        en: "The Trust will follow applicable legal procedure and obtain the necessary administrative permissions before assisting with any last rites. No family will be photographed, publicised or asked about their circumstance without consent. This website is not an emergency response service.",
                        hi: "कोई भी अंतिम संस्कार सहायता प्रदान करने से पहले ट्रस्ट लागू कानूनी प्रक्रिया का पालन करेगा और आवश्यक प्रशासनिक अनुमतियाँ प्राप्त करेगा। सहमति के बिना किसी परिवार की तस्वीर, प्रचार या उनकी परिस्थिति के बारे में पूछताछ नहीं की जाएगी। यह वेबसाइट आपातकालीन सहायता सेवा नहीं है।",
                      })}
                    </p>
                  </div>
                </InlineNotice>
              </div>
            ) : null}
          </div>

          <aside className="lg:col-span-4">
            <div className="sticky top-28 border border-line bg-white p-6">
              <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-gold-dark">{pick({ en: "At a glance", hi: "एक नज़र में" })}</p>
              <div className="mt-4 flex items-center gap-3 border-b border-line pb-4">
                <span className="flex h-11 w-11 items-center justify-center bg-ivory text-gold-dark">
                  <ServiceIcon name={service.icon} size={21} />
                </span>
                <div>
                  <p className="text-[9px] uppercase tracking-[0.12em] text-muted">{pick({ en: "Service category", hi: "सेवा श्रेणी" })}</p>
                  <p className="font-display text-lg leading-5 text-navy">{pick({ en: `Area ${service.number}`, hi: `क्षेत्र ${service.number}` })}</p>
                </div>
              </div>
              <dl className="mt-4 space-y-3 text-[0.78rem]">
                <div className="flex justify-between gap-3 border-b border-line pb-3">
                  <dt className="text-muted">{pick({ en: "Stated objectives", hi: "घोषित उद्देश्य" })}</dt>
                  <dd className="font-semibold text-navy">{service.objectives.length}</dd>
                </div>
                <div className="flex justify-between gap-3 border-b border-line pb-3">
                  <dt className="text-muted">{pick({ en: "Geographic scope", hi: "भौगोलिक क्षेत्र" })}</dt>
                  <dd className="font-semibold text-navy">{pick({ en: "India", hi: "भारत" })}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-muted">{pick({ en: "Source", hi: "स्रोत" })}</dt>
                  <dd className="font-semibold text-navy">{pick({ en: "Trust Deed", hi: "ट्रस्ट डीड" })}</dd>
                </div>
              </dl>
              <div className="mt-5">
                <Link to="/contact" className="btn btn-navy w-full">
                  {pick({ en: "Ask about this service", hi: "इस सेवा के बारे में पूछें" })} <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
              <p className="mt-3 text-[9px] leading-4 text-muted">
                {pick({ en: "The Trust's objects describe intended service. They are not a claim of completed activity.", hi: "ट्रस्ट के उद्देश्य प्रस्तावित सेवा बताते हैं। ये पूर्ण गतिविधि का दावा नहीं हैं।" })}
              </p>
            </div>
          </aside>
        </div>
      </section>

      <section className="section-pad bg-ivory">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <SectionHeading
              eyebrow={pick({ en: "Directly from the Trust Deed", hi: "सीधे ट्रस्ट डीड से" })}
              title={pick({ en: "Service objectives.", hi: "सेवा के उद्देश्य।" })}
              intro={t("objectiveNote")}
            />
            <span className="font-display text-5xl leading-none text-gold/45">0{service.objectives.length}</span>
          </div>
          <div className="mt-9 grid gap-3 md:grid-cols-2">
            {service.objectives.map((objective, index) => (
              <Reveal key={pick(objective)} delay={index * 0.04}>
                <div className="flex h-full gap-4 border border-line bg-white p-5 transition hover:border-gold/60">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-gold/40 font-display text-[11px] text-gold-dark">
                    {String(objective.globalNumber || index + 1).padStart(2, "0")}
                  </span>
                  <p className="text-[0.86rem] leading-6 text-navy">{pick(objective)}</p>
                </div>
              </Reveal>
            ))}
          </div>
          {service.detailedArrangements ? (
            <div className="mt-10 border border-gold/45 bg-white p-6 sm:p-8">
              <p className="eyebrow">{pick({ en: "Detailed Arrangement Charter", hi: "विस्तृत व्यवस्था विवरण" })}</p>
              <h3 className="mt-2 font-display text-[1.75rem] text-navy">
                {pick(service.detailedArrangements.title)}
              </h3>
              <ol className="mt-6 grid gap-3 md:grid-cols-2">
                {service.detailedArrangements.items.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 border border-line bg-paper p-4">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center border border-gold/50 bg-ivory font-display text-[10px] font-semibold text-gold-dark">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[0.82rem] leading-6 text-navy">{pick(item)}</span>
                  </li>
                ))}
              </ol>
            </div>
          ) : null}
        </div>
      </section>

      <section className="section-pad bg-paper">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5">
            <SectionHeading
              eyebrow={pick({ en: "Our intended approach", hi: "हमारी प्रस्तावित कार्य-प्रणाली" })}
              title={pick({ en: "How we intend to help.", hi: "हम किस प्रकार सहायता करना चाहते हैं।" })}
              intro={pick({
                en: "The following principles describe how the Trust intends to deliver this service. Operational methods will be documented and adapted with local partners and the people being served.",
                hi: "निम्न सिद्धांत बताते हैं कि ट्रस्ट यह सेवा कैसे प्रदान करना चाहता है। कार्यप्रणाली स्थानीय साझेदारों और सेवा प्राप्त करने वालों के साथ मिलकर प्रलेखित एवं अनुकूलित की जाएगी।",
              })}
            />
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-7">
            <ul className="divide-y divide-line border-y border-line">
              {service.approach.map((item, index) => (
                <li key={item.en} className="flex items-start gap-4 py-4">
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-gold-dark" strokeWidth={1.6} aria-hidden="true" />
                  <div>
                    <p className="text-[8px] font-bold uppercase tracking-[0.14em] text-muted">{pick({ en: "Principle", hi: "सिद्धांत" })} 0{index + 1}</p>
                    <p className="mt-1 text-[0.88rem] leading-6 text-navy">{pick(item)}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section-pad bg-ivory">
        <div className="container-page">
          <SectionHeading
            eyebrow={pick({ en: "Related initiatives", hi: "संबंधित पहलें" })}
            title={pick({ en: "The work this service could include.", hi: "इस सेवा में शामिल हो सकने वाले कार्य।" })}
            intro={pick({
              en: "Illustrative planning examples linked to this service area. They do not represent completed activities.",
              hi: "इस सेवा क्षेत्र से जुड़े उदाहरणात्मक नियोजन। ये पूर्ण गतिविधियों को नहीं दर्शाते।",
            })}
          />
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {service.initiatives.map((initiative, index) => (
              <Reveal key={initiative.title.en} delay={index * 0.06}>
                <article className="h-full border border-line bg-white p-6">
                  <span className="font-display text-2xl text-gold/50">0{index + 1}</span>
                  <h3 className="mt-3 font-display text-xl leading-6 text-navy">{pick(initiative.title)}</h3>
                  <p className="mt-2 text-[0.82rem] leading-6 text-muted">{pick(initiative.text)}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-paper">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading eyebrow={pick({ en: "Related services", hi: "संबंधित सेवाएँ" })} title={t("relatedServices")} />
            <Link to="/our-work" className="link-arrow">{t("allAreas")} <ArrowRight size={13} /></Link>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {relatedThree.map((item) => (
              <Link key={item.slug} to={`/our-work/${item.slug}`} className="group flex items-center gap-4 border border-line bg-white p-4 transition hover:border-gold">
                <img src={item.image} alt={item.imageAlt} loading="lazy" width="110" height="110" className="h-16 w-16 shrink-0 object-cover" />
                <div>
                  <p className="text-[8px] font-bold uppercase tracking-[0.12em] text-gold-dark">{pick({ en: "Service area", hi: "सेवा क्षेत्र" })} {item.number}</p>
                  <p className="mt-1 text-[0.8rem] font-semibold leading-5 text-navy group-hover:text-maroon">{pick(item.title)}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy py-16 text-ivory">
        <div className="container-narrow text-center">
          <Heart size={24} className="mx-auto text-gold" strokeWidth={1.4} aria-hidden="true" />
          <h2 className="display mt-4 text-[2rem] text-ivory sm:text-[2.5rem]">{t("participationCta")}</h2>
          <p className="mx-auto mt-4 max-w-xl text-[0.85rem] leading-6 text-ivory/55">
            {pick({ en: "Volunteer your time, share a skill or speak with the Trust about responsible support for this service area.", hi: "अपना समय दें, कौशल साझा करें या इस सेवा क्षेत्र के लिए जिम्मेदार सहयोग पर ट्रस्ट से बात करें।" })}
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Action to="/volunteer" variant="gold">{t("joinVolunteer")}</Action>
            <Action to="/contact" variant="light">{t("contactUs")}</Action>
          </div>
          <p className="mt-5 text-[9px] uppercase tracking-[0.12em] text-ivory/35">
            {pick({ en: "No completed activity or beneficiary count is claimed on this page.", hi: "इस पृष्ठ पर किसी पूर्ण गतिविधि या लाभार्थी संख्या का दावा नहीं है।" })}
          </p>
        </div>
      </section>
    </>
  );
}
