"use client";

const STEPS = [
  { id: 0, label: "USDC Received",   sub: "Base Network",     icon: "⬡", color: "#00e5ff" },
  { id: 1, label: "AI Classifier",   sub: "97.3% confidence", icon: "◈", color: "#a78bfa" },
  { id: 2, label: "Route Engine",    sub: "50/30/20 split",   icon: "⬢", color: "#f59e0b" },
  { id: 3, label: "Compliance Log",  sub: "Immutable record",  icon: "◉", color: "#10b981" },
];

export function WorkflowDiagram({ activeStep }: { activeStep: number }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 0, width: "100%", padding: "8px 0" }}>
      {STEPS.map((step, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", flex: i < STEPS.length - 1 ? 1 : "auto" as any }}>
          <div style={{
            display: "flex", flexDirection: "column", alignItems: "center", gap: 6,
            opacity: activeStep >= i ? 1 : 0.3,
            transition: "opacity 0.4s ease", minWidth: 80,
          }}>
            <div style={{
              width: 44, height: 44, borderRadius: 10, position: "relative",
              background: activeStep >= i ? `${step.color}18` : "var(--surface3)",
              border: `1.5px solid ${activeStep >= i ? step.color : "var(--border)"}`,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 18, color: step.color,
              boxShadow: activeStep >= i ? `0 0 16px ${step.color}30` : "none",
              transition: "all 0.4s ease",
            }}>
              {step.icon}
              {activeStep === i && (
                <div style={{
                  position: "absolute", width: 44, height: 44, borderRadius: 10,
                  border: `1px solid ${step.color}`,
                  animation: "pulse-ring 1.5s ease-out infinite",
                  top: "50%", left: "50%",
                }} />
              )}
            </div>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 11, fontWeight: 600, fontFamily: "'Syne',sans-serif",
                color: activeStep >= i ? "var(--text)" : "var(--text3)" }}>{step.label}</div>
              <div style={{ fontSize: 10, color: "var(--text3)", fontFamily: "'IBM Plex Mono',monospace" }}>{step.sub}</div>
            </div>
          </div>
          {i < STEPS.length - 1 && (
            <div style={{ flex: 1, height: 1, margin: "0 8px", marginBottom: 20, position: "relative", overflow: "hidden" }}>
              <div style={{
                position: "absolute", inset: 0,
                background: `linear-gradient(90deg, ${STEPS[i].color}, ${STEPS[i+1].color})`,
                opacity: activeStep > i ? 1 : 0.15,
                transition: "opacity 0.4s ease",
              }} />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
