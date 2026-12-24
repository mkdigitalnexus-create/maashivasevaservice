import { notFound } from "next/navigation";
import ServiceDetail from "@/views/ServiceDetail";
import JsonLd from "@/components/JsonLd";
import { getService, services } from "@/data/services";
import { DOMAIN, canonicalUrl } from "@/data/seoConfig";
import { buildPageGraph, buildPageMetadata } from "@/lib/metadata";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return buildPageMetadata({
    pathname: `/our-work/${service.slug}`,
    title: service.title.en,
    description: service.aeoAnswer?.en || service.short.en,
    image: service.image,
    keywords: service.keywords || [],
  });
}

export default async function ServiceDetailPage({ params }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const graph = buildPageGraph({
    pathname: `/our-work/${service.slug}`,
    title: service.title.en,
    description: service.aeoAnswer?.en || service.short.en,
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Our Work", path: "/our-work" },
      { name: service.title.en, path: `/our-work/${service.slug}` },
    ],
    extraSchemas: [
      {
        "@type": "Service",
        name: service.title.en,
        alternateName: service.title.hi,
        url: canonicalUrl(`/our-work/${service.slug}`),
        description: service.aeoAnswer?.en || service.short.en,
        provider: { "@id": `${DOMAIN}/#organization` },
        areaServed: ["Ayodhya", "Faizabad", "Uttar Pradesh", "India"],
      },
    ],
  });

  return (
    <>
      <JsonLd data={graph} />
      <ServiceDetail slug={slug} />
    </>
  );
}
