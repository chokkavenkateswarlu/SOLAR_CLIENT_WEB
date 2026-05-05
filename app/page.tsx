"use client";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustStrip from "@/components/TrustStrip";
import Services from "@/components/Services";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import TrustAuthority from "@/components/TrustAuthority";
import WhyChooseUs from "@/components/WhyChooseUs";
import Location from "@/components/Location";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import StickyCTA from "@/components/StickyCTA";

/* ============================================
   Main Landing Page
   Premium Solar Company Website
   ============================================ */

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <TrustStrip />
      <Services />
      <Gallery />
      <Testimonials />
      <TrustAuthority />
      <WhyChooseUs />
      <Location />
      <Contact />
      <Footer />
      <FloatingButtons />
      <StickyCTA />
    </main>
  );
}
