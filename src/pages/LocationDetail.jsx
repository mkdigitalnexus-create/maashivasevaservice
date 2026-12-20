import React from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, CalendarDays, CheckCircle2, MapPin, ShieldCheck, Users } from "lucide-react";
import { useLang } from "../lib/i18n";
import { geoRegions, getRegionBySlug } from "../data/geoExpansion";
import { DOMAIN, canonicalUrl } from "../data/seoConfig";
import { services } from "../data/services";
import { Accordion, Action, InlineNotice, PageHero, SectionHeading } from "../components/ui";
import { Reveal } from "../components/Reveal";
import ServiceIcon from "../components/ServiceIcon";
import { useSeo } from "../lib/useSeo";

export default function LocationDetail() {
  const { slug } = useParams();
  const { t, pick } = useLang();
  const region = getRegionBySlug(slug);

  const regionUrl = region ? canonicalUrl(`/locations/${region.slug}`) : canonicalUrl("/locations");
  const placeSchema = region
    ? {
        "@type": "Place",
        "@id": `${regionUrl}#place`,
        name: `${region.name.en}, ${region.state.en}`,
        address: {
          "@type": "PostalAddress",
          addressLocality: region.name.en,
          addressRegion: region.state.en,
          postalCode: region.pinCodes?.[0] || "224001",
          addressCountry: "IN",
        },
        geo: region.coordinates
          ? {
              "@type": "GeoCoordinates",
              latitude: region.coordinates.lat,
              longitude: region.coordinates.lng,
            }
          : undefined,
      }
    : null;

  useSeo({
    title: region ? region.seo.title : "Service Location",
    description: region ? region.seo.description : "Regional service hub of Maa Shiva Sewa Sansthan Trust.",
    keywords: region?.seo?.keywords || [],
    breadcrumbs: region
      ? [
          { name: "Home", path: "/" },
          { name: "Service Locations", path: "/locations" },
          { name: region.name.en, path: `/locations/${region.slug}` },
        ]
      : [{ name: "Home", path: "/" }, { name: "Service Locations", path: "/locations" }],
    faqs: region?.localFaqs || [],
    geo: region
      ? {
          regionCode: "IN-UP",
          placeName: `${region.name.en}, ${region.state.en}, India`,
          lat: region.coordinates?.lat,
          lng: region.coordinates?.lng,
        }
      : null,
    extraSchemas: placeSchema
      ? [
          placeSchema,
          {
            "@type": "Service",
            name: `Maa Shiva Sewa Sansthan Trust — ${region.name.en}`,
            provider: { "@id": `${DOMAIN}/#organization` },
            areaServed: { "@id": `${regionUrl}#place` },
            description: region.aeoSummary.en,
          },
        ]
      : [],
  });

  if (!region) return <Navigate to="/locations" replace />;

  const priorityServices = region.priorityServices
    .map((serviceSlug) => services.find((s) => s.slug === serviceSlug))
    .filter(Boolean);

  const otherRegions = geoRegions.filter((r) => r.slug !== region.slug).slice(0, 6);
  const faqItems = (region.localFaqs || []).map((f) => ({ q: pick(f.q), a: pick(f.a) }));

  return (
    <>
      <PageHero
        eyebrow={`${pick(region.launchWindow)} · ${pick(region.state)}`}
        title={pick({
          en: `Maa Shiva Sewa Sansthan Trust in ${region.name.en}`,
          hi: `${region.name.hi} में माँ शिवा सेवा संस्थान ट्रस्ट`,
        })}
        intro={pick(region.aeoSummary)}
        image="/assets/images/hero/hero-main.jpg"
        imageAlt={`Service outreach in ${region.name.en}, ${region.state.en}`}
        breadcrumb={`${t("locations")} / ${pick(region.name)}`}
      >
        <Action to="/volunteer" variant="gold">
          {t("joinVolunteer")}
        </Action>
        <Action to="/our-work" variant="light">
          {t("exploreOurWork")}
        </Action>
      </PageHero>

      <section className="border-b border-line bg-ivory py-8">
        <div className="container-page flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/locations"
            className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.14em] text-navy transition hover:text-maroon"
          >
            <ArrowLeft size={13} aria-hidden="true" />
            {pick({ en: "All regional hubs", hi: "सभी क्षेत्रीय केंद्र" })}
          </Link>
          <div className="flex flex-wrap items-center gap-3 text-[10px] text-muted">
            <span className="inline-flex items-center gap-1.5 border border-line bg-white px-3 py-1.5">
              <MapPin size={11} className="text-gold-dark" aria-hidden="true" />
              {pick(region.district)}, {pick(region.state)}
            </span>
            <span className="inline-flex items-center gap-1.5 border border-line bg-white px-3 py-1.5">
              <ShieldCheck size={11} className="text-gold-dark" aria-hidden="true" />
              {pick({ en: "Phase", hi: "चरण" })} {region.phase} · {region.status === "active" ? pick({ en: "Active", hi: "सक्रिय" }) : pick({ en: "Scheduled", hi: "प्रस्तावित" })}
            </span>
          </div>
        </div>
      </section>

      <section className="section-pad bg-paper">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8">
            <div className="border border-gold/40 bg-ivory p-6 sm:p-8" data-aeo-summary>
              <p className="eyebrow">{pick({ en: "Regional service profile", hi: "क्षेत्रीय सेवा परिचय" })}</p>
              <h2 className="mt-3 font-display text-[1.9rem] text-navy sm:text-[2.3rem]">
                {pick({
                  en: `Serving ${region.name.en} with dignity and accountability`,
                  hi: `${region.name.hi} में गरिमा और जवाबदेही के साथ सेवा`,
                })}
              </h2>
              <p className="mt-4 text-[0.93rem] leading-7 text-muted">{pick(region.aeoSummary)}</p>
            </div>

            <div className="mt-10">
              <SectionHeading
                eyebrow={pick({ en: "Priority service areas", hi: "प्राथमिक सेवा क्षेत्र" })}
                title={pick({
                  en: `Focus programmes in ${region.name.en}`,
                  hi: `${region.name.hi} में प्रमुख सेवा कार्यक्रम`,
                })}
              />
              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                {priorityServices.map((srv, idx) => (
                  <Reveal key={srv.slug} delay={idx * 0.04}>
                    <Link
                      to={`/our-work/${srv.slug}`}
                      className="group flex h-full flex-col border border-line bg-white p-5 transition hover:border-gold"
                    >
                      <div className="flex items-center justify-between">
                        <span className="flex h-10 w-10 items-center justify-center bg-ivory text-gold-dark">
                          <ServiceIcon name={srv.icon} size={18} />
                        </span>
                        <span className="font-display text-lg text-gold-dark">{srv.number}</span>
                      </div>
                      <h3 className="mt-4 font-display text-[1.35rem] text-navy group-hover:text-maroon">
                        {pick(srv.title)}
                      </h3>
                      <p className="mt-2 text-[0.8rem] leading-6 text-muted">{pick(srv.short)}</p>
                      <span className="link-arrow mt-auto pt-4">
                        {t("learnMore")} <ArrowRight size={12} aria-hidden="true" />
                      </span>
                    </Link>
                  </Reveal>
                ))}
              </div>
            </div>

            {region.updates?.length ? (
              <div className="mt-12">
                <SectionHeading
                  eyebrow={pick({ en: "Weekly rollout log", hi: "साप्ताहिक प्रगति अभिलेख" })}
                  title={pick({ en: "Latest regional updates", hi: "नवीनतम क्षेत्रीय अद्यतन" })}
                />
                <div className="mt-6 space-y-3">
                  {region.updates.map((upd) => (
                    <div key={upd.date} className="border border-line bg-white p-5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-gold-dark">
                          <CalendarDays size={12} aria-hidden="true" /> {upd.date}
                        </span>
                        <span className="border border-emerald-700/20 bg-emerald-50 px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.1em] text-emerald-800">
                          {upd.status}
                        </span>
                      </div>
                      <h3 className="mt-2 font-display text-xl text-navy">{pick(upd.title)}</h3>
                      <p className="mt-1.5 text-[0.82rem] leading-6 text-muted">{pick(upd.detail)}</p>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}

            {faqItems.length ? (
              <div className="mt-12">
                <SectionHeading
                  eyebrow={pick({ en: "Local questions", hi: "स्थानीय प्रश्न" })}
                  title={pick({ en: `Frequently asked about ${region.name.en}`, hi: `${region.name.hi} से जुड़े सामान्य प्रश्न` })}
                  className="mb-6"
                />
                <Accordion items={faqItems} defaultOpen={0} />
              </div>
            ) : null}
          </div>

          <aside className="lg:col-span-4">
            <div className="sticky top-28 space-y-5">
              <div className="border border-line bg-white p-6">
                <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-gold-dark">
                  {pick({ en: "Coverage & local zones", hi: "कवरेज एवं स्थानीय क्षेत्र" })}
                </p>
                <ul className="mt-4 space-y-2.5 text-[0.82rem] text-navy">
                  {region.localities.map((loc) => (
                    <li key={loc.en} className="flex items-start gap-2.5">
                      <CheckCircle2 size={14} className="mt-1 shrink-0 text-gold-dark" aria-hidden="true" />
                      <span>{pick(loc)}</span>
                    </li>
                  ))}
                </ul>

                {region.pinCodes?.length ? (
                  <div className="mt-5 border-t border-line pt-4">
                    <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-muted">
                      {pick({ en: "Primary PIN codes", hi: "प्रमुख पिन कोड" })}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {region.pinCodes.map((pin) => (
                        <span key={pin} className="border border-line bg-ivory px-2.5 py-1 text-[10px] font-semibold text-navy">
                          {pin}
                        </span>
                      ))}
                    </div>
                  </div>
                ) : null}

                <div className="mt-6 space-y-2.5">
                  <Link to="/volunteer" className="btn btn-navy w-full">
                    <Users size={14} aria-hidden="true" /> {pick({ en: `Volunteer in ${region.name.en}`, hi: `${region.name.hi} में स्वयंसेवा करें` })}
                  </Link>
                  <Link to="/contact" className="btn btn-outline w-full">
                    {t("contactUs")}
                  </Link>
                </div>
              </div>

              <div className="border border-gold/40 bg-navy p-6 text-ivory">
                <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-gold">
                  {t("registeredOffice")}
                </p>
                <address className="mt-3 text-[0.8rem] not-italic leading-6 text-ivory/75">
                  {t("registeredAddress")}
                </address>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="section-pad bg-ivory">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow={pick({ en: "Connected expansion hubs", hi: "अन्य विस्तार केंद्र" })}
              title={pick({ en: "Other Uttar Pradesh & India regions", hi: "अन्य उत्तर प्रदेश एवं भारत क्षेत्र" })}
            />
            <Link to="/locations" className="link-arrow">
              {pick({ en: "View all regions", hi: "सभी क्षेत्र देखें" })} <ArrowRight size={13} />
            </Link>
          </div>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {otherRegions.map((item) => (
              <Link
                key={item.slug}
                to={`/locations/${item.slug}`}
                className="group flex items-center justify-between border border-line bg-white p-5 transition hover:border-gold"
              >
                <div>
                  <p className="text-[8.5px] font-bold uppercase tracking-[0.14em] text-gold-dark">{pick(item.launchWindow)}</p>
                  <p className="mt-1 font-display text-xl text-navy group-hover:text-maroon">{pick(item.name)}</p>
                  <p className="text-[10px] text-muted">{pick(item.state)}</p>
                </div>
                <ArrowRight size={15} className="text-gold-dark transition group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
