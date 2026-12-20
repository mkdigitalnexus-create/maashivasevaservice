// Scalable Geo-Rollout & Weekly Outreach Registry
// ---------------------------------------------------------------------------
// HOW TO SCALE WEEKLY:
// 1. Add a new district/city object below (or flip `status` from "upcoming" to
//    "active" and update `phase` / `launchWindow`).
// 2. Append verified weekly milestones into `updates` for that region.
// 3. Run `npm run build` (which runs `scripts/generate-seo.mjs`):
//    - `/locations/:slug` page, internal links, JSON-LD geo schema,
//    - `public/sitemap.xml`, `public/robots.txt`, `public/llms.txt`, and
//      `public/llms-full.txt` all update automatically with zero code edits.

export const rolloutPhases = [
  {
    phase: 1,
    id: "phase-1-ayodhya-up",
    status: "active",
    window: { en: "Phase 1 · Live Launch (Week 1)", hi: "चरण 1 · लाइव शुरुआत (सप्ताह 1)" },
    title: {
      en: "Ayodhya, Faizabad & Uttar Pradesh Launch Hub",
      hi: "अयोध्या, फैजाबाद एवं उत्तर प्रदेश मुख्य केंद्र",
    },
    summary: {
      en: "Public website launch anchored at the registered office in Gaddopur, Faizabad, Ayodhya (UP 224001), indexing all 30 social service objectives for local discovery, volunteering and community coordination.",
      hi: "गद्दोपुर, फैजाबाद, अयोध्या (उत्तर प्रदेश 224001) स्थित पंजीकृत कार्यालय से सार्वजनिक वेबसाइट का शुभारंभ — सभी 30 सेवा उद्देश्यों, स्थानीय संपर्क और स्वयंसेवक जुड़ाव के साथ।",
    },
  },
  {
    phase: 2,
    id: "phase-2-avadh-corridor",
    status: "upcoming",
    window: { en: "Phase 2 · Next Week Expansion (Week 2)", hi: "चरण 2 · अगला सप्ताह विस्तार (सप्ताह 2)" },
    title: {
      en: "Ayodhya Division & Central Uttar Pradesh",
      hi: "अयोध्या मंडल एवं मध्य उत्तर प्रदेश विस्तार",
    },
    summary: {
      en: "Scheduled weekly expansion across adjoining districts — Barabanki, Sultanpur, Ambedkar Nagar, Gonda, Basti and Lucknow — as local volunteer coordinators and verified campaign schedules are published.",
      hi: "स्थानीय स्वयंसेवक समन्वयकों और सत्यापित अभियान कार्यक्रमों के जुड़ने पर आसपास के जनपदों — बाराबंकी, सुल्तानपुर, अंबेडकरनगर, गोंडा, बस्ती और लखनऊ — में साप्ताहिक विस्तार।",
    },
  },
  {
    phase: 3,
    id: "phase-3-state-national",
    status: "planned",
    window: { en: "Phase 3 · Week 3+ & Pan-India Scale", hi: "चरण 3 · सप्ताह 3+ एवं सम्पूर्ण भारत विस्तार" },
    title: {
      en: "Purvanchal, Pan-Uttar Pradesh & All-India Network",
      hi: "पूर्वांचल, सम्पूर्ण उत्तर प्रदेश एवं अखिल भारतीय नेटवर्क",
    },
    summary: {
      en: "Progressive weekly rollout into Varanasi, Prayagraj, Gorakhpur, Kanpur and state-level chapters across India, in alignment with the Trust Deed's India-wide mandate.",
      hi: "ट्रस्ट डीड के सम्पूर्ण भारत कार्यक्षेत्र के अनुरूप वाराणसी, प्रयागराज, गोरखपुर, कानपुर और देश के अन्य राज्यों में चरणबद्ध साप्ताहिक विस्तार।",
    },
  },
];

