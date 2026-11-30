import React from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, CalendarDays, Info, MapPin, ShieldCheck } from "lucide-react";
import { useLang } from "../lib/i18n";
import { campaigns } from "../data/site";
import { getService } from "../data/services";
import { Action, InlineNotice, PageHero, SampleBadge } from "../components/ui";
import { Reveal } from "../components/Reveal";
import CampaignCard from "../components/CampaignCard";
import { useSeo } from "../lib/useSeo";

export default function ActivityDetail() {
  const { slug } = useParams();
  const { t, pick } = useLang();
  const campaign = campaigns.find((item) => item.slug === slug);
  const relatedService = campaign ? getService(campaign.relatedService) : null;

  useSeo({
    title: campaign ? pick(campaign.title) : "Campaign planning preview",
    description: campaign ? pick(campaign.excerpt) : "A planning preview from Maa Shiva Sewa Sansthan Trust.",
    image: campaign?.image,
    type: "article",
  });

  if (!campaign) return <Navigate to="/activities" replace />;

  const relatedCampaigns = campaigns.filter((item) => item.slug !== campaign.slug).slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow={`${pick(campaign.categoryLabel)} · ${t("planned")}`}
        title={pick(campaign.title)}
        intro={pick(campaign.excerpt)}
        image={campaign.image}
        imageAlt={campaign.imageAlt}
        breadcrumb={`${t("activities")} / ${pick(campaign.title)}`}
      >
        <span className="inline-flex items-center gap-2 border border-gold/40 bg-gold/10 px-4 py-3 text-[10px] font-bold uppercase tracking-[0.12em] text-gold-soft">
          <CalendarDays size={13} aria-hidden="true" /> {pick(campaign.date)}
        </span>
        <span className="inline-flex items-center gap-2 border border-ivory/20 px-4 py-3 text-[10px] font-bold uppercase tracking-[0.1em] text-ivory/70">
          <MapPin size={13} aria-hidden="true" /> {pick(campaign.location)}
        </span>
      </PageHero>

      <section className="bg-ivory py-8">
        <div className="container-page flex flex-wrap items-center justify-between gap-3">
          <Link to="/activities" className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.12em] text-navy transition hover:text-maroon">
            <ArrowLeft size={13} /> {t("backToActivities")}
          </Link>
          <div className="flex items-center gap-3">
            <SampleBadge>{pick({ en: "Planning preview", hi: "नियोजन पूर्वावलोकन" })}</SampleBadge>
            <span className="text-[9px] uppercase tracking-[0.1em] text-muted">{pick({ en: "Not a completed activity", hi: "पूर्ण गतिविधि नहीं" })}</span>
          </div>
        </div>
      </section>

      <section className="section-pad bg-paper">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-8">
            <p className="eyebrow">{pick({ en: "The proposal", hi: "प्रस्ताव" })}</p>
            <h2 className="display mt-4 text-[2rem] text-navy sm:text-[2.5rem]">{pick({ en: "What is intended, and what is not yet confirmed.", hi: "क्या प्रस्तावित है, और क्या अभी पुष्ट नहीं है।" })}</h2>
            <div className="mt-6 space-y-4 text-[0.93rem] leading-7 text-muted">
              {campaign.description.map((paragraph, index) => (
                <p key={index}>{pick(paragraph)}</p>
              ))}
            </div>

            <div className="mt-7">
              <InlineNotice variant="legal" title={pick({ en: "Status disclosure", hi: "स्थिति प्रकटीकरण" })}>
                {t("campaignNote")}
              </InlineNotice>
            </div>

            <div className="mt-8 border border-line bg-white p-6">
              <div className="flex items-start gap-3">
                <Info size={18} className="mt-0.5 shrink-0 text-gold-dark" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-xl text-navy">{pick({ en: "How you can participate", hi: "आप कैसे भाग ले सकते हैं" })}</h3>
                  <p className="mt-2 text-[0.85rem] leading-6 text-muted">{pick(campaign.interested)}</p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <Action to="/volunteer" variant="navy">{t("volunteerShort")}</Action>
                    <Action to="/contact" variant="outline">{pick({ en: "Ask a question", hi: "प्रश्न पूछें" })}</Action>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-10">
              <h3 className="font-display text-2xl text-navy">{pick({ en: "Illustrative gallery", hi: "उदाहरणात्मक गैलरी" })}</h3>
              <p className="mt-1 text-[10px] leading-5 text-muted">
                {pick({ en: "Design placeholders for the proposed activity theme. These images are not documentary evidence of this campaign.", hi: "प्रस्तावित गतिविधि विषय के लिए डिज़ाइन प्लेसहोल्डर। ये तस्वीरें इस अभियान का प्रमाण नहीं हैं।" })}
              </p>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {campaign.gallery.map((image, index) => (
                  <img
                    key={`${image}-${index}`}
                    src={image}
                    alt={index === 0 ? campaign.imageAlt : "Illustrative photograph related to the proposed activity theme"}
                    loading="lazy"
                    width="480"
                    height="360"
                    className="aspect-[4/3] w-full border border-line object-cover"
                  />
                ))}
              </div>
            </div>
          </div>

          <aside className="lg:col-span-4">
            <div className="sticky top-28 space-y-4">
              <div className="border border-line bg-white p-6">
                <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-gold-dark">{pick({ en: "Activity information", hi: "गतिविधि जानकारी" })}</p>
                <dl className="mt-4 space-y-4">
                  <div className="border-b border-line pb-3">
                    <dt className="text-[9px] uppercase tracking-[0.1em] text-muted">{t("statusLabel")}</dt>
                    <dd className="mt-1 inline-flex items-center gap-2 text-[12px] font-semibold text-navy">
                      <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" /> {t("planned")}
                    </dd>
                  </div>
                  <div className="border-b border-line pb-3">
                    <dt className="text-[9px] uppercase tracking-[0.1em] text-muted">{t("dateLabel")}</dt>
                    <dd className="mt-1 flex items-start gap-2 text-[12px] font-semibold leading-5 text-navy">
                      <CalendarDays size={13} className="mt-0.5 shrink-0 text-gold-dark" aria-hidden="true" /> {pick(campaign.date)}
                    </dd>
                  </div>
                  <div className="border-b border-line pb-3">
                    <dt className="text-[9px] uppercase tracking-[0.1em] text-muted">{t("locationLabel")}</dt>
                    <dd className="mt-1 flex items-start gap-2 text-[12px] font-semibold leading-5 text-navy">
                      <MapPin size={13} className="mt-0.5 shrink-0 text-gold-dark" aria-hidden="true" /> {pick(campaign.location)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[9px] uppercase tracking-[0.1em] text-muted">{pick({ en: "Service area", hi: "सेवा क्षेत्र" })}</dt>
                    <dd className="mt-1 text-[12px] font-semibold text-navy">{relatedService ? pick(relatedService.title) : pick(campaign.categoryLabel)}</dd>
                  </div>
                </dl>
                {relatedService ? (
                  <Link to={`/our-work/${relatedService.slug}`} className="link-arrow mt-5">
                    {pick({ en: "View related service", hi: "संबंधित सेवा देखें" })} <ArrowRight size={12} />
                  </Link>
                ) : null}
              </div>
              <div className="border border-gold/35 bg-ivory p-5">
                <div className="flex gap-3">
                  <ShieldCheck size={17} className="mt-0.5 shrink-0 text-gold-dark" aria-hidden="true" />
                  <p className="text-[10px] leading-5 text-navy">
                    {pick({ en: "All activities require appropriate approvals, safe arrangements and consent before they are delivered or published as confirmed.", hi: "सभी गतिविधियों के संचालन या पुष्ट के रूप में प्रकाशन से पहले उचित अनुमति, सुरक्षित व्यवस्था और सहमति आवश्यक है।" })}
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="section-pad bg-ivory">
        <div className="container-page">
          <div className="mb-7 flex items-end justify-between">
            <div>
              <p className="eyebrow">{pick({ en: "Continue exploring", hi: "और देखें" })}</p>
              <h2 className="display mt-3 text-[1.9rem] text-navy sm:text-[2.3rem]">{pick({ en: "Other planned activities", hi: "अन्य नियोजित गतिविधियाँ" })}</h2>
            </div>
            <Link to="/activities" className="link-arrow hidden sm:inline-flex">{t("viewAllActivities")} <ArrowRight size={13} /></Link>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {relatedCampaigns.map((item) => (
              <CampaignCard key={item.slug} campaign={item} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy py-14 text-ivory">
        <div className="container-narrow text-center">
          <h2 className="display text-[1.9rem] text-ivory sm:text-[2.3rem]">{pick({ en: "Support should begin with understanding.", hi: "सहयोग की शुरुआत समझ से होनी चाहिए।" })}</h2>
          <p className="mx-auto mt-3 max-w-lg text-[0.84rem] leading-6 text-ivory/55">
            {pick({ en: "Read the related service objectives, or speak with the Trust about responsible participation.", hi: "संबंधित सेवा उद्देश्य पढ़ें, या जिम्मेदार सहभागिता के बारे में ट्रस्ट से बात करें।" })}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {relatedService ? <Action to={`/our-work/${relatedService.slug}`} variant="gold">{pick({ en: "Understand the service", hi: "सेवा समझें" })}</Action> : null}
            <Action to="/contact" variant="light">{t("contactUs")}</Action>
          </div>
        </div>
      </section>
    </>
  );
}
