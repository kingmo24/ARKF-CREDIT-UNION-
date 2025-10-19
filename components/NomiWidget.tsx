"use client";
import { useMemo } from "react";

function toPath(values: number[], w = 280, h = 64) {
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = Math.max(1, max - min);
  const step = w / Math.max(1, values.length - 1);
  return values
    .map((v, i) => {
      const x = i * step;
      const y = h - ((v - min) / span) * h;
      return `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");
}

export default function NomiWidget({
  values = [45, 42, 40, 38, 35, 31, 29, 26, 22, 19, 16, 14, 12, 10, 9, 7],
}: {
  values?: number[];
}) {
  const d = useMemo(() => toPath(values, 280, 64), [values]);
  return (
    <div className="rounded-xl border p-3 bg-white" style={{ borderColor: "#e7ecf2" }}>
      <div className="text-xs text-slate-600 mb-2">Daily spend trend (NOMI-style)</div>
      <svg width="100%" height="72" viewBox="0 0 280 72" preserveAspectRatio="none" aria-label="Daily spend trend">
        <defs>
          <linearGradient id="nomi-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#0B5FFF" stopOpacity="0.20" />
            <stop offset="1" stopColor="#0B5FFF" stopOpacity="0.00" />
          </linearGradient>
        </defs>
        <path d={`${d} L280,72 L0,72 Z`} fill="url(#nomi-fill)" />
        <path d={d} fill="none" stroke="#0B5FFF" strokeWidth="2" />
      </svg>
    </div>
  );
}
