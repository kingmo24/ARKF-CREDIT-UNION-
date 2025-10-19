import Link from "next/link";

async function getSummary() {
  const r = await fetch("/api/summary", { cache: "no-store" });
  return r.json();
}
const dollars = (c:number)=> (c/100).toLocaleString("en-CA",{style:"currency",currency:"CAD"});

export default async function OpenApply() {
  const data = await getSummary().catch(()=>({ accounts:[], totals:{cad:0, usd:0} }));
  const accounts = data.accounts ?? [];
  const totalCAD = (accounts.filter((a:any)=>a.currency==="CAD").reduce((s:number,a:any)=>s+a.balanceCents,0));
  const totalUSD = (accounts.filter((a:any)=>a.currency==="USD").reduce((s:number,a:any)=>s+a.balanceCents,0));

  return (
    <>
      {/* LEFT column with sections */}
      <div className="space-y-6">
        <div className="card card-pad">
          <div className="flex items-center justify-between">
            <h1 className="h1">Accounts</h1>
            <div className="text-sm text-slate-500">You are on <strong>Accounts</strong></div>
          </div>
          <div className="mt-2 sub">Happy Friday, Mohammed Abdul</div>
        </div>

        {/* Bank accounts */}
        <section className="card card-pad">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-lg">Bank accounts</h2>
            <Link className="text-blue-600 hover:underline text-sm" href="/apply/bank">Open an account</Link>
          </div>
          <div className="mt-3 space-y-3 text-sm">
            {accounts.length ? (
              accounts.map((a:any)=>(
                <div key={a.id} className="flex items-center justify-between border-b last:border-b-0 py-2" style={{borderColor:"var(--edge)"}}>
                  <div className="flex items-center gap-2">
                    <span className="text-slate-500">{a.type}</span>
                    <span className="text-slate-400">#{a.number}</span>
                  </div>
                  <div className="font-medium">{dollars(a.balanceCents)}</div>
                </div>
              ))
            ) : (
              <div className="text-slate-500">No accounts yet.</div>
            )}
          </div>
          <div className="mt-4 text-sm">
            <div>Total: <strong>{dollars(totalCAD)}</strong> CAD {totalUSD ? ` • ${(totalUSD/100).toLocaleString("en-CA",{style:"currency",currency:"USD"})} USD` : ""}</div>
          </div>
        </section>

        {/* Credit cards */}
        <section className="card card-pad">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-lg">Credit cards</h2>
            <Link className="text-blue-600 hover:underline text-sm" href="/apply/credit-card">Apply for a credit card</Link>
          </div>
          <div className="mt-2 text-sm text-slate-500">You don’t have any credit cards yet.</div>
          <div className="mt-3 text-sm">Total: <strong>$0.00 CAD</strong></div>
        </section>

        {/* Loans & mortgages */}
        <section className="card card-pad">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-lg">Loans & mortgages</h2>
            <div className="flex gap-3">
              <Link className="text-blue-600 hover:underline text-sm" href="/apply/loc">Apply for a line of credit</Link>
              <span className="text-slate-300">•</span>
              <Link className="text-blue-600 hover:underline text-sm" href="/apply/mortgage">Get pre-approved for a mortgage</Link>
            </div>
          </div>
          <div className="mt-2 text-sm text-slate-500">No active loans.</div>
        </section>

        {/* Investments */}
        <section className="card card-pad">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-lg">Investments</h2>
            <div className="flex gap-3">
              <Link className="text-blue-600 hover:underline text-sm" href="/apply/gics">Invest in GICs & Savings</Link>
              <span className="text-slate-300">•</span>
              <Link className="text-blue-600 hover:underline text-sm" href="/apply/direct-investing">Explore Direct Investing</Link>
            </div>
          </div>
          <div className="mt-2 text-sm text-slate-500">Total investments: <strong>$0.00 CAD</strong></div>
        </section>

        {/* Quick links */}
        <section className="card card-pad">
          <h3 className="font-semibold text-lg mb-2">Quick links</h3>
          <div className="grid sm:grid-cols-2 gap-2">
            <Link href="/transfer" className="w-full px-3 py-2 rounded-lg border text-left hover:bg-slate-50 text-sm" style={{borderColor:"var(--edge)"}}>Account transfers</Link>
            <Link href="/bills" className="w-full px-3 py-2 rounded-lg border text-left hover:bg-slate-50 text-sm" style={{borderColor:"var(--edge)"}}>Bill payments</Link>
            <Link href="/etransfer" className="w-full px-3 py-2 rounded-lg border text-left hover:bg-slate-50 text-sm" style={{borderColor:"var(--edge)"}}>Interac e-Transfer</Link>
            <Link href="/global" className="w-full px-3 py-2 rounded-lg border text-left hover:bg-slate-50 text-sm" style={{borderColor:"var(--edge)"}}>Global money transfer</Link>
          </div>
        </section>
      </div>

      {/* RIGHT rail */}
      <aside className="space-y-6">
        <div className="card card-pad">
          <div className="text-xs uppercase tracking-wide text-slate-500">What’s new</div>
          <div className="mt-2 text-[15px] font-semibold">Learn about the latest updates to ARKF online banking!</div>
          <div className="mt-1 text-sm text-slate-600">Based on your feedback, we’re constantly adding features to web and mobile.</div>
          <Link href="/whats-new" className="mt-3 inline-block text-blue-600 hover:underline text-sm">See all new updates</Link>
        </div>

        <div className="card card-pad">
          <div className="flex items-center justify-between">
            <div className="text-sm text-slate-600">Legal & Compliance</div>
          </div>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm">
            <Link href="/legal" className="text-blue-600 hover:underline">Legal</Link>
            <Link href="/privacy" className="text-blue-600 hover:underline">Privacy</Link>
            <Link href="/security" className="text-blue-600 hover:underline">Security</Link>
            <Link href="/accessibility" className="text-blue-600 hover:underline">Accessibility</Link>
            <Link href="/cdic" className="text-blue-600 hover:underline">CDIC Member</Link>
            <Link href="/cdic/coverage" className="text-blue-600 hover:underline">CDIC your coverage</Link>
          </div>
        </div>
      </aside>
    </>
  );
}
