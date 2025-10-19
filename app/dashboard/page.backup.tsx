"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import NomiGraph from "@/components/NomiGraph";
import SpendByCategory from "@/components/SpendByCategory";
import LiveTransactionFeed from "@/components/LiveTransactionFeed";
import CreditCardWidget from "@/components/CreditCardWidget";
import ProductGrid from "@/components/ProductGrid";

type Account = {
  id: string;
  type: string;
  number: string;
  balanceCents: number;
  currency: string;
};

type Summary = {
  totalBalanceCents: number;
  accounts: Account[];
  creditCards: Account[];
  bankAccounts: Account[];
};

export default function Dashboard() {
  const [data, setData] = useState<Summary | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/summary");
        const json = await res.json();
        setData(json);
      } catch (e) {
        console.error("summary error", e);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const dollars = (c: number, cur = "CAD") =>
    (c / 100).toLocaleString("en-CA", { style: "currency", currency: cur });

  if (loading) {
    return (
      <div className="flex h-[60vh] items-center justify-center text-slate-400">
        Loading your ARKF dashboard…
      </div>
    );
  }

  const total = data?.totalBalanceCents ?? 0;
  const bankAccounts = data?.bankAccounts ?? [];
  const creditCards = data?.creditCards ?? [];

  return (
    <div className="space-y-6">

      {/* HERO / BALANCE */}
      <section className="rounded-3xl p-6 md:p-8 text-white shadow-lg header-grad">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold">Welcome back, Mohammed</h1>
            <p className="text-sm text-white/80">ARKF — Canadian • Member-Owned • Compliance First</p>
          </div>
          <div className="text-right">
            <div className="text-sm">Total Balance</div>
            <div className="text-4xl md:text-5xl font-extrabold tracking-tight animate-pulse-balance">
              {dollars(total)}
            </div>
          </div>
        </div>
      </section>

      {/* CONVERSION CTAS */}
      <section className="section">
        <h2 className="font-semibold text-lg mb-4 text-white">Grow with ARKF</h2>
        <ProductGrid />
      </section>

      {/* ACCOUNTS */}
      <section className="section">
        <h2 className="font-semibold text-lg mb-3 text-white">Bank Accounts</h2>
        {bankAccounts.length ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {bankAccounts.map((a) => (
              <div key={a.id} className="p-4 rounded-2xl border bg-white/5 backdrop-blur border-white/10 hover:shadow transition">
                <div className="text-sm text-white/70">{a.type}</div>
                <div className="text-xl font-semibold text-white">{dollars(a.balanceCents, a.currency)}</div>
                <div className="text-xs text-white/50">#{a.number}</div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-white/70 text-sm">No bank accounts yet.</p>
        )}
        <div className="text-sm mt-3">
          <Link href="/apply/bank" className="btn">Open a new account</Link>
        </div>
      </section>

      {/* CREDIT CARDS (flippable) */}
      <section className="section">
        <h2 className="font-semibold text-lg mb-3 text-white">Credit Cards</h2>
        <div className="flex flex-wrap gap-6">
          {creditCards.length ? (
            creditCards.map((c, i) => (
              <CreditCardWidget
                key={c.id}
                holder="Mohammed A. R. Farooqui"
                number={c.number || "5489 1234 5678 9012"}
                expiry="12/27"
                balanceCents={c.balanceCents}
                currency={c.currency}
                theme={i % 3 === 0 ? "blue" : i % 3 === 1 ? "black" : "gold"}
              />
            ))
          ) : (
            <p className="text-white/70 text-sm">No active credit cards.</p>
          )}
        </div>
        <div className="mt-4 text-sm">
          <Link href="/cards" className="btn">Apply for a new credit card</Link>
        </div>
      </section>

      {/* NOMI GRAPH */}
      <section className="section">
        <h2 className="font-semibold text-lg mb-3 text-white">Daily Spend Trend (NOMI Insights)</h2>
        <NomiGraph data={[120, 80, 95, 140, 160, 200, 180, 120, 220, 210, 260]} />
        <p className="text-xs text-white/60 mt-2 text-center">
          Smart AI insights on your daily spending.
        </p>
      </section>

      {/* LIVE TRANSACTIONS */}
      <section className="section">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-semibold text-lg text-white">Recent Transactions</h2>
          <Link href="/transactions" className="text-emerald-400 hover:underline text-sm">
            View all
          </Link>
        </div>
        <LiveTransactionFeed />
      </section>

      {/* ANALYTICS */}
      <SpendByCategory />

      <footer className="text-center text-xs text-slate-500 mt-8 mb-4">
        © {new Date().getFullYear()} ARKF Neobank — Empowering Canadians with Transparent, Compliant Finance
      </footer>
    </div>
  );
}
