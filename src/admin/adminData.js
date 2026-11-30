import { campaigns, galleryItems, trustees, transparencyDocs } from "../data/site";
import { services } from "../data/services";

// All records in this file are demonstration data for the frontend phase.
// None of these values should be presented as production database records.

export const seedPages = [
  { id: "p-home", title: { en: "Home", hi: "मुख्य पृष्ठ" }, route: "/", status: "published", updated: "2026-06-18", en: "Serving Humanity Is Our Greatest Duty. Maa Shiva Sewa Sansthan Trust is a public charitable and non-profit trust established in 2026.", hi: "मानव सेवा ही हमारा सबसे बड़ा धर्म है। माँ शिवा सेवा संस्थान ट्रस्ट 2026 में स्थापित सार्वजनिक धर्मार्थ एवं गैर-लाभकारी ट्रस्ट है।" },
  { id: "p-about", title: { en: "About Us", hi: "हमारे बारे में" }, route: "/about", status: "published", updated: "2026-06-16", en: "An institution built on the belief that service is the highest duty.", hi: "इस विश्वास पर बना संस्थान कि सेवा सबसे बड़ा धर्म है।" },
  { id: "p-work", title: { en: "Our Work", hi: "हमारा कार्य" }, route: "/our-work", status: "published", updated: "2026-06-15", en: "Seven service areas and thirty stated objectives from the Trust Deed.", hi: "ट्रस्ट डीड से सात सेवा क्षेत्र और तीस घोषित उद्देश्य।" },
  { id: "p-trustees", title: { en: "Our Trustees", hi: "हमारे ट्रस्टी" }, route: "/trustees", status: "published", updated: "2026-06-12", en: "The first trustee board as provided by the Trust Deed.", hi: "ट्रस्ट डीड के अनुसार प्रथम न्यासी मंडल।" },
  { id: "p-activities", title: { en: "Activities", hi: "गतिविधियाँ" }, route: "/activities", status: "published", updated: "2026-06-11", en: "Planning previews across the Trust's service areas.", hi: "ट्रस्ट के सेवा क्षेत्रों में नियोजन पूर्वावलोकन।" },
  { id: "p-gallery", title: { en: "Gallery", hi: "गैलरी" }, route: "/gallery", status: "published", updated: "2026-06-10", en: "Illustrative photography of the Trust's service themes.", hi: "ट्रस्ट के सेवा विषयों की उदाहरणात्मक तस्वीरें।" },
  { id: "p-transparency", title: { en: "Transparency", hi: "पारदर्शिता" }, route: "/transparency", status: "published", updated: "2026-06-09", en: "Public record, documents and accountability information.", hi: "सार्वजनिक अभिलेख, दस्तावेज़ और जवाबदेही जानकारी।" },
  { id: "p-contact", title: { en: "Contact", hi: "संपर्क" }, route: "/contact", status: "published", updated: "2026-06-08", en: "Enquiry form and registered office information.", hi: "पूछताछ फॉर्म और पंजीकृत कार्यालय जानकारी।" },
  { id: "p-donate", title: { en: "Donate", hi: "दान करें" }, route: "/donate", status: "published", updated: "2026-06-07", en: "A transparent demonstration of a future donation journey. Payments are not live.", hi: "भविष्य की दान प्रक्रिया का पारदर्शी प्रदर्शन। भुगतान सक्रिय नहीं है।" },
  { id: "p-volunteer", title: { en: "Volunteer", hi: "स्वयंसेवक" }, route: "/volunteer", status: "published", updated: "2026-06-06", en: "Register interest in serving with the Trust. Demonstration form only.", hi: "ट्रस्ट के साथ सेवा में रुचि दर्ज करें। केवल प्रदर्शन फॉर्म।" },
  { id: "p-faq", title: { en: "FAQ", hi: "सामान्य प्रश्न" }, route: "/faq", status: "draft", updated: "2026-06-05", en: "Frequently asked questions about the Trust and its services.", hi: "ट्रस्ट और उसकी सेवाओं के बारे में सामान्य प्रश्न।" },
  { id: "p-privacy", title: { en: "Privacy Policy", hi: "गोपनीयता नीति" }, route: "/privacy-policy", status: "published", updated: "2026-06-04", en: "Privacy information for this demonstration website.", hi: "इस प्रदर्शन वेबसाइट के लिए गोपनीयता जानकारी।" },
  { id: "p-terms", title: { en: "Terms & Conditions", hi: "नियम एवं शर्तें" }, route: "/terms", status: "draft", updated: "2026-06-04", en: "Terms for using this website.", hi: "इस वेबसाइट के उपयोग की शर्तें।" },
];

