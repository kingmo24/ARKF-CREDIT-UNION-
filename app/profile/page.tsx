export default function Profile(){
  return (
    <div className="space-y-6">
      <div className="card card-pad">
        <h1 className="h1">Profile & Account Settings</h1>
        <p className="sub">Manage your profile, security and preferences.</p>
      </div>
      <div className="card card-pad">
        <div className="grid sm:grid-cols-2 gap-3 text-sm">
          <div>
            <div className="text-slate-600 mb-1">Display Name</div>
            <input className="w-full px-3 py-2 rounded-lg border" defaultValue="MR. MOHAMMED ABDUL RAQUIB FAROOQUI" />
          </div>
          <div>
            <div className="text-slate-600 mb-1">Email</div>
            <input className="w-full px-3 py-2 rounded-lg border" defaultValue="m.farooqui@example.com" />
          </div>
        </div>
        <button className="btn mt-3">Save</button>
      </div>
    </div>
  );
}
