import Transparency from "@/views/Transparency";
import JsonLd from "@/components/JsonLd";
import { buildPageGraph, buildPageMetadata, seoCopy } from "@/lib/metadata";

export const metadata = buildPageMetadata(seoCopy.transparency);

export default function TransparencyPage() {
  return (
    <>
      <JsonLd data={buildPageGraph(seoCopy.transparency)} />
      <Transparency />
    </>
  );
}
