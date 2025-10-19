// public/auth-guard.js
// v3.1 — strict token validator + redirect throttle for static/protected pages
(function () {
  const LOGIN = '/login';          // Next.js route for the login page
  const THROTTLE_MS = 1200;        // prevent rapid redirect loops

  // ---- helpers ----
  const now = () => Date.now();

  function throttleRedirect(to) {
    try {
      const k = 'arkf_redirect_ts';
      const last = Number(sessionStorage.getItem(k) || 0);
      if (now() - last < THROTTLE_MS) return false; // skip frequent redirects
      sessionStorage.setItem(k, String(now()));
      location.replace(to);
      return true;
    } catch {
      location.replace(to);
      return true;
    }
  }

  function normalizeName(pathname) {
    const name = (pathname.split('/').pop() || '').toLowerCase();
    return name || 'index'; // treat root as "index"
  }

  // ---- strict token parsing/validation ----
  function readRaw() {
    try {
      const raw = localStorage.getItem('arkf_token');
      return raw || null;
    } catch {
      return null;
    }
  }

  function parseToken(raw) {
    // returns { kind, token, exp } OR null
    if (!raw) return null;

    // string token
    if (!raw.trim().startsWith('{')) {
      const t = raw.replace(/^"|"$/g, ''); // handle accidental quoted string
      return { kind: 'string', token: t, exp: null };
    }

    // object token
    try {
      const obj = JSON.parse(raw);

      // dev token { t, exp }
      if (typeof obj.t === 'string') {
        return { kind: 'dev', token: obj.t, exp: typeof obj.exp === 'number' ? obj.exp : null };
      }

      // bearer container { token, exp? }
      if (typeof obj.token === 'string') {
        return { kind: 'bearer', token: obj.token, exp: typeof obj.exp === 'number' ? obj.exp : null };
      }

      // some APIs return { accessToken, expiresAt }
      if (typeof obj.accessToken === 'string') {
        const exp = typeof obj.expiresAt === 'number' ? obj.expiresAt : null;
        return { kind: 'bearer', token: obj.accessToken, exp };
      }

      // unknown shape — treat as INVALID
      return null;
    } catch {
      return null;
    }
  }

  function isValidToken(parsed) {
    if (!parsed || !parsed.token) return false;

    // JWTs are long; a safe minimum:
    const longEnough = typeof parsed.token === 'string' && parsed.token.length >= 24;

    // dev tokens: allow any non-empty-ish token, but MUST honor exp if present
    const devOK = parsed.kind === 'dev' && parsed.token.length >= 6;

    // expiry check (when present)
    const notExpired = typeof parsed.exp === 'number' ? now() < parsed.exp : true;

    if (parsed.kind === 'dev') return devOK && notExpired;
    // for string/bearer kinds, require "long enough" + not expired
    return longEnough && notExpired;
  }

  function hasValidToken() {
    const raw = readRaw();
    const parsed = parseToken(raw);
    return isValidToken(parsed);
  }

  // Expose validator for React/Next pages (login uses this)
  try { window.arkfHasValidToken = hasValidToken; } catch {}

  // ---- client-side guard for static/protected pages ----
  const here = normalizeName(location.pathname);
  // Public routes (adjust as needed)
  const PUBLIC_ROUTES = new Set(['', 'index', 'login', 'login.html']);

  if (PUBLIC_ROUTES.has(here)) {
    // do nothing on public pages
    return;
  }

  if (!hasValidToken()) {
    try { sessionStorage.setItem('arkf_after_login', location.href); } catch {}
    const atLogin = /\/login\b/i.test(location.pathname);
    if (!atLogin) throttleRedirect(`${LOGIN}?from=${encodeURIComponent(location.pathname)}`);
    return;
  }

  // If we arrive with a valid token after login, clear the remembered path
  if (/\/dashboard\b/i.test(location.pathname) && sessionStorage.getItem('arkf_after_login')) {
    try { sessionStorage.removeItem('arkf_after_login'); } catch {}
  }
})();
