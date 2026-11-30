import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, FileCheck2, FileText, Lock, ReceiptText, ShieldCheck, Users } from "lucide-react";
import { useLang } from "../lib/i18n";
import { transparencyDocs } from "../data/site";
import { Action, InlineNotice, PageHero, SectionHeading } from "../components/ui";
import { Reveal } from "../components/Reveal";
import { seoCopy, useSeo } from "../lib/useSeo";

const commitments = [
  {
    icon: Users,
    title: { en: "Named governance", hi: "स्पष्ट संचालन" },
    text: { en: "The first trustee board and its roles are published as provided in the Trust Deed.", hi: "प्रथम न्यासी मंडल और उसकी भूमिकाएँ ट्रस्ट डीड के अनुसार प्रकाशित हैं।" },
  },
  {
    icon: ReceiptText,
    title: { en: "Financial stewardship", hi: "वित्तीय जिम्मेदारी" },
    text: { en: "The Trust intends to maintain responsible records of funds and materials received and used.", hi: "ट्रस्ट प्राप्त और उपयोग किए गए धन एवं सामग्री का जिम्मेदार अभिलेख रखना चाहता है।" },
  },
  {
    icon: FileCheck2,
    title: { en: "Verified publication", hi: "सत्यापित प्रकाशन" },
    text: { en: "Only documents verified and approved for public release will become downloadable here.", hi: "केवल सत्यापित और सार्वजनिक प्रकाशन हेतु अनुमोदित दस्तावेज़ ही यहाँ डाउनलोड योग्य होंगे।" },
  },
  {
    icon: ShieldCheck,
    title: { en: "Privacy by design", hi: "गोपनीयता-केंद्रित रचना" },
    text: { en: "Beneficiary and donor personal information will not be published as open records.", hi: "लाभार्थी और दानकर्ता की व्यक्तिगत जानकारी खुले अभिलेख के रूप में प्रकाशित नहीं की जाएगी।" },
  },
];

