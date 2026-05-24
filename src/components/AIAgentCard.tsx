"use client";

const METRICS = [
  { label: "Classification Accuracy", val: 97.3, color: "var(--accent2)" },
  { label: "Routing Success Rate",    val: 99.8, color: "var(--accent3)" },
  { label: "Compliance Score",        val: 100,  color: "var(--accent)"  },
];

export function AIAgentCard({ processing }: { processing: boolean }) {
  return (
    <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 12, padding: 16, height: "100%" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{
            width: 32, height: 32, borderRadius: 8,
            background: "rgba(124,58,237,0.15)", border: "1px solid rgba(124,58,237,0.3)",
            display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14,
          }}>◈</div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 600, fontFamily: "'Syne',sans-serif" }}>Treasury AI Agent</div>
            <div style={{ fontSize: 10, color: "var(--text3)", fontFamily: "'IBM Plex Mono',monospace" }}>v2.4.1 · claude-sonnet-4</div>
          </div>
        </div>
        <span style={{
          display: "inline-flex", alignItems: "center", gap: 4,
          padding: "2px 8px", borderRadius: 20, fontSize: 10,
          background: "rgba(16,185,129,0.1)", color: "var(--accent3)",
          border: "1px solid rgba(16,185,129,0.2)", fontFamily: "'IBM Plex Mono',monospace",
        }}>
          <span style={{ width: 5, height: 5, borderRadius: "50%", background: "var(--accent3)", display: "inline-block" }} />
          ACTIVE
        </span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {METRICS.map((m, i) => (
          <div key={i}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
              <span style={{ fontSize: 11, color: "var(--text2)" }}>{m.label}</span>
              <span style={{ fontSize: 11, fontFamily: "'IBM Plex Mono',monospace", color: m.color }}>{m.val}%</span>
            </div>
            <div style={{ height: 4, borderRadius: 2, background: "var(--surface3)", overflow: "hidden" }}>
              <div style={{ height: "100%", borderRadius: 2, width: `${m.val}%`, background: m.color, transition: "width 1.2s cubic-bezier(0.4,0,0.2,1)" }} />
            </div>
          </div>
        ))}
      </div>

      <div style={{
        marginTop: 14, padding: "10px 12px", borderRadius: 8,
        background: "var(--surface2)", border: "1px solid var(--border)",
        fontFamily: "'IBM Plex Mono',monospace", fontSize: 11,
      }}>
        <div style={{ color: "var(--text3)", marginBottom: 4 }}>LAST INFERENCE</div>
        {processing
          ? <div style={{ color: "var(--accent2)", animation: "blink 1s ease infinite" }}>◈ Classifying · analyzing patterns...</div>
          : <div style={{ color: "var(--accent3)" }}>✓ TXN-8820 → Grant Disbursement [97.3%]</div>
        }
      </div>
    </div>
  );
}