export const seedCampaigns = campaigns.slice(0, 7).map((campaign, index) => ({
  id: `c-${index + 1}`,
  title: campaign.title,
  slug: campaign.slug,
  category: campaign.categoryLabel,
  date: campaign.date,
  location: campaign.location,
  status: index === 6 ? "draft" : "planned",
  image: campaign.image,
  description: campaign.excerpt,
  updated: "2026-06-14",
}));

export const seedGallery = galleryItems.map((item, index) => ({
  id: `g-${index + 1}`,
  title: item.title,
  category: item.category,
  src: item.src,
  featured: index < 6,
  alt: item.title.en,
}));

export const seedVolunteers = [
  { id: "v-demo-1", name: "Demonstration volunteer 01", email: "demo.01@example.invalid", phone: "Not provided (demo)", city: "Ayodhya", state: "Uttar Pradesh", interests: "Education, General Volunteering", availability: "Weekends", status: "New", submittedAt: "2026-06-17", source: "seed-demo" },
  { id: "v-demo-2", name: "Demonstration volunteer 02", email: "demo.02@example.invalid", phone: "Not provided (demo)", city: "Lucknow", state: "Uttar Pradesh", interests: "Healthcare", availability: "Occasional events", status: "Reviewing", submittedAt: "2026-06-15", source: "seed-demo" },
  { id: "v-demo-3", name: "Demonstration volunteer 03", email: "demo.03@example.invalid", phone: "Not provided (demo)", city: "Varanasi", state: "Uttar Pradesh", interests: "Environmental Activities, Animal Welfare", availability: "Flexible", status: "New", submittedAt: "2026-06-13", source: "seed-demo" },
  { id: "v-demo-4", name: "Demonstration volunteer 04", email: "demo.04@example.invalid", phone: "Not provided (demo)", city: "Delhi", state: "Delhi", interests: "Food Distribution", availability: "Weekdays", status: "Archived", submittedAt: "2026-06-10", source: "seed-demo" },
];

export const seedDonations = [
  { id: "d-demo-1", donor: "Demonstration record 01", purpose: "Share a warm meal", amount: 1100, status: "Demo intent", payment: "No payment collected", date: "2026-06-17" },
  { id: "d-demo-2", donor: "Demonstration record 02", purpose: "Support a school kit", amount: 501, status: "Demo intent", payment: "No payment collected", date: "2026-06-15" },
  { id: "d-demo-3", donor: "Demonstration record 03", purpose: "Strengthen health support", amount: 2100, status: "Reviewed (demo)", payment: "No payment collected", date: "2026-06-12" },
  { id: "d-demo-4", donor: "Demonstration record 04", purpose: "Protect dignity in farewell", amount: 5100, status: "Demo intent", payment: "No payment collected", date: "2026-06-08" },
];

export const seedDocuments = transparencyDocs.map((doc, index) => ({
  id: `doc-${index + 1}`,
  title: doc.title,
  status: doc.status,
  file: doc.file,
  type: doc.type,
  note: doc.note,
}));

export const seedTrustees = trustees.map((trustee, index) => ({
  id: `t-${index + 1}`,
  name: trustee.name,
  roleKey: trustee.roleKey,
  bio: "",
  photo: "",
  published: true,
  note: "Photograph and approved biography pending",
}));

