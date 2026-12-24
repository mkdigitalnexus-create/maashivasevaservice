import { notFound } from "next/navigation";
import LocationDetail from "@/views/LocationDetail";
import JsonLd from "@/components/JsonLd";
import { geoRegions, getRegionBySlug } from "@/data/geoExpansion";
import { DOMAIN, canonicalUrl } from "@/data/seoConfig";
import { buildPageGraph, buildPageMetadata } from "@/lib/metadata";

export function generateStaticParams() {
  return geoRegions.map((region) => ({ slug: region.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const region = getRegionBySlug(slug);
  if (!region) return {};
  return buildPageMetadata({
    pathname: `/locations/${region.slug}`,
    title: region.seo.title,
    description: region.seo.description,
    keywords: region.seo.keywords || [],
    geo: {
      regionCode: "IN-UP",
      placeName: `${region.name.en}, ${region.state.en}, India`,
      lat: region.coordinates?.lat,
      lng: region.coordinates?.lng,
    },
  });
}

export default async function LocationDetailPage({ params }) {
  const { slug } = await params;
  const region = getRegionBySlug(slug);
  if (!region) notFound();

  const regionUrl = canonicalUrl(`/locations/${region.slug}`);
  const placeSchema = {
    "@type": "Place",
    "@id": `${regionUrl}#place`,
    name: `${region.name.en}, ${region.state.en}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: region.name.en,
      addressRegion: region.state.en,
      postalCode: region.pinCodes?.[0] || "224001",
      addressCountry: "IN",
    },
    geo: region.coordinates
      ? {
          "@type": "GeoCoordinates",
          latitude: region.coordinates.lat,
          longitude: region.coordinates.lng,
        }
      : undefined,
  };

  const graph = buildPageGraph({
    pathname: `/locations/${region.slug}`,
    title: region.seo.title,
    description: region.seo.description,
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Service Locations", path: "/locations" },
      { name: region.name.en, path: `/locations/${region.slug}` },
    ],
    faqs: region.localFaqs || [],
    extraSchemas: [
      placeSchema,
      {
        "@type": "Service",
        name: `Maa Shiva Sewa Sansthan Trust — ${region.name.en}`,
        provider: { "@id": `${DOMAIN}/#organization` },
        areaServed: { "@id": `${regionUrl}#place` },
        description: region.aeoSummary.en,
      },
    ],
  });

  return (
    <>
      <JsonLd data={graph} />
      <LocationDetail slug={slug} />
    </>
  );
}
