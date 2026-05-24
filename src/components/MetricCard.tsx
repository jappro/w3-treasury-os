"use client";
import { Sparkline } from "./Sparkline";

interface Props {
  label: string;
  value: string;
  sub: string;
  sparkData: number[];
  color: string;
  badge?: { text: string; color: string };
}

export function MetricCard({ label, value, sub, sparkData, color, badge }: Props) {
  const subColor = sub.startsWith("+") ? "var(--accent3)" : sub.startsWith("-") ? "var(--danger)" : "var(--text3)";
  return (
    <div style={{
      background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 12, padding: 16,
      transition: "border-color 0.2s",
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
        <div style={{ fontSize: 10, color: "var(--text3)", fontFamily: "'IBM Plex Mono',monospace",
          textTransform: "uppercase", letterSpacing: "0.08em" }}>{label}</div>
        {badge && (
          <span style={{
            display: "inline-flex", alignItems: "center", gap: 4,
            padding: "2px 8px", borderRadius: 20, fontSize: 10,
            fontFamily: "'IBM Plex Mono',monospace", fontWeight: 500, letterSpacing: "0.05em",
            background: `rgba(${badge.color === "cyan" ? "0,229,255" : badge.color === "green" ? "16,185,129" : "124,58,237"},0.1)`,
            color: badge.color === "cyan" ? "var(--accent)" : badge.color === "green" ? "var(--accent3)" : "var(--accent2)",
            border: `1px solid rgba(${badge.color === "cyan" ? "0,229,255" : badge.color === "green" ? "16,185,129" : "124,58,237"},0.2)`,
          }}>{badge.text}</span>
        )}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
        <div>
          <div style={{ fontSize: 22, fontWeight: 700, fontFamily: "'Syne',sans-serif", color: "var(--text)", lineHeight: 1 }}>{value}</div>
          <div style={{ fontSize: 11, color: subColor, marginTop: 4, fontFamily: "'IBM Plex Mono',monospace" }}>{sub}</div>
        </div>
        <Sparkline data={sparkData} color={color} />
      </div>
    </div>
  );
}
