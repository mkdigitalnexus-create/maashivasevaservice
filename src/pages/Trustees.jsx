import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BadgeCheck, Landmark, UserRound } from "lucide-react";
import { useLang } from "../lib/i18n";
import { trustees } from "../data/site";
import { Action, InlineNotice, Ornament, PageHero, SectionHeading } from "../components/ui";
import { Reveal } from "../components/Reveal";
import { BrandSeal } from "../components/Brand";
import { seoCopy, useSeo } from "../lib/useSeo";

export default function Trustees() {
  useSeo(seoCopy.trustees);
  const { t, pick } = useLang();

  return (
    <>
      <PageHero
        eyebrow={pick({ en: "Governance & stewardship", hi: "संचालन एवं जिम्मेदारी" })}
        title={pick({ en: "The first trustee board.", hi: "प्रथम न्यासी मंडल।" })}
        intro={pick({
          en: "The Trust's first board is listed below as provided in the Trust Deed. It includes the founder, secretary, treasurer and trustees entrusted with responsible governance of the Trust.",
          hi: "ट्रस्ट का प्रथम न्यासी मंडल नीचे ट्रस्ट डीड के अनुसार दिया गया है। इसमें संस्थापक, सचिव, कोषाध्यक्ष और न्यासी शामिल हैं, जिन्हें ट्रस्ट के जिम्मेदार संचालन का दायित्व सौंपा गया है।",
        })}
        breadcrumb={t("trustees")}
      >
        <Action to="/transparency" variant="gold">{t("viewTransparency")}</Action>
        <Action to="/contact" variant="light">{t("contactUs")}</Action>
      </PageHero>

      <section className="bg-ivory py-10">
        <div className="container-page grid gap-5 sm:grid-cols-3">
          {[
            { value: "05", label: { en: "Members of the first board", hi: "प्रथम मंडल के सदस्य" } },
            { value: "2026", label: { en: "Trust established", hi: "ट्रस्ट की स्थापना" } },
            { value: "01", label: { en: "Public charitable trust", hi: "सार्वजनिक धर्मार्थ ट्रस्ट" } },
          ].map((item, index) => (
            <div key={item.value} className={`flex items-center gap-4 ${index > 0 ? "border-line sm:border-l sm:pl-6" : ""}`}>
              <span className="font-display text-3xl text-gold-dark">{item.value}</span>
              <span className="text-[10px] font-semibold uppercase leading-4 tracking-[0.1em] text-navy">{pick(item.label)}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section-pad bg-paper">
        <div className="container-page">
          <SectionHeading
            align="center"
            eyebrow={pick({ en: "Board of trustees", hi: "न्यासी मंडल" })}
            title={pick({ en: "Named responsibility. Shared accountability.", hi: "स्पष्ट दायित्व। साझा जवाबदेही।" })}
            intro={t("trusteesNote")}
            className="mb-12"
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {trustees.map((trustee, index) => (
              <Reveal key={trustee.name.en} delay={index * 0.05} className={index === 0 ? "sm:col-span-2 lg:col-span-2" : ""}>
                <article className={`group relative flex h-full overflow-hidden border border-line bg-white transition duration-300 hover:border-gold/70 ${index === 0 ? "flex-col sm:flex-row" : "flex-col"}`}>
                  <div className={`relative flex shrink-0 items-center justify-center overflow-hidden bg-navy ${index === 0 ? "min-h-[230px] sm:w-[43%]" : "aspect-[4/3]"}`}>
                    <div className="grain absolute inset-0 opacity-15" aria-hidden="true" />
                    <div className="absolute inset-5 border border-gold/20" aria-hidden="true" />
                    <div className="absolute h-28 w-28 rounded-full border border-gold/20" aria-hidden="true" />
                    <span className="relative flex h-24 w-24 items-center justify-center rounded-full border border-gold/45 bg-navy-deep font-display text-3xl text-gold-soft">
                      {trustee.initials}
                    </span>
                    <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 text-[8px] font-semibold uppercase tracking-[0.12em] text-ivory/40">
                      <UserRound size={10} aria-hidden="true" /> {pick({ en: "Neutral placeholder", hi: "निष्पक्ष प्लेसहोल्डर" })}
                    </span>
                    {index === 0 ? (
                      <span className="absolute right-4 top-4 border border-gold/45 bg-navy-deep/90 px-2.5 py-1 text-[8px] font-bold uppercase tracking-[0.13em] text-gold">
                        {pick({ en: "Founder", hi: "संस्थापक" })}
                      </span>
                    ) : null}
                  </div>
                  <div className="flex flex-1 flex-col justify-center p-6">
                    <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-gold-dark">
                      {pick({
                        founder: { en: "Founder, Settlor & Managing Trustee", hi: "संस्थापक, निर्धारक एवं प्रबंध न्यासी" },
                        secretary: { en: "Secretary", hi: "सचिव" },
                        trustee: { en: "Trustee", hi: "न्यासी" },
                        treasurer: { en: "Treasurer", hi: "कोषाध्यक्ष" },
                      }[trustee.roleKey])}
                    </p>
                    <h3 className="mt-2 font-display text-[1.65rem] leading-tight text-navy">{pick(trustee.name)}</h3>
                    <p className="mt-1 text-[0.78rem] text-muted">
                      {pick({
                        founder: { en: "Founder, Settlor & Managing Trustee", hi: "संस्थापक, निर्धारक एवं प्रबंध न्यासी" },
                        secretary: { en: "Secretary", hi: "सचिव" },
                        trustee: { en: "Trustee", hi: "न्यासी" },
                        treasurer: { en: "Treasurer", hi: "कोषाध्यक्ष" },
                      }[trustee.roleKey])}
                    </p>
                    <p className="mt-4 flex items-start gap-2 border-t border-line pt-3 text-[9px] leading-4 text-muted">
                      <BadgeCheck size={12} className="mt-0.5 shrink-0 text-gold-dark" aria-hidden="true" />
                      {pick({ en: "Authentic photograph, approved biography and qualifications will be published only when supplied and verified.", hi: "प्रामाणिक तस्वीर, अनुमोदित जीवनी और योग्यता केवल उपलब्ध एवं सत्यापित होने पर प्रकाशित की जाएगी।" })}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
            <Reveal delay={0.2}>
              <div className="flex h-full flex-col items-center justify-center border border-gold/40 bg-ivory p-7 text-center">
                <BrandSeal className="h-24 w-24" />
                <p className="mt-4 font-hi text-lg text-navy">॥ सेवा परमो धर्मः ॥</p>
                <p className="mt-2 text-[10px] leading-5 text-muted">
                  {pick({ en: "The board is entrusted with the Trust's objects, records and responsible use of resources.", hi: "मंडल को ट्रस्ट के उद्देश्यों, अभिलेखों और संसाधनों के जिम्मेदार उपयोग का दायित्व सौंपा गया है।" })}
                </p>
                <Link to="/transparency" className="link-arrow mt-5">{t("viewTransparency")} <ArrowRight size={12} /></Link>
              </div>
            </Reveal>
          </div>

          <div className="mt-7">
            <InlineNotice variant="legal" title={pick({ en: "About these profiles", hi: "इन प्रोफ़ाइल के बारे में" })}>
              {t("trusteesNote")}
            </InlineNotice>
          </div>
        </div>
      </section>

      <section className="section-pad bg-ivory">
        <div className="container-page grid items-center gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow">{pick({ en: "Governance", hi: "संचालन" })}</p>
            <h2 className="display mt-4 text-[2.1rem] text-navy sm:text-[2.6rem]">{pick({ en: "Responsibility is a trust within the Trust.", hi: "जिम्मेदारी ट्रस्ट के भीतर एक और विश्वास है।" })}</h2>
            <p className="mt-4 max-w-2xl text-[0.9rem] leading-7 text-muted">
              {pick({
                en: "The Trust intends to act through lawful, documented decisions; maintain appropriate records; keep personal and beneficiary information private; and publish verified organisational information. No role on this page should be interpreted as a claim of government appointment or external endorsement.",
                hi: "ट्रस्ट विधिसम्मत, प्रलेखित निर्णयों के माध्यम से कार्य करना; उचित अभिलेख रखना; व्यक्तिगत और लाभार्थी जानकारी गोपनीय रखना तथा सत्यापित संगठनात्मक जानकारी प्रकाशित करना चाहता है। इस पृष्ठ पर किसी भूमिका को सरकारी नियुक्ति या बाहरी अनुमोदन के दावे के रूप में न समझा जाए।",
              })}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Action to="/transparency" variant="navy">{t("viewTransparency")}</Action>
              <Action to="/contact" variant="outline">{t("contactUs")}</Action>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="border border-line bg-white p-6">
              <Landmark size={20} className="text-gold-dark" strokeWidth={1.6} aria-hidden="true" />
              <h3 className="mt-4 font-display text-xl text-navy">{pick({ en: "Trustee board as provided", hi: "दिया गया न्यासी मंडल" })}</h3>
              <ol className="mt-4 divide-y divide-line">
                {trustees.map((trustee) => (
                  <li key={trustee.name.en} className="flex items-center justify-between gap-3 py-2.5">
                    <span className="text-[0.78rem] font-medium text-navy">{pick(trustee.name)}</span>
                    <span className="text-right text-[8px] font-bold uppercase tracking-[0.1em] text-gold-dark">
                      {pick({
                        founder: { en: "Managing Trustee", hi: "प्रबंध न्यासी" },
                        secretary: { en: "Secretary", hi: "सचिव" },
                        trustee: { en: "Trustee", hi: "न्यासी" },
                        treasurer: { en: "Treasurer", hi: "कोषाध्यक्ष" },
                      }[trustee.roleKey])}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-navy py-14 text-ivory">
        <div className="container-page flex flex-col items-center text-center">
          <Ornament light />
          <h2 className="display mt-4 text-[1.9rem] text-ivory sm:text-[2.4rem]">{pick({ en: "Public information, available for review.", hi: "सार्वजनिक जानकारी, समीक्षा के लिए उपलब्ध।" })}</h2>
          <p className="mt-3 max-w-xl text-[0.84rem] leading-6 text-ivory/55">
            {pick({ en: "Read what is available today, what remains pending and how the Trust intends to publish approved documents.", hi: "आज क्या उपलब्ध है, क्या लंबित है और ट्रस्ट अनुमोदित दस्तावेज़ कैसे प्रकाशित करना चाहता है, जानें।" })}
          </p>
          <div className="mt-6"><Action to="/transparency" variant="gold">{t("viewTransparency")}</Action></div>
        </div>
      </section>
    </>
  );
}