export default function Transparency() {
  useSeo(seoCopy.transparency);
  const { t, pick } = useLang();

  return (
    <>
      <PageHero
        eyebrow={pick({ en: "Public record & accountability", hi: "सार्वजनिक अभिलेख एवं जवाबदेही" })}
        title={pick({ en: "Transparency is a practice, not a promise on a page.", hi: "पारदर्शिता पृष्ठ पर लिखा वादा नहीं, एक अभ्यास है।" })}
        intro={pick({
          en: "This page separates what is publicly available today from what remains pending verification or approval. No registration, tax exemption or financial result is claimed without an approved document.",
          hi: "यह पृष्ठ आज उपलब्ध सार्वजनिक जानकारी और जो सत्यापन या अनुमोदन की प्रतीक्षा में है, दोनों को अलग करता है। अनुमोदित दस्तावेज़ के बिना किसी पंजीकरण, कर छूट या वित्तीय परिणाम का दावा नहीं किया गया है।",
        })}
        image="/assets/images/services/social-welfare.jpg"
        imageAlt="Illustrative photograph of a volunteer supporting an elderly couple"
        breadcrumb={t("transparency")}
      >
        <Action to="/contact" variant="gold">{pick({ en: "Raise an information request", hi: "सूचना अनुरोध करें" })}</Action>
        <Action to="/trustees" variant="light">{t("trustees")}</Action>
      </PageHero>

      <section className="bg-ivory py-6">
        <div className="container-page">
          <InlineNotice variant="legal" title={pick({ en: "Important legal disclosure", hi: "महत्वपूर्ण कानूनी प्रकटीकरण" })}>
            {t("registrationCaution")}
          </InlineNotice>
        </div>
      </section>

      <section className="section-pad bg-paper">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-5">
              <SectionHeading
                eyebrow={pick({ en: "Trust overview", hi: "ट्रस्ट परिचय" })}
                title={pick({ en: "What the public can verify today.", hi: "आज जनता क्या सत्यापित कर सकती है।" })}
                intro={pick({
                  en: "Maa Shiva Sewa Sansthan Trust is a public charitable and non-profit trust established in 2026, with a stated scope across India and a registered office in Ayodhya, Uttar Pradesh. Its seven service areas and thirty objectives are published across this website.",
                  hi: "माँ शिवा सेवा संस्थान ट्रस्ट वर्ष 2026 में स्थापित सार्वजनिक धर्मार्थ एवं गैर-लाभकारी ट्रस्ट है, जिसका घोषित क्षेत्र सम्पूर्ण भारत और पंजीकृत कार्यालय अयोध्या, उत्तर प्रदेश में है। इसकी सात सेवा श्रेणियाँ और तीस उद्देश्य इस वेबसाइट पर प्रकाशित हैं।",
                })}
              />
              <div className="mt-6 flex flex-wrap gap-2">
                <span className="border border-line bg-white px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.1em] text-navy">{pick({ en: "Established 2026", hi: "स्थापना 2026" })}</span>
                <span className="border border-line bg-white px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.1em] text-navy">{pick({ en: "Scope: India", hi: "क्षेत्र: भारत" })}</span>
                <span className="border border-line bg-white px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.1em] text-navy">{pick({ en: "7 service areas", hi: "7 सेवा क्षेत्र" })}</span>
              </div>
              <div className="mt-6">
                <Action to="/faq" variant="outline">{t("faq")}</Action>
              </div>
            </Reveal>
            <Reveal delay={0.08} className="lg:col-span-7">
              <div className="grid gap-px border border-line bg-line sm:grid-cols-2">
                {commitments.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title.en} className="bg-white p-5">
                      <Icon size={19} className="text-gold-dark" strokeWidth={1.6} aria-hidden="true" />
                      <h3 className="mt-3 font-display text-xl text-navy">{pick(item.title)}</h3>
                      <p className="mt-1.5 text-[0.8rem] leading-6 text-muted">{pick(item.text)}</p>
                    </div>
                  );
                })}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="documents" className="section-pad bg-ivory">
        <div className="container-page">
          <SectionHeading
            eyebrow={pick({ en: "Document library", hi: "दस्तावेज़ पुस्तकालय" })}
            title={pick({ en: "Published, pending and private information.", hi: "प्रकाशित, लंबित एवं निजी जानकारी।" })}
            intro={pick({
              en: "An available document can be downloaded. A pending document has no public copy yet. A restricted item is private financial or personal information and is not published as an open download.",
              hi: "उपलब्ध दस्तावेज़ डाउनलोड किया जा सकता है। लंबित दस्तावेज़ की सार्वजनिक प्रति अभी नहीं है। प्रतिबंधित वस्तु निजी वित्तीय या व्यक्तिगत जानकारी है और खुले डाउनलोड के रूप में प्रकाशित नहीं की जाती।",
            })}
          />
          <div className="mt-9 divide-y divide-line border-y border-line">
            {transparencyDocs.map((doc, index) => {
              const available = doc.status === "available";
              const restricted = doc.status === "restricted";
              return (
                <Reveal key={doc.title.en} delay={index * 0.03}>
                  <article className="grid gap-4 py-5 sm:grid-cols-12 sm:items-center">
                    <div className="sm:col-span-8">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className={`inline-flex items-center gap-1.5 border px-2 py-0.5 text-[8px] font-bold uppercase tracking-[0.12em] ${
                          available ? "border-green-800/25 bg-green-900/5 text-green-900" : restricted ? "border-navy/20 bg-navy/5 text-navy" : "border-gold-dark/30 bg-gold/10 text-gold-dark"
                        }`}>
                          {available ? <FileCheck2 size={10} aria-hidden="true" /> : restricted ? <Lock size={10} aria-hidden="true" /> : <FileText size={10} aria-hidden="true" />}
                          {available ? t("available") : restricted ? t("restricted") : t("docPending")}
                        </span>
                        <span className="text-[9px] uppercase tracking-[0.1em] text-muted">{doc.type} · {pick(doc.note)}</span>
                      </div>
                      <h3 className="mt-2 font-display text-[1.35rem] leading-6 text-navy">{pick(doc.title)}</h3>
                      <p className="mt-1 max-w-2xl text-[0.8rem] leading-6 text-muted">{pick(doc.desc)}</p>
                    </div>
                    <div className="sm:col-span-4 sm:text-right">
                      {available ? (
                        <a href={doc.file} download target="_blank" rel="noopener noreferrer" className="btn btn-navy !min-h-[40px] !py-2">
                          {t("download")} <FileText size={13} aria-hidden="true" />
                        </a>
                      ) : (
                        <button type="button" disabled className="btn !min-h-[40px] !cursor-not-allowed !border-line !bg-transparent !py-2 !text-muted/60">
                          {restricted ? t("restricted") : t("docPending")} <Lock size={12} aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-7">
            <InlineNotice variant="caution" title={pick({ en: "Foreign contribution notice", hi: "विदेशी अंशदान सूचना" })}>
              {t("fcraCaution")}
            </InlineNotice>
          </div>
        </div>
      </section>

      <section className="section-pad bg-paper">
        <div className="container-page grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <SectionHeading
              eyebrow={pick({ en: "Governance & accountability", hi: "संचालन एवं जवाबदेही" })}
              title={pick({ en: "A responsible record is built quietly, one entry at a time.", hi: "जिम्मेदार अभिलेख चुपचाप, एक-एक प्रविष्टि से बनता है।" })}
              intro={pick({
                en: "The Trust's intended governance approach includes appropriate records for every material act of support, documented permissions where required, restricted access to personal data and clear separation between verified information and planning content.",
                hi: "ट्रस्ट की प्रस्तावित संचालन प्रणाली में सहायता के प्रत्येक महत्वपूर्ण कार्य का उचित अभिलेख, जहाँ आवश्यक हो प्रलेखित अनुमति, व्यक्तिगत डेटा तक सीमित पहुँच और सत्यापित जानकारी तथा नियोजन सामग्री के बीच स्पष्ट अंतर शामिल है।",
              })}
            />
            <ul className="mt-6 space-y-3">
              {[
                { en: "Annual reports and financial statements will be published after preparation and approval.", hi: "वार्षिक रिपोर्ट और वित्तीय विवरण तैयार एवं अनुमोदित होने के बाद प्रकाशित किए जाएँगे।" },
                { en: "Donation acknowledgement and official receipt procedures will be established before live giving opens.", hi: "लाइव दान शुरू होने से पहले दान पावती और आधिकारिक रसीद प्रक्रिया स्थापित की जाएगी।" },
                { en: "The Trust Deed will be published only after verification that the public copy is approved for release.", hi: "ट्रस्ट डीड की सार्वजनिक प्रति जारी करने की स्वीकृति के सत्यापन के बाद ही प्रकाशित की जाएगी।" },
                { en: "No government affiliation, CSR approval or foreign contribution permission is claimed.", hi: "किसी सरकारी संबद्धता, CSR स्वीकृति या विदेशी अंशदान अनुमति का दावा नहीं है।" },
              ].map((line) => (
                <li key={line.en} className="flex items-start gap-3 border-b border-line pb-3 text-[0.85rem] leading-6 text-muted">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold-dark" aria-hidden="true" />
                  {pick(line)}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="border border-gold/35 bg-navy p-7 text-ivory">
              <FileCheck2 size={22} className="text-gold" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="mt-4 font-display text-2xl text-ivory">{pick({ en: "Need a verified document?", hi: "सत्यापित दस्तावेज़ चाहिए?" })}</h3>
              <p className="mt-3 text-[0.82rem] leading-6 text-ivory/60">
                {pick({
                  en: "This frontend demonstration does not yet have an authenticated document-request workflow. Until direct official contact details are published, submit a request through the enquiry form. Do not send payment or sensitive identity documents in the current demo.",
                  hi: "इस फ्रंटएंड प्रदर्शन में अभी प्रमाणित दस्तावेज़ अनुरोध प्रणाली नहीं है। आधिकारिक संपर्क विवरण प्रकाशित होने तक पूछताछ फॉर्म से अनुरोध करें। वर्तमान डेमो में भुगतान या संवेदनशील पहचान दस्तावेज़ न भेजें।",
                })}
              </p>
              <div className="mt-5">
                <Link to="/contact" className="btn btn-gold w-full">{t("contactUs")} <ArrowRight size={13} /></Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
