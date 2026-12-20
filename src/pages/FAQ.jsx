import React from "react";
import { HelpCircle, MessageSquare } from "lucide-react";
import { useLang } from "../lib/i18n";
import { faqs } from "../data/site";
import { Accordion, Action, InlineNotice, Ornament, PageHero, SectionHeading } from "../components/ui";
import { seoCopy, useSeo } from "../lib/useSeo";

export default function FAQ() {
  useSeo({ ...seoCopy.faq, faqs });
  const { t, pick } = useLang();
  const items = faqs.map((item) => ({ q: pick(item.q), a: pick(item.a) }));

  return (
    <>
      <PageHero
        eyebrow={pick({ en: "Frequently asked questions", hi: "सामान्य प्रश्न" })}
        title={pick({ en: "Clear answers, especially about what is not yet true.", hi: "स्पष्ट उत्तर, विशेषकर जो अभी सत्य नहीं है उसके बारे में।" })}
        intro={pick({
          en: "Questions about the Trust, its service areas, donations, volunteering, last-rite assistance and documents are answered here without unverified claims.",
          hi: "ट्रस्ट, उसके सेवा क्षेत्रों, दान, स्वयंसेवा, अंतिम संस्कार सहायता और दस्तावेज़ों से जुड़े प्रश्नों के उत्तर यहाँ बिना किसी असत्यापित दावे के दिए गए हैं।",
        })}
        breadcrumb={t("faq")}
      >
        <Action to="/contact" variant="gold">{pick({ en: "Ask another question", hi: "अन्य प्रश्न पूछें" })}</Action>
      </PageHero>

      <section className="section-pad bg-paper">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <div className="sticky top-28">
              <p className="eyebrow">{pick({ en: "Help centre", hi: "सहायता केंद्र" })}</p>
              <h2 className="display mt-4 text-[2rem] text-navy">{pick({ en: "If your question is not here, write to us.", hi: "यदि आपका प्रश्न यहाँ नहीं है, तो हमें लिखें।" })}</h2>
              <p className="mt-4 text-[0.88rem] leading-7 text-muted">
                {pick({ en: "The enquiry form is the current public channel while verified telephone and email details are pending. Please do not send payment details or sensitive documents through the demonstration form.", hi: "सत्यापित टेलीफोन और ईमेल विवरण लंबित होने तक पूछताछ फॉर्म वर्तमान सार्वजनिक माध्यम है। कृपया प्रदर्शन फॉर्म के माध्यम से भुगतान विवरण या संवेदनशील दस्तावेज़ न भेजें।" })}
              </p>
              <div className="mt-6"><Action to="/contact" variant="navy">{t("contactUs")}</Action></div>
              <Ornament className="mt-8 !justify-start" />
              <div className="mt-8 flex items-start gap-3 border border-line bg-white p-4">
                <HelpCircle size={17} className="mt-0.5 shrink-0 text-gold-dark" aria-hidden="true" />
                <p className="text-[10px] leading-5 text-muted">
                  {pick({ en: "This website is a frontend demonstration. Forms currently store information only in your browser; no message reaches the Trust yet.", hi: "यह वेबसाइट फ्रंटएंड प्रदर्शन है। फॉर्म अभी केवल आपके ब्राउज़र में जानकारी सहेजते हैं; अभी कोई संदेश ट्रस्ट तक नहीं पहुँचता।" })}
                </p>
              </div>
            </div>
          </div>
          <div className="lg:col-span-8">
            <SectionHeading
              eyebrow={pick({ en: "Your questions", hi: "आपके प्रश्न" })}
              title={pick({ en: "Understanding the trust behind the work.", hi: "कार्य के पीछे के विश्वास को समझना।" })}
              className="mb-7"
            />
            <Accordion items={items} defaultOpen={0} />
            <div className="mt-7">
              <InlineNotice variant="legal">
                {pick({ en: "Answers may be updated as verified documents, partnerships and activity records become available. If an answer conflicts with an approved legal document, the approved document will prevail.", hi: "सत्यापित दस्तावेज़, साझेदारियाँ और गतिविधि अभिलेख उपलब्ध होने पर उत्तर अद्यतन किए जा सकते हैं। यदि कोई उत्तर अनुमोदित कानूनी दस्तावेज़ के विपरीत हो, तो अनुमोदित दस्तावेज़ मान्य होगा।" })}
              </InlineNotice>
            </div>
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border border-gold/40 bg-ivory p-5">
              <div className="flex items-start gap-3">
                <MessageSquare size={18} className="mt-0.5 shrink-0 text-maroon" aria-hidden="true" />
                <div>
                  <p className="font-display text-xl text-navy">{pick({ en: "Still have a question?", hi: "अभी भी प्रश्न है?" })}</p>
                  <p className="mt-1 text-[10px] text-muted">{pick({ en: "Use the enquiry form to ask the Trust directly.", hi: "ट्रस्ट से सीधे पूछने के लिए पूछताछ फॉर्म का उपयोग करें।" })}</p>
                </div>
              </div>
              <Action to="/contact" variant="gold" className="!min-h-[40px]">{t("contactUs")}</Action>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
