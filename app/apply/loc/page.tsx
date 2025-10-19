import ApplyForm from "../_Form";
export default function ApplyLOC(){
  return (
    <div className="card card-pad">
      <h1 className="h1 mb-2">Apply for a line of credit</h1>
      <p className="sub mb-4">Flexible access to funds with competitive rates.</p>
      <ApplyForm product="line-of-credit" />
    </div>
  );
}
