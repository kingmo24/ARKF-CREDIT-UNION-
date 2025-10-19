/* ========== ARKF UI · shared script ========== */

/** Storage keys */
const ARKF_THEME_KEY = 'arkf_theme';
const ARKF_TOKEN_KEY = 'arkf_token';
const ARKF_PROFILE_KEY = 'arkf_profile';

/** Shorthands */
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => Array.from(r.querySelectorAll(s));

/** Theme init + toggle */
export function initThemeToggle(btnId='themeToggle'){
  const root = document.documentElement;
  const saved = localStorage.getItem(ARKF_THEME_KEY) || 'light';
  root.setAttribute('data-theme', saved);
  const btn = document.getElementById(btnId);
  if(btn){
    btn.addEventListener('click', ()=>{
      const next = root.getAttribute('data-theme')==='dark' ? 'light':'dark';
      root.setAttribute('data-theme', next);
      localStorage.setItem(ARKF_THEME_KEY, next);
      window.dispatchEvent(new CustomEvent('arkf:themechange', { detail: next }));
    });
  }
}

/** Header helpers */
export function setToday(id='today', opts={ locale:'en-CA' }){
  const el = document.getElementById(id);
  if(el) el.textContent = new Date().toLocaleDateString(opts.locale,{weekday:'long',year:'numeric',month:'long',day:'numeric'});
}
export function setMemberName(id='memberName'){
  const el = document.getElementById(id);
  try{
    const prof = JSON.parse(localStorage.getItem(ARKF_PROFILE_KEY)||'{}');
    if(el && prof?.name) el.textContent = String(prof.name).toUpperCase();
  }catch{}
}

/** Auth + API */
export function authHeaders(){
  const token = localStorage.getItem(ARKF_TOKEN_KEY);
  return token ? { 'Content-Type':'application/json', Authorization:`Bearer ${token}` } : { 'Content-Type':'application/json' };
}
export async function getJSON(url){
  const token = localStorage.getItem(ARKF_TOKEN_KEY);
  const headers = token ? { Authorization:'Bearer '+token } : {};
  const res = await fetch(url, { headers });
  if(!res.ok) throw new Error('HTTP '+res.status);
  return res.json();
}
export async function postJSON(url, body){
  const res = await fetch(url, { method:'POST', headers: authHeaders(), body: JSON.stringify(body) });
  if(!res.ok) throw new Error('HTTP '+res.status);
  return res.json().catch(()=> ({}));
}

/** Money + parsing */
export const fmt = (n, ccy='CAD', locale='en-CA') => Number(n||0).toLocaleString(locale,{style:'currency',currency:ccy});
export const parseAmt = v => Math.max(0, Number(String(v??'').replace(/[^0-9.]/g,'')) || 0);

/** Icons for transaction description */
export function iconFor(desc='', meta=''){
  const d = desc.toLowerCase();
  if(/visa|card|payment/i.test(d)||/credit card/i.test(meta)) return '💳';
  if(d.includes('uber')||/ride/.test(d)) return '🚕';
  if(d.includes('transfer')) return '💱';
  if(d.includes('gas')) return '⛽';
  if(d.includes('gic')||d.includes('interest')||/dividend|fund|tfsa|rrsp/.test(d)) return '📈';
  if(d.includes('grocery')||d.includes('metro')||d.includes('food')||d.includes('wendy')) return '🛒';
  if(d.includes('apple')||d.includes('roku')||d.includes('netflix')||d.includes('spotify')) return '📺';
  if(/fee/.test(d)) return '🏦';
  return '🏷️';
}

/** Simple line+area chart (for spending trend / sparkline) */
export function drawLineArea(canvasId, series){
  const c = document.getElementById(canvasId);
  if(!c) return;
  const ctx = c.getContext('2d');
  const w = c.width, h = c.height, pad = 16;
  const max = Math.max(1, ...series);
  ctx.clearRect(0,0,w,h);
  const brand = getComputedStyle(document.documentElement).getPropertyValue('--brand').trim() || '#0B5FFF';
  ctx.beginPath();
  series.forEach((v,i)=>{
    const x = pad + (i*(w-2*pad)/(series.length-1));
    const y = h-pad - (v/max)*(h-2*pad);
    i?ctx.lineTo(x,y):ctx.moveTo(x,y);
  });
  ctx.lineWidth = 2; ctx.strokeStyle = brand; ctx.stroke();
  ctx.lineTo(w-pad,h-pad); ctx.lineTo(pad,h-pad); ctx.closePath();
  ctx.globalAlpha=.1; ctx.fillStyle=brand; ctx.fill(); ctx.globalAlpha=1;
}

