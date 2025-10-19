import { prisma } from "@/lib/db";
import { dollars } from "@/lib/money";

export default async function Summary(){
  const accounts = await prisma.account.findMany({ orderBy:{ createdAt:"asc" }});
  const txCount = await prisma.transaction.count();
  const docsCount = 9; // placeholder
  const messagesCount = 0; // placeholder

  const cadAccounts = accounts.filter(a=> a.currency==="CAD");
  const usdAccounts = accounts.filter(a=> a.currency==="USD");
  const totalCAD = cadAccounts.reduce((s,a)=> s + a.balanceCents, 0);
  const totalUSD = usdAccounts.reduce((s,a)=> s + a.balanceCents, 0);

  return (
    <>
      <div className="space-y-6">
        <div className="card card-pad">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="h1">Accounts Summary</h1>
              <div className="sub">Good Evening, MR. MOHAMMED ABDUL RAQUIB FAROOQUI</div>
            </div>
            <div className="flex gap-4 text-sm">
              <a className="text-blue-600 hover:underline" href="/documents">Statements / Documents ({docsCount})</a>
              <span className="text-slate-300">•</span>
              <a className="text-blue-600 hover:underline" href="/offers">Offers For You</a>
            </div>
          </div>
        </div>

        {/* Service disruption banner */}
        <div className="card card-pad bg-amber-50 border-amber-200">
          <div className="font-medium text-amber-800">Canada Post service disruption: mail delays expected</div>
          <p className="text-amber-800/80 text-sm mt-1">
            Delivery of your printed documents will be delayed. You can still view, save and print them electronically.
            <a href="/documents" className="ml-2 text-blue-700 underline">View Account Documents</a>
          </p>
        </div>

        {/* Bank Accounts */}
        <section className="card card-pad">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-lg">Bank Accounts</h2>
            <div className="text-sm">Total: <strong>{dollars(totalCAD,"CAD")}</strong> CAD{totalUSD?` • ${dollars(totalUSD,"USD")} USD`:''}</div>
          </div>
          <div className="mt-3 space-y-3">
            {accounts.length ? accounts.map(a=>(
              <div key={a.id} className="flex items-center justify-between border-b last:border-b-0 py-2" style={{borderColor:"var(--edge)"}}>
                <div className="flex items-center gap-2 text-sm">
                  <div className="font-medium">{a.type}</div>
                  <div className="text-slate-500">{a.currency==="USD"?"USD ":""}{a.number}</div>
                </div>
                <div className={`font-mono ${a.balanceCents<0?"text-rose-600":"text-slate-900"}`}>
                  {dollars(a.balanceCents,a.currency)}
                </div>
              </div>
            )) : <div className="text-slate-500 text-sm">No accounts yet.</div>}
          </div>
          <div className="mt-3">
            <a href="/apply/bank" className="text-blue-600 hover:underline text-sm">Open a Bank Account</a>
          </div>
        </section>

        {/* Investments */}
        <section className="card card-pad">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-lg">Investments</h2>
            <div className="text-sm">Total investments: <strong>$0.00 CAD</strong></div>
          </div>
          <div className="text-sm text-slate-600 mt-2">
            RBC Direct Investing • Practice account available to learn trading.
          </div>
          <div className="mt-3 flex gap-4 text-sm">
            <a className="text-blue-600 hover:underline" href="/direct-investing">Open an ARKF Direct Investing Account</a>
            <a className="text-blue-600 hover:underline" href="/direct-investing#buy">Purchase an Investment</a>
          </div>
        </section>

        {/* Credit products quick links */}
        <section className="card card-pad">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 text-sm">
            <a className="px-3 py-2 rounded-lg border hover:bg-slate-50" style={{borderColor:"var(--edge)"}} href="/apply/credit-card">Apply for a Credit Card</a>
            <a className="px-3 py-2 rounded-lg border hover:bg-slate-50" style={{borderColor:"var(--edge)"}} href="/apply/loc">Apply for a Loan / LOC</a>
            <a className="px-3 py-2 rounded-lg border hover:bg-slate-50" style={{borderColor:"var(--edge)"}} href="/apply/mortgage">Prequalify for a Mortgage</a>
            <a className="px-3 py-2 rounded-lg border hover:bg-slate-50" style={{borderColor:"var(--edge)"}} href="/open">Open an Account</a>
          </div>
        </section>
      </div>

      {/* RIGHT rail */}
      <aside className="space-y-6">
        <div className="card card-pad">
          <div className="text-xs uppercase tracking-wide text-slate-500">NOMI Insights</div>
          <div className="mt-2 text-[15px] font-semibold">Introducing NOMI Insights</div>
          <p className="text-sm text-slate-600 mt-1">
            We’ll surface spending patterns, unusual activity and helpful nudges. New users may need up to 3 months of activity.
          </p>
          <a className="mt-3 inline-block text-blue-600 hover:underline text-sm" href="/insights">View All</a>
        </div>

        <div className="card card-pad">
          <div className="text-sm text-slate-600">Transfers and Payments</div>
          <div className="mt-3 grid gap-2">
            <a className="px-3 py-2 rounded-lg border hover:bg-slate-50 text-sm" style={{borderColor:"var(--edge)"}} href="/payments">Pay a Bill</a>
            <a className="px-3 py-2 rounded-lg border hover:bg-slate-50 text-sm" style={{borderColor:"var(--edge)"}} href="/payments#transfer">Transfer Funds</a>
            <a className="px-3 py-2 rounded-lg border hover:bg-slate-50 text-sm" style={{borderColor:"var(--edge)"}} href="/payments#etransfer">Send Interac e-Transfer</a>
          </div>
        </div>
      </aside>
    </>
  );
}
