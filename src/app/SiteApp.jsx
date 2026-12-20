import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { LanguageProvider } from "../lib/i18n";
import Layout from "../components/Layout";
import Home from "../pages/Home";
import About from "../pages/About";
import OurWork from "../pages/OurWork";
import ServiceDetail from "../pages/ServiceDetail";
import Trustees from "../pages/Trustees";
import Activities from "../pages/Activities";
import ActivityDetail from "../pages/ActivityDetail";
import Gallery from "../pages/Gallery";
import Locations from "../pages/Locations";
import LocationDetail from "../pages/LocationDetail";
import Transparency from "../pages/Transparency";
import Donate from "../pages/Donate";
import Volunteer from "../pages/Volunteer";
import Contact from "../pages/Contact";
import FAQ from "../pages/FAQ";
import LegalPage from "../pages/Legal";
import NotFound from "../pages/NotFound";
import AdminApp from "../admin/AdminApp";

export default function SiteApp() {
  return (
    <BrowserRouter>
      <LanguageProvider>
        <Routes>
          <Route path="/admin" element={<AdminApp />} />
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="our-work" element={<OurWork />} />
            <Route path="our-work/:slug" element={<ServiceDetail />} />
            <Route path="trustees" element={<Trustees />} />
            <Route path="activities" element={<Activities />} />
            <Route path="activities/:slug" element={<ActivityDetail />} />
            <Route path="gallery" element={<Gallery />} />
            <Route path="locations" element={<Locations />} />
            <Route path="locations/:slug" element={<LocationDetail />} />
            <Route path="transparency" element={<Transparency />} />
            <Route path="donate" element={<Donate />} />
            <Route path="volunteer" element={<Volunteer />} />
            <Route path="contact" element={<Contact />} />
            <Route path="faq" element={<FAQ />} />
            <Route path="privacy-policy" element={<LegalPage kind="privacy" />} />
            <Route path="privacy" element={<LegalPage kind="privacy" />} />
            <Route path="terms" element={<LegalPage kind="terms" />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </LanguageProvider>
    </BrowserRouter>
  );
}
