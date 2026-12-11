"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";

type StatDef = {
  target: number | null;
  suffix: string;
  text: string;
  label: string;
  sublabel?: string;
};

const stats: StatDef[] = [
  { target: 20,   suffix: "+", text: "20+",  label: "Clients Served",    sublabel: "across SA & EU"     },
  { target: 4,    suffix: "+", text: "4+",   label: "Years Experience",  sublabel: "in digital growth"  },
  { target: 100,  suffix: "%", text: "100%", label: "Growth Focused",    sublabel: "on every project"   },
];

function useCountUpTrigger() {
  const ref = useRef<HTMLDivElement>(null);
  const [triggered, setTriggered] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setTriggered(true); observer.disconnect(); } },
      { threshold: 0.25, rootMargin: "0px 0px -80px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { ref, triggered };
}

function AnimatedNumber({
  target, suffix, text, triggered, delay = 0,
}: { target: number | null; suffix: string; text: string; triggered: boolean; delay?: number }) {
  // Start on the real value so server render, no-JS and failed animations all show the final number.
  const finalValue = target === null ? text : `${target}${suffix}`;
  const [display, setDisplay] = useState<string>(finalValue);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!triggered || target === null || hasAnimated.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let safetyTimer: ReturnType<typeof setTimeout> | undefined;
    const duration = Math.min(1600, target * 50 + 600);

    const finish = () => setDisplay(`${target}${suffix}`);

    const run = () => {
      hasAnimated.current = true;
      const startTime = performance.now();
      const tick = (now: number) => {
        const t = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        setDisplay(`${Math.round(eased * target)}${suffix}`);
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      setDisplay(`0${suffix}`);
      raf = requestAnimationFrame(tick);
      // rAF is paused in background tabs; guarantee the final value shows.
      safetyTimer = setTimeout(finish, duration + 300);
    };

    const startTimer = setTimeout(run, delay);
    return () => {
      clearTimeout(startTimer);
      if (safetyTimer) clearTimeout(safetyTimer);
      cancelAnimationFrame(raf);
      // Never leave a half-finished count if the effect is torn down mid-animation.
      if (hasAnimated.current) finish();
    };
  }, [triggered, target, suffix, delay]);

  return <>{display}</>;
}
export function StatsBar() {
  const { ref, triggered } = useCountUpTrigger();

  return (
    <div
      ref={ref}
      className="stats-bar-outer"
      style={{
        borderTop: "1px solid rgba(255,255,255,0.05)",
        borderBottom: "1px solid rgba(255,255,255,0.05)",
        padding: "0 24px 0",
        marginBottom: 0,
      }}
    >
      <div
        className="stats-editorial-grid"
        style={{ maxWidth: 1060, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(3,1fr)" }}
      >
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 16 }}
            animate={triggered ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            className={`stat-editorial stat-editorial-${i}`}
            style={{
              padding: "44px 0",
              textAlign: "center",
              minWidth: 0,
              borderRight: i < stats.length - 1 ? "1px solid rgba(255,255,255,0.05)" : "none",
            }}
          >
            {/* Big number */}
            <div
              className="gradient-text stat-number"
              style={{
                fontFamily: "var(--font-syne)",
                fontSize: "clamp(34px, 3vw, 44px)",
                fontWeight: 800,
                letterSpacing: "-0.04em",
                lineHeight: 1,
                marginBottom: 10,
              }}
            >
              <AnimatedNumber
                target={stat.target}
                suffix={stat.suffix}
                text={stat.text}
                triggered={triggered}
                delay={i * 80}
              />
            </div>

            {/* Label */}
            <div
              className="stat-label"
              style={{
                fontFamily: "var(--font-syne)",
                fontSize: 13,
                fontWeight: 600,
                color: "#94a3b8",
                letterSpacing: "0.04em",
                marginBottom: 4,
              }}
            >
              {stat.label}
            </div>

            {/* Sublabel */}
            {stat.sublabel && (
              <div
                style={{
                  fontFamily: "var(--font-dm)",
                  fontSize: 12,
                  color: "#6b7d99",
                  letterSpacing: "0.01em",
                }}
              >
                {stat.sublabel}
              </div>
            )}
          </motion.div>
        ))}
      </div>

      <noscript>
        <style>{`.stat-editorial { opacity: 1 !important; transform: none !important; }`}</style>
      </noscript>
      <style>{`
        @media (max-width: 768px) {
          .stats-bar-outer { padding: 0 16px !important; }
          .stat-editorial { padding: 28px 8px !important; }
        }
        @media (max-width: 600px) {
          .stat-number {
            font-size: 28px !important;
          }
          .stats-editorial-grid { grid-template-columns: repeat(3,1fr) !important; }
          .stat-editorial { padding: 20px 4px !important; }
          .stat-editorial .stat-label { font-size: 11px !important; letter-spacing: 0.02em !important; }
        }
      `}</style>
    </div>
  );
}


