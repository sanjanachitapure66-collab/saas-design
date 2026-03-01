"use client";

import React from "react";

interface ContextHeaderProps {
  headline: string;
  subtext: string;
}

export function ContextHeader({ headline, subtext }: ContextHeaderProps) {
  return (
    <div
      style={{
        padding: "40px 40px 24px",
        borderBottom: "1px solid var(--border)",
      }}
    >
      <h1
        style={{
          fontFamily: "var(--font-serif)",
          fontSize: "2rem",
          fontWeight: 600,
          lineHeight: 1.3,
          letterSpacing: "-0.02em",
          color: "var(--foreground)",
          margin: 0,
          marginBottom: "12px",
        }}
      >
        {headline}
      </h1>
      <p
        style={{
          fontSize: "1rem",
          lineHeight: 1.6,
          color: "var(--neutral-500)",
          margin: 0,
          maxWidth: "720px",
        }}
      >
        {subtext}
      </p>
    </div>
  );
}
