export default function Offers(){
  return (
    <div className="space-y-6">
      <div className="card card-pad">
        <h1 className="h1">Offers For You</h1>
        <p className="sub">Personalized promotions and product recommendations.</p>
      </div>
      <div className="card card-pad">
        <div className="font-semibold">2.25% Bonus Interest for 3 Months</div>
        <p className="text-sm text-slate-600 mt-1">Open your first ARKF TFSA or RRSP online.</p>
        <a className="btn mt-3 inline-flex" href="/apply/gics">View Special Offer</a>
      </div>
    </div>
  );
}
