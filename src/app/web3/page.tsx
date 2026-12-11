import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CalendlyButton } from "@/components/CalendlyButton";
import { whatsappHref } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Web3 Community Management for Crypto Projects",
  description:
    "Telegram and Discord moderation, engagement, onboarding bots and scam filtering for fast-moving Web3 communities. Monthly retainers scoped to your community size.",
  alternates: { canonical: "/web3" },
};

const tiers = [
  {
    name: "Seed",
    zar: "R8,000",
    eur: "€500",
    recommended: false,
    features: ["< 2,000 members", "Moderation & onboarding bot", "6 days/week coverage"],
  },
  {
    name: "Growth",
    zar: "R16,000",
    eur: "€1,000",
    recommended: true,
    features: [
      "2,000-10,000 members",
      "Full moderation & custom bots",
      "Engagement campaigns & scam filtering",
      "Weekly reports",
    ],
  },
  {
    name: "Protocol",
    zar: "R30,000+",
    eur: "€1,900+",
    recommended: false,
    features: [
      "10,000+ members",
      "24/7 coverage & dedicated mod team",
      "Crisis management & governance support",
      "Analytics dashboard",
    ],
  },
];


export default function Web3Page() {
  return (
    <>
      <Navbar />
      <main id="main-content" style={{ minHeight: "100svh", background: "#050a14" }}>
        <section
          className="section-pad"
          style={{ paddingTop: 140, paddingBottom: 56, textAlign: "center" }}
        >
          <div className="section-inner" style={{ maxWidth: 760 }}>
            <h1
              style={{
                fontFamily: "var(--font-syne)",
                fontSize: "clamp(34px, 5vw, 56px)",
                fontWeight: 800,
                letterSpacing: "-0.03em",
                lineHeight: 1.1,
                color: "#f8fafc",
                marginBottom: 20,
              }}
            >
              Web3 community management for{" "}
              <span className="gradient-text">fast-moving communities.</span>
            </h1>
            <p
              style={{
                fontFamily: "var(--font-dm)",
                fontSize: 17,
                lineHeight: 1.75,
                color: "#94a3b8",
                margin: "0 auto 28px",
              }}
            >
              Telegram and Discord moderation, engagement, and member support, with 4+ years of
              digital growth experience behind it.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 14 }}>
              <a
                href={whatsappHref("Hi! I'd like to talk about Web3 community management.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                style={{ padding: "14px 28px", fontSize: 15 }}
              >
                Chat on WhatsApp
              </a>
              <CalendlyButton className="btn-secondary" style={{ padding: "14px 28px", fontSize: 15 }}>
                Book a Call
              </CalendlyButton>
            </div>
          </div>
        </section>

        <section className="section-pad" style={{ paddingTop: 0 }}>
          <div className="section-inner">
            <h2
              style={{
                fontFamily: "var(--font-syne)",
                fontSize: "clamp(24px, 2.6vw, 32px)",
                fontWeight: 800,
                letterSpacing: "-0.02em",
                color: "#f8fafc",
                marginBottom: 8,
              }}
            >
              Moderation and growth for fast-moving communities.
            </h2>
            <p style={{ fontFamily: "var(--font-dm)", fontSize: 15, color: "#94a3b8", marginBottom: 32 }}>
              Monthly retainer, scoped to your community size.
            </p>
            <div className="web3-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
              {tiers.map((t) => (
                <div
                  key={t.name}
                  style={{
                    position: "relative",
                    display: "flex",
                    flexDirection: "column",
                    borderRadius: 20,
                    padding: "32px 28px",
                    background: "rgba(255,255,255,0.03)",
                    border: t.recommended
                      ? "1px solid rgba(129,140,248,0.4)"
                      : "1px solid rgba(255,255,255,0.07)",
                  }}
                >
                  <h3
                    style={{
                      fontFamily: "var(--font-syne)",
                      fontSize: 19,
                      fontWeight: 700,
                      color: "#f8fafc",
                      marginBottom: 14,
                    }}
                  >
                    {t.name}
                  </h3>
                  <div style={{ marginBottom: 20 }}>
                    <span
                      className="gradient-text"
                      style={{ fontFamily: "var(--font-syne)", fontSize: 30, fontWeight: 800 }}
                    >
                      {t.zar}
                    </span>{" "}
                    <span style={{ fontFamily: "var(--font-dm)", fontSize: 13, color: "#6b7d99" }}>/mo</span>
                    <div style={{ fontFamily: "var(--font-dm)", fontSize: 13, color: "#6b7d99", marginTop: 2 }}>
                      {t.eur} /mo
                    </div>
                  </div>
                  <ul
                    style={{
                      listStyle: "none",
                      padding: 0,
                      margin: 0,
                      display: "flex",
                      flexDirection: "column",
                      gap: 10,
                      flex: 1,
                    }}
                  >
                    {t.features.map((f) => (
                      <li
                        key={f}
                        style={{ fontFamily: "var(--font-dm)", fontSize: 14, lineHeight: 1.6, color: "#94a3b8" }}
                      >
                        {f}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={whatsappHref(`Hi! I'm interested in the ${t.name} Web3 community plan. Can we chat?`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={t.recommended ? "btn-primary" : "btn-secondary"}
                    style={{ marginTop: 24, padding: "12px 20px", fontSize: 14, justifyContent: "center", width: "100%" }}
                  >
                    Get Started
                  </a>
                </div>
              ))}
            </div>
            <p
              style={{
                fontFamily: "var(--font-dm)",
                fontSize: 13,
                lineHeight: 1.7,
                color: "#6b7d99",
                marginTop: 24,
                maxWidth: 760,
              }}
            >
              Crypto payment accepted (USDC/USDT) at a 3-5% premium to cover volatility and conversion.
            </p>
          </div>
        </section>

      </main>
      <Footer />
      <style>{`
        @media (max-width: 900px) {
          .web3-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </>
  );
}
