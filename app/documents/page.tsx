export default function DocumentsPage(){
  const docs = [
    { id:"cc-2025-09", label:"Credit Card Statement — Sep 2025" },
    { id:"cc-2025-08", label:"Credit Card Statement — Aug 2025" },
    { id:"acc-2025-Q3", label:"Account Statement — Q3 2025" },
  ];
  return (
    <main className="container-max py-8">
      <h1 className="text-2xl font-semibold">Statements / Documents</h1>
      <div className="mt-4 rounded-2xl border bg-white p-5 shadow-sm" style={{borderColor:"#e7ecf2"}}>
        <ul className="space-y-3">
          {docs.map(d=>(
            <li key={d.id} className="flex items-center justify-between">
              <span className="text-sm">{d.label}</span>
              <a className="text-[#0B5FFF] underline text-sm" href={`/api/documents/download?id=${encodeURIComponent(d.id)}`}>Download PDF</a>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
