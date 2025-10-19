#!/usr/bin/env bash
set -euo pipefail

cd public

echo "✓ Working in: $(pwd)"

# --- helper to make a simple app shell page quickly -------------------------
mkpage () {
  # $1 = filename, $2 = Page Title (and H1), $3 = emoji
  cat > "$1" <<HTML
<!DOCTYPE html>
<html lang="en" data-theme="light">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>ARKF Credit Union | $2</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;800&display=swap" rel="stylesheet">
  <meta name="theme-color" content="#0B5FFF" />
  <link rel="stylesheet" href="app.css">
</head>
<body>
  <aside class="sidebar" id="sidebar">
    <div class="brand">
      <div style="width:28px;height:28px;border-radius:6px;background:#0B5FFF;display:grid;place-items:center;color:#fff;font-weight:800">A</div>
      <span>ARKF Credit Union</span>
    </div>
    <nav class="menu" id="sideNav" aria-label="Primary">
      <a href="transactions.html" data-key="spending">💳 Spending</a>
      <a href="dashboard.html"    data-key="overview">📊 Overview</a>
      <a href="analytics.html"    data-key="analytics">📈 Analytics</a>
      <a href="statements.html"   data-key="statements">📄 Statements</a>
      <a href="business.html"     data-key="business">🏢 Business</a>
      <a href="insurance.html"    data-key="insurance">🛡 Insurance</a>
      <a href="credit-score.html" data-key="credit">📊 Credit Score</a>
      <a href="settings.html"     data-key="settings">⚙ Settings</a>
      <a href="tools.html"        data-key="tools">🧮 Tools</a>
    </nav>
  </aside>

  <header>
    <div class="row">
      <button class="toggle" id="themeToggle">🌓</button>
      <span class="pill" id="todayChip">—</span>
    </div>
    <div class="row">
      <a class="ghost" href="dashboard.html">Dashboard</a>
      <a class="ghost" href="move-money.html">Move Money</a>
      <button class="ghost" id="logoutBtn">Sign out</button>
    </div>
  </header>

  <main style="margin-left:240px;padding:24px">
    <div class="card">
      <div class="card-body">
        <h3>$3 $2</h3>
        <p class="sub">This is a stub. Fill in content as needed — the layout, theme toggle, and auth guard are wired.</p>
        <div class="row" style="gap:8px;margin-top:8px">
          <a class="ghost" href="dashboard.html">← Back to Overview</a>
        </div>
      </div>
    </div>
  </main>

  <script src="auth-guard.js"></script>
  <script>
    const root=document.documentElement;
    root.setAttribute('data-theme', localStorage.getItem('arkf_theme')||'light');
    const \$=(s,r=document)=>r.querySelector(s);
    \$('#themeToggle').onclick=()=>{const t=root.getAttribute('data-theme')==='dark'?'light':'dark';root.setAttribute('data-theme',t);localStorage.setItem('arkf_theme',t);};
    \$('#todayChip').textContent=new Date().toLocaleDateString('en-CA',{weekday:'long',year:'numeric',month:'long',day:'numeric'});
    document.getElementById('logoutBtn').onclick=()=>{localStorage.removeItem('arkf_token');localStorage.removeItem('arkf_profile');location.href='/'};
    (function markActiveSidebar(){
      const nav=document.getElementById('sideNav'); if(!nav) return;
      const file=(location.pathname.split('/').pop()||'dashboard.html').toLowerCase();
      const map={
        'transactions.html':'spending','dashboard.html':'overview','analytics.html':'analytics',
        'statements.html':'statements','business.html':'business','insurance.html':'insurance',
        'credit-score.html':'credit','settings.html':'settings','tools.html':'tools',
        'index.html':'overview','':'overview'
      };
      const key=map[file]||map['index.html'];
      nav.querySelectorAll('a').forEach(a=>{const is=a.dataset.key===key; a.classList.toggle('active',is); if(is) a.setAttribute('aria-current','page'); else a.removeAttribute('aria-current');});
    })();
  </script>
</body>
</html>
HTML
  echo "• wrote $1"
}

# --- Core user/account ops pages -------------------------------------------
mkpage profile.html           "Profile"           "👤"
mkpage security.html          "Security"          "🔐"
mkpage notifications.html     "Notifications"     "🔔"
mkpage beneficiaries.html     "Beneficiaries"     "👥"
mkpage scheduled.html         "Scheduled Payments" "🗓"
mkpage messages.html          "Secure Messages"   "✉️"
mkpage disputes.html          "Disputes"          "🚩"
mkpage documents.html         "Documents"         "📁"
mkpage rates-fees.html        "Rates & Fees"      "💱"
mkpage branches.html          "Branches & ATMs"   "📍"

# --- Applications / workflows ----------------------------------------------
mkpage apply-account.html     "Open an Account"   "🆕"
mkpage apply-loan.html        "Loan Application"  "📝"
mkpage mortgage-preapproval.html "Mortgage Pre-approval" "🏠"
mkpage referrals.html         "Referrals"         "🎁"

# --- Data / compliance ------------------------------------------------------
mkpage tax-forms.html         "Tax Forms"         "📄"
mkpage export.html            "Data Export"       "⬇️"

# --- Public / marketing -----------------------------------------------------
mkpage about.html             "About ARKF"        "ℹ️"
mkpage faq.html               "FAQ"               "❓"
mkpage accessibility.html     "Accessibility"     "♿"
mkpage privacy.html           "Privacy Policy"    "🛡"
mkpage terms.html             "Terms of Service"  "📜"