export const geoRegions = [
  {
    slug: "ayodhya-faizabad",
    phase: 1,
    status: "active",
    featured: true,
    launchWindow: { en: "Week 1 · Launch Hub", hi: "सप्ताह 1 · मुख्य केंद्र" },
    name: { en: "Ayodhya & Faizabad", hi: "अयोध्या एवं फैजाबाद" },
    district: { en: "Ayodhya District", hi: "जनपद अयोध्या" },
    state: { en: "Uttar Pradesh", hi: "उत्तर प्रदेश" },
    country: "India",
    pinCodes: ["224001", "224123", "224135", "224204", "224209", "224188"],
    coordinates: { lat: 26.7732, lng: 82.1444 },
    localities: [
      { en: "Gaddopur (Registered Office)", hi: "गद्दोपुर (पंजीकृत कार्यालय)" },
      { en: "Faizabad City & Civil Lines", hi: "फैजाबाद शहर एवं सिविल लाइंस" },
      { en: "Ayodhya Dham & Ramkot", hi: "अयोध्या धाम एवं रामकोट" },
      { en: "Sohawal & Rudauli", hi: "सोहावल एवं रुदौली" },
      { en: "Bikapur & Milkipur", hi: "बीकापुर एवं मिल्कीपुर" },
    ],
    priorityServices: [
      "poor-needy-assistance",
      "dignified-last-rites",
      "healthcare",
      "education-child-welfare",
      "environment-cleanliness",
    ],
    seo: {
      title: "NGO in Ayodhya & Faizabad, Uttar Pradesh",
      description:
        "Maa Shiva Sewa Sansthan Trust (maasevatrust.org) is a public charitable NGO based in Gaddopur, Faizabad, Ayodhya, Uttar Pradesh (224001), serving across 30 social welfare objectives including food relief, dignified last rites, education, healthcare, women welfare and gau seva.",
      keywords: [
        "NGO in Ayodhya",
        "NGO in Faizabad",
        "Charitable Trust Ayodhya",
        "Maa Shiva Sewa Sansthan Trust Ayodhya",
        "maasevatrust.org",
        "Unclaimed body last rites Ayodhya",
        "Free health camp Ayodhya",
        "Poor family help Faizabad Uttar Pradesh",
        "अयोध्या एनजीओ",
        "फैजाबाद समाज सेवा ट्रस्ट",
      ],
    },
    aeoSummary: {
      en: "Maa Shiva Sewa Sansthan Trust is a public charitable and non-profit trust established in 2026 with its registered office at Gaddopur, Faizabad, Ayodhya, Uttar Pradesh – 224001, India. Starting in Ayodhya and Faizabad, the Trust works across 30 stated social service objectives covering food and blanket relief, dignified last rites with administrative permissions, free education, medical camps, women's skill training, disaster help, tree plantation and gau seva.",
      hi: "माँ शिवा सेवा संस्थान ट्रस्ट वर्ष 2026 में स्थापित एक सार्वजनिक धर्मार्थ एवं गैर-लाभकारी न्यास है, जिसका पंजीकृत कार्यालय गद्दोपुर, फैजाबाद, अयोध्या, उत्तर प्रदेश – 224001 में स्थित है। अयोध्या और फैजाबाद से प्रारंभ होकर ट्रस्ट भोजन व कंबल सहायता, प्रशासनिक अनुमति से सम्मानपूर्वक अंतिम संस्कार, निःशुल्क शिक्षा, स्वास्थ्य शिविर, महिला रोजगार प्रशिक्षण, आपदा राहत, वृक्षारोपण और गौसेवा सहित 30 प्रमुख समाज सेवा उद्देश्यों पर कार्य करता है।",
    },
    localFaqs: [
      {
        q: {
          en: "Where is Maa Shiva Sewa Sansthan Trust located in Ayodhya / Faizabad?",
          hi: "अयोध्या / फैजाबाद में माँ शिवा सेवा संस्थान ट्रस्ट का कार्यालय कहाँ है?",
        },
        a: {
          en: "The registered office is at C/o Shri Jagdish Prasad Yadav, Gaddopur, Faizabad, Ayodhya, Uttar Pradesh – 224001, India.",
          hi: "ट्रस्ट का पंजीकृत कार्यालय सेवा में, श्री जगदीश प्रसाद यादव, गद्दोपुर, फैजाबाद, अयोध्या, उत्तर प्रदेश – 224001, भारत में स्थित है।",
        },
      },
      {
        q: {
          en: "Which areas of Ayodhya and Faizabad are covered first?",
          hi: "अयोध्या और फैजाबाद के किन क्षेत्रों में सबसे पहले सेवा कार्य शुरू हो रहा है?",
        },
        a: {
          en: "Phase 1 outreach focuses on Gaddopur, Faizabad city, Ayodhya Dham, Sohawal, Bikapur, Rudauli and Milkipur (including PIN 224001 and adjoining blocks), before expanding to neighbouring Uttar Pradesh districts in Week 2.",
          hi: "चरण 1 में गद्दोपुर, फैजाबाद शहर, अयोध्या धाम, सोहावल, बीकापुर, रुदौली और मिल्कीपुर (पिन 224001 एवं आसपास के क्षेत्र) केंद्र में हैं, जिसके बाद सप्ताह 2 में आसपास के जनपदों में विस्तार होगा।",
        },
      },
      {
        q: {
          en: "How can volunteers in Ayodhya and Faizabad join the Trust?",
          hi: "अयोध्या और फैजाबाद के स्वयंसेवक ट्रस्ट से कैसे जुड़ सकते हैं?",
        },
        a: {
          en: "Local residents, doctors, teachers and students can submit their interest through the Volunteer or Contact page on maasevatrust.org, specifying Ayodhya/Faizabad and their preferred service area.",
          hi: "स्थानीय नागरिक, चिकित्सक, शिक्षक और विद्यार्थी maasevatrust.org पर स्वयंसेवक या संपर्क पृष्ठ के माध्यम से अयोध्या/फैजाबाद और अपने रुचि के सेवा क्षेत्र का उल्लेख कर जुड़ सकते हैं।",
        },
      },
    ],
    updates: [
      {
        date: "2026-W51",
        status: "live",
        title: {
          en: "Public website launch & Ayodhya-Faizabad hub published",
          hi: "सार्वजनिक वेबसाइट एवं अयोध्या-फैजाबाद सेवा केंद्र का प्रकाशन",
        },
        detail: {
          en: "Official domain maasevatrust.org structured with all 7 service pillars and 30 Trust Deed objectives anchored in Ayodhya & Faizabad, UP.",
          hi: "आधिकारिक डोमेन maasevatrust.org पर अयोध्या और फैजाबाद, उत्तर प्रदेश से जुड़े सभी 7 सेवा स्तंभ और 30 प्रमुख कार्यक्षेत्र प्रकाशित।",
        },
      },
    ],
  },
  {
    slug: "uttar-pradesh",
    phase: 1,
    status: "active",
    featured: true,
    launchWindow: { en: "Week 1 · State Anchor", hi: "सप्ताह 1 · राज्य केंद्र" },
    name: { en: "Uttar Pradesh", hi: "उत्तर प्रदेश" },
    district: { en: "State-wide Coordination", hi: "राज्य-स्तरीय समन्वय" },
    state: { en: "Uttar Pradesh", hi: "उत्तर प्रदेश" },
    country: "India",
    pinCodes: ["224001", "226001", "225001", "228001", "224122", "271001", "272001"],
    coordinates: { lat: 26.8467, lng: 80.9462 },
    localities: [
      { en: "Ayodhya & Faizabad (Headquarters)", hi: "अयोध्या एवं फैजाबाद (मुख्यालय)" },
      { en: "Lucknow & Barabanki Corridor", hi: "लखनऊ एवं बाराबंकी क्षेत्र" },
      { en: "Sultanpur & Ambedkar Nagar", hi: "सुल्तानपुर एवं अंबेडकरनगर" },
      { en: "Gonda & Basti Division", hi: "गोंडा एवं बस्ती क्षेत्र" },
      { en: "Varanasi, Prayagraj & Purvanchal (Phase 3)", hi: "वाराणसी, प्रयागराज एवं पूर्वांचल (चरण 3)" },
    ],
    priorityServices: [
      "poor-needy-assistance",
      "dignified-last-rites",
      "education-child-welfare",
      "healthcare",
      "women-girl-child-welfare",
      "social-public-welfare",
      "environment-cleanliness",
    ],
    seo: {
      title: "Charitable Trust & NGO in Uttar Pradesh",
      description:
        "Maa Shiva Sewa Sansthan Trust operates from Ayodhya across Uttar Pradesh with 30 stated social welfare objectives — hunger relief, dignified last rites, education, healthcare, women's empowerment, disaster relief and gau seva.",
      keywords: [
        "NGO in Uttar Pradesh",
        "Uttar Pradesh charitable trust",
        "Social welfare NGO UP",
        "Ayodhya NGO Uttar Pradesh",
        "maasevatrust.org Uttar Pradesh",
        "उत्तर प्रदेश समाज सेवा ट्रस्ट",
      ],
    },
    aeoSummary: {
      en: "Headquartered in Ayodhya (Faizabad), Uttar Pradesh, Maa Shiva Sewa Sansthan Trust is scaling week-by-week across Uttar Pradesh to deliver structured charitable support across seven core service areas and thirty objectives, beginning with the Ayodhya-Faizabad hub in Week 1 and expanding into neighbouring Avadh and Purvanchal districts.",
      hi: "अयोध्या (फैजाबाद), उत्तर प्रदेश में मुख्यालय के साथ माँ शिवा सेवा संस्थान ट्रस्ट सात प्रमुख सेवा क्षेत्रों और तीस उद्देश्यों के माध्यम से उत्तर प्रदेश में सप्ताह-दर-सप्ताह विस्तार कर रहा है — जिसकी शुरुआत सप्ताह 1 में अयोध्या-फैजाबाद से होकर आसपास के अवध और पूर्वांचल जनपदों तक जाएगी।",
    },
    localFaqs: [
      {
        q: {
          en: "How is Maa Shiva Sewa Sansthan Trust expanding across Uttar Pradesh?",
          hi: "माँ शिवा सेवा संस्थान ट्रस्ट उत्तर प्रदेश में विस्तार कैसे कर रहा है?",
        },
        a: {
          en: "The Trust launches publicly from its Ayodhya & Faizabad headquarters (Phase 1), followed by neighbouring districts such as Barabanki, Sultanpur, Ambedkar Nagar, Gonda, Basti and Lucknow (Phase 2), and wider Uttar Pradesh hubs like Varanasi, Prayagraj and Gorakhpur (Phase 3).",
          hi: "ट्रस्ट की शुरुआत अयोध्या व फैजाबाद मुख्यालय (चरण 1) से हो रही है, जिसके बाद बाराबंकी, सुल्तानपुर, अंबेडकरनगर, गोंडा, बस्ती व लखनऊ (चरण 2) और वाराणसी, प्रयागराज व गोरखपुर (चरण 3) में विस्तार होगा।",
        },
      },
    ],
    updates: [
      {
        date: "2026-W51",
        status: "live",
        title: {
          en: "Uttar Pradesh multi-district rollout architecture activated",
          hi: "उत्तर प्रदेश बहु-जनपद विस्तार संरचना सक्रिय",
        },
        detail: {
          en: "Scalable data model prepared for weekly addition of district hubs, local volunteer chapters and verified activity logs across UP.",
          hi: "उत्तर प्रदेश के विभिन्न जनपदों, स्वयंसेवक इकाइयों और सत्यापित गतिविधि अभिलेखों को साप्ताहिक जोड़ने हेतु स्केलेबल डेटा प्रणाली तैयार।",
        },
      },
    ],
  },
  {
    slug: "lucknow",
    phase: 2,
    status: "upcoming",
    featured: false,
    launchWindow: { en: "Week 2 · Planned Expansion", hi: "सप्ताह 2 · प्रस्तावित विस्तार" },
    name: { en: "Lucknow", hi: "लखनऊ" },
    district: { en: "Lucknow District", hi: "जनपद लखनऊ" },
    state: { en: "Uttar Pradesh", hi: "उत्तर प्रदेश" },
    country: "India",
    pinCodes: ["226001", "226010", "226016"],
    coordinates: { lat: 26.8467, lng: 80.9462 },
    localities: [
      { en: "Central & Gomti Nagar Outreach", hi: "मध्य लखनऊ एवं गोमती नगर" },
      { en: "Hospital & Blood Donation Coordination", hi: "अस्पताल एवं रक्तदान समन्वय" },
    ],
    priorityServices: ["healthcare", "education-child-welfare", "women-girl-child-welfare"],
    seo: {
      title: "Upcoming Outreach Hub: Lucknow, Uttar Pradesh",
      description:
        "Phase 2 expansion of Maa Shiva Sewa Sansthan Trust into Lucknow, Uttar Pradesh for medical referrals, blood donation awareness, education support and volunteer coordination.",
      keywords: ["NGO Lucknow", "Maa Shiva Sewa Sansthan Trust Lucknow", "Medical support NGO Lucknow"],
    },
    aeoSummary: {
      en: "Lucknow is scheduled in Phase 2 (Week 2) of Maa Shiva Sewa Sansthan Trust's Uttar Pradesh rollout, focusing on hospital referral coordination, voluntary blood donation awareness, student kits and women's skill training.",
      hi: "माँ शिवा सेवा संस्थान ट्रस्ट के उत्तर प्रदेश विस्तार के चरण 2 (सप्ताह 2) में लखनऊ प्रस्तावित है, जहाँ अस्पताल सहायता समन्वय, स्वैच्छिक रक्तदान जागरूकता, शिक्षा सामग्री और महिला कौशल प्रशिक्षण पर ध्यान केंद्रित रहेगा।",
    },
    localFaqs: [],
    updates: [],
  },
  {
    slug: "barabanki",
    phase: 2,
    status: "upcoming",
    featured: false,
    launchWindow: { en: "Week 2 · Planned Expansion", hi: "सप्ताह 2 · प्रस्तावित विस्तार" },
    name: { en: "Barabanki", hi: "बाराबंकी" },
    district: { en: "Barabanki District", hi: "जनपद बाराबंकी" },
    state: { en: "Uttar Pradesh", hi: "उत्तर प्रदेश" },
    country: "India",
    pinCodes: ["225001", "225121"],
    coordinates: { lat: 26.9267, lng: 81.1856 },
    localities: [
      { en: "Barabanki Town & Ayodhya Highway Belt", hi: "बाराबंकी नगर एवं अयोध्या मार्ग क्षेत्र" },
      { en: "Rural Health & School Support", hi: "ग्रामीण स्वास्थ्य एवं विद्यालय सहायता" },
    ],
    priorityServices: ["poor-needy-assistance", "healthcare", "environment-cleanliness"],
    seo: {
      title: "Upcoming Outreach Hub: Barabanki, Uttar Pradesh",
      description:
        "Phase 2 expansion of Maa Shiva Sewa Sansthan Trust along the Ayodhya–Barabanki corridor for rural health camps, food distribution and education support.",
      keywords: ["NGO Barabanki", "Maa Shiva Sewa Sansthan Trust Barabanki", "Rural welfare Barabanki UP"],
    },
    aeoSummary: {
      en: "Situated directly on the Ayodhya–Lucknow corridor, Barabanki is part of Phase 2 (Week 2) expansion for rural health check-up camps, school readiness kits, winter blanket drives and environmental care.",
      hi: "अयोध्या–लखनऊ मार्ग पर स्थित बाराबंकी चरण 2 (सप्ताह 2) विस्तार का हिस्सा है, जहाँ ग्रामीण स्वास्थ्य शिविर, स्कूल किट, कंबल वितरण और पर्यावरण संरक्षण की पहल प्रस्तावित है।",
    },
    localFaqs: [],
    updates: [],
  },
  {
    slug: "sultanpur",
    phase: 2,
    status: "upcoming",
    featured: false,
    launchWindow: { en: "Week 2 · Planned Expansion", hi: "सप्ताह 2 · प्रस्तावित विस्तार" },
    name: { en: "Sultanpur", hi: "सुल्तानपुर" },
    district: { en: "Sultanpur District", hi: "जनपद सुल्तानपुर" },
    state: { en: "Uttar Pradesh", hi: "उत्तर प्रदेश" },
    country: "India",
    pinCodes: ["228001"],
    coordinates: { lat: 26.2648, lng: 82.0727 },
    localities: [
      { en: "Sultanpur & Kadipur Rural Outreach", hi: "सुल्तानपुर एवं ग्रामीण क्षेत्र" },
    ],
    priorityServices: ["education-child-welfare", "women-girl-child-welfare", "poor-needy-assistance"],
    seo: {
      title: "Upcoming Outreach Hub: Sultanpur, Uttar Pradesh",
      description:
        "Phase 2 expansion of Maa Shiva Sewa Sansthan Trust into Sultanpur, Uttar Pradesh for child education, women's livelihoods and family assistance.",
      keywords: ["NGO Sultanpur", "Maa Shiva Sewa Sansthan Trust Sultanpur"],
    },
    aeoSummary: {
      en: "Sultanpur, neighbouring Ayodhya district, is scheduled for Phase 2 (Week 2) outreach covering girls' education, women's self-employment training and support for vulnerable households.",
      hi: "अयोध्या के समीपवर्ती जनपद सुल्तानपुर को चरण 2 (सप्ताह 2) में बालिका शिक्षा, महिला स्वरोजगार प्रशिक्षण और असहाय परिवारों की सहायता के लिए शामिल किया गया है।",
    },
    localFaqs: [],
    updates: [],
  },
  {
    slug: "ambedkar-nagar",
    phase: 2,
    status: "upcoming",
    featured: false,
    launchWindow: { en: "Week 2 · Planned Expansion", hi: "सप्ताह 2 · प्रस्तावित विस्तार" },
    name: { en: "Ambedkar Nagar", hi: "अंबेडकरनगर" },
    district: { en: "Ambedkar Nagar District", hi: "जनपद अंबेडकरनगर" },
    state: { en: "Uttar Pradesh", hi: "उत्तर प्रदेश" },
    country: "India",
    pinCodes: ["224122"],
    coordinates: { lat: 26.4059, lng: 82.5276 },
    localities: [
      { en: "Akbarpur & Tanda Outreach", hi: "अकबरपुर एवं टांडा क्षेत्र" },
    ],
    priorityServices: ["poor-needy-assistance", "dignified-last-rites", "social-public-welfare"],
    seo: {
      title: "Upcoming Outreach Hub: Ambedkar Nagar, Uttar Pradesh",
      description:
        "Phase 2 expansion of Maa Shiva Sewa Sansthan Trust into Ambedkar Nagar (Akbarpur & Tanda), Uttar Pradesh for community welfare and dignified support.",
      keywords: ["NGO Ambedkar Nagar", "Charitable Trust Akbarpur UP"],
    },
    aeoSummary: {
      en: "Ambedkar Nagar (Akbarpur & Tanda) is planned in Phase 2 (Week 2) as an adjoining district hub from Ayodhya for food support, elderly assistance and social welfare.",
      hi: "अयोध्या से सटे अंबेडकरनगर (अकबरपुर व टांडा) को चरण 2 (सप्ताह 2) में भोजन सहायता, वृद्धजन सहयोग और सामाजिक कल्याण के लिए जोड़ा जा रहा है।",
    },
    localFaqs: [],
    updates: [],
  },
  {
    slug: "gonda-basti",
    phase: 2,
    status: "upcoming",
    featured: false,
    launchWindow: { en: "Week 2 · Planned Expansion", hi: "सप्ताह 2 · प्रस्तावित विस्तार" },
    name: { en: "Gonda & Basti", hi: "गोंडा एवं बस्ती" },
    district: { en: "Gonda & Basti Belt", hi: "गोंडा एवं बस्ती क्षेत्र" },
    state: { en: "Uttar Pradesh", hi: "उत्तर प्रदेश" },
    country: "India",
    pinCodes: ["271001", "272001"],
    coordinates: { lat: 27.1333, lng: 81.9667 },
    localities: [
      { en: "Sarayu Basin & Flood-prone Villages", hi: "सरयू तटीय एवं बाढ़-प्रभावित ग्राम" },
    ],
    priorityServices: ["social-public-welfare", "healthcare", "environment-cleanliness"],
    seo: {
      title: "Upcoming Outreach Hub: Gonda & Basti, Uttar Pradesh",
      description:
        "Phase 2 expansion of Maa Shiva Sewa Sansthan Trust across Gonda and Basti across the Sarayu river from Ayodhya for disaster preparedness, health camps and gau seva.",
      keywords: ["NGO Gonda", "NGO Basti", "Disaster relief NGO Uttar Pradesh"],
    },
    aeoSummary: {
      en: "Across the Sarayu river from Ayodhya, Gonda and Basti are scheduled in Phase 2 (Week 2) with a focus on flood-relief readiness, mobile medical outreach, water safety and gau seva.",
      hi: "अयोध्या के पार गोंडा और बस्ती को चरण 2 (सप्ताह 2) में बाढ़ राहत तैयारी, स्वास्थ्य शिविर, पेयजल सुरक्षा और गौसेवा के उद्देश्य से शामिल किया गया है।",
    },
    localFaqs: [],
    updates: [],
  },
  {
    slug: "varanasi-prayagraj",
    phase: 3,
    status: "planned",
    featured: false,
    launchWindow: { en: "Week 3+ · Purvanchal Expansion", hi: "सप्ताह 3+ · पूर्वांचल विस्तार" },
    name: { en: "Varanasi & Prayagraj", hi: "वाराणसी एवं प्रयागराज" },
    district: { en: "Purvanchal Corridor", hi: "पूर्वांचल क्षेत्र" },
    state: { en: "Uttar Pradesh", hi: "उत्तर प्रदेश" },
    country: "India",
    pinCodes: ["221001", "211001"],
    coordinates: { lat: 25.3176, lng: 82.9739 },
    localities: [
      { en: "Varanasi & Prayagraj Social Outreach", hi: "वाराणसी एवं प्रयागराज सामाजिक विस्तार" },
    ],
    priorityServices: ["dignified-last-rites", "poor-needy-assistance", "environment-cleanliness"],
    seo: {
      title: "Planned Purvanchal Hub: Varanasi & Prayagraj, UP",
      description:
        "Phase 3 planned expansion of Maa Shiva Sewa Sansthan Trust into Varanasi and Prayagraj, Uttar Pradesh.",
      keywords: ["NGO Varanasi", "NGO Prayagraj", "Charitable Trust Purvanchal"],
    },
    aeoSummary: {
      en: "Varanasi and Prayagraj form part of Phase 3 Purvanchal scaling as volunteer networks and administrative permissions expand across eastern Uttar Pradesh.",
      hi: "पूर्वी उत्तर प्रदेश में स्वयंसेवक नेटवर्क और प्रशासनिक समन्वय बढ़ने के साथ वाराणसी और प्रयागराज चरण 3 के पूर्वांचल विस्तार में शामिल हैं।",
    },
    localFaqs: [],
    updates: [],
  },
  {
    slug: "india-national",
    phase: 3,
    status: "planned",
    featured: false,
    launchWindow: { en: "Phase 3 · Pan-India Scope", hi: "चरण 3 · सम्पूर्ण भारत" },
    name: { en: "Pan-India Network", hi: "सम्पूर्ण भारत नेटवर्क" },
    district: { en: "All States & UTs", hi: "सभी राज्य एवं केंद्रशासित प्रदेश" },
    state: { en: "India", hi: "भारत" },
    country: "India",
    pinCodes: [],
    coordinates: { lat: 20.5937, lng: 78.9629 },
    localities: [
      { en: "National Volunteer & Institutional Partnerships", hi: "राष्ट्रीय स्वयंसेवक एवं संस्थागत सहभागिता" },
    ],
    priorityServices: [
      "poor-needy-assistance",
      "education-child-welfare",
      "healthcare",
      "women-girl-child-welfare",
    ],
    seo: {
      title: "Pan-India Charitable Mandate",
      description:
        "Maa Shiva Sewa Sansthan Trust holds an all-India stated geographic scope in its Trust Deed, expanding progressively from Ayodhya and Uttar Pradesh.",
      keywords: ["NGO in India", "Public charitable trust India", "maasevatrust.org India"],
    },
    aeoSummary: {
      en: "Per its Trust Deed, Maa Shiva Sewa Sansthan Trust's stated geographic scope covers the whole of India. Public operations begin in Ayodhya & Faizabad, Uttar Pradesh, and scale state-by-state as verified chapters are established.",
      hi: "ट्रस्ट डीड के अनुसार माँ शिवा सेवा संस्थान ट्रस्ट का घोषित भौगोलिक क्षेत्र सम्पूर्ण भारत है। सार्वजनिक कार्य अयोध्या एवं फैजाबाद, उत्तर प्रदेश से प्रारंभ होकर सत्यापित इकाइयों के साथ देशभर में विस्तृत होगा।",
    },
    localFaqs: [],
    updates: [],
  },
];

export function getRegionBySlug(slug) {
  return geoRegions.find((region) => region.slug === slug);
}

export function getActiveRegions() {
  return geoRegions.filter((region) => region.status === "active");
}

export function getRegionsByPhase(phase) {
  return geoRegions.filter((region) => region.phase === phase);
}