/** Donut chart (for net-worth allocation) */
export function drawDonut(canvasId, parts){
  const c = document.getElementById(canvasId);
  if(!c) return;
  const ctx = c.getContext('2d');
  const w=c.width, h=c.height, r=Math.min(w,h)/2 - 12, cx=w/2, cy=h/2;
  ctx.clearRect(0,0,w,h);
  const fallback = getComputedStyle(document.documentElement).getPropertyValue('--brand').trim() || '#0B5FFF';
  const palette = [fallback,'#7fb8ff','#d0e4ff','#bed4ff','#a7c7ff'];
  const total = Math.max(1, parts.reduce((s,p)=>s+(p.value||0),0));
  let a0 = -Math.PI/2, i=0;
  parts.filter(p=>p.value>0).forEach(p=>{
    const ang = (p.value/total)*Math.PI*2;
    ctx.beginPath(); ctx.moveTo(cx,cy); ctx.arc(cx,cy,r,a0,a0+ang); ctx.closePath();
    ctx.globalAlpha = 0.9 - (i*0.1);
    ctx.fillStyle = p.color || palette[i%palette.length]; ctx.fill();
    a0 += ang; i++;
  });
  ctx.globalAlpha=1; ctx.globalCompositeOperation='destination-out';
  ctx.beginPath(); ctx.arc(cx,cy,r*0.6,0,Math.PI*2); ctx.fill();
  ctx.globalCompositeOperation='source-over';
}

/** Deep-linkable tabs (#p-transfer etc.) */
export function initTabs(ids){
  const select = (id)=>{
    $$('.tab').forEach(b=>b.setAttribute('aria-selected', b.id==='t-'+id ? 'true':'false'));
    $$('.pane').forEach(p=>p.classList.toggle('active', p.id==='p-'+id));
    if(history.pushState) history.replaceState(null,'','#p-'+id);
  };
  ids.forEach(id => $('#t-'+id)?.addEventListener('click', ()=>select(id)));
  const h = (location.hash||'').replace('#p-','');
  if(ids.includes(h)) select(h); else select(ids[0]);
  return { select };
}

/** Command palette (minimal) */
export function initCommandPalette(cmds){
  const cmd = document.createElement('div');
  cmd.className='cmd'; cmd.innerHTML = `
    <div class="cmd-inner" role="dialog" aria-modal="true">
      <div class="cmd-head"><input id="cmdQ" placeholder="Type a command…"/></div>
      <div class="cmd-list" id="cmdList"></div>
    </div>`;
  document.body.appendChild(cmd);
  const Q = ()=>document.getElementById('cmdQ');
  const L = ()=>document.getElementById('cmdList');
  const open = ()=>{ cmd.classList.add('show'); Q().value=''; Q().focus(); render(''); };
  const close= ()=> cmd.classList.remove('show');
  function render(q){
    const f = cmds.filter(c => c.k.includes((q||'').toLowerCase()));
    L().innerHTML = f.map(c=>`<div class="cmd-item">${c.k}</div>`).join('') || `<div class="cmd-item">No results</div>`;
    Array.from(L().children).forEach((el,i)=> el.onclick = ()=>{ f[i]?.run?.(); close(); });
  }
  document.addEventListener('keydown', (e)=>{
    if((e.metaKey||e.ctrlKey) && e.key.toLowerCase()==='k'){ e.preventDefault(); open(); }
    if(e.key==='Escape') close();
  });
  document.addEventListener('input', (e)=>{ if(e.target.id==='cmdQ') render(e.target.value||''); });
  cmd.addEventListener('click', (e)=>{ if(e.target===cmd) close(); });
  return { open, close };
}

/** Logout helper */
export function hookLogout(btnId='logoutBtn'){
  const b = document.getElementById(btnId);
  if(!b) return;
  b.addEventListener('click', ()=>{
    localStorage.removeItem(ARKF_TOKEN_KEY);
    localStorage.removeItem(ARKF_PROFILE_KEY);
    location.href = '/';
  });
}

/** Redraw charts on theme change (opt-in) */
export function onThemeChange(fn){ window.addEventListener('arkf:themechange', fn); }

/** Small helpers */
export const daysAgoISO = (n)=>{ const d=new Date(); d.setDate(d.getDate()-n); return d.toISOString().slice(0,10); };

/** Active nav state + quick links from dashboard */
export function activateNav(){
  const here = location.pathname.split('/').pop() || 'index.html';
  $$('.menu a').forEach(a=>{
    const href = (a.getAttribute('href')||'').split('?')[0];
    if(href === here) a.classList.add('active'); else a.classList.remove('active');
  });
}

/* UMD-ish */
if(typeof window!=='undefined'){
  Object.assign(window, {
    ARKF:{ initThemeToggle, setToday, setMemberName, authHeaders, getJSON, postJSON, fmt, parseAmt,
           iconFor, drawLineArea, drawDonut, initTabs, initCommandPalette, hookLogout, onThemeChange,
           daysAgoISO, activateNav }
  });
}
