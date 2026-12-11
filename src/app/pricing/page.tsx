import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PricingSection } from "@/components/PricingSection";
import { socialMeta } from "@/lib/seo";

const title = "Website Design & Social Media Pricing";
const description =
  "Simple USD pricing for small business website design and monthly social media management. Websites from $450, social media from $450 a month.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/pricing",
  },
  ...socialMeta(title, description),
};

const trustPoints = [
  "No lock-in contracts",
  "Prices in USD",
  "Clear scope, no surprises",
];

export default function PricingPage() {
  return (
    <>
      <Navbar />
      <main
        id="main-content"
        style={{
          minHeight: "100svh",
          background: "#050a14",
          backgroundImage:
            "linear-gradient(rgba(6,182,212,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(6,182,212,0.04) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      >
        {/* Radial fade over grid */}
        <div
          aria-hidden="true"
          style={{
            position: "fixed",
            inset: 0,
            background:
              "radial-gradient(ellipse 80% 60% at 50% 0%, transparent 20%, #050a14 80%)",
            pointerEvents: "none",
            zIndex: 0,
          }}
        />

        {/* Hero strip */}
        <div
          className="legal-hero"
          style={{
            position: "relative",
            zIndex: 1,
            paddingTop: 140,
            paddingBottom: 64,
            paddingLeft: 24,
            paddingRight: 24,
            textAlign: "center",
            borderBottom: "1px solid rgba(255,255,255,0.05)",
          }}
        >
          <h1
            style={{
              fontFamily: "var(--font-syne)",
              fontSize: "clamp(36px, 5vw, 64px)",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              lineHeight: 1.08,
              color: "#f8fafc",
              marginBottom: 20,
            }}
          >
            Simple pricing for{" "}
            <span className="gradient-text">websites and social media.</span>
          </h1>

          <p
            style={{
              fontFamily: "var(--font-dm)",
              fontSize: 17,
              lineHeight: 1.75,
              color: "#8899b0",
              maxWidth: 620,
              margin: "0 auto 32px",
            }}
          >
            Pick a starting point below, or message us and we&apos;ll recommend one for your business.
          </p>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: 10,
            }}
          >
            {trustPoints.map((point) => (
              <div
                key={point}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "8px 16px",
                  borderRadius: 100,
                  background: "rgba(129,140,248,0.08)",
                  border: "1px solid rgba(129,140,248,0.2)",
                }}
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#818cf8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span style={{ fontFamily: "var(--font-dm)", fontSize: 13, color: "#a5b4fc", fontWeight: 500 }}>
                  {point}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ position: "relative", zIndex: 1 }}>
          <PricingSection />
        </div>
      </main>
      <Footer />
    </>
  );
}

