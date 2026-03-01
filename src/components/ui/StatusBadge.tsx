"use client";

import React from "react";

type StatusType = "default" | "success" | "warning" | "error" | "info";

interface StatusBadgeProps {
  label: string;
  status?: StatusType;
  dot?: boolean;
}

const statusConfig: Record<StatusType, { bg: string; color: string }> = {
  default: { bg: "var(--neutral-200)", color: "var(--neutral-600)" },
  success: { bg: "var(--success-light)", color: "var(--success)" },
  warning: { bg: "var(--warning-light)", color: "var(--warning)" },
  error: { bg: "var(--accent-light)", color: "var(--accent)" },
  info: { bg: "rgba(139, 0, 0, 0.08)", color: "var(--accent)" },
};

export function StatusBadge({
  label,
  status = "default",
  dot = true,
}: StatusBadgeProps) {
  const config = statusConfig[status];

  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "6px",
        padding: "4px 10px",
        borderRadius: "var(--radius)",
        backgroundColor: config.bg,
        color: config.color,
        fontSize: "0.8125rem",
        fontWeight: 500,
      }}
    >
      {dot && (
        <span
          style={{
            width: "5px",
            height: "5px",
            borderRadius: "50%",
            backgroundColor: config.color,
          }}
        />
      )}
      {label}
    </span>
  );
}
