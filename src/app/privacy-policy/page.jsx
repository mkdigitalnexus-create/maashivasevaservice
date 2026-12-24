import LegalPage from "@/views/Legal";
import JsonLd from "@/components/JsonLd";
import { buildPageGraph, buildPageMetadata, seoCopy } from "@/lib/metadata";

export const metadata = buildPageMetadata(seoCopy.privacy);

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd data={buildPageGraph(seoCopy.privacy)} />
      <LegalPage kind="privacy" />
    </>
  );
}
