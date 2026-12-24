import {
  DEFAULT_IMAGE,
  DOMAIN,
  PRIMARY_GEO,
  SITE_NAME,
  SITE_NAME_HI,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildOrganizationJsonLd,
  buildWebsiteJsonLd,
  canonicalUrl,
} from "../data/seoConfig";
import { services } from "../data/services";
import { getActiveRegions } from "../data/geoExpansion";

export function buildPageMetadata({
  title,
  description,
  pathname = "/",
  image = DEFAULT_IMAGE,
  type = "website",
  keywords = [],
  geo = null,
  noIndex = false,
} = {}) {
  const fullTitle = title
    ? `${title} | ${SITE_NAME}`
    : `${SITE_NAME} | Serving Humanity Is Our Greatest Duty`;
  const url = canonicalUrl(pathname);
  const absoluteImage = image.startsWith("http") ? image : `${DOMAIN}${image}`;
  const activeGeo = geo || {
    regionCode: PRIMARY_GEO.regionCode,
    placeName: PRIMARY_GEO.placeName,
    lat: PRIMARY_GEO.latitude,
    lng: PRIMARY_GEO.longitude,
  };

  return {
    title: fullTitle,
    description,
    keywords: keywords.length ? keywords : undefined,
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
    alternates: {
      canonical: url,
      languages: {
        "en-IN": url,
        "hi-IN": url,
        "x-default": url,
      },
    },
    openGraph: {
      type,
      siteName: SITE_NAME,
      locale: "en_IN",
      alternateLocale: ["hi_IN"],
      url,
      title: fullTitle,
      description,
      images: [
        {
          url: absoluteImage,
          width: 1200,
          height: 630,
          alt: `${SITE_NAME} (${SITE_NAME_HI})`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [absoluteImage],
    },
    other: {
      "geo.region": activeGeo.regionCode || PRIMARY_GEO.regionCode,
      "geo.placename": activeGeo.placeName || PRIMARY_GEO.placeName,
      ...(activeGeo.lat && activeGeo.lng
        ? {
            "geo.position": `${activeGeo.lat};${activeGeo.lng}`,
            ICBM: `${activeGeo.lat}, ${activeGeo.lng}`,
          }
        : {}),
      language: "English, Hindi",
    },
  };
}

export function buildPageGraph({
  title,
  description,
  pathname = "/",
  breadcrumbs = null,
  faqs = null,
  extraSchemas = [],
} = {}) {
  const fullTitle = title
    ? `${title} | ${SITE_NAME}`
    : `${SITE_NAME} | Serving Humanity Is Our Greatest Duty`;
  const pageUrl = canonicalUrl(pathname);
  const activeRegions = getActiveRegions();

  const graph = [
    buildOrganizationJsonLd(services, activeRegions),
    buildWebsiteJsonLd(),
    {
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: fullTitle,
      description,
      inLanguage: ["en-IN", "hi-IN"],
      isPartOf: { "@id": `${DOMAIN}/#website` },
      about: { "@id": `${DOMAIN}/#organization` },
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: ["h1", "[data-aeo-summary]", "main p"],
      },
    },
  ];

  const crumbSchema = breadcrumbs?.length
    ? buildBreadcrumbJsonLd(breadcrumbs)
    : buildBreadcrumbJsonLd([{ name: "Home", path: "/" }]);
  if (crumbSchema) graph.push(crumbSchema);

  const faqSchema = faqs?.length ? buildFaqJsonLd(faqs) : null;
  if (faqSchema) graph.push(faqSchema);

  if (Array.isArray(extraSchemas) && extraSchemas.length) {
    extraSchemas.forEach((schema) => {
      if (schema) graph.push(schema);
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

export const seoCopy = {
  home: {
    pathname: "/",
    title: "Serving Humanity Is Our Greatest Duty",
    description:
      "Maa Shiva Sewa Sansthan Trust (maasevatrust.org) is a public charitable trust in Ayodhya (Faizabad), Uttar Pradesh, serving across 8 core services and 30 social welfare objectives including dignified last rites, poverty relief, education, healthcare, women welfare and gau seva.",
    keywords: [
      "Maa Shiva Sewa Sansthan Trust",
      "maasevatrust.org",
      "NGO in Ayodhya",
      "NGO in Faizabad",
      "NGO in Uttar Pradesh",
      "30 areas of social service NGO",
      "Unclaimed body last rites trust India",
      "Lavaris laash daah sanskar seva",
    ],
    breadcrumbs: [{ name: "Home", path: "/" }],
  },
  about: {
    pathname: "/about",
    title: "About the Trust",
    description:
      "Learn about Maa Shiva Sewa Sansthan Trust, its mission, vision, 7 service areas, 30 stated objectives, Sewa Paramo Dharma principle and registered office in Gaddopur, Faizabad, Ayodhya, Uttar Pradesh.",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "About the Trust", path: "/about" },
    ],
  },
  work: {
    pathname: "/our-work",
    title: "Our Work & 30 Service Objectives",
    description:
      "Explore the seven service areas and all thirty stated objectives of Maa Shiva Sewa Sansthan Trust — poor relief, dignified last rites, education, healthcare, women welfare, social welfare and environment.",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Our Work", path: "/our-work" },
    ],
  },
  locations: {
    pathname: "/locations",
    title: "Service Regions & Expansion Roadmap (Ayodhya, UP & India)",
    description:
      "Explore Maa Shiva Sewa Sansthan Trust's phased regional expansion starting from Ayodhya and Faizabad, Uttar Pradesh (224001) across adjoining UP districts and India.",
    keywords: [
      "NGO in Ayodhya",
      "NGO in Faizabad",
      "NGO in Uttar Pradesh",
      "Maa Shiva Sewa Sansthan Trust locations",
    ],
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Service Locations", path: "/locations" },
    ],
  },
  trustees: {
    pathname: "/trustees",
    title: "Our Trustees",
    description:
      "Meet the first trustee board of Maa Shiva Sewa Sansthan Trust as provided by the Trust Deed: founder, secretary, treasurer and trustees.",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Our Trustees", path: "/trustees" },
    ],
  },
  activities: {
    pathname: "/activities",
    title: "Activities & Campaigns",
    description:
      "View planning previews for proposed Trust campaigns across food distribution, education, healthcare, women's empowerment, environment and animal welfare starting in Ayodhya, UP.",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Activities", path: "/activities" },
    ],
  },
  gallery: {
    pathname: "/gallery",
    title: "Gallery",
    description:
      "A photographic collection illustrating the service themes of Maa Shiva Sewa Sansthan Trust. Images are clearly labelled illustrative design placeholders.",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Gallery", path: "/gallery" },
    ],
  },
  transparency: {
    pathname: "/transparency",
    title: "Transparency & Accountability",
    description:
      "Read the Trust's approach to governance, documents, financial accountability and donation records. No unverified registration or tax exemption is claimed.",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Transparency", path: "/transparency" },
    ],
  },
  donate: {
    pathname: "/donate",
    title: "Donate",
    description:
      "Understand how to support the intended work of Maa Shiva Sewa Sansthan Trust. The donation interface is a transparent demonstration; no payment is currently processed.",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Donate", path: "/donate" },
    ],
  },
  volunteer: {
    pathname: "/volunteer",
    title: "Become a Volunteer",
    description:
      "Register your interest in volunteering with Maa Shiva Sewa Sansthan Trust in Ayodhya, Uttar Pradesh and across India in education, healthcare, food relief, environment and animal care.",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Volunteer", path: "/volunteer" },
    ],
  },
  contact: {
    pathname: "/contact",
    title: "Contact",
    description:
      "Contact Maa Shiva Sewa Sansthan Trust through the enquiry form. Registered office: Gaddopur, Faizabad, Ayodhya, Uttar Pradesh – 224001, India.",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Contact", path: "/contact" },
    ],
  },
  faq: {
    pathname: "/faq",
    title: "Frequently Asked Questions",
    description:
      "Clear answers about Maa Shiva Sewa Sansthan Trust, its 30 service objectives, Ayodhya headquarters, donations, volunteering, transparency and legal status.",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "FAQ", path: "/faq" },
    ],
  },
  privacy: {
    pathname: "/privacy-policy",
    title: "Privacy Policy",
    description:
      "How Maa Shiva Sewa Sansthan Trust handles information submitted through maasevatrust.org, including form data and browser-only storage.",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Privacy Policy", path: "/privacy-policy" },
    ],
  },
  terms: {
    pathname: "/terms",
    title: "Terms & Conditions",
    description:
      "Terms for using the Maa Shiva Sewa Sansthan Trust website (maasevatrust.org), including content accuracy, donation interface status, volunteering and applicable law.",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Terms & Conditions", path: "/terms" },
    ],
  },
};

