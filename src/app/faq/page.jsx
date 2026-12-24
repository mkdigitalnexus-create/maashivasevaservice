import FAQ from "@/views/FAQ";
import JsonLd from "@/components/JsonLd";
import { buildPageGraph, buildPageMetadata, seoCopy } from "@/lib/metadata";
import { faqs } from "@/data/site";

export const metadata = buildPageMetadata(seoCopy.faq);

export default function FAQPage() {
  return (
    <>
      <JsonLd data={buildPageGraph({ ...seoCopy.faq, faqs })} />
      <FAQ />
    </>
  );
}
