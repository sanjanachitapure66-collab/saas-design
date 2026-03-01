"use client";

import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  children,
  disabled,
  style,
  ...props
}: ButtonProps) {
  const baseStyles: React.CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    fontFamily: "var(--font-sans)",
    fontWeight: 500,
    borderRadius: "var(--radius)",
    cursor: disabled ? "not-allowed" : "pointer",
    transition: "all var(--transition-base)",
    border: "none",
    outline: "none",
  };

  const sizeStyles: Record<string, React.CSSProperties> = {
    sm: {
      height: "32px",
      padding: "0 12px",
      fontSize: "0.875rem",
    },
    md: {
      height: "40px",
      padding: "0 16px",
      fontSize: "0.9375rem",
    },
    lg: {
      height: "48px",
      padding: "0 24px",
      fontSize: "1rem",
    },
  };

  const variantStyles: Record<string, React.CSSProperties> = {
    primary: {
      backgroundColor: disabled ? "var(--neutral-300)" : "var(--accent)",
      color: "var(--neutral-100)",
    },
    secondary: {
      backgroundColor: "transparent",
      color: "var(--foreground)",
      border: "1px solid var(--border)",
    },
    ghost: {
      backgroundColor: "transparent",
      color: "var(--neutral-600)",
    },
  };

  const hoverStyles: Record<string, React.CSSProperties> = {
    primary: {
      backgroundColor: "var(--accent-hover)",
    },
    secondary: {
      backgroundColor: "var(--neutral-200)",
    },
    ghost: {
      backgroundColor: "var(--neutral-200)",
      color: "var(--foreground)",
    },
  };

  const [isHovered, setIsHovered] = React.useState(false);

  return (
    <button
      disabled={disabled}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        ...baseStyles,
        ...sizeStyles[size],
        ...variantStyles[variant],
        ...(isHovered && !disabled ? hoverStyles[variant] : {}),
        ...style,
      }}
      {...props}
    >
      {children}
    </button>
  );
}
