import { prisma } from "@/lib/db";

const dollars = (c:number)=> (c/100).toLocaleString("en-CA",{style:"currency",currency:"CAD"});

export default async function TransactionsPage(){
  // Get last 50 transactions, newest first, with basic account info
  const tx = await prisma.transaction.findMany({
    orderBy: { postedAt: "desc" },
    take: 50,
    include: { account: { select: { type: true, number: true, currency: true } } },
  });

  return (
    <div className="space-y-6">
      <div className="card card-pad">
        <div className="flex items-center justify-between">
          <h1 className="h1">Transactions</h1>
          <div className="text-sm text-slate-500">Latest 50</div>
        </div>
      </div>

      <div className="card card-pad">
        <div className="overflow-x-auto">
          <table className="table">
            <thead>
              <tr>
                <th>When</th>
                <th>Account</th>
                <th>Description</th>
                <th className="text-right">Amount</th>
              </tr>
            </thead>
            <tbody>
              {tx.length ? tx.map(t => (
                <tr key={t.id}>
                  <td>{new Date(t.postedAt).toLocaleString()}</td>
                  <td className="text-slate-600">{t.account?.type} <span className="text-slate-400">#{t.account?.number}</span></td>
                  <td>{t.description}</td>
                  <td className={`text-right font-mono ${t.amountCents < 0 ? "text-rose-600" : "text-emerald-700"}`}>
                    {dollars(t.amountCents)} {t.account?.currency || "CAD"}
                  </td>
                </tr>
              )) : (
                <tr><td colSpan={4} className="text-slate-500">No transactions yet.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
