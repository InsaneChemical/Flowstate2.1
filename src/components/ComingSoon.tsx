import { whatsappHref } from "@/lib/contact";

export function ComingSoon() {
  return (
    <section className="section-pad" style={{ paddingTop: 0, paddingBottom: 56 }}>
      <div className="section-inner">
        <div
          className="coming-soon"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 24,
            padding: "20px 28px",
            borderRadius: 16,
            border: "1px dashed rgba(129,140,248,0.25)",
            background: "rgba(129,140,248,0.04)",
          }}
        >
          <div>
            <span
              style={{
                fontFamily: "var(--font-dm)",
                fontSize: 13,
                fontWeight: 600,
                color: "#a5b4fc",
              }}
            >
              Coming soon
            </span>
            <h2
              style={{
                fontFamily: "var(--font-dm)",
                fontSize: 16,
                fontWeight: 400,
                lineHeight: 1.6,
                color: "#94a3b8",
                margin: "4px 0 0",
              }}
            >
              AI voice agents that answer calls and book customers, coming soon.
            </h2>
          </div>
          <a
            href={whatsappHref(
              "Hi! Please add me to the waitlist for the AI voice agents that answer calls and book customers.",
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
            style={{ padding: "10px 20px", fontSize: 14, whiteSpace: "nowrap", flexShrink: 0 }}
          >
            Join the waitlist
          </a>
        </div>
      </div>
      <style>{`
        @media (max-width: 640px) {
          .coming-soon { flex-direction: column; align-items: flex-start !important; padding: 20px !important; }
          .coming-soon a { width: 100%; justify-content: center; }
        }
      `}</style>
    </section>
  );
}

