import { prisma } from "@/lib/db";

const dollars = (c:number)=> (c/100).toLocaleString("en-CA",{style:"currency",currency:"CAD"});

export default async function AccountsPage(){
  const accounts = await prisma.account.findMany({ orderBy:{ createdAt:"asc" }});
  const totalCAD = accounts.filter(a=>a.currency==="CAD").reduce((s,a)=> s+a.balanceCents, 0);
  const totalUSD = accounts.filter(a=>a.currency==="USD").reduce((s,a)=> s+a.balanceCents, 0);

  return (
    <div className="space-y-6">
      <div className="card card-pad">
        <div className="flex items-center justify-between">
          <h1 className="h1">Accounts</h1>
          <div className="text-sm text-slate-500">You are on <strong>Accounts</strong></div>
        </div>
      </div>

      <section className="card card-pad">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold text-lg">Bank accounts</h2>
          <a href="/apply/bank" className="text-blue-600 hover:underline text-sm">Open an account</a>
        </div>
        <div className="mt-3 space-y-3 text-sm">
          {accounts.length ? accounts.map((a)=>(
            <div key={a.id} className="flex items-center justify-between border-b last:border-b-0 py-2" style={{borderColor:"var(--edge)"}}>
              <div className="flex items-center gap-2">
                <span className="text-slate-500">{a.type}</span>
                <span className="text-slate-400">#{a.number}</span>
              </div>
              <div className="font-medium">{dollars(a.balanceCents)}</div>
            </div>
          )) : <div className="text-slate-500">No accounts yet.</div>}
        </div>
        <div className="mt-4 text-sm">
          <div>Total: <strong>{dollars(totalCAD)}</strong> CAD {totalUSD ? `• ${(totalUSD/100).toLocaleString("en-CA",{style:"currency",currency:"USD"})} USD` : ""}</div>
        </div>
      </section>
    </div>
  );
}
