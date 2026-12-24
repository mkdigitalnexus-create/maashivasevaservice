import { notFound } from "next/navigation";
import ActivityDetail from "@/views/ActivityDetail";
import JsonLd from "@/components/JsonLd";
import { campaigns } from "@/data/site";
import { buildPageGraph, buildPageMetadata } from "@/lib/metadata";

export function generateStaticParams() {
  return campaigns.map((campaign) => ({ slug: campaign.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const campaign = campaigns.find((item) => item.slug === slug);
  if (!campaign) return {};
  return buildPageMetadata({
    pathname: `/activities/${campaign.slug}`,
    title: campaign.title.en,
    description: campaign.excerpt.en,
    image: campaign.image,
    type: "article",
  });
}

export default async function ActivityDetailPage({ params }) {
  const { slug } = await params;
  const campaign = campaigns.find((item) => item.slug === slug);
  if (!campaign) notFound();

  const graph = buildPageGraph({
    pathname: `/activities/${campaign.slug}`,
    title: campaign.title.en,
    description: campaign.excerpt.en,
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Activities", path: "/activities" },
      { name: campaign.title.en, path: `/activities/${campaign.slug}` },
    ],
  });

  return (
    <>
      <JsonLd data={graph} />
      <ActivityDetail slug={slug} />
    </>
  );
}
