"use client";
import Link from "next/link";
import { SectionHeader } from "./ui/SectionHeader";
import { RevealWrapper } from "./ui/RevealWrapper";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const services = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    ),
    title: "Website Design",
    text: "Fast, mobile-friendly sites that turn visitors into enquiries.",
    href: "/website-design",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
        <circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" />
        <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" /><line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
      </svg>
    ),
    title: "Social Media Management",
    text: "Consistent posting, content and engagement, handled for you.",
    href: "/social-media-management",
  },
];

export function ServicesSection() {
  const { ref, visible } = useScrollReveal();

  return (
    <section id="services" className="section-pad">
      <div className="section-inner">
        <SectionHeader
          title="A website that gets you found. Social media that keeps you seen."
        />
        <div
          ref={ref as React.RefObject<HTMLDivElement>}
          className="services-grid"
          style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 20 }}
        >
          {services.map((s, i) => (
            <RevealWrapper key={s.title} visible={visible} delay={i * 80}>
              <div
                className="service-card"
                style={{
                  height: "100%",
                  padding: "32px 28px",
                  borderRadius: 20,
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.07)",
                }}
              >
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 12,
                    background: "rgba(6,182,212,0.08)",
                    border: "1px solid rgba(6,182,212,0.18)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#06b6d4",
                    marginBottom: 20,
                  }}
                >
                  {s.icon}
                </div>
                <h3
                  style={{
                    fontFamily: "var(--font-syne)",
                    fontSize: 22,
                    fontWeight: 700,
                    color: "#f8fafc",
                    marginBottom: 10,
                    letterSpacing: "-0.02em",
                  }}
                >
                  {s.title}
                </h3>
                <p
                  style={{
                    fontFamily: "var(--font-dm)",
                    fontSize: 16,
                    lineHeight: 1.75,
                    color: "#8899b0",
                    margin: 0,
                  }}
                >
                  {s.text}
                </p>
                <Link
                  href={s.href}
                  style={{
                    display: "inline-block",
                    marginTop: 16,
                    fontFamily: "var(--font-dm)",
                    fontSize: 15,
                    fontWeight: 600,
                    color: "#06b6d4",
                    textDecoration: "none",
                  }}
                >
                  Learn more about {s.title.toLowerCase()}
                </Link>
              </div>
            </RevealWrapper>
          ))}
        </div>
      </div>
      <style>{`
        @media (max-width: 768px) {
          .services-grid { grid-template-columns: 1fr !important; }
          .service-card { padding: 24px 20px !important; }
        }
      `}</style>
    </section>
  );
}
