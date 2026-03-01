"use client";

import React from "react";

interface WorkspaceProps {
  children: React.ReactNode;
  sidebar?: React.ReactNode;
}

export function Workspace({ children, sidebar }: WorkspaceProps) {
  return (
    <div
      style={{
        display: "flex",
        flex: 1,
        minHeight: "calc(100vh - 64px - 140px)",
      }}
    >
      {/* Primary Workspace (70%) */}
      <main
        style={{
          flex: "0 0 70%",
          padding: "40px",
          borderRight: sidebar ? "1px solid var(--border)" : "none",
        }}
      >
        {children}
      </main>

      {/* Secondary Panel (30%) */}
      {sidebar && (
        <aside
          style={{
            flex: "0 0 30%",
            padding: "40px",
            backgroundColor: "var(--neutral-100)",
          }}
        >
          {sidebar}
        </aside>
      )}
    </div>
  );
}
