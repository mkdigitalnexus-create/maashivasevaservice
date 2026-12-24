import Home from "@/views/Home";
import JsonLd from "@/components/JsonLd";
import { buildPageGraph, buildPageMetadata, seoCopy } from "@/lib/metadata";
import { faqs } from "@/data/site";

export const metadata = buildPageMetadata(seoCopy.home);

export default function HomePage() {
  const graph = buildPageGraph({
    ...seoCopy.home,
    faqs: faqs.slice(0, 4),
  });
  return (
    <>
      <JsonLd data={graph} />
      <Home />
    </>
  );
}
