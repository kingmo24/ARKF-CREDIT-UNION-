"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

/** Small helpers */
const Pill = ({ children }: { children: React.ReactNode }) => (
  <span className="inline-flex items-center gap-2 px-3 py-2 rounded-full border bg-white text-[13px]"
        style={{ borderColor: "var(--edge)" }}>
    {children}
  </span>
);

export default function Landing() {
  const [open, setOpen] = useState(false);
  const overlayRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, []);

  /** Calculators (client-side + lightweight) */
  const fmtCAD = (n: number) => n.toLocaleString("en-CA", { style: "currency", currency: "CAD" });

  function pmtPerPeriod(P: number, rateAnnual: number, payFreq: number, years: number) {
    const r = (rateAnnual / 100) / payFreq;
    const N = payFreq * years;
    if (r === 0) return P / N;
    const f = Math.pow(1 + r, N);
    return P * (r * f) / (f - 1);
  }

  function aprEstimate(rateAnnual: number, fee: number, amount: number, termYears: number) {
    const bump = (fee / Math.max(amount, 1)) / Math.max(termYears, 1);
    return (rateAnnual / 100 + bump) * 100;
  }

  /** Simple in-page calc handlers */
  const calcMortgage = () => {
    const P = Number((document.getElementById("mp_amount") as HTMLInputElement)?.value || 0);
    const rA = Number((document.getElementById("mp_rate") as HTMLInputElement)?.value || 0);
    const yrs = Number((document.getElementById("mp_amort") as HTMLSelectElement)?.value || 25);
    const freq = Number((document.getElementById("mp_freq") as HTMLSelectElement)?.value || 12);
    const out = document.getElementById("mp_out");
    if (!P || isNaN(rA)) { out!.textContent = "Enter amount and rate."; return; }
    const r = (rA / 100) / freq, n = yrs * freq;
    const pay = r === 0 ? P / n : P * (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const total = pay * n, intPaid = total - P;
    out!.innerHTML = `Estimate: <strong>${fmtCAD(pay)}</strong> per period (${freq}×/yr).<br>Total over ${yrs}y: ${fmtCAD(total)} (interest ~ ${fmtCAD(intPaid)}).`;
  };

  const calcAPR = () => {
    const A = Number((document.getElementById("apr_principal") as HTMLInputElement)?.value || 0);
    const r = Number((document.getElementById("apr_rate") as HTMLInputElement)?.value || 0) / 100;
    const F = Number((document.getElementById("apr_fees") as HTMLInputElement)?.value || 0);
    const T = Number((document.getElementById("apr_term") as HTMLInputElement)?.value || 1);
    const out = document.getElementById("apr_out");
    if (!A) { out!.textContent = "Enter amount."; return; }
    const eff = r + (F / Math.max(A, 1)) / Math.max(T, 1);
    out!.innerHTML = `Estimated APR (illustrative only): <strong>${(eff * 100).toFixed(2)}%</strong>.`;
  };

  const calcPayday = () => {
    const A = Number((document.getElementById("pl_amount") as HTMLInputElement)?.value || 0);
    const k = Number((document.getElementById("pl_loans") as HTMLInputElement)?.value || 1);
    const out = document.getElementById("pl_out");
    if (!A) { out!.textContent = "Enter loan amount."; return; }
    const feePer = 0.14 * A, totalFee = feePer * k;
    out!.innerHTML = `${k} loan(s) at the legal cap would cost about <strong>${fmtCAD(totalFee)}</strong> in fees (on ${fmtCAD(A)}).`;
  };

  /** Rep tables stamp */
  useEffect(() => {
    const stamp = new Date().toLocaleString("en-CA", {
      year: "numeric", month: "short", day: "2-digit", hour: "2-digit", minute: "2-digit"
    });
    ["auto-updated", "mtg-updated", "gic-updated"].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.textContent = `Last updated: ${stamp}`;
    });
  }, []);

  return (
    <main className="min-h-[100dvh]">
      {/* Marketing header strip with burger (separate from app header) */}
      <section className="bg-[color:var(--nav)] text-white border-b border-white/10">
        <div className="container-max py-2.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <div className="h-7 w-7 rounded-md bg-white/10 grid place-items-center font-extrabold">A</div>
            <div className="font-extrabold tracking-wide uppercase truncate">ARKF Credit Union (Canada)</div>
          </div>
          <div className="flex items-center gap-2">
            <Link href="#contact" className="cta text-sm font-extrabold px-3 py-1.5 rounded-full"
                  style={{ background: "var(--accent-emerald)", color: "#031b36" }}>
              Apply / Contact
            </Link>
            <button
              className="inline-flex flex-col gap-1.5 rounded-lg p-2 hover:bg-white/10"
              aria-label="Open menu"
              aria-controls="mk-drawer"
              aria-expanded={open}
              onClick={() => setOpen(true)}
            >
              <span className="w-5 h-0.5 bg-white rounded" />
              <span className="w-5 h-0.5 bg-white rounded" />
              <span className="w-5 h-0.5 bg-white rounded" />
            </button>
          </div>
        </div>
      </section>

      {/* Drawer */}
      <aside
        id="mk-drawer"
        aria-hidden={!open}
        className={`fixed right-0 top-0 bottom-0 z-[1500] w-[360px] max-w-[88vw] bg-[color:var(--nav)] text-white shadow-2xl transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
          <div className="font-extrabold tracking-wider">ARKF CREDIT UNION</div>
          <button className="text-2xl px-2 py-1 rounded-lg hover:bg-white/10" aria-label="Close" onClick={() => setOpen(false)}>✕</button>
        </div>
        <div className="p-4 grid gap-3 max-h-[calc(100dvh-56px)] overflow-auto">
          <div>
            <h4 className="text-sm uppercase tracking-wide text-blue-100 mb-2">What We Do</h4>
            <div className="grid gap-2">
              {["Investment Banking","Investing & Plans","Credit Cards","Platform Solutions","Car Loans","Mortgages","Crypto (pilot)"].map((t,i)=>(
                <a key={i} href={"#"+t.toLowerCase().split(" ")[0]} className="block rounded-lg border border-white/10 bg-white/5 px-3 py-2"> {t} </a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-sm uppercase tracking-wide text-blue-100 mb-2">Company</h4>
            <div className="grid gap-2">
              <a href="#about" className="block rounded-lg border border-white/10 bg-white/5 px-3 py-2">Our Firm</a>
              <a href="#disclosure" className="block rounded-lg border border-white/10 bg-white/5 px-3 py-2">Regulatory Disclosures</a>
              <a href="#contact" className="block rounded-lg border border-white/10 bg-white/5 px-3 py-2">Worldwide / Contact</a>
            </div>
          </div>
          <div className="grid gap-2">
            <h4 className="text-sm uppercase tracking-wide text-blue-100 mb-2">Search</h4>
            <div className="flex gap-2">
              <input className="flex-1 rounded-full border border-white/30 bg-white/10 px-3 py-2 text-white placeholder-white/70"
                     placeholder="Search ARKF…" aria-label="Search" />
              <Link href="/login" className="cta rounded-full px-3 py-2 font-extrabold"
                    style={{ background: "var(--accent-emerald)", color: "#031b36" }}>Client Login</Link>
            </div>
          </div>
        </div>
      </aside>
      {/* Overlay */}
      <div
        ref={overlayRef}
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-[1400] bg-black/45 backdrop-blur-sm transition-opacity ${open ? "opacity-100" : "opacity-0 pointer-events-none"}`}
      />

      {/* HERO */}
      <section id="top" className="relative overflow-hidden" style={{ background: "var(--bg-grad)" }}>
        <div className="container-max py-16 md:py-20">
          <div className="grid md:grid-cols-[1.35fr,.65fr] gap-7 items-center">
            <div>
              <h1 className="h1 !text-[2.2rem] md:!text-[2.6rem] leading-tight text-[#031b36]">
                Empowering Canadians with transparent, compliant finance
              </h1>
              <p className="text-[15px] md:text-base text-[#2b3850] mt-2 max-w-3xl">
                Member-owned. Canadian-focused. Clear disclosures across investment banking, investing, mortgages, insurance, cards and payday education.
                <strong> Pending FSRA registration</strong> under Ontario’s CUCPA, 2020. FINTRAC/PCMLTFA and PIPEDA aligned.
              </p>
              <div className="flex flex-wrap gap-2 mt-4">
                <Link href="#contact" className="btn rounded-[20px] px-4 py-2 font-extrabold shadow">Contact us now</Link>
                <Link href="#disclosure" className="btn rounded-[20px] px-4 py-2 font-extrabold shadow"
                      style={{ background: "#031b36" }}>View Disclosures</Link>
              </div>
              <div className="flex flex-wrap gap-2 mt-3">
                <Pill>🇨🇦 Canada-first</Pill>
                <Pill>🔒 Privacy & AML</Pill>
                <Pill>💬 Human support</Pill>
              </div>
            </div>

            <figure className="card overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                alt="Toronto financial district with Canadian flag"
                src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=1600&ixlib=rb-4.0.3"
                className="w-full aspect-[16/10] object-cover"
              />
              <figcaption className="text-[13px] text-slate-600 border-t" style={{ borderColor: "var(--edge)" }}>
                <div className="px-3 py-2 bg-white">Photo © Unsplash (Toronto/Canada finance district)</div>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <Section id="about" title="Why a Canadian digital credit union?">
        <FeatureGrid
          items={[
            ["Member-owned", "Deposits mobilized to fund Canadian initiatives with clear cost-of-borrowing disclosures."],
            ["Pending FSRA approval", "Aligned to Ontario’s CUCPA, 2020. Until registration is finalized, deposits are not CDIC-insured."],
            ["Compliance first", "FINTRAC AML, PIPEDA privacy, Interest Act rights, and transparent fee policies."],
            ["Licensed partners", "Mutual funds & insurance via registered Canadian dealers and insurers."],
          ]}
        />
      </Section>

      {/* INVESTMENT BANKING */}
      <Section id="investment" title="Investment Banking (via licensed partners)" note="Advisory and capital solutions for qualified clients. Delivered directly or through duly licensed Canadian partners where required.">
        <FeatureGrid
          items={[
            ["Mergers & Acquisitions", "Buy-side & sell-side advisory; divestitures & carve-outs; fairness opinions; cross-border."],
            ["Capital Markets", "ECM, DCM, private placements, growth capital, structured & liability management."],
            ["Sector Coverage", "TMT, Financials/Fintech, Energy/Renewables, Industrials/Infrastructure, Healthcare, Consumer/Real Estate."],
            ["Why ARKF for IB", "Co-operative DNA: client-first alignment; partner bench; transparent fees; governance."],
          ]}
          ctas={[
            ["Discuss Mandate", "#contact"],
            ["Explore Financing", "#contact"],
            ["Meet a Banker", "#contact"],
            ["Start Confidentially", "#contact"],
          ]}
        />
        <div className="card card-pad mt-4">
          <div className="flex items-center gap-2 flex-wrap mb-2">
            <h3 className="h3 !text-xl">Illustrative Capabilities</h3>
            <span className="badge text-xs rounded-full px-2 py-1 border bg-slate-50" style={{ borderColor: "var(--edge)" }}>Sample only</span>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              ["$100–500MM", "Mid-market sell-side processes"],
              ["IPO / RTO", "Listings & follow-ons"],
              ["Project Finance", "Energy & infrastructure"],
              ["Liability Mgmt", "Tender offers & exchanges"],
            ].map(([h, p], i) => (
              <div key={i} className="card card-pad small">
                <strong>{h}</strong><br />{p}
              </div>
            ))}
          </div>
          <p className="note mt-2">Not an offer or solicitation. Final engagement terms, conflicts, and disclosures provided prior to any assignment.</p>
          <Link href="#contact" className="btn mt-3">Request a Pitch</Link>
        </div>
      </Section>

      {/* INVESTING & PLANS */}
      <Section id="investing" title="Investing & Plans" note="Registered plans, GICs, alternatives, and tools—built for Canadian goals. Offered directly or via duly licensed partners.">
        <FeatureGrid
          items={[
            ["Registered Plans", "RRSP, TFSA, FHSA, RESP, RRIF, RDSP."],
            ["GIC Options", "1-Year Cashable, 18-Month & Fixed Rate, 3/5-Year Raise the Rate, Market Linked."],
            ["Investing Alternatives", "Class A Shares, Mutual Funds (via dealers), Qtrade Direct Investing®."],
            ["Tools & Resources", "Calculators & PAC setup, Learn About GICs, FHSA vs TFSA vs RRSP, Renew Your GIC."],
          ]}
          ctas={[
            ["Open/Transfer a Plan", "#contact"],
            ["See Today’s GIC Lineup", "#contact"],
            ["Discuss Your Options", "#contact"],
            ["Start a PAC", "#contact"],
          ]}
        />
        <div className="card card-pad mt-4">
          <div className="flex items-center gap-2 flex-wrap mb-2">
            <h3 className="h3 !text-xl">Representative GIC Examples (illustrative)</h3>
            <span id="gic-updated" className="badge text-xs rounded-full px-2 py-1 border bg-slate-50" style={{ borderColor: "var(--edge)" }}>Last updated: —</span>
          </div>
          <div className="overflow-auto rounded-xl border" style={{ borderColor: "var(--edge)" }}>
            <table className="table min-w-[560px]">
              <thead>
                <tr><th>Product</th><th>Term</th><th>Rate</th><th>Redeemable?</th></tr>
              </thead>
              <tbody>
                <tr><td>1-Year Cashable GIC</td><td>12 months</td><td>—</td><td>Yes (conditions apply)</td></tr>
                <tr><td>3-Year Raise the Rate</td><td>36 months</td><td>—</td><td>No</td></tr>
                <tr><td>5-Year Escalator</td><td>60 months</td><td>—</td><td>No</td></tr>
                <tr><td>Market Linked GIC</td><td>36–60 months</td><td>—</td><td>No</td></tr>
              </tbody>
            </table>
          </div>
          <p className="note mt-2">Rates/availability vary and are provided prior to commitment. Principal protection depends on product terms.</p>
          <Link href="#contact" className="btn mt-3">Request Current Rates</Link>
        </div>
      </Section>

      {/* CREDIT CARDS */}
      <Section id="cards" title="Credit Cards" note="Choose cash back, travel, or USD convenience. Cards are issued by our partner, Meridian.">
        <FeatureGrid
          items={[
            ["Cash Back", "Meridian Visa Infinite Cash Back, Visa Cash Back, Visa Platinum Cash Back."],
            ["Travel & USD", "Platinum & Infinite Travel Rewards, Meridian Visa US Dollar."],
            ["Resources", "Newcomers, Rewards & Benefits, Manage Your Card, Legal Agreements."],
            ["Tools", "Compare Your Card • Find the Right Card • Rewards Calculator."],
          ]}
          ctas={[
            ["Apply for Cash Back", "#contact"],
            ["Apply for Travel/USA", "#contact"],
            ["Get Help", "#contact"],
            ["Start Comparison", "#contact"],
          ]}
        />
        <p className="small mt-2">Meridian and Visa trademarks used by permission. Eligibility and credit approval required.</p>
      </Section>

      {/* CRYPTO */}
      <Section id="crypto" title="Crypto — now accepted (pilot)">
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="card card-pad">
            <h3 className="font-semibold mb-1">What’s supported</h3>
            <p className="small">We accept select crypto for certain payments/funding events through vetted third-party processors. Conversion to CAD at settlement.</p>
            <ul className="small list-disc ml-5 mt-2">
              <li>Eligible one-time payments</li>
              <li>KYC/AML via FINTRAC program</li>
              <li>Quoted FX & processing fees upfront</li>
            </ul>
            <Link href="#contact" className="btn mt-3">Check Eligibility</Link>
          </div>
          <div className="card card-pad">
            <h3 className="font-semibold mb-1">Important risks & insurance</h3>
            <ul className="small list-disc ml-5">
              <li><strong>Not insured:</strong> Crypto is not CDIC/provincially insured.</li>
              <li><strong>Volatility:</strong> Values may fluctuate widely.</li>
              <li><strong>Third-party risk:</strong> Processor outages possible.</li>
              <li><strong>Not legal tender:</strong> Crypto isn’t legal tender in Canada.</li>
            </ul>
            <Link href="#contact" className="btn mt-3">Read Risk Disclosure</Link>
          </div>
        </div>
        <p className="note mt-2">We are not a crypto asset trading platform and do not provide advice on crypto assets. Availability varies by province.</p>
      </Section>

      {/* CAR LOANS */}
      <Section id="car" title="Car Loans & Vehicle Financing">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <div className="card card-pad">
            <h3 className="font-semibold">Transparent Auto Lending</h3>
            <p>Pre-approvals with clear Cost of Borrowing disclosures — no hidden add-ons. Terms up to 84 months.</p>
            <Link href="#contact" className="btn mt-3">Apply for Auto Financing</Link>
          </div>
          <figure className="card overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              alt="Canadian highway with cars"
              src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1600&ixlib=rb-4.0.3"
              className="w-full object-cover aspect-[16/10]"
            />
            <figcaption className="note px-4 py-2">Photo © Unsplash</figcaption>
          </figure>
          <div className="card card-pad">
            <h3 className="font-semibold">Consumer protections</h3>
            <ul className="small list-disc ml-5">
              <li>APR shown upfront; all fees itemized</li>
              <li>Cooling-off encouraged</li>
              <li>Fair collections & hardship options</li>
            </ul>
          </div>
        </div>

        <div className="card card-pad mt-4" aria-labelledby="auto-rates-h">
          <div className="flex items-center gap-2 flex-wrap mb-2">
            <h3 id="auto-rates-h" className="h3 !text-xl">Representative Auto Rates (illustrative)</h3>
            <span id="auto-updated" className="badge text-xs rounded-full px-2 py-1 border bg-slate-50" style={{ borderColor: "var(--edge)" }}>Last updated: —</span>
            <span className="badge text-xs rounded-full px-2 py-1 border bg-slate-50" style={{ borderColor: "var(--edge)" }}>Version 1.2</span>
          </div>
          <div className="overflow-auto rounded-xl border" style={{ borderColor: "var(--edge)" }}>
            <table className="table min-w-[680px]">
              <thead><tr><th>Product</th><th>Term</th><th>Rate</th><th>Rep. APR*</th><th>Est. Payment / $10,000</th></tr></thead>
              <tbody>
                {[
                  { label: "New/Used Auto (≤3 yrs)", rate: 6.49, term: 36, fee: 195 },
                  { label: "New/Used Auto (≤5 yrs)", rate: 6.99, term: 60, fee: 195 },
                  { label: "Used Auto (older)", rate: 7.49, term: 84, fee: 195 },
                ].map((r, i) => {
                  const pmt = pmtPerPeriod(10000, r.rate, 12, r.term / 12);
                  const apr = aprEstimate(r.rate, r.fee, 10000, r.term / 12);
                  return (
                    <tr key={i}>
                      <td>{r.label}</td>
                      <td>{r.term} months</td>
                      <td>{r.rate.toFixed(2)}%</td>
                      <td>{apr.toFixed(2)}%</td>
                      <td>{fmtCAD(Number(pmt.toFixed(2)))}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p id="auto-disclaimer" className="note mt-2">*APR sample includes a $195 admin fee distributed over the term. Estimates per $10,000 borrowed.</p>
        </div>
      </Section>

      {/* MORTGAGES */}
      <Section id="mortgages" title="Mortgages & Home Equity (Canada)">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="card card-pad">
            <h3 className="font-semibold">Regulatory framework</h3>
            <ul className="small list-disc ml-5">
              <li>FSRA oversight under CUCPA, 2020 (Ontario)</li>
              <li>MBLAA standards when brokering/arranging mortgages</li>
              <li>Interest Act (Canada) prepayment rights after 5 years</li>
            </ul>
            <Link href="#contact" className="btn mt-3">Start Mortgage Pre-Assessment</Link>
          </div>
          <figure className="card overflow-hidden sm:col-span-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              alt="Suburban Canadian homes"
              src="https://images.unsplash.com/photo-1501183638710-841dd1904471?auto=format&fit=crop&q=80&w=1600&ixlib=rb-4.0.3"
              className="w-full object-cover aspect-[16/10]"
            />
            <figcaption className="note px-4 py-2">Photo © Unsplash</figcaption>
          </figure>
          <div className="card card-pad">
            <h3 className="font-semibold">Cost of borrowing & APR</h3>
            <p className="small">You’ll receive written disclosure of interest rate, APR, fees, compounding, and payment schedule before commitment.</p>
          </div>
        </div>

        <div className="card card-pad mt-4">
          <div className="flex items-center gap-2 flex-wrap mb-2">
            <h3 className="h3 !text-xl">Representative Mortgage Rates (illustrative)</h3>
            <span id="mtg-updated" className="badge text-xs rounded-full px-2 py-1 border bg-slate-50" style={{ borderColor: "var(--edge)" }}>Last updated: —</span>
            <span className="badge text-xs rounded-full px-2 py-1 border bg-slate-50" style={{ borderColor: "var(--edge)" }}>Version 1.2</span>
          </div>
          <div className="overflow-auto rounded-xl border" style={{ borderColor: "var(--edge)" }}>
            <table className="table min-w-[720px]">
              <thead><tr><th>Product</th><th>Term</th><th>Rate</th><th>Rep. APR*</th><th>Est. Payment / $10,000</th></tr></thead>
              <tbody>
                {[
                  { label: "Closed Fixed (5-year)", rate: 5.79, term: 60, fee: 995, amort: 25 },
                  { label: "Closed Fixed (3-year)", rate: 5.89, term: 36, fee: 995, amort: 25 },
                  { label: "Closed Fixed (1-year)", rate: 6.24, term: 12, fee: 995, amort: 25 },
                ].map((r, i) => {
                  const pmt = pmtPerPeriod(10000, r.rate, 12, r.amort);
                  const apr = aprEstimate(r.rate, r.fee, 10000, r.term / 12);
                  return (
                    <tr key={i}>
                      <td>{r.label}</td>
                      <td>{r.term} months</td>
                      <td>{r.rate.toFixed(2)}%</td>
                      <td>{apr.toFixed(2)}%</td>
                      <td>{fmtCAD(Number(pmt.toFixed(2)))} <span className="note">(25-yr amort.)</span></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="note mt-2">*APR sample includes a $995 lender fee amortized over the term; payments per $10,000 assume 25-year amortization.</p>
        </div>
      </Section>

      {/* PAYDAY EDUCATION */}
      <Section id="payday" title="Payday Loans — Ontario borrower education">
        <div className="card card-pad">
          <h3 className="font-semibold">Maximum cost of borrowing</h3>
          <p>As of <strong>January 1, 2025</strong>, Ontario caps cost at <strong>$14 per $100</strong> borrowed. APR must be shown in ads and agreements.</p>
          <div className="overflow-auto rounded-xl border mt-3" style={{ borderColor: "var(--edge)" }}>
            <table className="table min-w-[640px]">
              <thead><tr><th>Scenario (2 weeks)</th><th>Payday loan fee</th><th>Credit card cash advance (23% APR + $3.50 min)</th></tr></thead>
              <tbody>
                <tr><td>$300 — 1 loan</td><td>$42</td><td>$6.15</td></tr>
                <tr><td>$300 — 2 loans</td><td>$84</td><td>$12.29</td></tr>
                <tr><td>$300 — 4 loans</td><td>$168</td><td>$24.59</td></tr>
                <tr><td>$300 — 6 loans</td><td>$252</td><td>$36.88</td></tr>
              </tbody>
            </table>
          </div>
          <p className="note mt-2">Illustrative only. Ask us for extended payment plan rules and your total costs.</p>
          <Link href="#contact" className="btn mt-3">Get Help</Link>
        </div>
      </Section>

      {/* NEWSLETTER + CALCULATORS */}
      <Section id="briefings" title="Subscribe to Briefings" note="Insights and analysis from across the co-operative and partner network.">
        <form className="grid gap-2 max-w-lg"
              onSubmit={(e)=>{ e.preventDefault(); document.getElementById("contact")?.scrollIntoView({behavior:"smooth"}); }}>
          <input type="email" required placeholder="Enter your email" aria-label="Email for newsletter"
                 className="rounded-lg border px-3 py-2" style={{ borderColor: "var(--edge)" }}/>
          <p className="note">By submitting, you agree to our privacy policy and terms.</p>
          <button className="btn w-max" type="submit">Submit</button>
        </form>
      </Section>

      <Section id="calculators" title="Interactive calculators (for illustration only)">
        <div className="grid gap-3 md:grid-cols-3">
          {/* Mortgage */}
          <div className="card card-pad">
            <h3 className="font-semibold mb-2">Mortgage payment</h3>
            <div className="grid gap-2">
              <input id="mp_amount" type="number" min={0} placeholder="Mortgage amount (e.g., 400000)"
                     className="rounded-lg border px-3 py-2" style={{ borderColor: "var(--edge)" }}/>
              <input id="mp_rate" type="number" step="0.01" min={0} placeholder="Annual interest rate % (e.g., 5.79)"
                     className="rounded-lg border px-3 py-2" style={{ borderColor: "var(--edge)" }}/>
              <select id="mp_amort" className="rounded-lg border px-3 py-2" style={{ borderColor: "var(--edge)" }}>
                <option value="25">Amortization: 25 years</option>
                <option value="30">Amortization: 30 years</option>
              </select>
              <select id="mp_freq" className="rounded-lg border px-3 py-2" style={{ borderColor: "var(--edge)" }}>
                <option value="12">Monthly</option>
                <option value="26">Bi-weekly</option>
                <option value="52">Weekly</option>
              </select>
              <button className="btn" onClick={calcMortgage} type="button">Calculate</button>
              <div id="mp_out" className="rounded-lg border px-3 py-2 text-sm" style={{ borderStyle:"dashed", borderColor:"var(--edge)" }} />
            </div>
          </div>

          {/* APR */}
          <div className="card card-pad">
            <h3 className="font-semibold mb-2">Simple APR (estimate)</h3>
            <div className="grid gap-2">
              <input id="apr_principal" type="number" min={0} placeholder="Amount borrowed (e.g., 400000)"
                     className="rounded-lg border px-3 py-2" style={{ borderColor: "var(--edge)" }}/>
              <input id="apr_rate" type="number" step="0.01" min={0} placeholder="Nominal rate % (e.g., 5.79)"
                     className="rounded-lg border px-3 py-2" style={{ borderColor: "var(--edge)" }}/>
              <input id="apr_fees" type="number" step="0.01" min={0} placeholder="Finance charges/fees (e.g., 995)"
                     className="rounded-lg border px-3 py-2" style={{ borderColor: "var(--edge)" }}/>
              <input id="apr_term" type="number" min={1} placeholder="Term in years (e.g., 5)"
                     className="rounded-lg border px-3 py-2" style={{ borderColor: "var(--edge)" }}/>
              <button className="btn" onClick={calcAPR} type="button">Estimate APR</button>
              <div id="apr_out" className="rounded-lg border px-3 py-2 text-sm" style={{ borderStyle:"dashed", borderColor:"var(--edge)" }} />
            </div>
          </div>

          {/* Payday */}
          <div className="card card-pad">
            <h3 className="font-semibold mb-2">Payday loan cost (Ontario)</h3>
            <div className="grid gap-2">
              <input id="pl_amount" type="number" min={0} placeholder="Loan amount (e.g., 300)"
                     className="rounded-lg border px-3 py-2" style={{ borderColor: "var(--edge)" }}/>
              <input id="pl_loans" type="number" min={1} defaultValue={1} placeholder="# of loans (e.g., 1)"
                     className="rounded-lg border px-3 py-2" style={{ borderColor: "var(--edge)" }}/>
              <button className="btn" onClick={calcPayday} type="button">Compute cost</button>
              <div id="pl_out" className="rounded-lg border px-3 py-2 text-sm" style={{ borderStyle:"dashed", borderColor:"var(--edge)" }} />
            </div>
            <p className="note mt-2">Max cost = $14 per $100 borrowed. Results are illustrative.</p>
          </div>
        </div>
        <p className="note mt-3">These tools are educational. A personalized <strong>Cost of Borrowing Disclosure</strong> is provided before any agreement.</p>
        <Link href="#contact" className="btn mt-2">Talk to an Advisor</Link>
      </Section>

      {/* DISCLOSURE */}
      <Section id="disclosure" title="Full legal disclosure (Canada)">
        <div className="grid gap-3 md:grid-cols-2">
          <div className="card card-pad">
            <h3 className="font-semibold mb-1">Acts & regulations</h3>
            <ul className="small list-disc ml-5">
              <li><strong>CUCPA, 2020 (Ontario)</strong> — governance, operations, member rights. <em>Pending FSRA registration.</em></li>
              <li><strong>Payday Loans Act, 2008 (Ontario)</strong> — $14/$100 cap, APR advertising, cancellation rights.</li>
              <li><strong>MBLAA, 2006 (Ontario)</strong> — mortgage conduct & disclosure.</li>
              <li><strong>Interest Act (Canada)</strong> — interest & prepayment disclosure.</li>
              <li><strong>PCMLTFA / FINTRAC</strong> — AML program & reporting.</li>
              <li><strong>PIPEDA</strong> — privacy.</li>
              <li><strong>Securities Acts & NI 81-101/81-102</strong> — mutual fund disclosure; CIPF via eligible dealers.</li>
              <li><strong>Insurance Act (Ontario) & LLQP</strong> — life/A&S distribution standards.</li>
            </ul>
          </div>
          <div className="card card-pad">
            <h3 className="font-semibold mb-1">Important notices</h3>
            <ul className="small list-disc ml-5">
              <li>Information is general and not a commitment to lend or an offer to sell securities/insurance.</li>
              <li>Eligibility, rates, and terms subject to underwriting, verification, and regulatory status.</li>
              <li>Until FSRA registration is finalized, deposits are <strong>not CDIC-insured</strong>. Any provincial deposit insurance, if applicable upon approval, will be disclosed.</li>
              <li><strong>Crypto is not insured</strong> by CDIC or provincial insurers.</li>
            </ul>
          </div>
        </div>
      </Section>

      {/* CONTACT */}
      <Section id="contact" title="Contact ARKF Credit Union">
        <div className="grid gap-3 md:grid-cols-2">
          <div className="card card-pad">
            <form className="grid gap-2" onSubmit={(e)=>{ e.preventDefault(); alert("Thanks! We’ll be in touch."); }}>
              <input className="rounded-lg border px-3 py-2" style={{ borderColor: "var(--edge)" }} placeholder="Full name" required />
              <input type="email" className="rounded-lg border px-3 py-2" style={{ borderColor: "var(--edge)" }} placeholder="Email address" required />
              <input type="tel" className="rounded-lg border px-3 py-2" style={{ borderColor: "var(--edge)" }} placeholder="Phone number" required />
              <select id="inquiryType" required className="rounded-lg border px-3 py-2" style={{ borderColor: "var(--edge)" }}>
                <option value="">Inquiry type</option>
                {["Investment Banking","Investing / GICs","Credit Cards","Crypto (pilot)","Car Loans","Mortgage","Member-to-Member Loan","Payday education","Other"].map((x)=>(
                  <option key={x}>{x}</option>
                ))}
              </select>
              <textarea rows={5} className="rounded-lg border px-3 py-2" style={{ borderColor: "var(--edge)" }} placeholder="Your message" required />
              <button className="btn w-max" type="submit">Submit inquiry</button>
            </form>
            <p className="note mt-2">Submitting does not create a client relationship. Do not include SIN or sensitive data.</p>
          </div>
          <div className="card card-pad">
            <h3 className="font-semibold">Head office</h3>
            <p>Ontario, Canada</p>
            <p>Email: info@arkfcreditunion.ca &nbsp;|&nbsp; Tel: (647) 200-3526</p>
            <p className="small">© {new Date().getFullYear()} ARKF Credit Union. Operated by Mo Raquib Farooqui Hedge Fund Law Corp. Pending FSRA registration.</p>
          </div>
        </div>
      </Section>

      <footer className="bg-[color:var(--nav)] text-[#b7c7db] text-center py-10 border-t border-white/10 mt-8">
        <div className="container-max">
          <p>© {new Date().getFullYear()} ARKF Credit Union — Canada. All rights reserved.</p>
          <p className="note mt-2">Image credits: Unsplash & Pexels free licenses (non-endorsement). Replace with your own CDN when ready.</p>
          <Link href="#contact" className="underline text-[#cfe2ff]">Contact</Link>
        </div>
      </footer>
    </main>
  );
}

/* ------------ Small presentational helpers ------------ */
function Section({
  id, title, note, children,
}: { id: string; title: string; note?: string; children?: React.ReactNode }) {
  return (
    <section id={id} className="py-10">
      <div className="container-max">
        <h2 className="h2 !text-[1.55rem] text-[#031b36] mb-1">{title}</h2>
        {note ? <p className="note mb-3">{note}</p> : null}
        {children}
      </div>
    </section>
  );
}

function FeatureGrid({
  items, ctas,
}: { items: [string, string][], ctas?: [string, string][] }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {items.map(([h, p], i) => (
        <div key={i} className="card card-pad">
          <h3 className="font-semibold">{h}</h3>
          <p className="small">{p}</p>
          {ctas?.[i] ? (
            <Link href={ctas[i][1]} className="btn mt-3">{ctas[i][0]}</Link>
          ) : null}
        </div>
      ))}
    </div>
  );
}
