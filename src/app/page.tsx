"use client";
import { useState, useEffect, useCallback } from "react";
import { MetricCard }        from "@/components/MetricCard";
import { BarChart }          from "@/components/BarChart";
import { Donut }             from "@/components/Donut";
import { WorkflowDiagram }   from "@/components/WorkflowDiagram";
import { AIAgentCard }       from "@/components/AIAgentCard";
import { TransactionTable }  from "@/components/TransactionTable";
import { ComplianceLog }     from "@/components/ComplianceLog";
import {
  MOCK_TRANSACTIONS, WALLETS, COMPLIANCE_EVENTS, CHART_DATA,
  SENDER_OPTIONS, TYPE_OPTIONS, randomHex, type Transaction,
} from "@/lib/data";

const NAV = [
  { id: "dashboard",  label: "Dashboard",    icon: "⬡" },
  { id: "routing",    label: "Routing Rules", icon: "⬢" },
  { id: "vaults",     label: "Yield Vaults",  icon: "◈" },
  { id: "compliance", label: "Compliance",    icon: "◉" },
  { id: "settings",   label: "Settings",      icon: "⊙" },
];

export default function Page() {
  const [activeStep,  setActiveStep]  = useState(-1);
  const [processing,  setProcessing]  = useState(false);
  const [txns,        setTxns]        = useState<Transaction[]>(MOCK_TRANSACTIONS);
  const [liveId,      setLiveId]      = useState<string | null>(null);
  const [totalRouted, setTotalRouted] = useState(2481600);
  const [todayVol,    setTodayVol]    = useState(178920);
  const [activeNav,   setActiveNav]   = useState("dashboard");
  const [block,       setBlock]       = useState(18449201);

  // tick block number
  useEffect(() => {
    const t = setInterval(() => setBlock(b => b + 1), 2000);
    return () => clearInterval(t);
  }, []);

  const triggerPayment = useCallback(() => {
    if (processing) return;
    setProcessing(true);
    setActiveStep(0);
    const newId = `TXN-${8822 + Math.floor(Math.random() * 100)}`;
    const amount = Math.floor(Math.random() * 60000) + 8000;

    const timers = [
      setTimeout(() => setActiveStep(1), 900),
      setTimeout(() => setActiveStep(2), 2000),
      setTimeout(() => setActiveStep(3), 3100),
      setTimeout(() => {
        const newTxn: Transaction = {
          id: newId, time: "Just now", amount,
          type: TYPE_OPTIONS[Math.floor(Math.random() * TYPE_OPTIONS.length)],
          sender: SENDER_OPTIONS[Math.floor(Math.random() * SENDER_OPTIONS.length)],
          status: "complete",
          hash: `0x${randomHex()}...${randomHex()}`,
        };
        setTxns(prev => [newTxn, ...prev.slice(0, 5)]);
        setLiveId(newId);
        setTotalRouted(p => p + amount);
        setTodayVol(p => p + amount);
        setProcessing(false);
        setTimeout(() => { setActiveStep(-1); setLiveId(null); }, 2500);
      }, 4200),
    ];
    return () => timers.forEach(clearTimeout);
  }, [processing]);

  useEffect(() => {
    const t = setInterval(triggerPayment, 20000);
    return () => clearInterval(t);
  }, [triggerPayment]);

  const card = { background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 12 } as const;

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "var(--bg)" }}>
      {/* Ambient glow */}
      <div style={{
        position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0,
        background: `
          radial-gradient(ellipse 600px 400px at 10% 20%, rgba(0,229,255,0.04) 0%, transparent 70%),
          radial-gradient(ellipse 400px 600px at 90% 80%, rgba(124,58,237,0.05) 0%, transparent 70%)
        `,
      }} />

      {/* ── Sidebar ──────────────────────────── */}
      <aside style={{
        width: 220, flexShrink: 0,
        borderRight: "1px solid var(--border)",
        background: "var(--surface)",
        padding: "0 12px 24px",
        display: "flex", flexDirection: "column",
        position: "sticky", top: 0, height: "100vh", zIndex: 10,
      }}>
        <div style={{ padding: "20px 4px 24px", borderBottom: "1px solid var(--border)", marginBottom: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{
              width: 32, height: 32, borderRadius: 8,
              background: "linear-gradient(135deg, var(--accent), var(--accent2))",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 13, fontWeight: 800, color: "#000", fontFamily: "'Syne',sans-serif",
            }}>W3</div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, fontFamily: "'Syne',sans-serif", letterSpacing: "-0.02em" }}>Treasury OS</div>
              <div style={{ fontSize: 9, color: "var(--text3)", fontFamily: "'IBM Plex Mono',monospace" }}>POWERED BY W3.IO</div>
            </div>
          </div>
        </div>

        <nav style={{ display: "flex", flexDirection: "column", gap: 2, flex: 1 }}>
          {NAV.map(n => (
            <button key={n.id}
              onClick={() => setActiveNav(n.id)}
              style={{
                display: "flex", alignItems: "center", gap: 8,
                padding: "8px 12px", borderRadius: 8, border: "none",
                fontFamily: "'DM Sans',sans-serif", fontSize: 13, fontWeight: 500,
                cursor: "pointer", transition: "all 0.15s", width: "100%",
                background: activeNav === n.id ? "rgba(0,229,255,0.08)" : "transparent",
                color: activeNav === n.id ? "var(--accent)" : "var(--text2)",
              }}>
              <span style={{ fontSize: 14 }}>{n.icon}</span>
              {n.label}
            </button>
          ))}
        </nav>

        <div style={{
          padding: 12, borderRadius: 10,
          background: "var(--surface2)", border: "1px solid var(--border)",
        }}>
          <div style={{ display: "flex", gap: 6, alignItems: "center", marginBottom: 6 }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--accent3)" }} />
            <span style={{ fontSize: 10, fontFamily: "'IBM Plex Mono',monospace", color: "var(--text2)" }}>BASE NETWORK</span>
          </div>
          <div style={{ fontSize: 11, color: "var(--text3)", fontFamily: "'IBM Plex Mono',monospace" }}>Block #{block.toLocaleString()}</div>
          <div style={{ fontSize: 11, color: "var(--accent3)", fontFamily: "'IBM Plex Mono',monospace" }}>~2s avg confirmation</div>
        </div>
      </aside>

      {/* ── Main ─────────────────────────────── */}
      <main style={{ flex: 1, padding: "24px 28px", overflowX: "hidden", position: "relative", zIndex: 1 }}>

        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <h1 style={{ fontFamily: "'Syne',sans-serif", fontSize: 22, fontWeight: 800, letterSpacing: "-0.03em", margin: 0 }}>
                AI Treasury Dashboard
              </h1>
              <span style={{
                display: "inline-flex", alignItems: "center", gap: 4,
                padding: "2px 8px", borderRadius: 20, fontSize: 10,
                fontFamily: "'IBM Plex Mono',monospace",
                background: "rgba(0,229,255,0.1)", color: "var(--accent)",
                border: "1px solid rgba(0,229,255,0.2)",
              }}>LIVE</span>
            </div>
            <div style={{ fontSize: 12, color: "var(--text3)", marginTop: 2 }}>
              Automated USDC routing · W3.io composable finance layer
            </div>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <button style={{
              display: "inline-flex", alignItems: "center", gap: 6,
              padding: "8px 16px", borderRadius: 8,
              background: "var(--surface3)", color: "var(--text2)",
              border: "1px solid var(--border)", fontFamily: "'DM Sans',sans-serif",
              fontSize: 12, fontWeight: 500, cursor: "pointer",
            }}>⬡ Export Report</button>
            <button
              onClick={triggerPayment}
              disabled={processing}
              style={{
                display: "inline-flex", alignItems: "center", gap: 6,
                padding: "8px 16px", borderRadius: 8,
                background: "var(--accent)", color: "#000",
                border: "none", fontFamily: "'DM Sans',sans-serif",
                fontSize: 12, fontWeight: 600, cursor: processing ? "not-allowed" : "pointer",
                opacity: processing ? 0.8 : 1,
                boxShadow: "0 0 16px rgba(0,229,255,0.3)",
              }}>
              {processing
                ? <><span style={{ animation: "blink 0.8s infinite", display: "inline-block" }}>◈</span> Routing...</>
                : <><span>⬡</span> Simulate Payment</>
              }
            </button>
          </div>
        </div>

        {/* Metric Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14, marginBottom: 20 }}>
          <MetricCard label="Total Routed (30d)" value={`$${(totalRouted/1e6).toFixed(2)}M`}
            sub="+12.4% vs last month" sparkData={[140,165,130,180,210,195,240,260,245,280]}
            color="var(--accent)" badge={{ text: "USDC", color: "cyan" }} />
          <MetricCard label="Today's Volume" value={`$${todayVol.toLocaleString()}`}
            sub="+8.2% vs yesterday" sparkData={[40,55,48,70,65,90,85,110,120,135]}
            color="var(--accent3)" />
          <MetricCard label="Yield Generated" value="$94,220"
            sub="+5.1% APY avg" sparkData={[20,22,25,23,28,30,29,33,35,38]}
            color="var(--accent2)" />
          <MetricCard label="Compliance Score" value="100%"
            sub="0 flags · 0 exceptions" sparkData={[98,100,100,99,100,100,100,100,100,100]}
            color="var(--accent3)" badge={{ text: "CLEAN", color: "green" }} />
        </div>

        {/* Workflow */}
        <div style={{ ...card, padding: "18px 24px", marginBottom: 20 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <div>
              <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 14 }}>Automation Workflow</div>
              <div style={{ fontSize: 11, color: "var(--text3)" }}>Real-time pipeline · USDC → classify → route → log</div>
            </div>
            <span style={{
              display: "inline-flex", alignItems: "center", gap: 4,
              padding: "2px 8px", borderRadius: 20, fontSize: 10,
              fontFamily: "'IBM Plex Mono',monospace",
              background: processing ? "rgba(245,158,11,0.1)" : "rgba(16,185,129,0.1)",
              color: processing ? "var(--accent4)" : "var(--accent3)",
              border: `1px solid ${processing ? "rgba(245,158,11,0.2)" : "rgba(16,185,129,0.2)"}`,
            }}>{processing ? "⚡ PROCESSING" : "✓ IDLE"}</span>
          </div>
          <WorkflowDiagram activeStep={activeStep} />
        </div>

        {/* Mid row */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14, marginBottom: 20 }}>
          {/* Wallet Allocation */}
          <div style={{ ...card, padding: 18 }}>
            <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 14, marginBottom: 4 }}>Wallet Allocation</div>
            <div style={{ fontSize: 11, color: "var(--text3)", marginBottom: 16 }}>50/30/20 routing split</div>
            <div style={{ display: "flex", justifyContent: "center", marginBottom: 16 }}>
              <Donut size={90} slices={[
                { pct: 50, color: "var(--accent)"  },
                { pct: 30, color: "var(--accent2)" },
                { pct: 20, color: "var(--accent3)" },
              ]} />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {WALLETS.map((w, i) => (
                <div key={i}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5, alignItems: "center" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <div style={{ width: 6, height: 6, borderRadius: 2, background: w.color }} />
                      <span style={{ fontSize: 12, fontWeight: 500 }}>{w.label}</span>
                    </div>
                    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                      <span style={{ fontSize: 10, fontFamily: "'IBM Plex Mono',monospace",
                        color: w.change.startsWith("+") ? "var(--accent3)" : "var(--danger)" }}>{w.change}</span>
                      <span style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: 11, color: "var(--text2)" }}>{w.pct}%</span>
                    </div>
                  </div>
                  <div style={{ height: 4, borderRadius: 2, background: "var(--surface3)", overflow: "hidden" }}>
                    <div style={{ height: "100%", borderRadius: 2, width: `${w.pct}%`, background: w.color, transition: "width 1.2s ease" }} />
                  </div>
                  <div style={{ fontSize: 10, color: "var(--text3)", fontFamily: "'IBM Plex Mono',monospace", marginTop: 3 }}>
                    ${w.balance.toLocaleString()} · {w.address}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Volume Chart */}
          <div style={{ ...card, padding: 18 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 14 }}>
              <div>
                <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 14 }}>Routing Volume</div>
                <div style={{ fontSize: 11, color: "var(--text3)" }}>7-day wallet breakdown ($K)</div>
              </div>
              <div style={{ display: "flex", gap: 8, fontSize: 10, fontFamily: "'IBM Plex Mono',monospace", alignItems: "center" }}>
                <span style={{ color: "var(--accent)"  }}>■ Treasury</span>
                <span style={{ color: "var(--accent2)" }}>■ Vault</span>
                <span style={{ color: "var(--accent3)" }}>■ Ops</span>
              </div>
            </div>
            <BarChart data={CHART_DATA} />
          </div>

          {/* AI Agent */}
          <AIAgentCard processing={processing} />
        </div>

        {/* Transaction Table */}
        <div style={{ ...card, marginBottom: 20 }}>
          <div style={{
            display: "flex", justifyContent: "space-between", alignItems: "center",
            padding: "16px 18px", borderBottom: "1px solid var(--border)",
          }}>
            <div>
              <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 14 }}>Transaction Feed</div>
              <div style={{ fontSize: 11, color: "var(--text3)" }}>Live USDC flows · auto-classified by AI agent</div>
            </div>
            <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--accent3)" }} />
              <span style={{ fontSize: 11, color: "var(--text3)", fontFamily: "'IBM Plex Mono',monospace" }}>STREAMING</span>
            </div>
          </div>
          <div style={{ padding: "0 4px" }}>
            <TransactionTable txns={txns} liveId={liveId} />
          </div>
        </div>

        {/* Compliance Log */}
        <div style={{ ...card, padding: 18 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 14 }}>
            <div>
              <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 14 }}>Compliance Audit Trail</div>
              <div style={{ fontSize: 11, color: "var(--text3)" }}>Immutable on-chain log · auto-generated per transaction</div>
            </div>
            <span style={{
              display: "inline-flex", alignItems: "center", gap: 4,
              padding: "2px 8px", borderRadius: 20, fontSize: 10,
              background: "rgba(16,185,129,0.1)", color: "var(--accent3)",
              border: "1px solid rgba(16,185,129,0.2)", fontFamily: "'IBM Plex Mono',monospace",
            }}>◉ CLEAN</span>
          </div>
          <ComplianceLog events={COMPLIANCE_EVENTS} />
          <div style={{
            marginTop: 12, padding: "10px 12px", borderRadius: 8,
            background: "var(--surface2)", border: "1px solid var(--border)",
            display: "flex", justifyContent: "space-between", alignItems: "center",
          }}>
            <span style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: 11, color: "var(--text3)" }}>
              Log sealed · root hash: <span style={{ color: "var(--accent)" }}>0x7f2a...4c9b</span>
            </span>
            <button style={{
              background: "var(--surface3)", color: "var(--text2)",
              border: "1px solid var(--border)", borderRadius: 6,
              padding: "4px 10px", fontSize: 11, fontFamily: "'DM Sans',sans-serif", cursor: "pointer",
            }}>Verify On-Chain ↗</button>
          </div>
        </div>

        <div style={{ marginTop: 24, textAlign: "center", fontSize: 10, color: "var(--text3)", fontFamily: "'IBM Plex Mono',monospace" }}>
          TREASURY OS · BUILT WITH W3.IO COMPOSABLE FINANCE · @w3arew3
        </div>
      </main>
    </div>
  );
}
