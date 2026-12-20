export const DOMAIN = "https://maasevatrust.org";
export const SITE_NAME = "Maa Shiva Sewa Sansthan Trust";
export const SITE_NAME_HI = "माँ शिवा सेवा संस्थान ट्रस्ट";
export const DEFAULT_IMAGE = "/assets/images/hero/hero-main.jpg";
export const LOGO_PATH = "/assets/brand/logo.png";

export const ORGANIZATION_ADDRESS = {
  streetAddress: "C/o Shri Jagdish Prasad Yadav, Gaddopur, Faizabad",
  addressLocality: "Ayodhya",
  addressRegion: "Uttar Pradesh",
  postalCode: "224001",
  addressCountry: "IN",
};

export const PRIMARY_GEO = {
  latitude: 26.7732,
  longitude: 82.1444,
  regionCode: "IN-UP",
  placeName: "Ayodhya, Faizabad, Uttar Pradesh, India",
};

export function canonicalUrl(pathname = "/") {
  const cleanPath = pathname === "/" ? "/" : `/${String(pathname).replace(/^\/+|\/+$/g, "")}`;
  return `${DOMAIN}${cleanPath}`;
}

export function buildOrganizationJsonLd(serviceList = [], activeRegions = []) {
  return {
    "@type": ["NGO", "Organization"],
    "@id": `${DOMAIN}/#organization`,
    name: SITE_NAME,
    alternateName: [
      SITE_NAME_HI,
      "Maa Seva Trust",
      "Maa Shiva Seva Sansthan Trust Ayodhya",
    ],
    url: DOMAIN,
    logo: {
      "@type": "ImageObject",
      url: `${DOMAIN}${LOGO_PATH}`,
      width: 1254,
      height: 1254,
    },
    image: `${DOMAIN}${DEFAULT_IMAGE}`,
    description:
      "Maa Shiva Sewa Sansthan Trust is a public charitable and non-profit trust established in 2026 in Ayodhya (Faizabad), Uttar Pradesh, India, dedicated to 30 major areas of social service across poverty relief, dignified last rites, education, healthcare, women welfare, social welfare, and environmental care.",
    foundingDate: "2026",
    slogan: "Sewa Paramo Dharma — Serving Humanity Is Our Greatest Duty",
    nonprofitStatus: "Public Charitable & Non-Profit Trust",
    address: {
      "@type": "PostalAddress",
      ...ORGANIZATION_ADDRESS,
    },
    location: {
      "@type": "Place",
      name: "Maa Shiva Sewa Sansthan Trust Registered Office, Ayodhya",
      address: {
        "@type": "PostalAddress",
        ...ORGANIZATION_ADDRESS,
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: PRIMARY_GEO.latitude,
        longitude: PRIMARY_GEO.longitude,
      },
    },
    areaServed: [
      {
        "@type": "City",
        name: "Ayodhya",
        sameAs: "https://en.wikipedia.org/wiki/Ayodhya",
      },
      {
        "@type": "AdministrativeArea",
        name: "Faizabad, Ayodhya District",
      },
      {
        "@type": "State",
        name: "Uttar Pradesh",
      },
      {
        "@type": "Country",
        name: "India",
      },
      ...activeRegions.map((region) => ({
        "@type": "Place",
        name: `${region.name.en}, ${region.state.en}, India`,
      })),
    ],
    knowsLanguage: ["en", "hi"],
    knowsAbout: [
      "Poor and needy family assistance",
      "Food distribution and community bhandara",
      "Dignified last rites and unclaimed body cremation support",
      "Free education, books, uniforms and scholarships for underprivileged children",
      "Free health camps, blood donation, medicines and ambulance support",
      "Women skill development and girl child education",
      "Old age home, orphanage and disaster relief support",
      "Tree plantation, cleanliness, water conservation and gau seva",
    ],
    hasOfferCatalog: serviceList.length
      ? {
          "@type": "OfferCatalog",
          name: "30 Major Areas of Social Service",
          itemListElement: serviceList.map((service) => ({
            "@type": "OfferCatalog",
            name: service.title.en,
            url: canonicalUrl(`/our-work/${service.slug}`),
            description: service.short.en,
          })),
        }
      : undefined,
  };
}

export function buildWebsiteJsonLd() {
  return {
    "@type": "WebSite",
    "@id": `${DOMAIN}/#website`,
    url: DOMAIN,
    name: SITE_NAME,
    alternateName: SITE_NAME_HI,
    inLanguage: ["en-IN", "hi-IN"],
    publisher: { "@id": `${DOMAIN}/#organization` },
  };
}

export function buildBreadcrumbJsonLd(items = []) {
  if (!items.length) return null;
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: canonicalUrl(item.path),
    })),
  };
}

export function buildFaqJsonLd(faqList = []) {
  if (!faqList.length) return null;
  return {
    "@type": "FAQPage",
    mainEntity: faqList.map((item) => ({
      "@type": "Question",
      name: typeof item.q === "string" ? item.q : item.q.en,
      acceptedAnswer: {
        "@type": "Answer",
        text: typeof item.a === "string" ? item.a : item.a.en,
      },
    })),
  };
}
