"use client";
import { useEffect, useRef } from "react";

export default function NomiGraph({ data }: { data: number[] }) {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!ref.current || data.length === 0) return;
    const svg = ref.current;
    const w = svg.viewBox.baseVal.width;
    const h = svg.viewBox.baseVal.height;
    const max = Math.max(...data);
    const min = Math.min(...data);
    const scaleX = w / (data.length - 1);
    const scaleY = h / (max - min || 1);
    const pts = data.map((v,i)=> `${i*scaleX},${h - (v-min)*scaleY}`).join(" ");
    const path = svg.querySelector("polyline");
    if (path) path.setAttribute("points", pts);
  }, [data]);

  return (
    <svg ref={ref} viewBox="0 0 200 60" className="w-full h-12">
      <polyline fill="none" stroke="url(#grad)" strokeWidth="3" strokeLinejoin="round"/>
      <defs>
        <linearGradient id="grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0B5FFF"/>
          <stop offset="100%" stopColor="#5CC4FF"/>
        </linearGradient>
      </defs>
    </svg>
  );
}
