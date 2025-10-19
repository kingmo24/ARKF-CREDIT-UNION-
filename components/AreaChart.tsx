"use client";
import { useEffect, useMemo, useState } from "react";
import type { Period } from "./PeriodTabs";
import PeriodTabs from "./PeriodTabs";

type Pt = { t: string; valueCents: number };

export default function AreaChart() {
  const [period, setPeriod] = useState<Period>("1M");
  const [points, setPoints] = useState<Pt[]>([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState<number | null>(null);

  useEffect(()=>{
    setLoading(true);
    fetch(`/api/portfolio?period=${period}`).then(r=>r.json()).then(d=>{
      setPoints(d.points || []);
      setTotal(d.currentTotalCents ?? null);
    }).finally(()=> setLoading(false));
  },[period]);

  const { pathLine, pathArea, labels } = useMemo(()=>{
    if (!points.length) return { pathLine:"", pathArea:"", labels:[] as string[] };
    const w = 920, h = 240;
    const vals = points.map(p=> p.valueCents);
    const min = Math.min(...vals), max = Math.max(...vals);
    const norm = vals.map(v => (v - min) / (max - min || 1));
    const step = w / (norm.length - 1 || 1);
    const pts = norm.map((n,i)=> [i*step, h - n*h] as const);
    const line = pts.map(([x,y],i)=> i?`L ${x},${y}`:`M ${x},${y}`).join(" ");
    const area = `${line} L ${w},${h} L 0,${h} Z`;

    // tick labels (5 evenly spaced)
    const ticks = 5;
    const idxs = Array.from({length:ticks},(_,i)=> Math.round(i*(pts.length-1)/(ticks-1)));
    const labels = idxs.map(i=> points[i]?.t ?? "");
    return { pathLine: line, pathArea: area, labels };
  },[points]);

  return (
    <div className="card card-pad">
      <div className="flex items-center justify-between mb-3">
        <div className="text-sm text-slate-600">Performance</div>
        <PeriodTabs value={period} onChange={setPeriod}/>
      </div>

      <div className="h-[240px] overflow-hidden rounded-xl bg-gradient-to-b from-amber-50 to-white border" style={{borderColor:"var(--edge)"}}>
        {loading ? (
          <div className="w-full h-full grid place-items-center text-slate-400 text-sm">Loading…</div>
        ) : (
          <svg viewBox="0 0 920 240" className="w-full h-full">
            <defs>
              <linearGradient id="goldFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#E3A857" stopOpacity="0.55"/>
                <stop offset="100%" stopColor="#F7E1B5" stopOpacity="0.09"/>
              </linearGradient>
              <linearGradient id="goldStroke" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#F0C27B"/>
                <stop offset="100%" stopColor="#E3A857"/>
              </linearGradient>
            </defs>
            <path d={pathArea} fill="url(#goldFill)"/>
            <path d={pathLine} stroke="url(#goldStroke)" strokeWidth="3" fill="none"/>
          </svg>
        )}
      </div>

      <div className="mt-2 flex items-center justify-between text-xs text-slate-500">
        {labels.map((l,i)=> <span key={i}>{l || " "}</span>)}
      </div>

      {total!=null && (
        <div className="mt-3 text-xs text-slate-500">
          Current total: {(total/100).toLocaleString("en-CA",{style:"currency",currency:"CAD"})}
        </div>
      )}
    </div>
  );
}