export const seedServices = services.map((service, index) => ({
  id: `s-${index + 1}`,
  slug: service.slug,
  title: service.title,
  objectives: service.objectives.length,
  status: "published",
  image: service.image,
}));

export const seedEnquiries = [
  { id: "e-demo-1", name: "Demonstration enquiry 01", email: "demo.enquiry@example.invalid", subject: "Trust services", message: "Sample enquiry to demonstrate the management interface. No real person is represented.", status: "New", date: "2026-06-17", source: "seed-demo" },
  { id: "e-demo-2", name: "Demonstration enquiry 02", email: "demo.enquiry@example.invalid", subject: "Volunteering", message: "Sample enquiry about volunteer roles. This is demonstration data.", status: "Reviewing", date: "2026-06-14", source: "seed-demo" },
  { id: "e-demo-3", name: "Demonstration enquiry 03", email: "demo.enquiry@example.invalid", subject: "Transparency & documents", message: "Sample request about public documents. Demonstration record only.", status: "Resolved", date: "2026-06-09", source: "seed-demo" },
];

export const seedSeo = [
  { id: "seo-home", page: "Home", route: "/", titleEn: "Maa Shiva Sewa Sansthan Trust | Serving Humanity", titleHi: "माँ शिवा सेवा संस्थान ट्रस्ट | मानव सेवा", descEn: "A public charitable and non-profit trust established in 2026, serving people across India.", descHi: "2026 में स्थापित सार्वजनिक धर्मार्थ एवं गैर-लाभकारी ट्रस्ट, सम्पूर्ण भारत में सेवा।" },
  { id: "seo-about", page: "About Us", route: "/about", titleEn: "About the Trust", titleHi: "ट्रस्ट के बारे में", descEn: "Mission, vision, service areas and registered office of Maa Shiva Sewa Sansthan Trust.", descHi: "माँ शिवा सेवा संस्थान ट्रस्ट का मिशन, दृष्टि, सेवा क्षेत्र और पंजीकृत कार्यालय।" },
  { id: "seo-work", page: "Our Work", route: "/our-work", titleEn: "Seven Service Areas & Thirty Objectives", titleHi: "सात सेवा क्षेत्र एवं तीस उद्देश्य", descEn: "Explore the Trust Deed objectives for education, healthcare, social welfare and more.", descHi: "शिक्षा, स्वास्थ्य, सामाजिक कल्याण और अन्य ट्रस्ट डीड उद्देश्य देखें।" },
];

export const userRoles = [
  { id: "role-1", role: "Administrator", scope: "Demonstration only", users: 1, permissions: { content: true, campaigns: true, gallery: true, volunteers: true, donations: true, documents: true, settings: true } },
  { id: "role-2", role: "Content editor", scope: "Pages & SEO", users: 0, permissions: { content: true, campaigns: false, gallery: true, volunteers: false, donations: false, documents: false, settings: false } },
  { id: "role-3", role: "Programme coordinator", scope: "Activities & volunteers", users: 0, permissions: { content: false, campaigns: true, gallery: true, volunteers: true, donations: false, documents: false, settings: false } },
  { id: "role-4", role: "Finance reviewer", scope: "Donation records only", users: 0, permissions: { content: false, campaigns: false, gallery: false, volunteers: false, donations: true, documents: true, settings: false } },
];

export const seedSettings = {
  trustNameEn: "Maa Shiva Sewa Sansthan Trust",
  trustNameHi: "माँ शिवा सेवा संस्थान ट्रस्ट",
  defaultLanguage: "en",
  registrationYear: "2026",
  scope: "Entire India",
  donationProcessing: false,
  foreignContributions: false,
  maintenanceMode: false,
  contactPhonePublished: false,
  contactEmailPublished: false,
  socialLinksPublished: false,
};
