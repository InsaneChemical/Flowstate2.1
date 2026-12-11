import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { StatsBar } from "@/components/StatsBar";
import { ServicesSection } from "@/components/ServicesSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { NextSteps } from "@/components/NextSteps";
import { ComingSoon } from "@/components/ComingSoon";
import { PricingTeaser } from "@/components/PricingTeaser";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: { absolute: "Website Design & Social Media Management for Small Businesses | Flowstate Media" },
  description:
    "Flowstate Media builds fast, mobile-friendly websites and manages social media for small businesses in the US, UK, Ireland and Europe. Websites from $450.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <Hero />
        <StatsBar />
        <ServicesSection />
        <TestimonialsSection />
        <NextSteps />
        <ComingSoon />
        <PricingTeaser />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}