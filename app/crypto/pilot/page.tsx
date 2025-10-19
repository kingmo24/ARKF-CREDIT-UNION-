export default async function CryptoPilot() {
  const r = await fetch("http://localhost:3000/api/crypto/pilot",{cache:"no-store"});
  const d = await r.json().catch(()=>({ invoiceUrl:null, amount:"USDC 125"}));
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Crypto (pilot)</h1>
      <div className="bg-white rounded-2xl p-5 shadow">
        <div className="mb-2">Start Crypto Payment ({d.amount || "USDC 125"})</div>
        <div className="text-sm text-slate-600">Invoice URL: {d.invoiceUrl ?? "—"}</div>
      </div>
    </div>
  );
}
