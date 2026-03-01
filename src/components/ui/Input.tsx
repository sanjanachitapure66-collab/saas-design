"use client";

import React from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export function Input({
  label,
  error,
  helperText,
  disabled,
  style,
  ...props
}: InputProps) {
  const [isFocused, setIsFocused] = React.useState(false);

  const inputStyles: React.CSSProperties = {
    width: "100%",
    height: "44px",
    padding: "0 16px",
    fontSize: "1rem",
    fontFamily: "var(--font-sans)",
    color: "var(--foreground)",
    backgroundColor: disabled ? "var(--neutral-200)" : "var(--neutral-100)",
    border: `1px solid ${error ? "var(--accent)" : isFocused ? "var(--border-focus)" : "var(--border)"}`,
    borderRadius: "var(--radius)",
    outline: "none",
    transition: "border-color var(--transition-fast)",
    ...style,
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
      {label && (
        <label
          style={{
            fontSize: "0.875rem",
            fontWeight: 500,
            color: "var(--neutral-600)",
          }}
        >
          {label}
        </label>
      )}
      <input
        disabled={disabled}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        style={inputStyles}
        {...props}
      />
      {error && (
        <span
          style={{
            fontSize: "0.875rem",
            color: "var(--accent)",
          }}
        >
          {error}
        </span>
      )}
      {helperText && !error && (
        <span
          style={{
            fontSize: "0.875rem",
            color: "var(--neutral-400)",
          }}
        >
          {helperText}
        </span>
      )}
    </div>
  );
}
