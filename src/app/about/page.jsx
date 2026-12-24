import About from "@/views/About";
import JsonLd from "@/components/JsonLd";
import { buildPageGraph, buildPageMetadata, seoCopy } from "@/lib/metadata";

export const metadata = buildPageMetadata(seoCopy.about);

export default function AboutPage() {
  return (
    <>
      <JsonLd data={buildPageGraph(seoCopy.about)} />
      <About />
    </>
  );
}
