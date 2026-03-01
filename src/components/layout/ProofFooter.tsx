"use client";

import React from "react";

interface ProofFooterProps {
  items: {
    label: string;
    checked: boolean;
  }[];
}

export function ProofFooter({ items }: ProofFooterProps) {
  return (
    <footer
      style={{
        padding: "24px 40px",
        borderTop: "1px solid var(--border)",
        backgroundColor: "var(--neutral-100)",
      }}
    >
      <div
        style={{
          display: "flex",
          gap: "40px",
          flexWrap: "wrap",
        }}
      >
        {items.map((item, index) => (
          <div
            key={index}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              fontSize: "0.875rem",
              color: item.checked ? "var(--success)" : "var(--neutral-400)",
              fontWeight: item.checked ? 500 : 400,
            }}
          >
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                width: "16px",
                height: "16px",
                border: `1.5px solid ${item.checked ? "var(--success)" : "var(--neutral-400)"}`,
                borderRadius: "3px",
                fontSize: "10px",
                transition: "all var(--transition-fast)",
              }}
            >
              {item.checked && (
                <svg
                  width="10"
                  height="8"
                  viewBox="0 0 10 8"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M1 4L3.5 6.5L9 1"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </span>
            {item.label}
          </div>
        ))}
      </div>
    </footer>
  );
}
