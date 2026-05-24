"use client";
interface Props { data: number[]; color: string; width?: number; height?: number; }
export function Sparkline({ data, color, width = 80, height = 28 }: Props) {
  const max = Math.max(...data), min = Math.min(...data);
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * width;
    const y = height - ((v - min) / (max - min || 1)) * height;
    return `${x},${y}`;
  }).join(" ");
  const last = pts.split(" ").at(-1)!.split(",");
  return (
    <svg width={width} height={height} style={{ overflow: "visible" }}>
      <polyline points={pts} fill="none" stroke={color} strokeWidth="1.5" strokeLinejoin="round" />
      <circle cx={+last[0]} cy={+last[1]} r="2.5" fill={color} />
    </svg>
  );
}
