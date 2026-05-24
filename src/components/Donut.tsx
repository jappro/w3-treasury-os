"use client";
interface Slice { pct: number; color: string; }
export function Donut({ slices, size = 100 }: { slices: Slice[]; size?: number }) {
  const r = 38, cx = 50, cy = 50, circ = 2 * Math.PI * r;
  let offset = 0;
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="var(--surface3)" strokeWidth="12" />
      {slices.map((s, i) => {
        const dash = (s.pct / 100) * circ;
        const el = (
          <circle key={i} cx={cx} cy={cy} r={r} fill="none"
            stroke={s.color} strokeWidth="12"
            strokeDasharray={`${dash} ${circ - dash}`}
            strokeDashoffset={-offset} strokeLinecap="butt"
            style={{ transformOrigin: "center", transform: "rotate(-90deg)" }}
          />
        );
        offset += dash;
        return el;
      })}
      <text x="50" y="50" textAnchor="middle" dominantBaseline="middle"
        fill="var(--text)" fontSize="12" fontFamily="'IBM Plex Mono',monospace" fontWeight="600">100%</text>
    </svg>
  );
}
