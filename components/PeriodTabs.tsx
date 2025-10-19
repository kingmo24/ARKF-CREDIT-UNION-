"use client";
const PERIODS = ["1D","1W","1M","1Y","ALL"] as const;
export type Period = typeof PERIODS[number];

export default function PeriodTabs({
  value, onChange
}: { value: Period; onChange: (p: Period)=>void }) {
  return (
    <div className="inline-flex rounded-xl border bg-white p-1 text-sm" style={{borderColor:"var(--edge)"}}>
      {PERIODS.map(p=>(
        <button
          key={p}
          onClick={()=>onChange(p)}
          className={`px-3 py-1.5 rounded-lg transition ${p===value ? "bg-amber-100 text-amber-900" : "hover:bg-slate-50 text-slate-600"}`}
        >
          {p}
        </button>
      ))}
    </div>
  );
}
