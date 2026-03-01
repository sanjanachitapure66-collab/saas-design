"use client";

import React from "react";

interface CardProps {
  children: React.ReactNode;
  padding?: "sm" | "md" | "lg";
  style?: React.CSSProperties;
}

export function Card({ children, padding = "md", style }: CardProps) {
  const paddingStyles: Record<string, string> = {
    sm: "16px",
    md: "24px",
    lg: "40px",
  };

  return (
    <div
      style={{
        backgroundColor: "var(--neutral-100)",
        border: "1px solid var(--border)",
        borderRadius: "var(--radius)",
        padding: paddingStyles[padding],
        ...style,
      }}
    >
      {children}
    </div>
  );
}

interface CardHeaderProps {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}

export function CardHeader({ title, subtitle, action }: CardHeaderProps) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "space-between",
        marginBottom: "16px",
      }}
    >
      <div>
        <h3
          style={{
            fontFamily: "var(--font-serif)",
            fontSize: "1.25rem",
            fontWeight: 600,
            margin: 0,
            marginBottom: subtitle ? "4px" : 0,
          }}
        >
          {title}
        </h3>
        {subtitle && (
          <p
            style={{
              fontSize: "0.875rem",
              color: "var(--neutral-500)",
              margin: 0,
            }}
          >
            {subtitle}
          </p>
        )}
      </div>
      {action && <div>{action}</div>}
    </div>
  );
}
