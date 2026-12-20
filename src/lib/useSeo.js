import { useEffect } from "react";
import {
  DEFAULT_IMAGE,
  DOMAIN,
  PRIMARY_GEO,
  SITE_NAME,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildOrganizationJsonLd,
  buildWebsiteJsonLd,
  canonicalUrl,
} from "../data/seoConfig";
import { services } from "../data/services";
import { getActiveRegions } from "../data/geoExpansion";

function upsertMeta(attribute, key, content) {
  if (!content) return;
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);
}

function upsertLink(rel, href, extraAttrs = {}) {
  if (!href) return;
  const selector = extraAttrs.hreflang
    ? `link[rel="${rel}"][hreflang="${extraAttrs.hreflang}"]`
    : `link[rel="${rel}"]`;
  let element = document.head.querySelector(selector);
  if (!element) {
    element = document.createElement("link");
    element.setAttribute("rel", rel);
    document.head.appendChild(element);
  }
  element.setAttribute("href", href);
  Object.entries(extraAttrs).forEach(([k, v]) => element.setAttribute(k, v));
}

function upsertJsonLd(id, payload) {
  let script = document.getElementById(id);
  if (!script) {
    script = document.createElement("script");
    script.id = id;
    script.type = "application/ld+json";
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(payload);
}

export function useSeo({
  title,
  description,
  image = DEFAULT_IMAGE,
  type = "website",
  keywords = [],
  breadcrumbs = null,
  faqs = null,
  geo = null,
  extraSchemas = [],
  noIndex = false,
} = {}) {
  const keywordsKey = Array.isArray(keywords) ? keywords.join("|") : String(keywords || "");
  const breadcrumbsKey = JSON.stringify(breadcrumbs || []);
  const faqsKey = JSON.stringify(faqs || []);
  const geoKey = JSON.stringify(geo || null);
  const extraKey = JSON.stringify(extraSchemas || []);

  useEffect(() => {
    const fullTitle = title
      ? `${title} | ${SITE_NAME}`
      : `${SITE_NAME} | Serving Humanity Is Our Greatest Duty`;
    const pathname = typeof window !== "undefined" ? window.location.pathname : "/";
    const pageUrl = canonicalUrl(pathname);
    const absoluteImage = image.startsWith("http") ? image : `${DOMAIN}${image}`;

    document.title = fullTitle;
    upsertMeta("name", "description", description);
    if (keywordsKey) {
      upsertMeta("name", "keywords", keywordsKey.split("|").join(", "));
    }
    upsertMeta(
      "name",
      "robots",
      noIndex
        ? "noindex, nofollow"
        : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
    );

    const activeGeo = geo || {
      regionCode: PRIMARY_GEO.regionCode,
      placeName: PRIMARY_GEO.placeName,
      lat: PRIMARY_GEO.latitude,
      lng: PRIMARY_GEO.longitude,
    };
    upsertMeta("name", "geo.region", activeGeo.regionCode || PRIMARY_GEO.regionCode);
    upsertMeta("name", "geo.placename", activeGeo.placeName || PRIMARY_GEO.placeName);
    if (activeGeo.lat && activeGeo.lng) {
      upsertMeta("name", "geo.position", `${activeGeo.lat};${activeGeo.lng}`);
      upsertMeta("name", "ICBM", `${activeGeo.lat}, ${activeGeo.lng}`);
    }

    upsertMeta("property", "og:title", fullTitle);
    upsertMeta("property", "og:description", description);
    upsertMeta("property", "og:type", type);
    upsertMeta("property", "og:site_name", SITE_NAME);
    upsertMeta("property", "og:locale", "en_IN");
    upsertMeta("property", "og:locale:alternate", "hi_IN");
    upsertMeta("property", "og:url", pageUrl);
    upsertMeta("property", "og:image", absoluteImage);
    upsertMeta("name", "language", "English, Hindi");
    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", fullTitle);
    upsertMeta("name", "twitter:description", description);
    upsertMeta("name", "twitter:image", absoluteImage);

    upsertLink("canonical", pageUrl);
    upsertLink("alternate", pageUrl, { hreflang: "en-IN" });
    upsertLink("alternate", pageUrl, { hreflang: "hi-IN" });
    upsertLink("alternate", pageUrl, { hreflang: "x-default" });

    if (!noIndex) {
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

      upsertJsonLd("route-jsonld", {
        "@context": "https://schema.org",
        "@graph": graph,
      });
    }
  }, [title, description, image, type, keywordsKey, breadcrumbsKey, faqsKey, geoKey, extraKey, noIndex]);
}

export const seoCopy = {
  home: {
    title: "Serving Humanity Is Our Greatest Duty",
    description:
      "Maa Shiva Sewa Sansthan Trust (maasevatrust.org) is a public charitable trust in Ayodhya (Faizabad), Uttar Pradesh, serving across 7 pillars and 30 social welfare objectives including poverty relief, dignified last rites, education, healthcare, women welfare and gau seva.",
    keywords: [
      "Maa Shiva Sewa Sansthan Trust",
      "maasevatrust.org",
      "NGO in Ayodhya",
      "NGO in Faizabad",
      "NGO in Uttar Pradesh",
      "30 areas of social service NGO",
      "Unclaimed body last rites trust India",
    ],
    breadcrumbs: [{ name: "Home", path: "/" }],
  },
  about: {
    title: "About the Trust",
    description:
      "Learn about Maa Shiva Sewa Sansthan Trust, its mission, vision, 7 service areas, 30 stated objectives, Sewa Paramo Dharma principle and registered office in Gaddopur, Faizabad, Ayodhya, Uttar Pradesh.",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "About the Trust", path: "/about" },
    ],
  },
  work: {
    title: "Our Work & 30 Service Objectives",
    description:
      "Explore the seven service areas and all thirty stated objectives of Maa Shiva Sewa Sansthan Trust — poor relief, dignified last rites, education, healthcare, women welfare, social welfare and environment.",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Our Work", path: "/our-work" },
    ],
  },
  locations: {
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
    title: "Our Trustees",
    description:
      "Meet the first trustee board of Maa Shiva Sewa Sansthan Trust as provided by the Trust Deed: founder, secretary, treasurer and trustees.",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Our Trustees", path: "/trustees" },
    ],
  },
  activities: {
    title: "Activities & Campaigns",
    description:
      "View planning previews for proposed Trust campaigns across food distribution, education, healthcare, women's empowerment, environment and animal welfare starting in Ayodhya, UP.",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Activities", path: "/activities" },
    ],
  },
  gallery: {
    title: "Gallery",
    description:
      "A photographic collection illustrating the service themes of Maa Shiva Sewa Sansthan Trust. Images are clearly labelled illustrative design placeholders.",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Gallery", path: "/gallery" },
    ],
  },
  transparency: {
    title: "Transparency & Accountability",
    description:
      "Read the Trust's approach to governance, documents, financial accountability and donation records. No unverified registration or tax exemption is claimed.",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Transparency", path: "/transparency" },
    ],
  },
  donate: {
    title: "Donate",
    description:
      "Understand how to support the intended work of Maa Shiva Sewa Sansthan Trust. The donation interface is a transparent demonstration; no payment is currently processed.",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Donate", path: "/donate" },
    ],
  },
  volunteer: {
    title: "Become a Volunteer",
    description:
      "Register your interest in volunteering with Maa Shiva Sewa Sansthan Trust in Ayodhya, Uttar Pradesh and across India in education, healthcare, food relief, environment and animal care.",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Volunteer", path: "/volunteer" },
    ],
  },
  contact: {
    title: "Contact",
    description:
      "Contact Maa Shiva Sewa Sansthan Trust through the enquiry form. Registered office: Gaddopur, Faizabad, Ayodhya, Uttar Pradesh – 224001, India.",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Contact", path: "/contact" },
    ],
  },
  faq: {
    title: "Frequently Asked Questions",
    description:
      "Clear answers about Maa Shiva Sewa Sansthan Trust, its 30 service objectives, Ayodhya headquarters, donations, volunteering, transparency and legal status.",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "FAQ", path: "/faq" },
    ],
  },
  privacy: {
    title: "Privacy Policy",
    description:
      "How Maa Shiva Sewa Sansthan Trust handles information submitted through maasevatrust.org, including form data and browser-only storage.",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Privacy Policy", path: "/privacy-policy" },
    ],
  },
  terms: {
    title: "Terms & Conditions",
    description:
      "Terms for using the Maa Shiva Sewa Sansthan Trust website (maasevatrust.org), including content accuracy, donation interface status, volunteering and applicable law.",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Terms & Conditions", path: "/terms" },
    ],
  },
};
