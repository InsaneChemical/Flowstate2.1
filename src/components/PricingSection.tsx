"use client";
import { CalendlyButton } from "./CalendlyButton";
import { plans, type Plan } from "@/lib/pricing";
import { whatsappHref, WHATSAPP_PATH, WHATSAPP_PATH_2 } from "@/lib/contact";

function PlanCard({ plan }: { plan: Plan }) {
  const popular = Boolean(plan.badge);

  return (
    <div
      className={popular ? "pricing-card pricing-card-recommended" : "pricing-card"}
      style={{
        position: "relative",
        display: "flex",
        flexDirection: "column",
        background: popular
          ? "linear-gradient(145deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 100%)"
          : "rgba(255,255,255,0.03)",
        border: popular ? "1px solid rgba(6,182,212,0.4)" : "1px solid rgba(255,255,255,0.07)",
        boxShadow: popular ? "0 0 0 1px rgba(6,182,212,0.15), 0 24px 56px rgba(0,0,0,0.35)" : "none",
        borderRadius: 20,
        padding: "32px 28px",
        height: "100%",
      }}
    >
      {plan.badge && (
        <span
          style={{
            position: "absolute",
            top: -13,
            left: 28,
            fontFamily: "var(--font-dm)",
            fontSize: 11,
            fontWeight: 600,
            color: "#050a14",
            background: "linear-gradient(135deg, #06b6d4 0%, #818cf8 100%)",
            padding: "4px 12px",
            borderRadius: 100,
          }}
        >
          {plan.badge}
        </span>
      )}
      <h2
        style={{
          fontFamily: "var(--font-syne)",
          fontSize: 20,
          fontWeight: 700,
          color: "#f8fafc",
          marginBottom: 16,
          letterSpacing: "-0.01em",
        }}
      >
        {plan.name}
      </h2>
      <div style={{ display: "flex", alignItems: "baseline", gap: 6, flexWrap: "wrap", marginBottom: 24 }}>
        <span
          className="gradient-text"
          style={{ fontFamily: "var(--font-syne)", fontSize: 32, fontWeight: 800, letterSpacing: "-0.02em" }}
        >
          {plan.price}
        </span>
        {plan.period && (
          <span style={{ fontFamily: "var(--font-dm)", fontSize: 14, color: "#6b7d99" }}>{plan.period}</span>
        )}
      </div>
      <ul
        style={{
          listStyle: "none",
          padding: 0,
          margin: 0,
          display: "flex",
          flexDirection: "column",
          gap: 12,
          flex: 1,
        }}
      >
        {plan.features.map((f) => (
          <li
            key={f}
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: 10,
              fontFamily: "var(--font-dm)",
              fontSize: 14,
              lineHeight: 1.6,
              color: "#94a3b8",
            }}
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#06b6d4"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ flexShrink: 0, marginTop: 3 }}
              aria-hidden="true"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
            {f}
          </li>
        ))}
      </ul>
      <a
        href={whatsappHref(plan.whatsappMessage)}
        target="_blank"
        rel="noopener noreferrer"
        className={popular ? "btn-primary pricing-cta" : "btn-secondary pricing-cta"}
        style={{ marginTop: 28, padding: "12px 20px", fontSize: 14, justifyContent: "center", width: "100%" }}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d={WHATSAPP_PATH} />
          <path d={WHATSAPP_PATH_2} />
        </svg>
        Chat on WhatsApp
      </a>
    </div>
  );
}

export function PricingSection() {
  return (
    <section id="pricing-details" className="section-pad" style={{ paddingTop: 0 }}>
      <div className="section-inner">
        <div className="pricing-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
          {plans.map((plan) => (
            <PlanCard key={plan.id} plan={plan} />
          ))}
        </div>

        <div style={{ marginTop: 56, textAlign: "center" }}>
          <p
            style={{
              fontFamily: "var(--font-dm)",
              fontSize: 17,
              color: "#cbd5e1",
              maxWidth: 560,
              margin: "0 auto 12px",
              lineHeight: 1.7,
            }}
          >
            Need something different? Custom projects and website support plans available. Let&apos;s talk.
          </p>
          <p style={{ fontFamily: "var(--font-dm)", fontSize: 13, color: "#6b7d99", margin: "0 auto 28px" }}>
            Based in South Africa? Message us for local rand pricing.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 14 }}>
            <a
              href={whatsappHref("Hi! I'd like to talk about a custom project or pricing.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary pricing-cta"
              style={{ padding: "14px 28px", fontSize: 15 }}
            >
              Chat on WhatsApp
            </a>
            <CalendlyButton className="btn-secondary pricing-cta" style={{ padding: "14px 28px", fontSize: 15 }}>
              Book a Call
            </CalendlyButton>
          </div>
        </div>
      </div>

      <style>{`
        .pricing-cta:hover { box-shadow: none !important; }
        @media (max-width: 900px) {
          .pricing-grid { grid-template-columns: 1fr !important; gap: 28px !important; }
        }
      `}</style>
    </section>
  );
}
