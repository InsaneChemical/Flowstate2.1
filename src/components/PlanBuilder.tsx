"use client";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { CalendlyButton } from "./CalendlyButton";
import { whatsappHref, WHATSAPP_PATH, WHATSAPP_PATH_2 } from "@/lib/contact";

interface Question {
  id: "need" | "business" | "timing";
  title: string;
  options: string[];
}

const questions: Question[] = [
  {
    id: "need",
    title: "What do you need most?",
    options: ["A website", "Social media management", "Both", "Not sure yet"],
  },
  {
    id: "business",
    title: "What kind of business do you run?",
    options: ["Restaurant or cafe", "Shop or retail", "Trades or local services", "Health or beauty", "Something else"],
  },
  {
    id: "timing",
    title: "When would you like to start?",
    options: ["As soon as possible", "Within a month", "Just exploring"],
  },
];

const suggestions: Record<string, string> = {
  "A website": "Our Launch (From $450) or Business (From $900) website plans",
  "Social media management": "Our Social Media Growth plan (From $450/month)",
  Both: "A website plan plus Social Media Growth (From $450/month)",
  "Not sure yet": "We will recommend a starting point once we hear more",
};

type Answers = Partial<Record<Question["id"], string>>;

export function PlanBuilder() {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});

  const done = step >= questions.length;
  const current = questions[step];

  const choose = (value: string) => {
    setAnswers((prev) => ({ ...prev, [current.id]: value }));
    setStep((s) => s + 1);
  };

  const message = `Hi! I'd like help with: ${answers.need ?? "not sure yet"}. My business: ${
    answers.business ?? "not specified"
  }. Timing: ${answers.timing ?? "not specified"}.`;

  const fade = reduce
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } }
    : {
        initial: { opacity: 0, x: 24 },
        animate: { opacity: 1, x: 0 },
        exit: { opacity: 0, x: -24 },
      };

  return (
    <div
      className="glass plan-builder"
      style={{
        maxWidth: 640,
        margin: "0 auto",
        padding: "40px 40px",
        borderColor: "rgba(6,182,212,0.15)",
      }}
    >
      {/* Progress */}
      <div
        role="progressbar"
        aria-label="Progress"
        aria-valuemin={0}
        aria-valuemax={questions.length}
        aria-valuenow={Math.min(step, questions.length)}
        style={{ display: "flex", gap: 6, marginBottom: 28 }}
      >
        {questions.map((q, i) => (
          <span
            key={q.id}
            style={{
              flex: 1,
              height: 4,
              borderRadius: 4,
              background: i < step ? "linear-gradient(90deg,#06b6d4,#818cf8)" : "rgba(255,255,255,0.1)",
              transition: "background 0.3s",
            }}
          />
        ))}
      </div>

      <div aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          {!done ? (
            <motion.div key={current.id} {...fade} transition={{ duration: reduce ? 0.1 : 0.28 }}>
              <p
                style={{
                  fontFamily: "var(--font-dm)",
                  fontSize: 12,
                  color: "#6b7d99",
                  marginBottom: 8,
                }}
              >
                Question {step + 1} of {questions.length}
              </p>
              <h3
                style={{
                  fontFamily: "var(--font-syne)",
                  fontSize: "clamp(22px, 3vw, 28px)",
                  fontWeight: 800,
                  letterSpacing: "-0.02em",
                  color: "#f8fafc",
                  marginBottom: 20,
                }}
              >
                {current.title}
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {current.options.map((opt) => {
                  const selected = answers[current.id] === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => choose(opt)}
                      className="plan-option"
                      aria-pressed={selected}
                      style={{
                        textAlign: "left",
                        minHeight: 52,
                        padding: "14px 18px",
                        borderRadius: 14,
                        background: selected ? "rgba(6,182,212,0.12)" : "rgba(255,255,255,0.04)",
                        border: selected
                          ? "1px solid rgba(6,182,212,0.5)"
                          : "1px solid rgba(255,255,255,0.1)",
                        color: "#e2e8f0",
                        fontFamily: "var(--font-dm)",
                        fontSize: 16,
                        cursor: "pointer",
                        transition: "border-color 0.2s, background 0.2s, transform 0.2s",
                      }}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
              {step > 0 && (
                <button
                  type="button"
                  onClick={() => setStep((s) => s - 1)}
                  style={{
                    marginTop: 16,
                    padding: "12px 4px",
                    background: "none",
                    border: "none",
                    color: "#6b7d99",
                    fontFamily: "var(--font-dm)",
                    fontSize: 14,
                    cursor: "pointer",
                  }}
                >
                  Back
                </button>
              )}
            </motion.div>
          ) : (
            <motion.div key="done" {...fade} transition={{ duration: reduce ? 0.1 : 0.28 }}>
              <h3
                style={{
                  fontFamily: "var(--font-syne)",
                  fontSize: "clamp(22px, 3vw, 28px)",
                  fontWeight: 800,
                  letterSpacing: "-0.02em",
                  color: "#f8fafc",
                  marginBottom: 12,
                }}
              >
                Great, here is what we will start with.
              </h3>
              <p
                style={{
                  fontFamily: "var(--font-dm)",
                  fontSize: 16,
                  lineHeight: 1.7,
                  color: "#94a3b8",
                  marginBottom: 20,
                }}
              >
                {suggestions[answers.need ?? "Not sure yet"]}. Send us a message and you will get a proposal
                within 48 hours.
              </p>
              <ul
                style={{
                  listStyle: "none",
                  padding: 0,
                  margin: "0 0 24px",
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 8,
                }}
              >
                {[answers.need, answers.business, answers.timing].map((a) => (
                  <li
                    key={a}
                    style={{
                      padding: "6px 14px",
                      borderRadius: 100,
                      background: "rgba(6,182,212,0.08)",
                      border: "1px solid rgba(6,182,212,0.2)",
                      color: "#67e8f9",
                      fontFamily: "var(--font-dm)",
                      fontSize: 13,
                    }}
                  >
                    {a}
                  </li>
                ))}
              </ul>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
                <a
                  href={whatsappHref(message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                  style={{ padding: "14px 28px", fontSize: 15 }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d={WHATSAPP_PATH} />
                    <path d={WHATSAPP_PATH_2} />
                  </svg>
                  Send on WhatsApp
                </a>
                <CalendlyButton className="btn-secondary" style={{ padding: "14px 28px", fontSize: 15 }}>
                  Book a Call
                </CalendlyButton>
              </div>
              <button
                type="button"
                onClick={() => {
                  setAnswers({});
                  setStep(0);
                }}
                style={{
                  marginTop: 16,
                  padding: "12px 4px",
                  background: "none",
                  border: "none",
                  color: "#6b7d99",
                  fontFamily: "var(--font-dm)",
                  fontSize: 14,
                  cursor: "pointer",
                }}
              >
                Start over
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <style>{`
        .plan-option:hover { border-color: rgba(6,182,212,0.4) !important; background: rgba(6,182,212,0.07) !important; }
        .plan-option:active { transform: scale(0.99); }
        @media (max-width: 600px) { .plan-builder { padding: 28px 18px !important; } }
      `}</style>
    </div>
  );
}
