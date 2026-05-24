"use client";
interface DataPoint { label: string; treasury: number; vault: number; ops: number; }
export function BarChart({ data }: { data: DataPoint[] }) {
  const max = Math.max(...data.flatMap(d => [d.treasury, d.vault, d.ops]));
  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: 6, height: 120, width: "100%" }}>
      {data.map((d, i) => (
        <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
          <div style={{ display: "flex", gap: 2, alignItems: "flex-end", height: 100, width: "100%" }}>
            {([
              { val: d.treasury, color: "var(--accent)" },
              { val: d.vault,    color: "var(--accent2)" },
              { val: d.ops,      color: "var(--accent3)" },
            ] as const).map((bar, j) => (
              <div key={j} style={{
                flex: 1, height: `${(bar.val / max) * 100}%`,
                background: bar.color, borderRadius: "3px 3px 0 0", opacity: 0.85,
                transition: "height 1s cubic-bezier(0.4,0,0.2,1)",
              }} />
            ))}
          </div>
          <span style={{ fontSize: 9, color: "var(--text3)", fontFamily: "'IBM Plex Mono',monospace" }}>{d.label}</span>
        </div>
      ))}
    </div>
  );
}
