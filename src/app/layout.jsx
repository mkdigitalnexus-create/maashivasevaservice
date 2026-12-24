import "./globals.css";
import { LanguageProvider } from "@/lib/i18n";
import Layout from "@/components/Layout";
import { DOMAIN, LOGO_PATH, SITE_NAME } from "@/data/seoConfig";

export const metadata = {
  metadataBase: new URL(DOMAIN),
  title: {
    default: `${SITE_NAME} | Serving Humanity Is Our Greatest Duty`,
  },
  description:
    "Maa Shiva Sewa Sansthan Trust (maasevatrust.org) is a public charitable and non-profit trust based in Gaddopur, Faizabad, Ayodhya, Uttar Pradesh, serving across 30 social welfare objectives.",
  icons: {
    icon: LOGO_PATH,
    apple: LOGO_PATH,
  },
};

export const viewport = {
  themeColor: "#0B1D4D",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link
          rel="preload"
          href="/assets/fonts/manrope-latin-400.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/assets/fonts/noto-serif-devanagari-devanagari-400.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        <LanguageProvider>
          <Layout>{children}</Layout>
        </LanguageProvider>
      </body>
    </html>
  );
}
