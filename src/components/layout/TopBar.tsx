"use client";

import React from "react";

interface TopBarProps {
  appName?: string;
  currentStep?: number;
  totalSteps?: number;
  status?: "not-started" | "in-progress" | "shipped";
}

const statusConfig = {
  "not-started": { label: "Not Started", color: "#9A9996" },
  "in-progress": { label: "In Progress", color: "#B8860B" },
  "shipped": { label: "Shipped", color: "#4A6741" },
};

export function TopBar({
  appName = "Job Notification App",
  currentStep = 1,
  totalSteps = 5,
  status = "not-started",
}: TopBarProps) {
  const statusStyle = statusConfig[status];

  return (
    <header
      style={{
        height: "64px",
        borderBottom: "1px solid var(--border)",
        backgroundColor: "var(--neutral-100)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 40px",
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}
    >
      {/* Left: App Name */}
      <div
        style={{
          fontFamily: "var(--font-serif)",
          fontSize: "1.125rem",
          fontWeight: 600,
          color: "var(--foreground)",
          letterSpacing: "-0.01em",
        }}
      >
        {appName}
      </div>

      {/* Center: Progress Indicator */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
          fontSize: "0.875rem",
          color: "var(--neutral-500)",
        }}
      >
        <span>Step</span>
        <span
          style={{
            fontWeight: 500,
            color: "var(--foreground)",
          }}
        >
          {currentStep}
        </span>
        <span>/</span>
        <span>{totalSteps}</span>
      </div>

      {/* Right: Status Badge */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          padding: "6px 12px",
          borderRadius: "var(--radius)",
          backgroundColor: `${statusStyle.color}15`,
          fontSize: "0.875rem",
          fontWeight: 500,
          color: statusStyle.color,
        }}
      >
        <span
          style={{
            width: "6px",
            height: "6px",
            borderRadius: "50%",
            backgroundColor: statusStyle.color,
          }}
        />
        {statusStyle.label}
      </div>
    </header>
  );
}
