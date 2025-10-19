import Link from "next/link";
function dollars(n:number){ return n.toLocaleString("en-CA",{style:"currency",currency:"CAD"}); }

export default function CardDetail() {
  const card = { last4:"1488", product:"ARKF Cash Back Visa", balance:222.88, limit:2000, apr:19.99, minDue:15.00, due:"2025-10-21" };
  const statements = [
    { id:"2025-09", period:"Sep 2025", closing:"2025-09-30", balance:188.12 },
    { id:"2025-08", period:"Aug 2025", closing:"2025-08-31", balance:96.44 },
    { id:"2025-07", period:"Jul 2025", closing:"2025-07-31", balance:0.00 },
  ];
  const payments = [
    { id:"p-001", when:"2025-10-07", amount:30.00, method:"Chequing 6802" },
    { id:"p-000", when:"2025-09-08", amount:50.00, method:"Chequing 6802" },
  ];

  return (
    <main className="container-max py-8 grid gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Credit Card — {card.product}</h1>
          <div className="text-slate-600 text-sm">•••• {card.last4}</div>
        </div>
        <Link href="/dashboard" className="text-[#0B5FFF] underline text-sm">Back to dashboard</Link>
      </div>

      <section className="grid gap-4 md:grid-cols-4">
        <div className="rounded-2xl border p-4 bg-white shadow-sm" style={{borderColor:"#e7ecf2"}}>
          <div className="text-sm text-slate-600">Current Balance</div>
          <div className="mt-1 text-2xl font-semibold">{dollars(card.balance)}</div>
        </div>
        <div className="rounded-2xl border p-4 bg-white shadow-sm" style={{borderColor:"#e7ecf2"}}>
          <div className="text-sm text-slate-600">APR (purchase)</div>
          <div className="mt-1 text-2xl font-semibold">{card.apr}%</div>
        </div>
        <div className="rounded-2xl border p-4 bg-white shadow-sm" style={{borderColor:"#e7ecf2"}}>
          <div className="text-sm text-slate-600">Payment Due</div>
          <div className="mt-1 text-2xl font-semibold">{new Date(card.due).toLocaleDateString("en-CA")}</div>
          <div className="text-xs text-slate-500">Minimum {dollars(card.minDue)}</div>
        </div>
        <div className="rounded-2xl border p-4 bg-white shadow-sm" style={{borderColor:"#e7ecf2"}}>
          <div className="text-sm text-slate-600">Limit</div>
          <div className="mt-1 text-2xl font-semibold">{dollars(card.limit)}</div>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border bg-white p-5 shadow-sm" style={{borderColor:"#e7ecf2"}}>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-lg font-semibold">Statements</h2>
            <Link href="/documents" className="text-[#0B5FFF] underline text-sm">All documents</Link>
          </div>
          <div className="overflow-hidden rounded-xl border" style={{borderColor:"#e7ecf2"}}>
            <table className="min-w-full text-sm">
              <thead className="bg-slate-50">
                <tr><th className="p-3 text-left font-semibold text-slate-600">Period</th><th className="p-3 text-left font-semibold text-slate-600">Closing</th><th className="p-3 text-left font-semibold text-slate-600">Balance</th><th className="p-3"></th></tr>
              </thead>
              <tbody>
                {statements.map(s=>(
                  <tr key={s.id} className="border-t" style={{borderColor:"#e7ecf2"}}>
                    <td className="p-3">{s.period}</td>
                    <td className="p-3">{new Date(s.closing).toLocaleDateString("en-CA")}</td>
                    <td className="p-3">{dollars(s.balance)}</td>
                    <td className="p-3"><a className="text-[#0B5FFF] underline" href={`/api/documents/download?id=cc-${s.id}`}>Download PDF</a></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-2xl border bg-white p-5 shadow-sm" style={{borderColor:"#e7ecf2"}}>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-lg font-semibold">Payments</h2>
            <a className="text-[#0B5FFF] underline text-sm" href="#">Payment history</a>
          </div>
          <div className="overflow-hidden rounded-xl border" style={{borderColor:"#e7ecf2"}}>
            <table className="min-w-full text-sm">
              <thead className="bg-slate-50">
                <tr><th className="p-3 text-left font-semibold text-slate-600">Date</th><th className="p-3 text-left font-semibold text-slate-600">Amount</th><th className="p-3 text-left font-semibold text-slate-600">Method</th></tr>
              </thead>
              <tbody>
                {payments.map(p=>(
                  <tr key={p.id} className="border-t" style={{borderColor:"#e7ecf2"}}>
                    <td className="p-3">{new Date(p.when).toLocaleDateString("en-CA")}</td>
                    <td className="p-3">{dollars(p.amount)}</td>
                    <td className="p-3">{p.method}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <form className="mt-4 grid gap-2" onSubmit={(e)=>e.preventDefault()}>
            <label className="text-sm font-medium">Make a payment</label>
            <input className="rounded-lg border px-3 py-2" placeholder="Amount (e.g., 50.00 CAD)" />
            <button className="rounded-lg bg-[#0B5FFF] px-4 py-2 text-sm font-semibold text-white shadow active:scale-[0.98]">Pay now (demo)</button>
          </form>
        </div>
      </section>
    </main>
  );
}
