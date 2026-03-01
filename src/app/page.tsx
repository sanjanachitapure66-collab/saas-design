"use client";

import {
  TopBar,
  ContextHeader,
  Workspace,
  ProofFooter,
} from "@/components/layout";
import {
  Button,
  Input,
  Card,
  CardHeader,
  StatusBadge,
  ErrorState,
  EmptyState,
} from "@/components/ui";

export default function DesignSystemDemo() {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      {/* Top Bar */}
      <TopBar
        appName="Job Notification App"
        currentStep={2}
        totalSteps={5}
        status="in-progress"
      />

      {/* Context Header */}
      <ContextHeader
        headline="Design System Foundation"
        subtext="A calm, intentional, and coherent design system for premium SaaS products."
      />

      {/* Main Workspace */}
      <Workspace
        sidebar={
          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            <div>
              <h4
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "1.125rem",
                  fontWeight: 600,
                  margin: "0 0 12px 0",
                }}
              >
                Step Explanation
              </h4>
              <p
                style={{
                  fontSize: "0.9375rem",
                  lineHeight: 1.7,
                  color: "var(--neutral-500)",
                  margin: 0,
                }}
              >
                This panel provides context and guidance for the current step.
                It helps users understand what they need to do and why.
              </p>
            </div>

            <Card padding="md">
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                <div>
                  <label
                    style={{
                      fontSize: "0.8125rem",
                      fontWeight: 500,
                      color: "var(--neutral-500)",
                      textTransform: "uppercase",
                      letterSpacing: "0.05em",
                    }}
                  >
                    Copy Prompt
                  </label>
                  <div
                    style={{
                      marginTop: "8px",
                      padding: "12px",
                      backgroundColor: "var(--background)",
                      borderRadius: "var(--radius)",
                      fontSize: "0.875rem",
                      fontFamily: "monospace",
                      color: "var(--neutral-600)",
                    }}
                  >
                    npm run dev
                  </div>
                </div>
                <Button variant="secondary" size="sm">
                  Copy to Clipboard
                </Button>
              </div>
            </Card>

            <div style={{ display: "flex", gap: "12px" }}>
              <Button variant="secondary" size="md" style={{ flex: 1 }}>
                Back
              </Button>
              <Button variant="primary" size="md" style={{ flex: 1 }}>
                Continue
              </Button>
            </div>
          </div>
        }
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "40px" }}>
          {/* Component Showcase */}
          <section>
            <h2
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: "1.5rem",
                fontWeight: 600,
                margin: "0 0 24px 0",
              }}
            >
              Buttons
            </h2>
            <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
              <Button variant="primary">Primary Button</Button>
              <Button variant="secondary">Secondary Button</Button>
              <Button variant="ghost">Ghost Button</Button>
              <Button variant="primary" disabled>
                Disabled
              </Button>
            </div>
          </section>

          {/* Input Showcase */}
          <section>
            <h2
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: "1.5rem",
                fontWeight: 600,
                margin: "0 0 24px 0",
              }}
            >
              Inputs
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "24px", maxWidth: "400px" }}>
              <Input label="Email Address" placeholder="you@example.com" />
              <Input
                label="Password"
                type="password"
                placeholder="Enter your password"
                helperText="Must be at least 8 characters"
              />
              <Input
                label="Username"
                placeholder="Enter username"
                error="This username is already taken"
              />
            </div>
          </section>

          {/* Card Showcase */}
          <section>
            <h2
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: "1.5rem",
                fontWeight: 600,
                margin: "0 0 24px 0",
              }}
            >
              Cards
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "24px" }}>
              <Card>
                <CardHeader
                  title="Job Alert"
                  subtitle="Get notified when new jobs match your criteria"
                  action={<StatusBadge label="Active" status="success" />}
                />
                <p style={{ fontSize: "0.9375rem", color: "var(--neutral-600)", margin: 0 }}>
                  Configure your job preferences to receive personalized notifications
                  about opportunities that match your skills and interests.
                </p>
              </Card>

              <Card>
                <CardHeader
                  title="Application Status"
                  subtitle="Track your submitted applications"
                />
                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                  <StatusBadge label="Pending" status="warning" />
                  <StatusBadge label="Reviewed" status="info" />
                  <StatusBadge label="Rejected" status="error" />
                  <StatusBadge label="Hired" status="success" />
                </div>
              </Card>
            </div>
          </section>

          {/* State Components */}
          <section>
            <h2
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: "1.5rem",
                fontWeight: 600,
                margin: "0 0 24px 0",
              }}
            >
              States
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "24px" }}>
              <Card padding="sm">
                <EmptyState
                  icon={
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                    </svg>
                  }
                  title="No notifications yet"
                  description="Set up your job preferences to start receiving personalized alerts."
                  actionLabel="Configure Preferences"
                  onAction={() => {}}
                />
              </Card>

              <Card padding="sm">
                <ErrorState
                  title="Connection failed"
                  message="Unable to connect to the server. Please check your internet connection and try again."
                  actionLabel="Retry Connection"
                  onAction={() => {}}
                />
              </Card>
            </div>
          </section>
        </div>
      </Workspace>

      {/* Proof Footer */}
      <ProofFooter
        items={[
          { label: "UI Built", checked: true },
          { label: "Logic Working", checked: true },
          { label: "Test Passed", checked: false },
          { label: "Deployed", checked: false },
        ]}
      />
    </div>
  );
}
