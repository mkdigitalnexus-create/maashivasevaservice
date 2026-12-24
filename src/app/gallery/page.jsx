import Gallery from "@/views/Gallery";
import JsonLd from "@/components/JsonLd";
import { buildPageGraph, buildPageMetadata, seoCopy } from "@/lib/metadata";

export const metadata = buildPageMetadata(seoCopy.gallery);

export default function GalleryPage() {
  return (
    <>
      <JsonLd data={buildPageGraph(seoCopy.gallery)} />
      <Gallery />
    </>
  );
}
