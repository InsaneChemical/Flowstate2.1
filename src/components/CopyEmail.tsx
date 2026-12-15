"use client";
import { useEffect, useRef, useState } from "react";
import { CONTACT_EMAIL } from "@/lib/contact";

interface CopyEmailProps {
  color?: string;
  hoverColor?: string;
  fontWeight?: number;
}

/**
 * The contact email as a link. Clicking copies it to the clipboard and shows a
 * short confirmation. If copying is blocked, the click falls through to the
 * normal mailto: link, so it still works without JavaScript or clipboard access.
 */
export function CopyEmail({ color = "#06b6d4", hoverColor, fontWeight }: CopyEmailProps) {
  const [copied, setCopied] = useState(false);
  const [hover, setHover] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  async function copy(e: React.MouseEvent<HTMLAnchorElement>) {
    if (!navigator.clipboard?.writeText) return;
    e.preventDefault();
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${CONTACT_EMAIL}`;
    }
  }

  return (
    <>
      <a
        href={`mailto:${CONTACT_EMAIL}`}
        onClick={copy}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        title="Click to copy"
        style={{
          color: hover && hoverColor ? hoverColor : color,
          textDecoration: "none",
          fontWeight,
          cursor: "pointer",
          transition: "color 0.2s",
        }}
      >
        {CONTACT_EMAIL}
      </a>
      <span
        role="status"
        aria-live="polite"
        style={{
          marginLeft: 10,
          fontSize: 12,
          color: "#34d399",
          opacity: copied ? 1 : 0,
          transition: "opacity 0.2s",
        }}
      >
        {copied ? "Copied to clipboard!" : ""}
      </span>
    </>
  );
}
