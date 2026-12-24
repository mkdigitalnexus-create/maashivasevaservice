import Contact from "@/views/Contact";
import JsonLd from "@/components/JsonLd";
import { buildPageGraph, buildPageMetadata, seoCopy } from "@/lib/metadata";

export const metadata = buildPageMetadata(seoCopy.contact);

export default function ContactPage() {
  return (
    <>
      <JsonLd data={buildPageGraph(seoCopy.contact)} />
      <Contact />
    </>
  );
}
