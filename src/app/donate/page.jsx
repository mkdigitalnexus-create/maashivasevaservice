import Donate from "@/views/Donate";
import JsonLd from "@/components/JsonLd";
import { buildPageGraph, buildPageMetadata, seoCopy } from "@/lib/metadata";

export const metadata = buildPageMetadata(seoCopy.donate);

export default function DonatePage() {
  return (
    <>
      <JsonLd data={buildPageGraph(seoCopy.donate)} />
      <Donate />
    </>
  );
}
