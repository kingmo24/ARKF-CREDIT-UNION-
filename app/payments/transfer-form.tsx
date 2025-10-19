"use client";
import { useState } from "react";

type Account = { id:string; number:string; type:string; currency:string; balanceCents:number };

export default function TransferForm({ accounts }: { accounts: Account[] }){
  const [from, setFrom] = useState<string>("");
  const [to, setTo] = useState<string>("");
  const [amount, setAmount] = useState<string>("0.00");
  const [currency, setCurrency] = useState<string>("CAD");
  const [submitting, setSubmitting] = useState(false);
  const [ok, setOk] = useState<string>("");

  async function submit(e: React.FormEvent){
    e.preventDefault();
    setSubmitting(true);
    setOk("");
    const r = await fetch("/api/transfer",{
      method:"POST",
      headers:{ "Content-Type":"application/json" },
      body: JSON.stringify({ from, to, amount, currency })
    });
    const j = await r.json();
    setSubmitting(false);
    setOk(j.ok ? "Transfer submitted." : (j.error || "Transfer failed."));
  }

  return (
    <form onSubmit={submit} className="grid gap-3 text-sm max-w-xl">
      <div className="grid sm:grid-cols-2 gap-3">
        <div>
          <label className="block mb-1 text-slate-600">From</label>
          <select className="w-full px-3 py-2 rounded-lg border" value={from} onChange={e=>setFrom(e.target.value)}>
            <option value="">Select...</option>
            {accounts.map(a=>(
              <option key={a.id} value={a.id}>{a.type} #{a.number} — {(a.balanceCents/100).toLocaleString("en-CA",{style:"currency",currency:a.currency})}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block mb-1 text-slate-600">To</label>
          <select className="w-full px-3 py-2 rounded-lg border" value={to} onChange={e=>setTo(e.target.value)}>
            <option value="">Select...</option>
            {accounts.map(a=>(
              <option key={a.id} value={a.id}>{a.type} #{a.number}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-3">
        <div>
          <label className="block mb-1 text-slate-600">Amount</label>
          <input className="w-full px-3 py-2 rounded-lg border" value={amount} onChange={e=>setAmount(e.target.value)} />
        </div>
        <div>
          <label className="block mb-1 text-slate-600">Currency</label>
          <select className="w-full px-3 py-2 rounded-lg border" value={currency} onChange={e=>setCurrency(e.target.value)}>
            <option>CAD</option>
            <option>USD</option>
          </select>
        </div>
      </div>

      <button className="btn" disabled={submitting || !from || !to || from===to || parseFloat(amount)<=0}>
        {submitting?"Submitting…":"Submit"}
      </button>
      {ok && <div className="text-sm text-emerald-700">{ok}</div>}
    </form>
  );
}
