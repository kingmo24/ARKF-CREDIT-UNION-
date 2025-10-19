import { prisma } from "@/lib/db";
import { dollars } from "@/lib/money";
import TransferForm from "./transfer-form";

export default async function Payments(){
  const accounts = await prisma.account.findMany({
    orderBy:{ createdAt:"asc" },
    select:{ id:true, number:true, type:true, currency:true, balanceCents:true }
  });

  return (
    <>
      <div className="space-y-6">
        <div className="card card-pad">
          <h1 className="h1">Quick Payments & Transfers</h1>
          <div className="sub">Move money between your ARKF accounts.</div>
        </div>

        {/* Quick Transfer */}
        <div id="transfer" className="card card-pad">
          <h2 className="font-semibold mb-3">Transfer Funds</h2>
          <TransferForm accounts={accounts}/>
        </div>

        {/* Account snapshot */}
        <div className="card card-pad">
          <h2 className="font-semibold mb-3">Accounts</h2>
          <div className="space-y-2 text-sm">
            {accounts.map(a=>(
              <div key={a.id} className="flex items-center justify-between border-b last:border-b-0 py-2" style={{borderColor:"var(--edge)"}}>
                <div>{a.type} <span className="text-slate-500">#{a.number}</span></div>
                <div className="font-mono">{dollars(a.balanceCents, a.currency)}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* RIGHT RAIL */}
      <aside className="space-y-6">
        <div className="card card-pad">
          <div className="text-sm text-slate-600">Quick links</div>
          <div className="mt-3 grid gap-2">
            <a className="px-3 py-2 rounded-lg border hover:bg-slate-50 text-sm" style={{borderColor:"var(--edge)"}} href="/payments#bills">Pay a Bill</a>
            <a className="px-3 py-2 rounded-lg border hover:bg-slate-50 text-sm" style={{borderColor:"var(--edge)"}} href="/payments#etransfer">Send Interac e-Transfer</a>
            <a className="px-3 py-2 rounded-lg border hover:bg-slate-50 text-sm" style={{borderColor:"var(--edge)"}} href="/payments#intl">Send International Transfer</a>
          </div>
        </div>
      </aside>
    </>
  );
}
