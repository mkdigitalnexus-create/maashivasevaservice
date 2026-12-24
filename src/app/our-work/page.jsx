import OurWork from "@/views/OurWork";
import JsonLd from "@/components/JsonLd";
import { buildPageGraph, buildPageMetadata, seoCopy } from "@/lib/metadata";

export const metadata = buildPageMetadata(seoCopy.work);

export default function OurWorkPage() {
  return (
    <>
      <JsonLd data={buildPageGraph(seoCopy.work)} />
      <OurWork />
    </>
  );
}
