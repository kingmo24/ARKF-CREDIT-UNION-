"use client";
import { useState } from "react";

export default function ApplyForm({ product }: { product: string }) {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setLoading(true);
    await fetch("/api/apply", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        product,
        name: fd.get("name"),
        email: fd.get("email"),
        income: fd.get("income"),
        notes: fd.get("notes"),
      }),
    });
    setLoading(false);
    setSent(true);
  }

  if (sent) return <div className="text-emerald-700 text-sm">Thanks! We received your application.</div>;

  return (
    <form onSubmit={submit} className="space-y-3">
      <div className="grid sm:grid-cols-2 gap-3">
        <input name="name" required placeholder="Full name" className="w-full px-3 py-2 rounded-lg border" />
        <input name="email" required type="email" placeholder="Email" className="w-full px-3 py-2 rounded-lg border" />
      </div>
      <input name="income" placeholder="Annual income (optional)" className="w-full px-3 py-2 rounded-lg border" />
      <textarea name="notes" placeholder="Notes (optional)" className="w-full px-3 py-2 rounded-lg border h-24" />
      <button className="btn" disabled={loading}>{loading ? "Submitting…" : "Submit application"}</button>
    </form>
  );
}
