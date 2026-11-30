import React from "react";
import { FileText, ShieldCheck } from "lucide-react";
import { useLang } from "../lib/i18n";
import { Action, InlineNotice, PageHero } from "../components/ui";
import { seoCopy, useSeo } from "../lib/useSeo";

const privacy = {
  eyebrow: { en: "Privacy & your information", hi: "गोपनीयता एवं आपकी जानकारी" },
  title: { en: "We believe personal information deserves protection.", hi: "हमारा विश्वास है कि व्यक्तिगत जानकारी को सुरक्षा का अधिकार है।" },
  intro: {
    en: "This Privacy Policy explains what this website currently does with information you enter, what it does not do, and how the Trust intends to handle personal information in the future.",
    hi: "यह गोपनीयता नीति बताती है कि यह वेबसाइट आपकी दर्ज जानकारी का वर्तमान में क्या करती है, क्या नहीं करती, और ट्रस्ट भविष्य में व्यक्तिगत जानकारी को कैसे संभालना चाहता है।",
  },
  sections: [
    {
      heading: { en: "1. Information you may provide", hi: "1. आपके द्वारा दी जा सकने वाली जानकारी" },
      body: [
        { en: "If you use the contact or volunteer form, you may provide your name, email address, mobile number, city, state, areas of interest, skills, availability and a message. If you use the donation demonstration form, you may provide a name, email, phone, city, preferred purpose and a contribution amount.", hi: "यदि आप संपर्क या स्वयंसेवक फॉर्म का उपयोग करते हैं, तो आप अपना नाम, ईमेल पता, मोबाइल नंबर, शहर, राज्य, रुचि क्षेत्र, कौशल, उपलब्धता और संदेश दे सकते हैं। यदि आप दान प्रदर्शन फॉर्म का उपयोग करते हैं, तो आप नाम, ईमेल, फोन, शहर, पसंदीदा उद्देश्य और सहयोग राशि दे सकते हैं।" },
        { en: "You should not submit government identity numbers, financial credentials, health records, beneficiary information or sensitive documents through this demonstration site.", hi: "इस प्रदर्शन साइट के माध्यम से सरकारी पहचान संख्या, वित्तीय क्रेडेंशियल, स्वास्थ्य रिकॉर्ड, लाभार्थी जानकारी या संवेदनशील दस्तावेज़ प्रस्तुत न करें।" },
      ],
    },
    {
      heading: { en: "2. How the current demonstration stores it", hi: "2. वर्तमान प्रदर्शन इसे कैसे सहेजता है" },
      body: [
        { en: "This website is currently a frontend demonstration. It has no server-side form endpoint, email delivery service, production database or payment processor connected. Submissions are stored only in your browser's localStorage on your own device and are visible within the demonstration admin interface on the same browser.", hi: "यह वेबसाइट वर्तमान में फ्रंटएंड प्रदर्शन है। इसमें कोई सर्वर-साइड फॉर्म एंडपॉइंट, ईमेल डिलीवरी सेवा, उत्पादन डेटाबेस या भुगतान प्रोसेसर जुड़ा नहीं है। प्रस्तुतियाँ केवल आपके ब्राउज़र के localStorage में आपके ही डिवाइस पर सहेजी जाती हैं और उसी ब्राउज़र के प्रदर्शन प्रशासनिक इंटरफ़ेस में दिखाई देती हैं।" },
        { en: "Please do not treat a submission as reaching the Trust until official production contact and database systems are activated and announced on this website.", hi: "जब तक आधिकारिक उत्पादन संपर्क और डेटाबेस प्रणाली सक्रिय होकर इस वेबसाइट पर घोषित नहीं होती, किसी प्रस्तुति को ट्रस्ट तक पहुँचा हुआ न मानें।" },
      ],
    },
    {
      heading: { en: "3. Language preference", hi: "3. भाषा पसंद" },
      body: [
        { en: "The website uses browser localStorage to remember whether you selected English or Hindi. This preference stays on your device and is not used for advertising or profiling.", hi: "वेबसाइट याद रखने के लिए ब्राउज़र localStorage का उपयोग करती है कि आपने अंग्रेज़ी या हिन्दी चुनी है। यह पसंद आपके डिवाइस पर रहती है और विज्ञापन या प्रोफाइलिंग के लिए उपयोग नहीं की जाती।" },
      ],
    },
    {
      heading: { en: "4. Payment information", hi: "4. भुगतान जानकारी" },
      body: [
        { en: "No live payment is processed on this website. No bank details, UPI ID, QR code, gateway credential or tax-exemption facility has been published or verified. No payment success or official receipt is generated. Do not send money to details copied from this demonstration.", hi: "इस वेबसाइट पर कोई लाइव भुगतान नहीं होता। कोई बैंक विवरण, UPI आईडी, QR कोड, गेटवे क्रेडेंशियल या कर छूट सुविधा प्रकाशित या सत्यापित नहीं है। कोई भुगतान सफलता या आधिकारिक रसीद उत्पन्न नहीं होती। इस प्रदर्शन से लिए गए विवरण पर धन न भेजें।" },
      ],
    },
    {
      heading: { en: "5. Future handling & retention", hi: "5. भविष्य में प्रबंधन एवं संरक्षण" },
      body: [
        { en: "Before production forms are enabled, the Trust intends to establish appropriate access controls, retention periods, secure storage, authorised personnel access and a process for responding to correction or deletion requests. Personal beneficiary and donor information will not be published as open records.", hi: "उत्पादन फॉर्म सक्रिय करने से पहले ट्रस्ट उचित पहुँच नियंत्रण, संरक्षण अवधि, सुरक्षित भंडारण, अधिकृत कर्मियों की पहुँच और सुधार अथवा विलोपन अनुरोधों के उत्तर की प्रक्रिया स्थापित करना चाहता है। लाभार्थी और दानकर्ता की व्यक्तिगत जानकारी खुले अभिलेख के रूप में प्रकाशित नहीं की जाएगी।" },
        { en: "You may clear language and demonstration form information yourself by clearing site data in your browser. For a privacy question, use the contact form and describe your request without including sensitive documents.", hi: "आप अपने ब्राउज़र में साइट डेटा साफ करके भाषा और प्रदर्शन फॉर्म जानकारी स्वयं हटा सकते हैं। गोपनीयता प्रश्न के लिए संपर्क फॉर्म का उपयोग करें और संवेदनशील दस्तावेज़ शामिल किए बिना अपना अनुरोध लिखें।" },
      ],
    },
    {
      heading: { en: "6. Children's privacy", hi: "6. बच्चों की गोपनीयता" },
      body: [
        { en: "Children should not submit personal information through this website without a parent or guardian. Any future beneficiary-related data, especially involving children, will require heightened safeguards, consent and restricted access.", hi: "बच्चों को माता-पिता या अभिभावक की अनुमति के बिना इस वेबसाइट से व्यक्तिगत जानकारी प्रस्तुत नहीं करनी चाहिए। भविष्य में लाभार्थी-संबंधी डेटा, विशेषकर बच्चों से जुड़ा, अधिक सुरक्षा, सहमति और सीमित पहुँच का अधिकारी होगा।" },
      ],
    },
    {
      heading: { en: "7. Changes & contact", hi: "7. परिवर्तन एवं संपर्क" },
      body: [
        { en: "This policy will be updated when a verified backend, official contact details or live donation processing are introduced. Registered office: C/o Shri Jagdish Prasad Yadav, Gaddopur, Faizabad, Ayodhya, Uttar Pradesh – 224001, India. Use the website enquiry form for privacy questions in the current phase.", hi: "जब सत्यापित बैकएंड, आधिकारिक संपर्क विवरण या लाइव दान प्रक्रिया शुरू होगी, यह नीति अद्यतन की जाएगी। पंजीकृत कार्यालय: सेवा में, श्री जगदीश प्रसाद यादव, गद्दोपुर, फैजाबाद, अयोध्या, उत्तर प्रदेश – 224001, भारत। वर्तमान चरण में गोपनीयता प्रश्नों के लिए वेबसाइट पूछताछ फॉर्म का उपयोग करें।" },
      ],
    },
  ],
};

