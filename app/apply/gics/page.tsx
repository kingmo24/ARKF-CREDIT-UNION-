import ApplyForm from "../_Form";
export default function ApplyGICs(){
  return (
    <div className="card card-pad">
      <h1 className="h1 mb-2">Invest in GICs & Savings</h1>
      <p className="sub mb-4">CDIC-eligible deposits, terms from 1–5 years.</p>
      <ApplyForm product="gics" />
    </div>
  );
}
