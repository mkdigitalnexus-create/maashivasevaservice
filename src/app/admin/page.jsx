import AdminApp from "@/admin/AdminApp";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  pathname: "/admin",
  title: "Trust Administration Demo",
  description: "Administrative demonstration workspace.",
  noIndex: true,
});

export default function AdminPage() {
  return <AdminApp />;
}
