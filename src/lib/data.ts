export type TxStatus = "routing" | "complete" | "flagged";

export interface Transaction {
  id: string;
  time: string;
  amount: number;
  type: string;
  sender: string;
  status: TxStatus;
  hash: string;
}

export interface Wallet {
  label: string;
  address: string;
  pct: number;
  balance: number;
  color: string;
  change: string;
}

export interface ComplianceEvent {
  time: string;
  msg: string;
  level: "info" | "success" | "warn";
}

export const MOCK_TRANSACTIONS: Transaction[] = [
  { id: "TXN-8821", time: "Just now",  amount: 48200, type: "Invoice Payment",    sender: "Arweave Labs",  status: "routing",  hash: "0x3f9a...c21b" },
  { id: "TXN-8820", time: "2m ago",    amount: 12500, type: "Grant Disbursement", sender: "W3 Foundation", status: "complete", hash: "0xa7d2...88ef" },
  { id: "TXN-8819", time: "7m ago",    amount: 5000,  type: "Vendor Payment",     sender: "Infura Inc",    status: "complete", hash: "0x55c1...3a09" },
  { id: "TXN-8818", time: "15m ago",   amount: 89000, type: "Treasury Deposit",   sender: "DAO Vault",     status: "complete", hash: "0xf312...b74a" },
  { id: "TXN-8817", time: "32m ago",   amount: 3200,  type: "Payroll",            sender: "HR Module",     status: "complete", hash: "0x0091...d560" },
  { id: "TXN-8816", time: "1h ago",    amount: 22000, type: "Yield Harvest",      sender: "Aave V3",       status: "flagged",  hash: "0x88ba...2c3f" },
];

export const WALLETS: Wallet[] = [
  { label: "Treasury",    address: "0x3A9f...d21C", pct: 50, balance: 1240800, color: "var(--accent)",  change: "+2.4%" },
  { label: "Yield Vault", address: "0xB82e...a77F", pct: 30, balance: 744480,  color: "var(--accent2)", change: "+5.1%" },
  { label: "Operations",  address: "0xC10d...9e4B", pct: 20, balance: 496320,  color: "var(--accent3)", change: "-0.8%" },
];

export const COMPLIANCE_EVENTS: ComplianceEvent[] = [
  { time: "00:00:02", msg: "TXN-8821 received · USDC detected on Base",              level: "info"    },
  { time: "00:00:03", msg: "AI classifier: Invoice Payment · confidence 97.3%",       level: "success" },
  { time: "00:00:03", msg: "Routing rules applied · 50/30/20 split initiated",        level: "info"    },
  { time: "00:00:04", msg: "Treasury transfer confirmed · $24,100.00",                level: "success" },
  { time: "00:00:04", msg: "Yield Vault transfer confirmed · $14,460.00",             level: "success" },
  { time: "00:00:05", msg: "Ops transfer confirmed · $9,640.00",                      level: "success" },
  { time: "00:00:05", msg: "Compliance log sealed · hash: 0x7f2a...4c9b",            level: "success" },
  { time: "00:01:17", msg: "TXN-8816 flagged · unusual counterparty · held for review", level: "warn"  },
];

export const CHART_DATA = [
  { label: "Mon", treasury: 980,  vault: 310, ops: 190 },
  { label: "Tue", treasury: 1120, vault: 380, ops: 220 },
  { label: "Wed", treasury: 890,  vault: 290, ops: 175 },
  { label: "Thu", treasury: 1340, vault: 420, ops: 260 },
  { label: "Fri", treasury: 1580, vault: 510, ops: 310 },
  { label: "Sat", treasury: 1240, vault: 390, ops: 245 },
  { label: "Sun", treasury: 1800, vault: 580, ops: 360 },
];

export const SENDER_OPTIONS = ["Arweave Labs", "DAO Treasury", "W3 Foundation", "Multisig Vault", "Protocol Fee"];
export const TYPE_OPTIONS   = ["Invoice Payment", "Grant Disbursement", "Treasury Deposit", "Yield Harvest", "Payroll"];

export function randomHex(len = 4) {
  return Math.random().toString(16).slice(2, 2 + len);
}
