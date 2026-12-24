import LegalPage from "@/views/Legal";
import JsonLd from "@/components/JsonLd";
import { buildPageGraph, buildPageMetadata, seoCopy } from "@/lib/metadata";

export const metadata = buildPageMetadata(seoCopy.terms);

export default function TermsPage() {
  return (
    <>
      <JsonLd data={buildPageGraph(seoCopy.terms)} />
      <LegalPage kind="terms" />
    </>
  );
}
