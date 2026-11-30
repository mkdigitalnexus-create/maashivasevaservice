import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Camera, Info, X } from "lucide-react";
import { useLang } from "../lib/i18n";
import { galleryCategories, galleryItems } from "../data/site";
import { Action, EmptyState, InlineNotice, PageHero, SampleBadge, SectionHeading } from "../components/ui";
import { Reveal } from "../components/Reveal";
import { seoCopy, useSeo } from "../lib/useSeo";

export default function Gallery() {
  useSeo(seoCopy.gallery);
  const { t, pick } = useLang();
  const [category, setCategory] = useState("all");
  const [selectedIndex, setSelectedIndex] = useState(null);
  const closeRef = useRef(null);

  const filtered = category === "all" ? galleryItems : galleryItems.filter((item) => item.category === category);
  const selected = selectedIndex !== null ? filtered[selectedIndex] : null;

  useEffect(() => {
    setSelectedIndex(null);
  }, [category]);

  useEffect(() => {
    if (selectedIndex === null) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event) => {
      if (event.key === "Escape") setSelectedIndex(null);
      if (event.key === "ArrowRight") setSelectedIndex((current) => (current + 1) % filtered.length);
      if (event.key === "ArrowLeft") setSelectedIndex((current) => (current - 1 + filtered.length) % filtered.length);
    };
    document.addEventListener("keydown", onKeyDown);
    window.setTimeout(() => closeRef.current?.focus(), 80);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedIndex, filtered.length]);

  return (
    <>
      <PageHero
        eyebrow={pick({ en: "Moments, themes & service", hi: "क्षण, विषय एवं सेवा" })}
        title={pick({ en: "A visual language of compassion.", hi: "करुणा की दृश्य भाषा।" })}
        intro={pick({
          en: "Explore illustrative photographs across the Trust's service themes. They are design placeholders — not documentary proof of Trust activities, events or beneficiaries.",
          hi: "ट्रस्ट के सेवा विषयों पर उदाहरणात्मक तस्वीरें देखें। ये डिज़ाइन प्लेसहोल्डर हैं — ट्रस्ट की गतिविधियों, आयोजनों या लाभार्थियों का प्रमाण नहीं।",
        })}
        image="/assets/images/services/environment.jpg"
        imageAlt="Illustrative photograph of children and volunteers planting a sapling"
        breadcrumb={t("gallery")}
      >
        <Action to="/volunteer" variant="gold">{t("volunteerShort")}</Action>
      </PageHero>

      <section className="bg-ivory py-6">
        <div className="container-page">
          <InlineNotice title={pick({ en: "Photography disclosure", hi: "फोटोग्राफी प्रकटीकरण" })}>{t("galleryNote")}</InlineNotice>
        </div>
      </section>

      <section className="section-pad bg-paper">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow={pick({ en: "Image gallery", hi: "चित्र गैलरी" })}
              title={pick({ en: "Scenes from the service themes.", hi: "सेवा विषयों के दृश्य।" })}
              intro={pick({ en: "Filter by category, then open any photograph to view it with its caption. Use arrow keys to move through the lightbox and Escape to close.", hi: "श्रेणी से छाँटें, फिर किसी भी तस्वीर को उसके विवरण के साथ देखने के लिए खोलें। लाइटबॉक्स में आगे-पीछे जाने के लिए तीर कुंजियाँ और बंद करने के लिए Escape का उपयोग करें।" })}
            />
            <div className="flex items-center gap-2">
              <SampleBadge>{pick({ en: "Illustrative imagery", hi: "उदाहरणात्मक चित्र" })}</SampleBadge>
              <span className="text-[10px] text-muted">{filtered.length} {pick({ en: "photographs", hi: "तस्वीरें" })}</span>
            </div>
          </div>

          <div className="mt-8 overflow-x-auto pb-2 no-scrollbar" role="group" aria-label={pick({ en: "Filter gallery by category", hi: "श्रेणी से गैलरी छाँटें" })}>
            <div className="flex min-w-max gap-2">
              {galleryCategories.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setCategory(item.id)}
                  aria-pressed={category === item.id}
                  className={`border px-3.5 py-2 text-[10px] font-semibold transition ${
                    category === item.id ? "border-navy bg-navy text-ivory" : "border-line bg-white text-muted hover:border-gold hover:text-navy"
                  }`}
                >
                  {pick(item.label)}
                </button>
              ))}
            </div>
          </div>

          {filtered.length ? (
            <div className="masonry mt-7">
              {filtered.map((item, index) => (
                <Reveal key={`${item.id}-${category}`} delay={Math.min(index * 0.03, 0.2)} className="mb-4 break-inside-avoid">
                  <button type="button" onClick={() => setSelectedIndex(index)} className="group relative block w-full overflow-hidden border border-line bg-navy text-left transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-dark" aria-haspopup="dialog" aria-label={`${pick(item.title)} — ${pick({ en: "open image", hi: "चित्र खोलें" })}`}>
                    <img
                      src={item.src}
                      alt={pick(item.title)}
                      loading="lazy"
                      width="900"
                      height={item.tall ? "1200" : "700"}
                      className={`w-full object-cover transition duration-700 group-hover:scale-[1.03] ${item.tall ? "aspect-[3/4]" : "aspect-[4/3]"}`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/85 via-transparent to-navy-deep/10 opacity-80 transition group-hover:opacity-100" aria-hidden="true" />
                    <span className="absolute left-3 top-3 border border-gold/40 bg-navy-deep/85 px-2 py-1 text-[8px] font-bold uppercase tracking-[0.1em] text-gold-soft">
                      {pick({ en: "Illustrative", hi: "उदाहरणात्मक" })}
                    </span>
                    <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center border border-ivory/25 bg-navy-deep/40 text-ivory opacity-0 transition group-hover:opacity-100">
                      <Camera size={14} aria-hidden="true" />
                    </span>
                    <div className="absolute inset-x-0 bottom-0 p-4">
                      <p className="text-[8px] font-bold uppercase tracking-[0.14em] text-gold-soft">{pick(galleryCategories.find((c) => c.id === item.category)?.label || { en: "Other", hi: "अन्य" })}</p>
                      <p className="mt-1 font-display text-lg leading-tight text-ivory">{pick(item.title)}</p>
                    </div>
                  </button>
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="mt-7"><EmptyState text={t("noResults")} onReset={() => setCategory("all")} /></div>
          )}

          <div className="mt-6 flex items-start gap-2 border-t border-line pt-5 text-[10px] leading-5 text-muted">
            <Info size={13} className="mt-0.5 shrink-0 text-gold-dark" aria-hidden="true" />
            {t("galleryNote")}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {selected ? (
          <motion.div
            className="fixed inset-0 z-[120] flex items-center justify-center bg-navy-deep/95 p-4 sm:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={pick(selected.title)}
          >
            <button type="button" className="absolute inset-0 h-full w-full cursor-zoom-out" onClick={() => setSelectedIndex(null)} aria-label={t("close")} tabIndex={-1} />
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="relative z-10 flex max-h-full w-full max-w-5xl flex-col"
            >
              <div className="flex items-center justify-between gap-4 px-1 pb-3">
                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-gold-soft">
                  {selectedIndex + 1} / {filtered.length} · {pick({ en: "Illustrative image", hi: "उदाहरणात्मक चित्र" })}
                </span>
                <button ref={closeRef} type="button" onClick={() => setSelectedIndex(null)} className="flex h-10 w-10 items-center justify-center border border-ivory/30 text-ivory transition hover:border-gold hover:bg-gold hover:text-navy" aria-label={t("close")}>
                  <X size={18} />
                </button>
              </div>
              <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-navy">
                <img src={selected.src} alt={pick(selected.title)} className="max-h-[70vh] w-auto max-w-full object-contain" />
                <button
                  type="button"
                  onClick={() => setSelectedIndex((selectedIndex - 1 + filtered.length) % filtered.length)}
                  className="absolute left-2 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-ivory/30 bg-navy-deep/70 text-ivory transition hover:border-gold hover:bg-gold hover:text-navy"
                  aria-label={pick({ en: "Previous image", hi: "पिछला चित्र" })}
                >
                  <ArrowLeft size={17} />
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedIndex((selectedIndex + 1) % filtered.length)}
                  className="absolute right-2 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-ivory/30 bg-navy-deep/70 text-ivory transition hover:border-gold hover:bg-gold hover:text-navy"
                  aria-label={pick({ en: "Next image", hi: "अगला चित्र" })}
                >
                  <ArrowRight size={17} />
                </button>
              </div>
              <div className="border border-t-0 border-ivory/15 bg-navy px-5 py-4">
                <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-gold">{pick(galleryCategories.find((c) => c.id === selected.category)?.label || { en: "Other", hi: "अन्य" })}</p>
                <h2 className="mt-1 font-display text-xl text-ivory">{pick(selected.title)}</h2>
                <p className="mt-1 text-[10px] leading-5 text-ivory/50">{pick(selected.caption)}</p>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
