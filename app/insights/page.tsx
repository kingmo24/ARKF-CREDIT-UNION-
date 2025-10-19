import { prisma } from "@/lib/db";

export default async function Insights(){
  const last90 = await prisma.transaction.findMany({
    where:{ postedAt: { gte: new Date(Date.now()-90*86400000) } },
    select:{ amountCents:true, description:true }
  });
  const spend = last90.filter(t=> t.amountCents<0).reduce((s,t)=> s+t.amountCents,0);
  const deposits = last90.filter(t=> t.amountCents>0).reduce((s,t)=> s+t.amountCents,0);
  const merchants: Record<string, number> = {};
  for(const t of last90){ const key = (t.description||"").split(" ")[0]; merchants[key] = (merchants[key]||0) + t.amountCents; }
  const topSpend = Object.entries(merchants).sort((a,b)=> (a[1]-b[1])).slice(0,3);

  return (
    <div className="card card-pad">
      <h1 className="h1">NOMI-style Insights</h1>
      <div className="grid md:grid-cols-3 gap-6 mt-4">
        <div><div className="text-sm text-slate-600">Last 90-day spending</div><div className="text-2xl font-semibold text-rose-600">{(spend/100).toLocaleString("en-CA",{style:"currency",currency:"CAD"})}</div></div>
        <div><div className="text-sm text-slate-600">Deposits</div><div className="text-2xl font-semibold text-emerald-600">{(deposits/100).toLocaleString("en-CA",{style:"currency",currency:"CAD"})}</div></div>
        <div><div className="text-sm text-slate-600">Top merchants</div>
          <ul className="text-sm mt-1">{topSpend.map(([m,amt])=> <li key={m}>{m}: {(amt/100).toLocaleString("en-CA",{style:"currency",currency:"CAD"})}</li>)}</ul>
        </div>
      </div>
      <p className="text-xs text-slate-500 mt-4">Note: insights are illustrative; require 2–3 months of activity for depth.</p>
    </div>
  );
}
