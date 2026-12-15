"use client";
import { motion, useReducedMotion } from "motion/react";
import { PlanBuilder } from "./PlanBuilder";
import { CONTACT_EMAIL } from "@/lib/contact";

export function FinalCTA() {
  const reduce = useReducedMotion();

  return (
    <section
      id="contact"
      className="section-pad"
      style={{
        position: "relative",
        overflow: "hidden",
        borderTop: "1px solid rgba(6,182,212,0.08)",
      }}
    >
      {/* Background photo */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=1800&q=80"
        alt=""
        aria-hidden="true"
        loading="lazy"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "center 40%",
          opacity: 0.08,
          pointerEvents: "none",
        }}
      />
      {/* Gradient overlay on top of photo */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, #050a14 0%, rgba(5,10,20,0.7) 40%, rgba(5,10,20,0.7) 60%, #050a14 100%)",
          pointerEvents: "none",
        }}
      />

      <div className="section-inner" style={{ position: "relative" }}>
        {/* Header */}
        <motion.div
          className="cta-header"
          style={{ textAlign: "center", marginBottom: 56 }}
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={reduce ? { duration: 0.15 } : {
            opacity: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
            y:       { duration: 0.75, ease: [0.16, 1, 0.3, 1] },
          }}
        >
          <h2
            style={{
              fontFamily: "var(--font-syne)",
              fontSize: "clamp(32px, 4.5vw, 54px)",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: "#f8fafc",
              marginBottom: 16,
            }}
          >
            Ready to grow your{" "}
            <span className="gradient-text">business?</span>
          </h2>
          <p
            style={{
              fontFamily: "var(--font-dm)",
              fontSize: 17,
              lineHeight: 1.75,
              color: "#94a3b8",
              maxWidth: 520,
              margin: "0 auto",
            }}
          >
            Answer three quick questions and we&apos;ll take it from there on WhatsApp.
          </p>
        </motion.div>

        {/* Trust pillars — reduce friction before the form */}
        <motion.div
          className="cta-trust-pillars"
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 40,
            marginBottom: 36,
            flexWrap: "wrap",
          }}
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={reduce ? { duration: 0.15 } : {
            opacity: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
            y:       { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
          }}
        >
          {([
            {
              icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#06b6d4" strokeWidth="2" strokeLinecap="round"><polyline points="20 6 9 17 4 12" /></svg>,
              text: "No lock-in contracts",
            },
            {
              icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#06b6d4" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
              text: "Reply within 24 hours",
            },
            {
              icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#06b6d4" strokeWidth="2" strokeLinecap="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>,
              text: "First delivery in 2 weeks",
            },
          ] as { icon: React.ReactNode; text: string }[]).map((item) => (
            <div
              key={item.text}
              className="cta-trust-pillar"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 7,
              }}
            >
              {item.icon}
              <span style={{
                fontFamily: "var(--font-dm)",
                fontSize: 13,
                color: "#6b7d99",
                fontWeight: 500,
              }}>
                {item.text}
              </span>
            </div>
          ))}
        </motion.div>

        <PlanBuilder />

        <p
          style={{
            fontFamily: "var(--font-dm)",
            fontSize: 15,
            lineHeight: 1.7,
            color: "#94a3b8",
            textAlign: "center",
            marginTop: 32,
          }}
        >
          Prefer email? Write to us at{" "}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            style={{ color: "#06b6d4", textDecoration: "none", fontWeight: 500 }}
          >
            {CONTACT_EMAIL}
          </a>
        </p>
      </div>
      <style>{`
        @media(max-width:768px){
          .cta-trust-pillars { gap: 20px !important; flex-direction: column; align-items: center; }
          .cta-trust-pillar { justify-content: center; }
        }
        @media(max-width:600px){
          .cta-header { margin-bottom: 28px !important; }
        }
      `}</style>
    </section>
  );
}

