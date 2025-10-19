import ApplyForm from "../_Form";
export default function ApplyBank(){
  return (
    <div className="card card-pad">
      <h1 className="h1 mb-2">Open a bank account</h1>
      <p className="sub mb-4">Open Chequing, Savings or USD Chequing in minutes.</p>
      <ApplyForm product="bank-account" />
    </div>
  );
}
