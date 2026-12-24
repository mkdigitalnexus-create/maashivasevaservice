import Activities from "@/views/Activities";
import JsonLd from "@/components/JsonLd";
import { buildPageGraph, buildPageMetadata, seoCopy } from "@/lib/metadata";

export const metadata = buildPageMetadata(seoCopy.activities);

export default function ActivitiesPage() {
  return (
    <>
      <JsonLd data={buildPageGraph(seoCopy.activities)} />
      <Activities />
    </>
  );
}
