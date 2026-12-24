import Volunteer from "@/views/Volunteer";
import JsonLd from "@/components/JsonLd";
import { buildPageGraph, buildPageMetadata, seoCopy } from "@/lib/metadata";

export const metadata = buildPageMetadata(seoCopy.volunteer);

export default function VolunteerPage() {
  return (
    <>
      <JsonLd data={buildPageGraph(seoCopy.volunteer)} />
      <Volunteer />
    </>
  );
}
