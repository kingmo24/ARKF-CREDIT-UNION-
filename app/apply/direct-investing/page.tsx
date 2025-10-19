import ApplyForm from "../_Form";
export default function ApplyDI(){
  return (
    <div className="card card-pad">
      <h1 className="h1 mb-2">Explore Direct Investing</h1>
      <p className="sub mb-4">Self-directed trading with low commissions.</p>
      <ApplyForm product="direct-investing" />
    </div>
  );
}
