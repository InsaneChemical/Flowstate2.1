import Link from "next/link";
import { plans } from "@/lib/pricing";

export function PricingTeaser() {
  return (
    <section id="pricing" className="section-pad" style={{ paddingTop: 0 }}>
      <div className="section-inner">
        <div
          style={{
            borderTop: "1px solid rgba(255,255,255,0.06)",
            paddingTop: 64,
            textAlign: "center",
          }}
        >
          <h2
            style={{
              fontFamily: "var(--font-syne)",
              fontSize: "clamp(26px, 3vw, 38px)",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: "#f8fafc",
              lineHeight: 1.15,
              margin: "0 0 32px",
            }}
          >
            Simple prices. <span style={{ color: "#6b7d99" }}>No surprises.</span>
          </h2>
          <div
            className="teaser-grid"
            style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 32 }}
          >
            {plans.map((plan) => (
              <div
                key={plan.id}
                style={{
                  padding: "24px 20px",
                  borderRadius: 16,
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.07)",
                }}
              >
                <div style={{ fontFamily: "var(--font-dm)", fontSize: 14, color: "#94a3b8", marginBottom: 6 }}>
                  {plan.name}
                </div>
                <div
                  className="gradient-text"
                  style={{ fontFamily: "var(--font-syne)", fontSize: 26, fontWeight: 800, letterSpacing: "-0.02em" }}
                >
                  {plan.price}
                  {plan.period && (
                    <span style={{ fontSize: 14, fontWeight: 500 }}>{plan.period}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
          <Link href="/pricing" className="btn-primary" style={{ padding: "14px 28px", fontSize: 15 }}>
            See what is included
          </Link>
        </div>
      </div>
      <style>{`
        @media (max-width: 768px) {
          .teaser-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
