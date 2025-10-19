import { headers } from "next/headers";
import NomiClient from "@/components/NomiClient";

function dollars(cents: number, currency = "CAD") {
  return (cents / 100).toLocaleString("en-CA", { style: "currency", currency });
}

function makeAbsolute(path: string) {
  const h = headers();
  const host = h.get("x-forwarded-host") ?? h.get("host");
  const proto = h.get("x-forwarded-proto") ?? "http";
  return `${proto}://${host}${path}`;
}

export default async function PortfolioPage() {
  const url = makeAbsolute(`/api/portfolio?period=1M`);
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) throw new Error(`Failed to load portfolio: ${res.status}`);

  const data: {
    totalCents: number;
    currency: string;
    series: { t: number; v: number }[];
    source: "db" | "mock";
  } = await res.json();

  const values = data.series.map((p) => p.v);

  return (
    <main className="space-y-6">
      <div
        className="header-grad rounded-2xl p-6 text-white"
        style={{ background: "linear-gradient(135deg,#0B5FFF,#5CC4FF)" }}
      >
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold">Portfolio</h1>
            <p className="text-sm text-white/85">
              Overview of your total holdings ({data.source === "db" ? "live" : "sample"} data)
            </p>
          </div>
          <div className="text-right">
            <div className="text-sm">Total Balance</div>
            <div className="text-3xl font-bold">{dollars(data.totalCents, "CAD")}</div>
          </div>
        </div>
      </div>

      <section className="card card-pad">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-semibold text-lg">1M Performance</h2>
          <div className="text-xs text-slate-500">Period: 1M</div>
        </div>
        <NomiClient values={values} />
        <p className="text-xs text-slate-500 mt-3">
          This is an illustrative trend line. Connect your account history for real performance.
        </p>
      </section>
    </main>
  );
}
