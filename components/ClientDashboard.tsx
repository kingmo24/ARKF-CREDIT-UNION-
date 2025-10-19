"use client";
import Link from "next/link";
import AreaChart from "@/components/AreaChart";

type Tx = { id:string; postedAt:string; description:string; amountCents:number };
type Props = { totalBalanceCents: number; recent: Tx[] };

const dollars = (c:number)=> (c/100).toLocaleString("en-CA",{style:"currency",currency:"CAD"});

export default function ClientDashboard({ totalBalanceCents, recent }: Props){
  return (
    <>
      {/* LEFT column */}
      <div className="space-y-6">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="card card-pad">
            <div className="text-sm text-slate-500 mb-2">Good morning, Alex.</div>
            <div className="grid gap-2">
              <div className="kpi">{dollars(totalBalanceCents)}</div>
              <div className="sub">Portfolio value</div>
            </div>
            <div className="mt-4">
              <div className="text-2xl font-semibold">
                {dollars(Math.max(0, Math.round(totalBalanceCents * 0.0567)))}
              </div>
              <div className="sub">Earnings (YTD est.)</div>
            </div>
          </div>

          <div className="card card-pad">
            <div className="flex items-center justify-between">
              <div className="card-title">Investments</div>
              <Link href="/accounts" className="text-blue-600 hover:underline text-sm">Manage</Link>
            </div>
            <div className="mt-3 grid gap-3">
              <div className="flex items-center justify-between">
                <div className="text-slate-700 font-medium">TFSA</div>
                <div className="text-sm text-slate-500">Rainy Day ☔</div>
              </div>
              <div className="h-2 rounded-full bg-slate-200 overflow-hidden">
                <div className="h-full w-2/3 rounded-full" style={{background:"linear-gradient(90deg,#F0C27B,#E3A857)"}}/>
              </div>
              <div className="text-sm text-slate-600">Target reached 68%</div>
            </div>
          </div>
        </div>

        {/* REAL portfolio area chart (client) */}
        <AreaChart/>

        {/* Recent transactions */}
        <div className="card card-pad">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold">Recent transactions</h2>
            <Link className="text-blue-600 hover:underline text-sm" href="/transactions">View all</Link>
          </div>
          <div className="overflow-x-auto mt-2">
            <table className="table">
              <thead><tr><th>When</th><th>Description</th><th className="text-right">Amount</th></tr></thead>
              <tbody>
                {recent.slice(0,6).map((t)=>(
                  <tr key={t.id}>
                    <td>{new Date(t.postedAt).toLocaleString()}</td>
                    <td>{t.description}</td>
                    <td className={`text-right font-mono ${t.amountCents<0?"text-rose-600":"text-emerald-700"}`}>
                      {dollars(t.amountCents)}
                    </td>
                  </tr>
                ))}
                {!recent.length && <tr><td colSpan={3} className="text-slate-500">No transactions yet.</td></tr>}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* RIGHT rail */}
      <aside className="space-y-6">
        <div className="card card-pad">
          <div className="card-title">Your ARKF card</div>
          <div className="mt-3 h-44 rounded-xl relative overflow-hidden" style={{background:"linear-gradient(135deg,#20324d,#2f528a)"}}>
            <div className="absolute top-3 right-3 text-white/80 text-xs">VISA</div>
            <div className="absolute bottom-5 left-5 text-white">
              <div className="text-xl font-semibold tracking-wide">ARKF</div>
              <div className="text-[11px] tracking-widest opacity-80 mt-1">**** 2391 • VALID 09/28</div>
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between">
            <div>
              <div className="text-sm text-slate-600">Cash back</div>
              <div className="text-2xl font-semibold">$0.13</div>
            </div>
            <button className="btn">Cash out</button>
          </div>
          <div className="mt-1 text-xs text-slate-500">All-time total: $77.96 • Rate: 0.5%</div>
        </div>

        <div className="card card-pad">
          <div className="card-title">Add Funds</div>
          <div className="mt-3 space-y-2">
            <button className="w-full px-3 py-2 rounded-lg border text-left hover:bg-slate-50 text-sm" style={{borderColor:"var(--edge)"}}>e-Transfer funds</button>
            <button className="w-full px-3 py-2 rounded-lg border text-left hover:bg-slate-50 text-sm" style={{borderColor:"var(--edge)"}}>Set up direct deposit</button>
          </div>
        </div>
      </aside>
    </>
  );
}
