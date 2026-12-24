import Trustees from "@/views/Trustees";
import JsonLd from "@/components/JsonLd";
import { buildPageGraph, buildPageMetadata, seoCopy } from "@/lib/metadata";

export const metadata = buildPageMetadata(seoCopy.trustees);

export default function TrusteesPage() {
  return (
    <>
      <JsonLd data={buildPageGraph(seoCopy.trustees)} />
      <Trustees />
    </>
  );
}
