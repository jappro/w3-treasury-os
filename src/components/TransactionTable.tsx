"use client";
import { Transaction } from "@/lib/data";

const STATUS_STYLE: Record<string, { bg: string; color: string; border: string }> = {
  routing:  { bg: "rgba(0,229,255,0.1)",   color: "var(--accent)",  border: "rgba(0,229,255,0.2)"   },
  complete: { bg: "rgba(16,185,129,0.1)",  color: "var(--accent3)", border: "rgba(16,185,129,0.2)"  },
  flagged:  { bg: "rgba(239,68,68,0.1)",   color: "var(--danger)",  border: "rgba(239,68,68,0.2)"   },
};

export function TransactionTable({ txns, liveId }: { txns: Transaction[]; liveId: string | null }) {
  return (
    <div style={{ overflowX: "auto" }}>
      <table style={{ borderCollapse: "collapse", width: "100%", minWidth: 680 }}>
        <thead>
          <tr>
            {["TXN ID","TYPE","SENDER","AMOUNT","STATUS","HASH","TIME"].map(h => (
              <th key={h} style={{
                fontFamily: "'IBM Plex Mono',monospace", fontSize: 10, fontWeight: 500,
                letterSpacing: "0.1em", textTransform: "uppercase",
                color: "var(--text3)", padding: "8px 12px",
                borderBottom: "1px solid var(--border)", textAlign: h === "AMOUNT" ? "right" : "left",
              }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {txns.map((tx) => {
            const s = STATUS_STYLE[tx.status];
            return (
              <tr key={tx.id} style={{
                borderBottom: "1px solid var(--border)",
                animation: tx.id === liveId ? "fade-slide 0.4s ease forwards" : "none",
              }}>
                <td style={{ padding: "10px 12px" }}>
                  <span style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: 12, color: "var(--accent)" }}>{tx.id}</span>
                </td>
                <td style={{ padding: "10px 12px", fontSize: 12 }}>{tx.type}</td>
                <td style={{ padding: "10px 12px", fontSize: 12, color: "var(--text2)" }}>{tx.sender}</td>
                <td style={{ padding: "10px 12px", textAlign: "right" }}>
                  <span style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: 12 }}>
                    ${tx.amount.toLocaleString()}
                  </span>
                </td>
                <td style={{ padding: "10px 12px" }}>
                  <span style={{
                    display: "inline-flex", alignItems: "center",
                    padding: "2px 8px", borderRadius: 20, fontSize: 10,
                    fontFamily: "'IBM Plex Mono',monospace", fontWeight: 500,
                    background: s.bg, color: s.color, border: `1px solid ${s.border}`,
                  }}>{tx.status.toUpperCase()}</span>
                </td>
                <td style={{ padding: "10px 12px" }}>
                  <span style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: 11, color: "var(--text3)" }}>{tx.hash}</span>
                </td>
                <td style={{ padding: "10px 12px" }}>
                  <span style={{ fontSize: 11, color: "var(--text3)" }}>{tx.time}</span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
