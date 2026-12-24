// 12 Main Service Departments (ट्रस्ट की वेबसाइट के लिए 12 मुख्य सेवा विभाग)
// ---------------------------------------------------------------------------
// Governance Rule:
// Keep all 12 departments visible as part of the Trust's registered objects,
// while marking ONLY departments that have actually commenced operations as
// `status: "active"` (चालू सेवा), and the rest as `status: "mandate"` (पंजीकृत उद्देश्य / प्रस्तावित).
// Flip `status` from "mandate" to "active" as each department starts live work.

export const serviceDepartments = [
  {
    number: "01",
    id: "poor-assistance",
    icon: "HandHeart",
    status: "active",
    serviceSlug: "poor-needy-assistance",
    title: { en: "Poor Assistance", hi: "गरीब सहायता" },
    summary: {
      en: "Financial aid, clothing, blankets and essential support for families in hardship.",
      hi: "गरीब एवं आर्थिक रूप से कमजोर परिवारों को आर्थिक व आवश्यक सामग्री सहायता।",
    },
  },
  {
    number: "02",
    id: "last-rites-seva",
    icon: "Flame",
    status: "active",
    serviceSlug: "dignified-last-rites",
    title: { en: "Last Rites Service", hi: "अंतिम संस्कार सेवा" },
    summary: {
      en: "Dignified cremation of unclaimed bodies with police coordination & free kafan/funeral support.",
      hi: "लावारिस शवों का सम्मानपूर्वक अंतिम संस्कार एवं गरीब परिवारों को कफन-सामग्री सहयोग।",
    },
  },
  {
    number: "03",
    id: "food-seva",
    icon: "Utensils",
    status: "active",
    serviceSlug: "poor-needy-assistance",
    title: { en: "Food Service", hi: "भोजन सेवा" },
    summary: {
      en: "Nutritious community meals and bhandara distribution for hungry and needy individuals.",
      hi: "जरूरतमंद एवं भूखे लोगों के लिए नियमित भोजन वितरण व भंडारा सेवा।",
    },
  },
  {
    number: "04",
    id: "education-seva",
    icon: "GraduationCap",
    status: "mandate",
    serviceSlug: "education-child-welfare",
    title: { en: "Education Service", hi: "शिक्षा सेवा" },
    summary: {
      en: "Free education access, books, notebooks, school uniforms and student scholarships.",
      hi: "गरीब बच्चों को निःशुल्क शिक्षा, किताबें, कॉपी, यूनिफॉर्म एवं छात्रवृत्ति सहयोग।",
    },
  },
  {
    number: "05",
    id: "healthcare-seva",
    icon: "Stethoscope",
    status: "mandate",
    serviceSlug: "healthcare",
    title: { en: "Healthcare Service", hi: "स्वास्थ्य सेवा" },
    summary: {
      en: "Free medical camps, blood donation drives, essential medicines and ambulance support.",
      hi: "निःशुल्क स्वास्थ्य व रक्तदान शिविर, दवाइयाँ, अस्पताल पहुँच और एंबुलेंस सहयोग।",
    },
  },
  {
    number: "06",
    id: "child-welfare",
    icon: "Baby",
    status: "mandate",
    serviceSlug: "education-child-welfare",
    title: { en: "Child Welfare", hi: "बाल कल्याण" },
    summary: {
      en: "Educational care, nutrition and all-round protection for orphaned and vulnerable children.",
      hi: "अनाथ, बेसहारा एवं वंचित बच्चों की शिक्षा, देखभाल और सर्वांगीण विकास।",
    },
  },
  {
    number: "07",
    id: "women-welfare",
    icon: "UsersRound",
    status: "mandate",
    serviceSlug: "women-girl-child-welfare",
    title: { en: "Women Welfare", hi: "महिला कल्याण" },
    summary: {
      en: "Employment skill training, financial assistance, girl education and safety awareness.",
      hi: "महिलाओं को रोजगार प्रशिक्षण, आर्थिक सहायता, बालिका शिक्षा और सुरक्षा जागरूकता।",
    },
  },
  {
    number: "08",
    id: "divyang-seva",
    icon: "Accessibility",
    status: "mandate",
    serviceSlug: "poor-needy-assistance",
    title: { en: "Divyang Service", hi: "दिव्यांग सेवा" },
    summary: {
      en: "Dignified support, mobility assistance and daily care for differently-abled individuals.",
      hi: "दिव्यांग व्यक्तियों को सम्मानजनक सहायता, उपकरण और आवश्यक सहयोग।",
    },
  },
  {
    number: "09",
    id: "gau-pashu-seva",
    icon: "Heart",
    status: "active",
    serviceSlug: "environment-cleanliness",
    title: { en: "Gau & Animal Service", hi: "गौ एवं पशु सेवा" },
    summary: {
      en: "Cow care, fodder, drinking water and medical treatment for stray animals and birds.",
      hi: "गौसेवा तथा पशु-पक्षियों के भोजन, स्वच्छ जल और उपचार की व्यवस्था।",
    },
  },
  {
    number: "10",
    id: "environment-seva",
    icon: "Trees",
    status: "mandate",
    serviceSlug: "environment-cleanliness",
    title: { en: "Environment Service", hi: "पर्यावरण सेवा" },
    summary: {
      en: "Tree plantation drives, neighbourhood cleanliness and water conservation programmes.",
      hi: "वृक्षारोपण, स्वच्छता अभियान तथा जल संरक्षण एवं पेयजल व्यवस्था।",
    },
  },
  {
    number: "11",
    id: "elderly-assistance",
    icon: "Home",
    status: "mandate",
    serviceSlug: "social-public-welfare",
    title: { en: "Elderly Assistance", hi: "वृद्ध सहायता" },
    summary: {
      en: "Care, winter shawls, companionship and support for senior citizens and old-age homes.",
      hi: "वृद्धजनों एवं वृद्धाश्रमों को वस्त्र, देखभाल और सम्मानजनक सहयोग।",
    },
  },
  {
    number: "12",
    id: "disaster-relief",
    icon: "LifeBuoy",
    status: "mandate",
    serviceSlug: "social-public-welfare",
    title: { en: "Disaster Relief", hi: "आपदा राहत" },
    summary: {
      en: "Coordinated emergency aid for families affected by floods, fires, earthquakes and crises.",
      hi: "बाढ़, आग, भूकंप एवं अन्य प्राकृतिक आपदाओं से प्रभावित पीड़ितों की सहायता।",
    },
  },
];
