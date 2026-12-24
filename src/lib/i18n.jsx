"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

const LanguageContext = createContext(null);
const STORAGE_KEY = "maa-shiva-language";

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "hi" || saved === "en") return saved;
    } catch {
      // A private browsing policy may block storage; English remains the default.
    }
    return "en";
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dataset.lang = lang;
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Language still switches for the current session.
    }
  }, [lang]);

  const value = useMemo(() => {
    const setLang = (next) => {
      if (next === "en" || next === "hi") setLangState(next);
    };
    const toggleLang = () => setLangState((current) => (current === "en" ? "hi" : "en"));
    const pick = (valueToPick) => {
      if (valueToPick == null) return "";
      if (typeof valueToPick === "string") return valueToPick;
      return valueToPick[lang] ?? valueToPick.en ?? "";
    };
    const t = (key) => ui[key]?.[lang] ?? ui[key]?.en ?? key;
    return { lang, setLang, toggleLang, pick, t };
  }, [lang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLang() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLang must be used inside LanguageProvider");
  return context;
}

export const ui = {
  trustName: { en: "Maa Shiva Sewa Sansthan Trust", hi: "माँ शिवा सेवा संस्थान ट्रस्ट" },
  trustNameLine1: { en: "Maa Shiva", hi: "माँ शिवा" },
  trustNameLine2: { en: "Sewa Sansthan Trust", hi: "सेवा संस्थान ट्रस्ट" },
  trustType: { en: "Public Charitable & Non-Profit Trust", hi: "सार्वजनिक धर्मार्थ एवं गैर-लाभकारी ट्रस्ट" },
  motto: { en: "Sewa Paramo Dharma", hi: "सेवा परमो धर्मः" },
  mottoFull: { en: "Serving others is the highest duty.", hi: "सेवा परमो धर्मः" },
  est: { en: "Established 2026", hi: "स्थापना वर्ष 2026" },
  countryScope: { en: "Serving across India", hi: "सम्पूर्ण भारत में सेवा" },
  ayodhya: { en: "Ayodhya, Uttar Pradesh", hi: "अयोध्या, उत्तर प्रदेश" },
  language: { en: "Language", hi: "भाषा" },
  hindi: { en: "हिन्दी", hi: "हिन्दी" },
  english: { en: "English", hi: "अंग्रेज़ी" },
  selectedLanguage: { en: "Selected language", hi: "चयनित भाषा" },
  home: { en: "Home", hi: "मुख्य पृष्ठ" },
  about: { en: "About Us", hi: "हमारे बारे में" },
  ourWork: { en: "Our Work", hi: "हमारा कार्य" },
  locations: { en: "Locations", hi: "सेवा क्षेत्र" },
  trustees: { en: "Our Trustees", hi: "हमारे ट्रस्टी" },
  activities: { en: "Activities", hi: "गतिविधियाँ" },
  gallery: { en: "Gallery", hi: "गैलरी" },
  transparency: { en: "Transparency", hi: "पारदर्शिता" },
  contact: { en: "Contact", hi: "संपर्क" },
  donate: { en: "Donate Now", hi: "दान करें" },
  donateShort: { en: "Donate", hi: "दान" },
  volunteer: { en: "Become a Volunteer", hi: "स्वयंसेवक बनें" },
  volunteerShort: { en: "Volunteer", hi: "स्वयंसेवक" },
  faq: { en: "FAQ", hi: "सामान्य प्रश्न" },
  privacy: { en: "Privacy Policy", hi: "गोपनीयता नीति" },
  terms: { en: "Terms & Conditions", hi: "नियम एवं शर्तें" },
  admin: { en: "Admin", hi: "प्रशासन" },
  exploreOurWork: { en: "Explore Our Work", hi: "हमारा कार्य देखें" },
  supportMission: { en: "Support Our Mission", hi: "हमारे मिशन का सहयोग करें" },
  readMore: { en: "Read More", hi: "और पढ़ें" },
  readStory: { en: "Read the story", hi: "कहानी पढ़ें" },
  learnMore: { en: "Learn More", hi: "और जानें" },
  viewAll: { en: "View All", hi: "सभी देखें" },
  viewDetails: { en: "View Details", hi: "विवरण देखें" },
  viewAllActivities: { en: "View all activities", hi: "सभी गतिविधियाँ देखें" },
  exploreGallery: { en: "Explore gallery", hi: "गैलरी देखें" },
  viewTransparency: { en: "View Transparency", hi: "पारदर्शिता देखें" },
  joinVolunteer: { en: "Join as Volunteer", hi: "स्वयंसेवक के रूप में जुड़ें" },
  becomeVolunteer: { en: "Become a Volunteer", hi: "स्वयंसेवक बनें" },
  supportOurInitiatives: { en: "Support Our Initiatives", hi: "हमारी पहलों का सहयोग करें" },
  showLess: { en: "Show less", hi: "कम देखें" },
  readFull: { en: "Read full", hi: "पूरा पढ़ें" },
  close: { en: "Close", hi: "बंद करें" },
  menu: { en: "Menu", hi: "मेन्यू" },
  openMenu: { en: "Open menu", hi: "मेन्यू खोलें" },
  closeMenu: { en: "Close menu", hi: "मेन्यू बंद करें" },
  toggleLanguage: { en: "Switch language", hi: "भाषा बदलें" },
  skipContent: { en: "Skip to main content", hi: "मुख्य सामग्री पर जाएँ" },
  allAreas: { en: "All seven service areas", hi: "सातों सेवा क्षेत्र" },
  ourServices: { en: "Our seven service areas", hi: "हमारे सात सेवा क्षेत्र" },
  viewService: { en: "View service", hi: "सेवा देखें" },
  backToWork: { en: "All services", hi: "सभी सेवाएँ" },
  relatedServices: { en: "Explore related services", hi: "संबंधित सेवाएँ देखें" },
  relatedInitiatives: { en: "Related initiatives", hi: "संबंधित पहलें" },
  howWeIntendToHelp: { en: "How we intend to help", hi: "हम किस प्रकार सहायता करना चाहते हैं" },
  serviceObjectives: { en: "Service objectives", hi: "सेवा उद्देश्य" },
  objectiveNote: {
    en: "These objectives are drawn from the Trust Deed. They describe the Trust's stated objects, not completed activities or beneficiary counts.",
    hi: "ये उद्देश्य ट्रस्ट डीड से लिए गए हैं। ये ट्रस्ट के घोषित उद्देश्यों का वर्णन करते हैं, पूर्ण की गई गतिविधियों या लाभार्थी संख्या का नहीं।",
  },
  getInvolved: { en: "Get involved", hi: "सहभागी बनें" },
  participationCta: {
    en: "Participation begins with a conversation. Reach out to us to offer time, skills or support.",
    hi: "सहभागिता एक संवाद से शुरू होती है। समय, कौशल या सहयोग देने के लिए हमसे संपर्क करें।",
  },
  contactUs: { en: "Contact us", hi: "संपर्क करें" },
  registeredOffice: { en: "Registered office", hi: "पंजीकृत कार्यालय" },
  registeredAddress: {
    en: "C/o Shri Jagdish Prasad Yadav, Gaddopur, Faizabad, Ayodhya, Uttar Pradesh – 224001, India",
    hi: "सेवा में, श्री जगदीश प्रसाद यादव, गद्दोपुर, फैजाबाद, अयोध्या, उत्तर प्रदेश – 224001, भारत।",
  },
  contactPending: {
    en: "Telephone and email details will be published only after official contact information is verified.",
    hi: "आधिकारिक संपर्क जानकारी सत्यापित होने के बाद ही टेलीफोन और ईमेल विवरण प्रकाशित किए जाएँगे।",
  },
  contactFormOnly: {
    en: "Until direct details are published, please use the secure enquiry form below.",
    hi: "सीधे संपर्क विवरण प्रकाशित होने तक कृपया नीचे दिया गया पूछताछ फॉर्म उपयोग करें।",
  },
  explore: { en: "Explore", hi: "अन्वेषण करें" },
  quickLinks: { en: "Quick links", hi: "त्वरित लिंक" },
  serviceLinks: { en: "Our service areas", hi: "हमारे सेवा क्षेत्र" },
  legalPages: { en: "Legal & information", hi: "कानूनी एवं सूचना" },
  connect: { en: "Connect", hi: "जुड़ें" },
  socialPending: {
    en: "Official social media channels will be listed here once verified. No unverified profiles are linked.",
    hi: "आधिकारिक सोशल मीडिया चैनल सत्यापन के बाद यहाँ जोड़े जाएँगे। कोई असत्यापित प्रोफ़ाइल लिंक नहीं की गई है।",
  },
  footerIntro: {
    en: "A public charitable and non-profit trust established in 2026, serving humanity through education, healthcare, social welfare and compassion-led community action.",
    hi: "2026 में स्थापित एक सार्वजनिक धर्मार्थ एवं गैर-लाभकारी ट्रस्ट, जो शिक्षा, स्वास्थ्य, सामाजिक कल्याण और करुणा-प्रेरित सामुदायिक सेवा के माध्यम से मानवता की सेवा करता है।",
  },
  copyright: {
    en: "Maa Shiva Sewa Sansthan Trust. All rights reserved.",
    hi: "माँ शिवा सेवा संस्थान ट्रस्ट। सर्वाधिकार सुरक्षित।",
  },
  imageNote: {
    en: "Photographs on this website are illustrative only and do not depict completed Trust activities or beneficiaries.",
    hi: "इस वेबसाइट की तस्वीरें केवल उदाहरणात्मक हैं तथा ट्रस्ट की पूर्ण गतिविधियों या लाभार्थियों को नहीं दर्शाती हैं।",
  },
  demoData: {
    en: "Sample / demonstration data",
    hi: "नमूना / प्रदर्शन डेटा",
  },
  planned: { en: "Planned", hi: "नियोजित" },
  completed: { en: "Completed", hi: "पूर्ण" },
  ongoing: { en: "Ongoing", hi: "चल रहा है" },
  allCategories: { en: "All categories", hi: "सभी श्रेणियाँ" },
  allDates: { en: "All dates", hi: "सभी तिथियाँ" },
  filterByCategory: { en: "Filter by category", hi: "श्रेणी से छाँटें" },
  filterByDate: { en: "Filter by period", hi: "अवधि से छाँटें" },
  noResults: { en: "No items match these filters.", hi: "इन फ़िल्टर से कोई सामग्री नहीं मिली।" },
  resetFilters: { en: "Reset filters", hi: "फ़िल्टर हटाएँ" },
  dateLabel: { en: "Date", hi: "तिथि" },
  locationLabel: { en: "Location", hi: "स्थान" },
  statusLabel: { en: "Status", hi: "स्थिति" },
  campaignNote: {
    en: "Campaign listings are illustrative planning previews. Dates, locations and activities will be confirmed and published through the administrative process. No completed campaign or beneficiary count is claimed.",
    hi: "अभियान सूची नियोजन के उदाहरणात्मक पूर्वावलोकन हैं। तिथियाँ, स्थान और गतिविधियाँ प्रशासनिक प्रक्रिया के माध्यम से पुष्टि होने पर प्रकाशित की जाएँगी। किसी पूर्ण अभियान या लाभार्थी संख्या का दावा नहीं किया गया है।",
  },
  fullName: { en: "Full name", hi: "पूरा नाम" },
  email: { en: "Email address", hi: "ईमेल पता" },
  phone: { en: "Mobile number", hi: "मोबाइल नंबर" },
  city: { en: "City", hi: "शहर" },
  state: { en: "State", hi: "राज्य" },
  subject: { en: "Subject", hi: "विषय" },
  message: { en: "Message", hi: "संदेश" },
  optional: { en: "Optional", hi: "वैकल्पिक" },
  requiredMark: { en: "Required", hi: "आवश्यक" },
  areasInterest: { en: "Areas of interest", hi: "रुचि के क्षेत्र" },
  skills: { en: "Skills", hi: "कौशल" },
  availability: { en: "Availability", hi: "उपलब्धता" },
  selectPlaceholder: { en: "Please select", hi: "कृपया चयन करें" },
  nameRequired: { en: "Please enter your full name.", hi: "कृपया अपना पूरा नाम दर्ज करें।" },
  emailRequired: { en: "Please enter your email address.", hi: "कृपया अपना ईमेल पता दर्ज करें।" },
  emailInvalid: { en: "Please enter a valid email address.", hi: "कृपया मान्य ईमेल पता दर्ज करें।" },
  phoneRequired: { en: "Please enter your mobile number.", hi: "कृपया अपना मोबाइल नंबर दर्ज करें।" },
  phoneInvalid: { en: "Please enter a valid 10-digit Indian mobile number.", hi: "कृपया मान्य 10 अंकों का भारतीय मोबाइल नंबर दर्ज करें।" },
  cityRequired: { en: "Please enter your city.", hi: "कृपया अपना शहर दर्ज करें।" },
  stateRequired: { en: "Please select your state.", hi: "कृपया अपना राज्य चुनें।" },
  subjectRequired: { en: "Please choose a subject.", hi: "कृपया विषय चुनें।" },
  messageRequired: { en: "Please write a short message.", hi: "कृपया संक्षिप्त संदेश लिखें।" },
  messageShort: { en: "Please write at least 10 characters.", hi: "कृपया कम से कम 10 अक्षर लिखें।" },
  interestsRequired: { en: "Please select at least one area of interest.", hi: "कृपया रुचि का कम से कम एक क्षेत्र चुनें।" },
  availabilityRequired: { en: "Please select your availability.", hi: "कृपया अपनी उपलब्धता चुनें।" },
  amountRequired: { en: "Please enter a contribution amount.", hi: "कृपया सहयोग राशि दर्ज करें।" },
  amountInvalid: { en: "Please enter an amount of ₹100 or more.", hi: "कृपया ₹100 या अधिक की राशि दर्ज करें।" },
  termsRequired: { en: "Please confirm that you have read the donation terms.", hi: "कृपया पुष्टि करें कि आपने दान की शर्तें पढ़ ली हैं।" },
  consentRequired: { en: "Please provide your consent to submit this form.", hi: "कृपया यह फॉर्म जमा करने के लिए सहमति दें।" },
  fixErrors: { en: "Please review the highlighted fields.", hi: "कृपया चिह्नित फ़ील्ड की जाँच करें।" },
  privacyConsent: {
    en: "I consent to this information being used to respond to my request. In this demonstration site, the entry is stored only in this browser.",
    hi: "मैं इस जानकारी का उपयोग मेरे अनुरोध का उत्तर देने के लिए करने की सहमति देता/देती हूँ। इस प्रदर्शन साइट पर प्रविष्टि केवल इस ब्राउज़र में सहेजी जाती है।",
  },
  demoFormNote: {
    en: "Demonstration form: no server, email delivery or database is connected yet. Your entry is stored only in this browser and will not be sent to the Trust.",
    hi: "प्रदर्शन फॉर्म: अभी कोई सर्वर, ईमेल डिलीवरी या डेटाबेस जुड़ा नहीं है। आपकी प्रविष्टि केवल इस ब्राउज़र में सहेजी जाती है और ट्रस्ट तक नहीं भेजी जाएगी।",
  },
  submitEnquiry: { en: "Send enquiry", hi: "पूछताछ भेजें" },
  submitVolunteer: { en: "Submit volunteer registration", hi: "स्वयंसेवक पंजीकरण जमा करें" },
  submitting: { en: "Submitting…", hi: "जमा किया जा रहा है…" },
  success: { en: "Success", hi: "सफल" },
  errorTitle: { en: "Something needs attention", hi: "कुछ ध्यान देने योग्य है" },
  backHome: { en: "Back to home", hi: "मुख्य पृष्ठ पर लौटें" },
  backToActivities: { en: "All activities", hi: "सभी गतिविधियाँ" },
  pageNotFound: { en: "Page not found", hi: "पृष्ठ नहीं मिला" },
  notFoundText: {
    en: "The page you are looking for may have moved or does not exist. You can return home or explore our work.",
    hi: "जिस पृष्ठ को आप खोज रहे हैं, वह स्थानांतरित हो सकता है या मौजूद नहीं है। आप मुख्य पृष्ठ पर लौट सकते हैं या हमारा कार्य देख सकते हैं।",
  },
  "403": { en: "Access information", hi: "पहुँच जानकारी" },
  acknowledgement: { en: "Acknowledgement", hi: "पावती" },
  transparencyTitle: { en: "Transparency & accountability", hi: "पारदर्शिता एवं जवाबदेही" },
  docPending: { en: "Verification pending", hi: "सत्यापन लंबित" },
  available: { en: "Available", hi: "उपलब्ध" },
  restricted: { en: "Not currently published", hi: "अभी प्रकाशित नहीं" },
  download: { en: "Download", hi: "डाउनलोड" },
  donateNow: { en: "Donate Now", hi: "दान करें" },
  contributionAmount: { en: "Contribution amount", hi: "सहयोग राशि" },
  customAmount: { en: "Custom amount", hi: "अन्य राशि" },
  oneTime: { en: "One-time contribution", hi: "एक बार का सहयोग" },
  donorInformation: { en: "Donor information", hi: "दानकर्ता की जानकारी" },
  donationPurpose: { en: "Choose a purpose", hi: "उद्देश्य चुनें" },
  donationTerms: { en: "Donation terms", hi: "दान की शर्तें" },
  continueToPayment: { en: "Continue to payment", hi: "भुगतान की ओर बढ़ें" },
  paymentPending: { en: "Payment processing is not live", hi: "भुगतान प्रक्रिया अभी लागू नहीं है" },
  secureDonation: { en: "A secure, transparent giving experience", hi: "सुरक्षित और पारदर्शी सहयोग अनुभव" },
  transparencyPromise: { en: "Our transparency promise", hi: "हमारा पारदर्शिता संकल्प" },
  faqTitle: { en: "Questions, answered with care", hi: "आपके प्रश्न, सावधानी से उत्तरित" },
  galleryNote: {
    en: "All photographs in this gallery are illustrative design placeholders. They are not documentary evidence of Trust activities, events or beneficiaries.",
    hi: "इस गैलरी की सभी तस्वीरें उदाहरणात्मक डिज़ाइन प्लेसहोल्डर हैं। ये ट्रस्ट की गतिविधियों, आयोजनों या लाभार्थियों का प्रमाण नहीं हैं।",
  },
  trusteesNote: {
    en: "The trustee board is listed as provided by the Trust Deed. Photographs, qualifications and detailed biographies will be published only after authentic information and approval are received.",
    hi: "ट्रस्टी बोर्ड ट्रस्ट डीड में दिए गए विवरण के अनुसार है। तस्वीरें, योग्यता और विस्तृत जीवनी प्रामाणिक जानकारी एवं अनुमोदन प्राप्त होने के बाद ही प्रकाशित की जाएँगी।",
  },
  trusteeRoles: {
    founder: { en: "Founder, Settlor & Managing Trustee", hi: "संस्थापक, निर्धारक एवं प्रबंध न्यासी" },
    secretary: { en: "Secretary", hi: "सचिव" },
    trustee: { en: "Trustee", hi: "न्यासी" },
    treasurer: { en: "Treasurer", hi: "कोषाध्यक्ष" },
  },
  registrationCaution: {
    en: "No tax exemption, foreign contribution permission, CSR approval, or government affiliation is claimed on this website. The Trust will apply for applicable registrations where eligible and will publish verified documents when approved for public release.",
    hi: "इस वेबसाइट पर किसी कर छूट, विदेशी अंशदान अनुमति, CSR स्वीकृति या सरकारी संबद्धता का दावा नहीं किया गया है। ट्रस्ट पात्रता होने पर लागू पंजीकरणों के लिए आवेदन करेगा और सार्वजनिक प्रकाशन के लिए अनुमोदित सत्यापित दस्तावेज़ प्रकाशित करेगा।",
  },
  fcraCaution: {
    en: "Foreign contributions will not be solicited or accepted without the necessary FCRA registration or prior permission. Please do not attempt an international donation through this demonstration interface.",
    hi: "आवश्यक FCRA पंजीकरण या पूर्व अनुमति के बिना विदेशी अंशदान न माँगा जाएगा और न स्वीकार किया जाएगा। कृपया इस प्रदर्शन इंटरफ़ेस से अंतरराष्ट्रीय दान का प्रयास न करें।",
  },
};