# --- System pages -----------------------------------------------------------
cat > 404.html <<'HTML'
<!doctype html><html lang="en" data-theme="light">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>404 — ARKF</title><link rel="stylesheet" href="app.css"></head>
<body>
  <main style="max-width:720px;margin:12vh auto;padding:24px">
    <div class="card"><div class="card-body" style="text-align:center">
      <h1>We couldn’t find that page</h1>
      <p class="sub">The link may be broken or moved.</p>
      <div style="margin-top:12px">
        <a class="ghost" href="dashboard.html">Go to Dashboard</a>
        <a class="ghost" href="transactions.html" style="margin-left:8px">View Spending</a>
      </div>
    </div></div>
  </main>
</body></html>
HTML
echo "• wrote 404.html"

cat > 500.html <<'HTML'
<!doctype html><html lang="en" data-theme="light">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Error — ARKF</title><link rel="stylesheet" href="app.css"></head>
<body>
  <main style="max-width:720px;margin:12vh auto;padding:24px">
    <div class="card"><div class="card-body" style="text-align:center">
      <h1>Something went wrong</h1>
      <p class="sub">Please try again. If the issue persists, contact support.</p>
      <div style="margin-top:12px"><a class="ghost" href="dashboard.html">Back to Dashboard</a></div>
    </div></div>
  </main>
</body></html>
HTML
echo "• wrote 500.html"

cat > maintenance.html <<'HTML'
<!doctype html><html lang="en" data-theme="light">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Maintenance — ARKF</title><link rel="stylesheet" href="app.css"></head>
<body>
  <main style="max-width:720px;margin:12vh auto;padding:24px">
    <div class="card"><div class="card-body" style="text-align:center">
      <h1>We’ll be back shortly</h1>
      <p class="sub">ARKF is undergoing scheduled maintenance.</p>
    </div></div>
  </main>
</body></html>
HTML
echo "• wrote maintenance.html"

# --- PWA / robots / sitemap -------------------------------------------------
cat > manifest.webmanifest <<'JSON'
{
  "name": "ARKF Credit Union",
  "short_name": "ARKF",
  "start_url": "/dashboard.html",
  "display": "standalone",
  "background_color": "#0B5FFF",
  "theme_color": "#0B5FFF",
  "icons": [
    { "src": "/icon-192.png", "sizes": "192x192", "type": "image/png" },
    { "src": "/icon-512.png", "sizes": "512x512", "type": "image/png" }
  ]
}
JSON
echo "• wrote manifest.webmanifest"

cat > service-worker.js <<'JS'
self.addEventListener('install', e => {
  e.waitUntil(caches.open('arkf-shell-v1').then(c=>c.addAll([
    '/app.css','/dashboard.html','/transactions.html','/auth-guard.js'
  ])));
});
self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).catch(()=>caches.match('/dashboard.html'))));
});
JS
echo "• wrote service-worker.js"

cat > robots.txt <<'TXT'
User-agent: *
Allow: /
Sitemap: /sitemap.xml
TXT
echo "• wrote robots.txt"

# Build simple sitemap with your existing + new pages
cat > sitemap.xml <<'XML'
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <!-- Public entry points -->
  <url><loc>/index.html</loc></url>
  <url><loc>/login.html</loc></url>
  <url><loc>/member.html</loc></url>

  <!-- App pages -->
  <url><loc>/dashboard.html</loc></url>
  <url><loc>/transactions.html</loc></url>
  <url><loc>/analytics.html</loc></url>
  <url><loc>/statements.html</loc></url>
  <url><loc>/business.html</loc></url>
  <url><loc>/insurance.html</loc></url>
  <url><loc>/credit-score.html</loc></url>
  <url><loc>/cards.html</loc></url>
  <url><loc>/investing.html</loc></url>
  <url><loc>/move-money.html</loc></url>
  <url><loc>/budgets.html</loc></url>
  <url><loc>/tools.html</loc></url>
  <url><loc>/settings.html</loc></url>

  <!-- New pages -->
  <url><loc>/profile.html</loc></url>
  <url><loc>/security.html</loc></url>
  <url><loc>/notifications.html</loc></url>
  <url><loc>/beneficiaries.html</loc></url>
  <url><loc>/scheduled.html</loc></url>
  <url><loc>/messages.html</loc></url>
  <url><loc>/disputes.html</loc></url>
  <url><loc>/documents.html</loc></url>
  <url><loc>/rates-fees.html</loc></url>
  <url><loc>/branches.html</loc></url>
  <url><loc>/apply-account.html</loc></url>
  <url><loc>/apply-loan.html</loc></url>
  <url><loc>/mortgage-preapproval.html</loc></url>
  <url><loc>/referrals.html</loc></url>
  <url><loc>/tax-forms.html</loc></url>
  <url><loc>/export.html</loc></url>

  <!-- Public policy pages -->
  <url><loc>/about.html</loc></url>
  <url><loc>/faq.html</loc></url>
  <url><loc>/accessibility.html</loc></url>
  <url><loc>/privacy.html</loc></url>
  <url><loc>/terms.html</loc></url>
</urlset>
XML
echo "• wrote sitemap.xml"

echo "✅ All pages + PWA/SEO files generated."
