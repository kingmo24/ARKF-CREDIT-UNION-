export default async function StatusPage() {
  const r = await fetch("http://localhost:3000/api/status",{cache:"no-store"});
  const d = await r.json().catch(()=>({status:"down"}));
  return (
    <div className="space-y-2">
      <h1 className="text-2xl font-bold">API status</h1>
      <pre className="bg-white rounded-2xl p-4 shadow text-sm">{JSON.stringify(d,null,2)}</pre>
    </div>
  );
}
