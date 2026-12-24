import Locations from "@/views/Locations";
import JsonLd from "@/components/JsonLd";
import { buildPageGraph, buildPageMetadata, seoCopy } from "@/lib/metadata";

export const metadata = buildPageMetadata(seoCopy.locations);

export default function LocationsPage() {
  const graph = buildPageGraph({
    ...seoCopy.locations,
    faqs: [
      {
        q: {
          en: "Where does Maa Shiva Sewa Sansthan Trust start its public outreach?",
          hi: "माँ शिवा सेवा संस्थान ट्रस्ट अपना सार्वजनिक कार्य कहाँ से प्रारंभ कर रहा है?",
        },
        a: {
          en: "Public outreach launches from the registered headquarters in Gaddopur, Faizabad, Ayodhya, Uttar Pradesh (PIN 224001), expanding week-by-week into neighbouring Uttar Pradesh districts and across India.",
          hi: "सार्वजनिक कार्य गद्दोपुर, फैजाबाद, अयोध्या, उत्तर प्रदेश (पिन 224001) स्थित पंजीकृत मुख्यालय से प्रारंभ होकर सप्ताह-दर-सप्ताह आसपास के उत्तर प्रदेश जनपदों और सम्पूर्ण भारत में विस्तृत हो रहा है।",
        },
      },
    ],
  });

  return (
    <>
      <JsonLd data={graph} />
      <Locations />
    </>
  );
}
