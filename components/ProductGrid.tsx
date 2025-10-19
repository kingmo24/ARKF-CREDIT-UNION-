"use client";
import ProductCTA from "./ProductCTA";
import { CreditCard, PiggyBank, LineChart, ShieldCheck, Bitcoin } from "lucide-react";

export default function ProductGrid() {
  const iconCls = "w-5 h-5 text-white/80";
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      <ProductCTA
        tag="Instant decision"
        title="ARKF Credit"
        blurb="Up to $10k limit, no annual fee. Real-time alerts and smart paydown suggestions."
        href="/apply/credit-card"
        action="Apply in 2 minutes"
        icon={<div className="rounded-md bg-blue-600/40 p-2"><CreditCard className={iconCls}/></div>}
      />
      <ProductCTA
        tag="+4.25% promo"
        title="High-Interest Savings"
        blurb="Earn high daily interest with zero monthly fees. Auto-save on every purchase."
        href="/apply/bank"
        action="Open a savings account"
        icon={<div className="rounded-md bg-emerald-600/40 p-2"><PiggyBank className={iconCls}/></div>}
      />
      <ProductCTA
        tag="No minimums"
        title="Direct Investing"
        blurb="Self-directed trading with $0 account fees and powerful research tools."
        href="/apply/direct-investing"
        action="Start investing"
        icon={<div className="rounded-md bg-indigo-600/40 p-2"><LineChart className={iconCls}/></div>}
      />
      <ProductCTA
        tag="Family coverage"
        title="Life Insurance"
        blurb="Simple, online coverage quotes. Lock in your rate in minutes."
        href="/apply/insurance"
        action="Get a quick quote"
        icon={<div className="rounded-md bg-amber-600/40 p-2"><ShieldCheck className={iconCls}/></div>}
      />
      <ProductCTA
        tag="Pilot"
        title="Crypto"
        blurb="Buy & hold Bitcoin and ETH with institutional-grade custody."
        href="/apply/crypto"
        action="Join the waitlist"
        icon={<div className="rounded-md bg-orange-600/40 p-2"><Bitcoin className={iconCls}/></div>}
      />
    </div>
  );
}
