export default function DirectInvesting(){
  return (
    <div className="space-y-6">
      <div className="card card-pad">
        <h1 className="h1">ARKF Direct Investing</h1>
        <p className="sub">Self-directed trading with real-time quotes and low commissions.</p>
      </div>
      <div id="buy" className="card card-pad">
        <div className="font-semibold">Practice Account</div>
        <p className="text-sm text-slate-600 mt-1">Discover online investing with a paper-trading account.</p>
        <a className="btn mt-3 inline-flex" href="/apply/direct-investing">Open an Account</a>
      </div>
    </div>
  );
}
