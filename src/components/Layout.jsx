"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUp } from "lucide-react";
import Header from "./Header";
import Footer from "./Footer";
import { useLang } from "../lib/i18n";

function ScrollManager() {
  const pathname = usePathname();
  useEffect(() => {
    if (typeof window === "undefined") return undefined;
    if (window.location.hash) {
      const timer = window.setTimeout(() => {
        const target = document.querySelector(window.location.hash);
        target?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 80);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    return undefined;
  }, [pathname]);
  return null;
}

function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={`fixed bottom-5 right-5 z-40 flex h-10 w-10 items-center justify-center border border-gold/50 bg-navy text-gold shadow-lg transition duration-300 hover:bg-gold hover:text-navy ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <ArrowUp size={16} aria-hidden="true" />
    </button>
  );
}

export default function Layout({ children }) {
  const { t } = useLang();
  const pathname = usePathname() || "/";

  if (pathname.startsWith("/admin")) {
    return <>{children}</>;
  }

  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <ScrollManager />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:bg-gold focus:px-4 focus:py-3 focus:text-[12px] focus:font-bold focus:text-navy"
      >
        {t("skipContent")}
      </a>
      <Header />
      <main id="main-content" key={pathname} className="flex-1 animate-soft-fade">
        {children}
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
