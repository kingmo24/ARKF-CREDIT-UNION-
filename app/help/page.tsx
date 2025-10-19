export default function Help(){
  return (
    <div className="space-y-6">
      <div className="card card-pad">
        <h1 className="h1">Help Centre</h1>
        <p className="sub">Find answers, limits, fees and troubleshooting.</p>
      </div>
      <div className="card card-pad">
        <ul className="list-disc pl-5 text-sm space-y-2">
          <li>Daily Transaction Limits</li>
          <li>Link Accounts</li>
          <li>View Your Credit Score (external)</li>
          <li>Make or Change an Appointment</li>
          <li>CDIC Deposit Protection</li>
        </ul>
      </div>
    </div>
  );
}
