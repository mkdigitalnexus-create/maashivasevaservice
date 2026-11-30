import { useEffect } from "react";

const SITE_NAME = "Maa Shiva Sewa Sansthan Trust";
const DEFAULT_IMAGE = "/assets/images/hero/hero-main.jpg";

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

function upsertLink(rel, href) {
  if (!href) return;
  let element = document.head.querySelector(`link[rel="${rel}"]`);
  if (!element) {
    element = document.createElement("link");
    element.setAttribute("rel", rel);
    document.head.appendChild(element);
  }
  element.setAttribute("href", href);
}

export function useSeo({ title, description, image = DEFAULT_IMAGE, type = "website" }) {
  useEffect(() => {
    const fullTitle = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} | Serving Humanity Is Our Greatest Duty`;
    document.title = fullTitle;
    upsertMeta("name", "description", description);
    upsertMeta("property", "og:title", fullTitle);
    upsertMeta("property", "og:description", description);
    upsertMeta("property", "og:type", type);
    upsertMeta("property", "og:site_name", SITE_NAME);
    upsertMeta("property", "og:locale", "en_IN");
    upsertMeta("property", "og:locale:alternate", "hi_IN");
    upsertMeta("name", "language", "English, Hindi");
    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", fullTitle);
    upsertMeta("name", "twitter:description", description);

    let origin = "";
    try {
      origin = window.location.origin;
      const canonicalUrl = `${origin}${window.location.pathname}`;
      upsertLink("canonical", canonicalUrl);
      upsertMeta("property", "og:url", canonicalUrl);
      upsertMeta("property", "og:image", `${origin}${image}`);
      upsertMeta("name", "twitter:image", `${origin}${image}`);
    } catch {
      // Metadata still updates if the browser does not expose location.
    }
  }, [title, description, image, type]);
}

export const seoCopy = {
  home: {
    title: "Serving Humanity Is Our Greatest Duty",
    description:
      "Maa Shiva Sewa Sansthan Trust is a public charitable and non-profit trust established in 2026, serving people across India through education, healthcare, social welfare and compassion-led community action.",
  },
  about: {
    title: "About the Trust",
    description:
      "Learn about Maa Shiva Sewa Sansthan Trust, its mission, vision, Seven service areas, India-wide scope, guiding principle of Sewa Paramo Dharma and registered office in Ayodhya, Uttar Pradesh.",
  },
  work: {
    title: "Our Work & Service Areas",
    description:
      "Explore the seven service areas and thirty stated objectives of Maa Shiva Sewa Sansthan Trust, from food and education support to healthcare, women's welfare, last rites and environmental care.",
  },
  trustees: {
    title: "Our Trustees",
    description:
      "Meet the first trustee board of Maa Shiva Sewa Sansthan Trust as provided by the Trust Deed: founder, secretary, treasurer and trustees.",
  },
  activities: {
    title: "Activities & Campaigns",
    description:
      "View clearly labelled planning previews for proposed Trust campaigns across food distribution, education, healthcare, women's empowerment, environment and animal welfare.",
  },
  gallery: {
    title: "Gallery",
    description:
      "A photographic collection illustrating the service themes of Maa Shiva Sewa Sansthan Trust. Images are clearly labelled illustrative design placeholders.",
  },
  transparency: {
    title: "Transparency & Accountability",
    description:
      "Read the Trust's approach to governance, documents, financial accountability and donation records. No unverified registration or tax exemption is claimed.",
  },
  donate: {
    title: "Donate",
    description:
      "Understand how to support the intended work of Maa Shiva Sewa Sansthan Trust. The donation interface is a transparent demonstration; no payment is currently processed.",
  },
  volunteer: {
    title: "Become a Volunteer",
    description:
      "Register your interest in volunteering with Maa Shiva Sewa Sansthan Trust across education, healthcare, food distribution, social welfare, environment and animal care.",
  },
  contact: {
    title: "Contact",
    description:
      "Contact Maa Shiva Sewa Sansthan Trust through the enquiry form. Registered office: Gaddopur, Faizabad, Ayodhya, Uttar Pradesh – 224001, India.",
  },
  faq: {
    title: "Frequently Asked Questions",
    description:
      "Answers about Maa Shiva Sewa Sansthan Trust, its services, donations, volunteering, transparency and the status of legal documents and registrations.",
  },
  privacy: {
    title: "Privacy Policy",
    description:
      "How Maa Shiva Sewa Sansthan Trust handles information submitted through this demonstration website, including form data and browser-only storage.",
  },
  terms: {
    title: "Terms & Conditions",
    description:
      "Terms for using the Maa Shiva Sewa Sansthan Trust website, including content accuracy, donation interface status, volunteering and applicable law.",
  },
};
