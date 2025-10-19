// transfers-shim.js
(function(){
  const CSS = {
    drawer: 'drawer', overlay: 'overlay',
    ghost: 'ghost-sm', btn: 'btn',
  };

  function ensureMarkup(){
    if(document.getElementById('xferDrawer')) return;
    const div = document.createElement('div');
    div.innerHTML = `
      <div id="xferDrawer" class="${CSS.drawer}" aria-hidden="true" style="position:fixed;inset:0 0 0 auto;width:420px;max-width:95vw;background:var(--card);color:inherit;z-index:1200;border-left:1px solid var(--edge);transform:translateX(100%);transition:transform .28s ease;box-shadow:-6px 0 24px rgba(0,0,0,.35)">
        <div class="drawer-head" style="display:flex;align-items:center;justify-content:space-between;padding:14px 16px;border-bottom:1px solid var(--edge)">
          <strong>Transfer Funds</strong>
          <button class="${CSS.ghost}" id="xferClose">Close</button>
        </div>
        <div class="drawer-body" style="padding:16px;display:grid;gap:12px;max-height:calc(100dvh - 56px);overflow:auto">
          <label>From<select id="xferFrom"></select></label>
          <label>To<select id="xferTo"></select></label>
          <label>Amount (CAD)<input id="xferAmt" type="number" min="0" step="0.01" placeholder="0.00"/></label>
          <label>Memos (optional)<input id="xferMemo" placeholder="e.g., Rent"/></label>
          <button class="${CSS.btn}" id="xferSubmit">Submit Transfer</button>
          <div id="xferOut" class="sub"></div>
        </div>
      </div>
      <div id="xferOverlay" class="${CSS.overlay}" style="position:fixed;inset:0;background:rgba(0,0,0,.45);backdrop-filter:blur(2px);z-index:1100;opacity:0;pointer-events:none;transition:opacity .25s"></div>
    `;
    document.body.appendChild(div);
  }

  function money(n){ return Number(n||0).toLocaleString('en-CA',{style:'currency',currency:'CAD'}) }

  function mount(opts){
    ensureMarkup();
    const d = document.getElementById('xferDrawer');
    const o = document.getElementById('xferOverlay');
    const from = document.getElementById('xferFrom');
    const to = document.getElementById('xferTo');
    const amt = document.getElementById('xferAmt');
    const memo = document.getElementById('xferMemo');
    const out = document.getElementById('xferOut');
    const closeBtn = document.getElementById('xferClose');

    function open(){ d.style.transform='translateX(0)'; o.style.opacity='1'; o.style.pointerEvents='auto'; d.setAttribute('aria-hidden','false'); }
    function close(){ d.style.transform='translateX(100%)'; o.style.opacity='0'; o.style.pointerEvents='none'; d.setAttribute('aria-hidden','true'); out.textContent=''; amt.value=''; memo.value=''; }
    closeBtn?.addEventListener('click', close); o?.addEventListener('click', close);

    async function loadAccounts(){
      const list = await (opts.accountsProvider?.() ?? Promise.resolve([]));
      const safe = (list||[]).map(a => ({ id:a.id||a.accountId||a.number||a.name, name:a.name||a.type||'Account', type:a.type||'', balance: Number(a.balance||0) }));
      const options = safe.map(a => `<option value="${a.id}">${a.name} · ${a.type} (${money(a.balance)})</option>`).join('');
      from.innerHTML = options;
      to.innerHTML = options;
      if(safe.length>1) to.selectedIndex = 1;
      return safe;
    }

    let cached = [];
    loadAccounts().then(a => cached=a);

    async function submit(){
      const f = from.value, t = to.value, v = Number(amt.value||0);
      if(!f||!t||f===t) return out.textContent='Choose two different accounts.';
      if(!(v>0)) return out.textContent='Enter a positive amount.';
      const A = cached.find(x=>x.id===f), B = cached.find(x=>x.id===t);
      if(!A||!B) return out.textContent='Accounts unavailable.';
      if(A.balance < v) return out.textContent='Insufficient funds in source account.';

      // demo or backend
      try{
        if(opts.endpoint){
          const res = await fetch(opts.endpoint, {
            method:'POST',
            headers: opts.headers || {'Content-Type':'application/json'},
            body: JSON.stringify({ from:f, to:t, amount:v, memo:memo.value||'' })
          });
          if(!res.ok) throw new Error('Transfer failed');
          const json = await res.json().catch(()=> ({}));
          out.textContent = `Success · Ref ${json.ref||'XFR-'+Math.random().toString(36).slice(2,8).toUpperCase()}`;
        } else {
          // local demo mutation
          A.balance -= v; B.balance += v;
          out.textContent = `Success · ${money(v)} moved · Ref XFR-${Math.random().toString(36).slice(2,8).toUpperCase()}`;
        }
        opts.onSuccess?.({ ref: 'XFR-'+Date.now() });
      }catch(e){
        console.error(e);
        out.textContent = 'Transfer failed. Try again.';
      }
    }

    document.getElementById('xferSubmit').addEventListener('click', submit);

    // expose open/close
    window.arkfOpenTransfer = function(){ open(); loadAccounts(); };
    window.arkfCloseTransfer = close;
  }

  // public bootstrap
  window.arkfTransfersBootstrap = function(opts){ mount(opts||{}); return true; };
})();
