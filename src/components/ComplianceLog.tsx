"use client";
import { ComplianceEvent } from "@/lib/data";

const COLORS = { info: "var(--text2)", success: "var(--accent3)", warn: "var(--accent4)" } as const;
const ICONS  = { info: "›", success: "✓", warn: "⚠" } as const;

export function ComplianceLog({ events }: { events: ComplianceEvent[] }) {
  return (
    <div style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: 11, display: "flex", flexDirection: "column", gap: 2 }}>
      {events.map((e, i) => (
        <div key={i} style={{
          display: "flex", gap: 10, padding: "5px 0",
          borderBottom: "1px solid var(--border)",
          animation: `float-up 0.3s ease ${i * 0.04}s both`,
        }}>
          <span style={{ color: "var(--text3)", minWidth: 56 }}>{e.time}</span>
          <span style={{ color: COLORS[e.level], minWidth: 10 }}>{ICONS[e.level]}</span>
          <span style={{ color: e.level === "warn" ? "var(--accent4)" : "var(--text2)" }}>{e.msg}</span>
        </div>
      ))}
    </div>
  );
}
