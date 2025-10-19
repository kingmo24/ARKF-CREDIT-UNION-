"use client";

import { useEffect, useState } from "react";

interface Tx {
  id: string;
  description: string;
  amountCents: number;
  currency: string;
  postedAt: string;
  account?: {
    type: string;
    number: string;
  };
}

export default function LiveTransactionFeed() {
  const [txs, setTxs] = useState<Tx[]>([]);
  const [loading, setLoading] = useState(true);

  async function fetchTx() {
    try {
      const res = await fetch("/api/transactions?limit=5");
      const data = await res.json();
      setTxs(data);
    } catch (err) {
      console.error("Error fetching txs:", err);
    }
    setLoading(false);
  }

  useEffect(() => {
    fetchTx();
    const id = setInterval(fetchTx, 5000); // refresh every 5s
    return () => clearInterval(id);
  }, []);

  if (loading) return <p className="text-sm text-slate-500">Loading recent transactions…</p>;
  if (!txs.length) return <p className="text-sm text-slate-500">No transactions yet.</p>;

  return (
    <div className="mt-3 text-sm">
      {txs.map(tx => (
        <div
          key={tx.id}
          className="flex items-center justify-between border-b last:border-b-0 py-2"
          style={{ borderColor: "var(--edge)" }}
        >
          <div>
            <div className="font-medium">{tx.description}</div>
            <div className="text-xs text-slate-500">
              {tx.account?.type} #{tx.account?.number}
            </div>
          </div>
          <div
            className={`font-mono ${
              tx.amountCents < 0 ? "text-rose-600" : "text-emerald-700"
            }`}
          >
            {(tx.amountCents / 100).toLocaleString("en-CA", {
              style: "currency",
              currency: tx.currency || "CAD",
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
