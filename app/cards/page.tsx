"use client";
import { useState } from "react";

export default function CreditCardPage() {
  const [loading, setLoading] = useState(false);
  const [amount, setAmount] = useState("50.00");
  const [message, setMessage] = useState("");

  async function handlePay(e:any){
    e.preventDefault();
    setLoading(true);
    setMessage("");
    try{
      const res = await fetch("/api/payments", {
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body: JSON.stringify({ from:"000123-001", to:"5489-xxxx-4321", amount })
      });
      const data = await res.json();
      if (data.success) setMessage("✅ Payment successful!");
      else setMessage("⚠️ " + (data.error || "Failed."));
    }catch(err){
      setMessage("❌ Error: " + (err as Error).message);
    }
    setLoading(false);
  }

  return (
    <div className="space-y-6">
      <div className="header-grad rounded-2xl p-6 text-white" style={{background:"linear-gradient(135deg,#0B5FFF,#5CC4FF)"}}>
        <h1 className="text-2xl font-semibold">Credit Card — 5489-xxxx-4321</h1>
        <p className="text-sm text-white/80">Pay your balance securely</p>
      </div>

      <div className="card card-pad">
        <h2 className="font-semibold text-lg mb-3">Make a Payment</h2>
        <form onSubmit={handlePay} className="grid sm:grid-cols-2 gap-3 text-sm">
          <div>
            <label className="block mb-1 text-slate-600">From Account</label>
            <select className="w-full border rounded-lg p-2 bg-white">
              <option value="000123-001">000123-001 Chequing</option>
            </select>
          </div>
          <div>
            <label className="block mb-1 text-slate-600">Amount (CAD)</label>
            <input className="w-full border rounded-lg p-2"
              value={amount}
              onChange={e=>setAmount(e.target.value)}
            />
          </div>
          <button type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded-lg col-span-2 transition">
            {loading ? "Processing..." : "Submit Payment"}
          </button>
        </form>
        {message && <p className="mt-3 text-sm">{message}</p>}
      </div>
    </div>
  );
}
