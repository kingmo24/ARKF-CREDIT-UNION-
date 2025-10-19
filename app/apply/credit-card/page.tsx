import ApplyForm from "../_Form";
export default function ApplyCard(){
  return (
    <div className="card card-pad">
      <h1 className="h1 mb-2">Apply for a credit card</h1>
      <p className="sub mb-4">0.5% cash back, no annual fee.</p>
      <ApplyForm product="credit-card" />
    </div>
  );
}
