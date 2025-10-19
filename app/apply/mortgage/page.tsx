import ApplyForm from "../_Form";
export default function ApplyMortgage(){
  return (
    <div className="card card-pad">
      <h1 className="h1 mb-2">Get pre-approved for a mortgage</h1>
      <p className="sub mb-4">Lock your rate and shop with confidence.</p>
      <ApplyForm product="mortgage-preapproval" />
    </div>
  );
}
