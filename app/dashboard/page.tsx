// app/login/page.tsx
'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';

const API = 'https://arkf-backend-5bw2a4gdta-nn.a.run.app';

function Header() {
  return (
    <header className="bg-[var(--nav,#0b1f3a)] text-white border-b border-white/10">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-3">
        <div className="h-7 w-7 rounded-md bg-[var(--brand-600,#0B5FFF)] grid place-items-center font-bold">A</div>
        <div className="font-extrabold tracking-wide">ARKF CREDIT UNION</div>
        <div className="ml-auto">
          <Link href="/" className="px-3 py-1.5 rounded-md border border-white/25">Back to site</Link>
        </div>
      </div>
    </header>
  );
}

function Field({
  id, label, type = 'text', autoComplete, value, onChange, placeholder
}: {
  id: string; label: string; type?: string; autoComplete?: string;
  value: string; onChange: (v: string) => void; placeholder?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="font-semibold">{label}</label>
      <input
        id={id}
        type={type}
        autoComplete={autoComplete}
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        className="mt-1 w-full rounded-lg border border-[var(--edge,#203348)] bg-[#0b1d31] text-[var(--ink,#e7f0ff)] px-3 py-2 outline-none"
      />
    </div>
  );
}

export default function LoginPage() {
  const router = useRouter();
  const params = useSearchParams();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [okMsg, setOkMsg] = useState<string | null>(null);
  const [errMsg, setErrMsg] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const nextTarget = useMemo(() => {
    // priority: ?from=... > sessionStorage > /dashboard
    const fromQ = params?.get('from');
    if (fromQ) return fromQ;
    try {
      const s = sessionStorage.getItem('arkf_after_login');
      if (s) return s;
    } catch {}
    return '/dashboard';
  }, [params]);

  // If already signed in with a valid token, bounce to target once (no loop)
  useEffect(() => {
    const ok =
      typeof window !== 'undefined' &&
      typeof (window as any).arkfHasValidToken === 'function' &&
      (window as any).arkfHasValidToken();

    if (ok) {
      try { sessionStorage.removeItem('arkf_after_login'); } catch {}
      router.replace(nextTarget);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // run once

  async function doLogin(e: React.FormEvent) {
    e.preventDefault();
    setErrMsg(null);
    setOkMsg(null);

    if (!username || !password) {
      setErrMsg('Please enter your username and password.');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch(`${API}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      const json: any = await res.json().catch(() => ({}));
      if (!res.ok || !(json?.token || json?.accessToken || (json?.token && String(json.token).length > 10))) {
        throw new Error(json?.error || 'Login failed');
      }

      const token = json.token || json.accessToken;

      // Store token as a plain string when possible; otherwise, store the whole object
      if (typeof token === 'string') {
        localStorage.setItem('arkf_token', token);
      } else {
        localStorage.setItem('arkf_token', JSON.stringify(json));
      }

      if (json.profile) {
        localStorage.setItem('arkf_profile', JSON.stringify(json.profile));
      }

      setOkMsg('Signed in — redirecting…');
      // clear pointer and redirect
      try { sessionStorage.removeItem('arkf_after_login'); } catch {}
      setTimeout(() => router.replace(nextTarget), 400);
    } catch (err: any) {
      console.error(err);
      setErrMsg(err?.message || 'Could not sign in. Try again.');
    } finally {
      setIsSubmitting(false);
    }
  }

  function devSignIn() {
    const fake = { t: 'dev-' + Math.random().toString(36).slice(2), exp: Date.now() + 2 * 60 * 60 * 1000 }; // 2h
    localStorage.setItem('arkf_token', JSON.stringify(fake));
    localStorage.setItem('arkf_profile', JSON.stringify({ name: 'Demo User', id: 'DEV-001' }));
    setOkMsg('Signed in — redirecting…');
    try { sessionStorage.removeItem('arkf_after_login'); } catch {}
    setTimeout(() => router.replace(nextTarget), 250);
  }

  return (
    <div className="min-h-dvh grid grid-rows-[auto,1fr] bg-[var(--bg,#0f233a)] text-[var(--ink,#e7f0ff)]">
      <Header />

      <main className="grid place-items-center px-4 py-8">
        <div className="w-full max-w-3xl rounded-2xl overflow-hidden border border-[var(--edge,#203348)] bg-[var(--card,#0e2138)] shadow-xl">
          <div className="grid md:grid-cols-2">
            {/* Form pane */}
            <section className="p-6">
              <h1 className="text-xl font-semibold">Sign in to your account</h1>
              <p className="text-sm text-[var(--muted,#a6b8d2)]">Use your ARKF username and password.</p>

              {okMsg && (
                <div className="mt-3 rounded-lg border border-[var(--ok,#17B26A)] bg-emerald-500/10 text-emerald-100 px-3 py-2">
                  {okMsg}
                </div>
              )}
              {errMsg && (
                <div className="mt-3 rounded-lg border border-[var(--bad,#F97066)] bg-rose-500/10 text-rose-100 px-3 py-2">
                  {errMsg}
                </div>
              )}

              <form className="mt-4 grid gap-3" onSubmit={doLogin} noValidate>
                <Field
                  id="username"
                  label="Username"
                  autoComplete="username"
                  value={username}
                  onChange={setUsername}
                  placeholder="jane.doe"
                />
                <Field
                  id="password"
                  label="Password"
                  type="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={setPassword}
                  placeholder="••••••••"
                />

                <div className="flex items-center gap-2 mt-1">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-4 py-2 rounded-md font-bold text-white bg-[var(--brand-600,#0B5FFF)] disabled:opacity-60"
                  >
                    {isSubmitting ? 'Signing in…' : 'Sign in'}
                  </button>
                  <button
                    type="button"
                    onClick={devSignIn}
                    className="px-4 py-2 rounded-md font-bold border border-[var(--edge,#203348)]"
                  >
                    Dev sign-in
                  </button>
                </div>

                <p className="text-xs text-[var(--muted,#a6b8d2)] mt-2">
                  By signing in, you agree to our terms and privacy policy.
                </p>
              </form>
            </section>

            {/* Right: visual / quick facts */}
            <aside className="p-6 border-t md:border-t-0 md:border-l border-[var(--edge,#203348)]">
              <div className="rounded-xl aspect-[16/10] grid place-items-center font-extrabold tracking-[0.4em] text-white bg-gradient-to-r from-[#9ac7ff] via-[#3667e6] to-[#234aa8]">
                A R K F
              </div>
              <div className="mt-4">
                <h3 className="font-semibold mb-1">Why ARKF?</h3>
                <ul className="text-[var(--muted,#a6b8d2)] list-disc pl-5 space-y-1 text-sm">
                  <li>Member-owned, Canada-focused</li>
                  <li>Transparent disclosures &amp; APR</li>
                  <li>Human support</li>
                </ul>
              </div>
            </aside>
          </div>

          <div className="text-center text-sm text-[var(--muted,#a6b8d2)] border-t border-[var(--edge,#203348)] px-4 py-3">
            © {new Date().getFullYear()} ARKF Credit Union
          </div>
        </div>
      </main>
    </div>
  );
}