const terms = {
  eyebrow: { en: "Website terms", hi: "वेबसाइट की शर्तें" },
  title: { en: "Terms for using this website.", hi: "इस वेबसाइट के उपयोग की शर्तें।" },
  intro: {
    en: "These Terms & Conditions govern your use of this website. They do not replace any official trust document, legal approval or future donation terms approved by the Trust.",
    hi: "ये नियम एवं शर्तें इस वेबसाइट के आपके उपयोग को नियंत्रित करती हैं। ये किसी आधिकारिक ट्रस्ट दस्तावेज़, कानूनी अनुमोदन या ट्रस्ट द्वारा अनुमोदित भविष्य की दान शर्तों का स्थान नहीं लेतीं।",
  },
  sections: [
    {
      heading: { en: "1. Purpose of this website", hi: "1. इस वेबसाइट का उद्देश्य" },
      body: [
        { en: "This website provides information about Maa Shiva Sewa Sansthan Trust, a public charitable and non-profit trust established in 2026. It presents stated objectives, planning previews and public information. It is not, by itself, proof of completed charitable activity, registration, tax status or government approval.", hi: "यह वेबसाइट वर्ष 2026 में स्थापित सार्वजनिक धर्मार्थ एवं गैर-लाभकारी ट्रस्ट माँ शिवा सेवा संस्थान ट्रस्ट की जानकारी देती है। यह घोषित उद्देश्य, नियोजन पूर्वावलोकन और सार्वजनिक जानकारी प्रस्तुत करती है। यह स्वयं में पूर्ण धर्मार्थ गतिविधि, पंजीकरण, कर स्थिति या सरकारी अनुमोदन का प्रमाण नहीं है।" },
        { en: "By using this website, you agree to use it lawfully and not to misrepresent its content, submit harmful material or attempt unauthorised access to any administrative area.", hi: "इस वेबसाइट का उपयोग करके आप इसका विधिसम्मत उपयोग करने, इसकी सामग्री का गलत अर्थ प्रस्तुत न करने, हानिकारक सामग्री प्रस्तुत न करने और प्रशासनिक क्षेत्र में अनधिकृत पहुँच का प्रयास न करने के लिए सहमत हैं।" },
      ],
    },
    {
      heading: { en: "2. Content accuracy & planning previews", hi: "2. सामग्री की सटीकता एवं नियोजन पूर्वावलोकन" },
      body: [
        { en: "Campaign entries on this website are clearly marked as planning previews. Photographs are illustrative design placeholders. No beneficiary count, completed activity, partnership or impact statistic is claimed. Dates and locations may change or may never be confirmed.", hi: "इस वेबसाइट पर अभियान प्रविष्टियाँ स्पष्ट रूप से नियोजन पूर्वावलोकन के रूप में चिह्नित हैं। तस्वीरें उदाहरणात्मक डिज़ाइन प्लेसहोल्डर हैं। किसी लाभार्थी संख्या, पूर्ण गतिविधि, साझेदारी या प्रभाव आंकड़े का दावा नहीं है। तिथियाँ और स्थान बदल सकते हैं या पुष्ट नहीं हो सकते।" },
        { en: "Where this website or an approved legal document differs, the approved legal document will prevail. The Trust may correct, update or remove website content at any time.", hi: "जहाँ इस वेबसाइट और अनुमोदित कानूनी दस्तावेज़ में अंतर हो, अनुमोदित कानूनी दस्तावेज़ मान्य होगा। ट्रस्ट किसी भी समय वेबसाइट सामग्री में सुधार, अद्यतन या हटाव कर सकता है।" },
      ],
    },
    {
      heading: { en: "3. Donations & payments", hi: "3. दान एवं भुगतान" },
      body: [
        { en: "No live payment is processed on this website. No bank account, UPI ID, QR code, payment gateway credential or official receipt has been published. The demonstration donation form does not create a donation, payment or tax benefit. No 80G, 12AB, FCRA or other approval is claimed.", hi: "इस वेबसाइट पर कोई लाइव भुगतान नहीं होता। कोई बैंक खाता, UPI आईडी, QR कोड, भुगतान गेटवे क्रेडेंशियल या आधिकारिक रसीद प्रकाशित नहीं है। प्रदर्शन दान फॉर्म से दान, भुगतान या कर लाभ उत्पन्न नहीं होता। 80G, 12AB, FCRA या किसी अन्य स्वीकृति का दावा नहीं है।" },
        { en: "Foreign contributions must not be offered through this website. The Trust will not solicit or accept foreign contributions without FCRA registration or prior permission and all applicable compliance.", hi: "इस वेबसाइट से विदेशी अंशदान प्रस्तुत न करें। FCRA पंजीकरण या पूर्व अनुमति और सभी लागू अनुपालन के बिना ट्रस्ट विदेशी अंशदान न माँगेगा और न स्वीकार करेगा।" },
      ],
    },
    {
      heading: { en: "4. Volunteering & submissions", hi: "4. स्वयंसेवा एवं प्रस्तुतियाँ" },
      body: [
        { en: "A volunteer form submission records interest; it does not create an employment, agency or contractual relationship. In this frontend phase submissions are stored only in your browser and are not delivered to the Trust.", hi: "स्वयंसेवक फॉर्म की प्रस्तुति रुचि दर्ज करती है; इससे रोजगार, एजेंसी या संविदात्मक संबंध नहीं बनता। इस फ्रंटएंड चरण में प्रस्तुतियाँ केवल आपके ब्राउज़र में सहेजी जाती हैं और ट्रस्ट तक नहीं पहुँचतीं।" },
        { en: "You are responsible for the accuracy of information you provide. Do not submit another person's private information without lawful authority and consent.", hi: "आपके द्वारा दी गई जानकारी की सटीकता की जिम्मेदारी आपकी है। किसी अन्य व्यक्ति की निजी जानकारी विधिसम्मत अधिकार और सहमति के बिना प्रस्तुत न करें।" },
      ],
    },
    {
      heading: { en: "5. Brand, logo & intellectual property", hi: "5. ब्रांड, लोगो एवं बौद्धिक संपदा" },
      body: [
        { en: "The trust name, emblem and original logo are used for the Trust's public identity. You may not alter the logo, misrepresent an affiliation with the Trust, or reuse website content in a way that suggests endorsement or completed charitable work that does not exist.", hi: "ट्रस्ट का नाम, प्रतीक और मूल लोगो ट्रस्ट की सार्वजनिक पहचान के लिए उपयोग किए गए हैं। आप लोगो में परिवर्तन, ट्रस्ट से संबंध का गलत प्रस्तुतीकरण या वेबसाइट सामग्री का ऐसा पुनःउपयोग नहीं कर सकते जो अनुमोदन या ऐसे पूर्ण धर्मार्थ कार्य का संकेत दे जो वास्तव में नहीं है।" },
      ],
    },
    {
      heading: { en: "6. Availability, liability & external services", hi: "6. उपलब्धता, दायित्व एवं बाहरी सेवाएँ" },
      body: [
        { en: "This demonstration website is provided on an as-is basis. Features such as payments, file upload, authentication, email delivery, maps and database persistence are not production-ready and may be incomplete or unavailable. Links to external services, when added later, will be governed by their own terms.", hi: "यह प्रदर्शन वेबसाइट जैसी है वैसी उपलब्ध कराई गई है। भुगतान, फ़ाइल अपलोड, प्रमाणीकरण, ईमेल डिलीवरी, मानचित्र और डेटाबेस स्थायित्व जैसी सुविधाएँ उत्पादन-योग्य नहीं हैं और अपूर्ण या अनुपलब्ध हो सकती हैं। बाद में जोड़े गए बाहरी सेवा लिंक अपनी शर्तों के अधीन होंगे।" },
      ],
    },
    {
      heading: { en: "7. Governing law & contact", hi: "7. लागू कानून एवं संपर्क" },
      body: [
        { en: "These terms are intended to be governed by the applicable laws of India. Before public launch, this document should be reviewed and finalised by qualified legal counsel. Registered office: C/o Shri Jagdish Prasad Yadav, Gaddopur, Faizabad, Ayodhya, Uttar Pradesh – 224001, India.", hi: "ये शर्तें भारत के लागू कानूनों द्वारा शासित होने के लिए हैं। सार्वजनिक लॉन्च से पहले इस दस्तावेज़ की योग्य कानूनी सलाहकार द्वारा समीक्षा और अंतिम रूप दिया जाना चाहिए। पंजीकृत कार्यालय: सेवा में, श्री जगदीश प्रसाद यादव, गद्दोपुर, फैजाबाद, अयोध्या, उत्तर प्रदेश – 224001, भारत।" },
      ],
    },
  ],
};

