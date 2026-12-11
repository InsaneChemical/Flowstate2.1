import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CalendlyButton } from "@/components/CalendlyButton";
import { SITE_URL, whatsappHref } from "@/lib/contact";
import type { Plan } from "@/lib/pricing";

interface ServicePageProps {
  path: string;
  serviceName: string;
  headline: string;
  highlight: string;
  intro: string;
  includesTitle: string;
  includes: string[];
  plans: Plan[];
  plansTitle: string;
  whatsappMessage: string;
  related: { href: string; label: string };
  sections?: { title: string; paragraphs: string[] }[];
  faqs?: { q: string; a: string }[];
}

const steps = [
  { title: "Message us", text: "Tell us about your business on WhatsApp. It takes a couple of minutes." },
  { title: "Get a proposal within 48 hours", text: "We reply with a clear scope and price, so you know what you are getting." },
  { title: "We build", text: "Once you approve, we get to work and keep you updated along the way." },
];

const h2 = {
  fontFamily: "var(--font-syne)",
  fontSize: "clamp(24px, 2.6vw, 32px)",
  fontWeight: 800,
  letterSpacing: "-0.02em",
  color: "#f8fafc",
  marginBottom: 24,
} as const;

export function ServicePage({
  path,
  serviceName,
  headline,
  highlight,
  intro,
  includesTitle,
  includes,
  plans,
  plansTitle,
  whatsappMessage,
  related,
  sections = [],
  faqs = [],
}: ServicePageProps) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: serviceName,
    url: `${SITE_URL}${path}`,
    provider: { "@type": "ProfessionalService", name: "Flowstate Media", url: SITE_URL },
    areaServed: ["US", "GB", "IE", "ZA", "Europe"],
    offers: plans.map((p) => ({
      "@type": "Offer",
      name: p.name,
      priceSpecification: {
        "@type": "PriceSpecification",
        minPrice: Number(p.price.replace(/[^0-9.]/g, "")),
        priceCurrency: "USD",
      },
    })),
  };

  return (
    <>
      <Navbar />
      <main
        id="main-content"
        style={{ position: "relative", overflow: "hidden", minHeight: "100svh", background: "#050a14" }}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 900,
            pointerEvents: "none",
            backgroundImage:
              "radial-gradient(ellipse 45% 40% at 18% 12%, rgba(6,182,212,0.22), transparent 70%), radial-gradient(ellipse 45% 40% at 82% 22%, rgba(129,140,248,0.2), transparent 70%), linear-gradient(rgba(6,182,212,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(6,182,212,0.07) 1px, transparent 1px)",
            backgroundSize: "100% 100%, 100% 100%, 60px 60px, 60px 60px",
            WebkitMaskImage: "linear-gradient(to bottom, #000 40%, transparent 100%)",
            maskImage: "linear-gradient(to bottom, #000 40%, transparent 100%)",
          }}
        />
        <div style={{ position: "relative", zIndex: 1 }}>

        <section className="section-pad" style={{ paddingTop: 140, paddingBottom: 56, textAlign: "center" }}>
          <div className="section-inner" style={{ maxWidth: 760 }}>
            <h1
              style={{
                fontFamily: "var(--font-syne)",
                fontSize: "clamp(28px, 7vw, 56px)",
                fontWeight: 800,
                letterSpacing: "-0.03em",
                lineHeight: 1.1,
                color: "#f8fafc",
                marginBottom: 20,
              }}
            >
              {headline} <span className="gradient-text">{highlight}</span>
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
              {intro}
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 14 }}>
              <a
                href={whatsappHref(whatsappMessage)}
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

        <section className="section-pad" style={{ paddingTop: 0, paddingBottom: 56 }}>
          <div className="section-inner" style={{ maxWidth: 760 }}>
            <h2 style={h2}>{includesTitle}</h2>
            <ul
              style={{
                listStyle: "none",
                padding: 0,
                margin: 0,
                display: "flex",
                flexDirection: "column",
                gap: 14,
              }}
            >
              {includes.map((item) => (
                <li
                  key={item}
                  style={{
                    fontFamily: "var(--font-dm)",
                    fontSize: 16,
                    lineHeight: 1.7,
                    color: "#94a3b8",
                    padding: "16px 20px",
                    borderRadius: 14,
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.07)",
                  }}
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {sections.map((s) => (
          <section key={s.title} className="section-pad" style={{ paddingTop: 0, paddingBottom: 48 }}>
            <div className="section-inner" style={{ maxWidth: 760 }}>
              <h2 style={h2}>{s.title}</h2>
              {s.paragraphs.map((para) => (
                <p
                  key={para}
                  style={{ fontFamily: "var(--font-dm)", fontSize: 16, lineHeight: 1.8, color: "#94a3b8", margin: "0 0 16px" }}
                >
                  {para}
                </p>
              ))}
            </div>
          </section>
        ))}

        <section className="section-pad" style={{ paddingTop: 0, paddingBottom: 56 }}>
          <div className="section-inner">
            <h2 style={h2}>{plansTitle}</h2>
            <div
              className="service-plans"
              style={{
                display: "grid",
                gridTemplateColumns: `repeat(${plans.length}, minmax(0, 1fr))`,
                gap: 20,
                maxWidth: plans.length === 1 ? 420 : undefined,
              }}
            >
              {plans.map((p) => (
                <div
                  key={p.id}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    borderRadius: 20,
                    padding: "32px 28px",
                    background: "rgba(255,255,255,0.03)",
                    border: p.badge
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
                    {p.name}
                    {p.badge ? (
                      <span style={{ fontFamily: "var(--font-dm)", fontSize: 12, color: "#67e8f9", marginLeft: 10 }}>
                        {p.badge}
                      </span>
                    ) : null}
                  </h3>
                  <div style={{ marginBottom: 20 }}>
                    <span className="gradient-text" style={{ fontFamily: "var(--font-syne)", fontSize: 30, fontWeight: 800 }}>
                      {p.price}
                    </span>
                    {p.period ? (
                      <span style={{ fontFamily: "var(--font-dm)", fontSize: 13, color: "#6b7d99" }}> {p.period}</span>
                    ) : null}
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
                    {p.features.map((f) => (
                      <li key={f} style={{ fontFamily: "var(--font-dm)", fontSize: 14, lineHeight: 1.6, color: "#94a3b8" }}>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={whatsappHref(p.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={p.badge ? "btn-primary" : "btn-secondary"}
                    style={{ marginTop: 24, padding: "12px 20px", fontSize: 14, justifyContent: "center", width: "100%" }}
                  >
                    Chat on WhatsApp
                  </a>
                </div>
              ))}
            </div>
            <p style={{ fontFamily: "var(--font-dm)", fontSize: 14, lineHeight: 1.7, color: "#6b7d99", marginTop: 24 }}>
              Prices are in USD. Based in South Africa? Message us for local rand pricing. See{" "}
              <Link href="/pricing" style={{ color: "#06b6d4", textDecoration: "none" }}>
                all pricing
              </Link>
              .
            </p>
          </div>
        </section>

        <section className="section-pad" style={{ paddingTop: 0, paddingBottom: 56 }}>
          <div className="section-inner">
            <h2 style={h2}>How it works</h2>
            <div className="service-steps" style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 20 }}>
              {steps.map((s, i) => (
                <div
                  key={s.title}
                  style={{
                    borderRadius: 20,
                    padding: "28px 24px",
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.07)",
                  }}
                >
                  <span style={{ fontFamily: "var(--font-dm)", fontSize: 13, fontWeight: 600, color: "#06b6d4" }}>
                    Step {i + 1}
                  </span>
                  <h3 style={{ fontFamily: "var(--font-syne)", fontSize: 19, fontWeight: 700, color: "#f8fafc", margin: "8px 0 10px" }}>
                    {s.title}
                  </h3>
                  <p style={{ fontFamily: "var(--font-dm)", fontSize: 15, lineHeight: 1.7, color: "#94a3b8", margin: 0 }}>
                    {s.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {faqs.length > 0 ? (
          <section className="section-pad" style={{ paddingTop: 0, paddingBottom: 56 }}>
            <div className="section-inner" style={{ maxWidth: 760 }}>
              <h2 style={h2}>Common questions</h2>
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {faqs.map((f) => (
                  <div
                    key={f.q}
                    style={{
                      borderRadius: 14,
                      padding: "20px 22px",
                      background: "rgba(255,255,255,0.03)",
                      border: "1px solid rgba(255,255,255,0.07)",
                    }}
                  >
                    <h3 style={{ fontFamily: "var(--font-syne)", fontSize: 17, fontWeight: 700, color: "#f8fafc", margin: "0 0 8px" }}>
                      {f.q}
                    </h3>
                    <p style={{ fontFamily: "var(--font-dm)", fontSize: 15, lineHeight: 1.7, color: "#94a3b8", margin: 0 }}>
                      {f.a}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        <section className="section-pad" style={{ paddingTop: 0 }}>
          <div className="section-inner" style={{ maxWidth: 760, textAlign: "center" }}>
            <p style={{ fontFamily: "var(--font-dm)", fontSize: 16, lineHeight: 1.75, color: "#94a3b8" }}>
              Looking for something else? See our{" "}
              <Link href={related.href} style={{ color: "#06b6d4", textDecoration: "none" }}>
                {related.label}
              </Link>{" "}
              or go back to the{" "}
              <Link href="/" style={{ color: "#06b6d4", textDecoration: "none" }}>
                homepage
              </Link>
              .
            </p>
          </div>
        </section>
        </div>
      </main>
      <Footer />
      <style>{`
        @media (max-width: 900px) {
          .service-plans, .service-steps { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </>
  );
}
