"use client";
import { useRouter } from "next/navigation";

export default function LoginPage(){
  const router = useRouter();
  function onSubmit(e: React.FormEvent<HTMLFormElement>){
    e.preventDefault();
    router.push("/dashboard");
  }
  return (
    <main className="container-max py-10">
      <form onSubmit={onSubmit} className="max-w-sm mx-auto rounded-2xl border p-6 bg-white shadow-sm" style={{borderColor:"#e7ecf2"}}>
        <h1 className="text-xl font-semibold mb-3">Client Login</h1>
        <label className="block text-sm mb-1">Email</label>
        <input className="w-full rounded-lg border px-3 py-2 mb-3" style={{borderColor:"#e7ecf2"}} type="email" required />
        <label className="block text-sm mb-1">Password</label>
        <input className="w-full rounded-lg border px-3 py-2 mb-4" style={{borderColor:"#e7ecf2"}} type="password" required />
        <button className="rounded-lg bg-[#0B5FFF] px-4 py-2 text-white font-semibold shadow w-full">Sign In</button>
      </form>
    </main>
  );
}
