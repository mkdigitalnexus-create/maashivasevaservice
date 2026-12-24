import NotFound from "@/views/NotFound";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Page Not Found",
  description:
    "The requested page could not be found. Return to Maa Shiva Sewa Sansthan Trust or explore the Trust's service areas.",
  noIndex: true,
});

export default function NotFoundPage() {
  return <NotFound />;
}