export function LegalPage({ kind = "privacy" }) {
  const { t, pick } = useLang();
  const content = kind === "privacy" ? privacy : terms;
  useSeo(kind === "privacy" ? seoCopy.privacy : seoCopy.terms);

  return (
    <>
      <PageHero
        eyebrow={pick(content.eyebrow)}
        title={pick(content.title)}
        intro={pick(content.intro)}
        compact
        breadcrumb={kind === "privacy" ? t("privacy") : t("terms")}
      />
      <section className="section-pad bg-paper">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-14">
          <aside className="lg:col-span-4">
            <div className="sticky top-28">
              <div className="border border-line bg-white p-5">
                <div className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.14em] text-gold-dark">
                  <FileText size={13} aria-hidden="true" /> {pick({ en: "On this page", hi: "इस पृष्ठ पर" })}
                </div>
                <nav aria-label={pick({ en: "Page sections", hi: "पृष्ठ अनुभाग" })} className="mt-4 space-y-2">
                  {content.sections.map((section) => (
                    <a key={section.heading.en} href={`#${section.heading.en.split(".")[0].trim()}`} className="block border-l border-line pl-3 text-[10px] leading-4 text-muted transition hover:border-gold hover:text-navy">
                      {pick(section.heading)}
                    </a>
                  ))}
                </nav>
              </div>
              <div className="mt-4 border border-gold/35 bg-ivory p-5">
                <div className="flex items-start gap-2.5">
                  <ShieldCheck size={16} className="mt-0.5 shrink-0 text-gold-dark" aria-hidden="true" />
                  <p className="text-[10px] leading-5 text-navy">
                    {pick({ en: "This document reflects the current frontend demonstration and must be legally reviewed before production launch.", hi: "यह दस्तावेज़ वर्तमान फ्रंटएंड प्रदर्शन को दर्शाता है और उत्पादन लॉन्च से पहले इसकी कानूनी समीक्षा आवश्यक है।" })}
                  </p>
                </div>
              </div>
              <div className="mt-4 flex gap-2">
                <Action to="/contact" variant="outline" className="!min-h-[40px] w-full">{t("contactUs")}</Action>
              </div>
            </div>
          </aside>
          <article className="lg:col-span-8">
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">{pick({ en: "Last updated", hi: "अंतिम अद्यतन" })}: 2026</p>
            <div className="mt-6 space-y-8">
              {content.sections.map((section) => (
                <section key={section.heading.en} id={section.heading.en.split(".")[0].trim()}>
                  <h2 className="font-display text-[1.65rem] leading-tight text-navy">{pick(section.heading)}</h2>
                  <div className="mt-3 space-y-3">
                    {section.body.map((paragraph, index) => (
                      <p key={index} className="text-[0.9rem] leading-7 text-muted">{pick(paragraph)}</p>
                    ))}
                  </div>
                </section>
              ))}
            </div>
            <div className="mt-9">
              <InlineNotice title={pick({ en: "Demonstration status", hi: "प्रदर्शन स्थिति" })}>
                {pick({ en: "This website is not production-ready. No authentication, database, file upload, email delivery or live payment service is connected. All such features must be implemented and reviewed before launch.", hi: "यह वेबसाइट उत्पादन-योग्य नहीं है। कोई प्रमाणीकरण, डेटाबेस, फ़ाइल अपलोड, ईमेल डिलीवरी या लाइव भुगतान सेवा जुड़ी नहीं है। लॉन्च से पहले ऐसी सभी सुविधाओं का कार्यान्वयन और समीक्षा आवश्यक है।" })}
              </InlineNotice>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}

export default LegalPage;
