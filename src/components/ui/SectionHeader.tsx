"use client";
interface SectionHeaderProps {
  title: string | React.ReactNode;
  subtitle?: string;
  align?: "center" | "left";
}

import React from "react";

export function SectionHeader({
  title,
  subtitle,
  align = "center",
}: SectionHeaderProps) {
  const alignClass = align === "left" ? "text-left" : "text-center";
  return (
    <div className={`${alignClass} section-header-wrap`}
      style={{ marginBottom: 48 }}
    >
      <h2
        style={{
          fontFamily: "var(--font-syne)",
          fontSize: "clamp(30px, 4vw, 48px)",
          fontWeight: 800,
          lineHeight: 1.1,
          letterSpacing: "-0.03em",
          color: "#f8fafc",
          marginBottom: subtitle ? 20 : 0,
        }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          style={{
            fontFamily: "var(--font-dm)",
            fontSize: 17,
            lineHeight: 1.75,
            color: "#94a3b8",
            maxWidth: 640,
            margin: align === "center" ? "0 auto" : undefined,
          }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

