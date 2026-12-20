(() => {
  if(window.__tospecVault) return;
  window.__tospecVault = true;
  const URL_DOCK = chrome.runtime.getURL('dock.html');
  const ORIGIN = new URL(URL_DOCK).origin;
  const site = location.hostname;
  let state = { mode:'tab', y:0.42, w:360, count:0, hiddenSites:[] };
  let frame = null, ready = false;

  const host = document.createElement('tospec-vault');
  host.style.cssText = 'all:initial;position:fixed;inset:0 0 auto auto;width:0;height:0;z-index:2147483647;';
  const root = host.attachShadow({ mode:'closed' });
  root.innerHTML = `<style>
    :host{ all:initial; }
    *{ box-sizing:border-box; }
    .tab{ position:fixed; right:0; width:40px; height:58px; border:0; padding:0; margin:0; cursor:pointer;
      border-radius:14px 0 0 14px; background:#ffb84d; color:#1d1405; display:grid; place-items:center; align-content:center; gap:3px;
      box-shadow:0 8px 24px rgba(8,12,22,.35), inset 0 0 0 1px rgba(29,20,5,.12); transform:translateX(6px);
      transition:transform .18s ease, width .18s ease; font:800 11px/1 system-ui,-apple-system,"Segoe UI",sans-serif; touch-action:none; }
    .tab:hover,.tab:focus-visible{ transform:translateX(0); width:46px; }
    .tab:focus-visible{ outline:3px solid #eef2fa; outline-offset:2px; }
    .tab i{ width:14px; height:17px; border:2.5px solid currentColor; border-radius:3px; box-shadow:inset 0 -6px 0 -4px currentColor; }
    .tab b{ font-weight:800; letter-spacing:-.02em; }
    .tab.drag{ cursor:grabbing; transition:none; }
    .x{ position:fixed; right:48px; width:22px; height:22px; border-radius:50%; border:1px solid #34466a; background:#1b2740; color:#a3b0c8;
      display:none; place-items:center; cursor:pointer; padding:0; font:600 14px/1 system-ui,sans-serif; }
    .x:hover{ color:#eef2fa; }
    .wrap:hover .x, .x:focus-visible{ display:grid; }
    .panel{ position:fixed; top:10px; right:10px; bottom:10px; border-radius:18px; overflow:hidden; background:#131c2e;
      box-shadow:0 24px 70px rgba(6,10,20,.55), 0 0 0 1px #34466a; transform:translateX(calc(100% + 24px)); visibility:hidden;
      transition:transform .26s cubic-bezier(.2,.8,.2,1), visibility 0s linear .26s; }
    .panel.open{ transform:none; visibility:visible; transition:transform .26s cubic-bezier(.2,.8,.2,1); }
    .panel iframe{ width:100%; height:100%; border:0; display:block; background:#131c2e; color-scheme:dark; }
    .grip{ position:absolute; left:0; top:0; bottom:0; width:8px; cursor:ew-resize; z-index:2; }
    .grip::after{ content:''; position:absolute; left:2px; top:50%; height:44px; margin-top:-22px; width:3px; border-radius:3px; background:#34466a; opacity:0; transition:opacity .15s; }
    .grip:hover::after,.grip.on::after{ opacity:1; background:#ffb84d; }
    .shield{ position:fixed; inset:0; cursor:ew-resize; display:none; }
    .shield.on{ display:block; }
    @media (prefers-reduced-motion:reduce){ .tab,.panel,.panel.open{ transition:none; } }
  </style>
  <div class="wrap"><button class="tab" type="button" aria-label="Open ToSpec Vault" title="ToSpec Vault (Alt+Shift+V)"><i></i><b></b></button>
  <button class="x" type="button" aria-label="Hide Vault on this site" title="Hide on this site">×</button></div>
  <div class="panel" role="complementary" aria-label="ToSpec Vault"><div class="grip" aria-hidden="true"></div></div>
  <div class="shield"></div>`;
  const tab = root.querySelector('.tab'), x = root.querySelector('.x'), panel = root.querySelector('.panel'), grip = root.querySelector('.grip'), shield = root.querySelector('.shield');

  const clampY = y => Math.min(Math.max(y, 0.04), 0.9);
  function paint(){
    const hidden = state.hiddenSites.includes(site);
    const open = state.mode === 'open';
    const top = Math.round(clampY(state.y) * innerHeight);
    tab.style.top = top + 'px';
    x.style.top = (top + 18) + 'px';
    tab.hidden = x.hidden = open || hidden;
    tab.style.display = tab.hidden ? 'none' : '';
    x.style.display = x.hidden ? 'none' : '';
    tab.querySelector('b').textContent = state.count ? String(state.count) : '';
    panel.style.width = Math.min(state.w, innerWidth - 20) + 'px';
    if(open && !frame){
      frame = document.createElement('iframe');
      frame.src = URL_DOCK;
      frame.allow = 'clipboard-write';
      frame.title = 'ToSpec Vault';
      panel.append(frame);
    }
    if(!host.isConnected && (open || !hidden)) document.documentElement.append(host);
    panel.classList.toggle('open', open);
    if(open && ready) frame.contentWindow.postMessage({ vault:'shown' }, ORIGIN);
  }
  const save = patch => { Object.assign(state, patch); chrome.storage.local.set({ dock:{ mode:state.mode, y:state.y, w:state.w, hiddenSites:state.hiddenSites } }); paint(); };
  const setMode = mode => {
    const wasOpen = state.mode === 'open';
    save({ mode, hiddenSites:mode === 'open' ? state.hiddenSites.filter(s => s !== site) : state.hiddenSites });
    if(wasOpen && mode !== 'open') tab.focus({ preventScroll:true });
  };

  let drag = null;
  tab.addEventListener('pointerdown', e => { drag = { y0:e.clientY, top:tab.offsetTop, moved:false }; tab.setPointerCapture(e.pointerId); });
  tab.addEventListener('pointermove', e => {
    if(!drag) return;
    const dy = e.clientY - drag.y0;
    if(Math.abs(dy) > 4){ drag.moved = true; tab.classList.add('drag'); }
    if(drag.moved){ state.y = clampY((drag.top + dy) / innerHeight); paint(); }
  });
  tab.addEventListener('pointerup', () => {
    const moved = drag?.moved; drag = null; tab.classList.remove('drag');
    if(moved) save({});
    else setMode('open');
  });
  tab.addEventListener('keydown', e => {
    if(e.key === 'ArrowUp' || e.key === 'ArrowDown'){ e.preventDefault(); save({ y:clampY(state.y + (e.key === 'ArrowUp' ? -0.05 : 0.05)) }); }
  });
  x.addEventListener('click', () => save({ hiddenSites:[...new Set([...state.hiddenSites, site])] }));

  let size = null;
  grip.addEventListener('pointerdown', e => { size = { x0:e.clientX, w0:panel.offsetWidth }; shield.classList.add('on'); grip.classList.add('on'); shield.setPointerCapture?.(e.pointerId); e.preventDefault(); });
  const sizing = e => { if(size){ state.w = Math.min(Math.max(size.w0 + size.x0 - e.clientX, 300), 560); paint(); } };
  const sized = () => { if(size){ size = null; shield.classList.remove('on'); grip.classList.remove('on'); save({}); } };
  shield.addEventListener('pointermove', sizing);
  shield.addEventListener('pointerup', sized);
  grip.addEventListener('pointermove', sizing);
  grip.addEventListener('pointerup', sized);

  addEventListener('message', e => {
    if(!frame || e.source !== frame.contentWindow || e.origin !== ORIGIN) return;
    const m = e.data || {};
    if(m.vault === 'ready'){ ready = true; if(state.mode === 'open') frame.contentWindow.postMessage({ vault:'shown' }, ORIGIN); }
    if(m.vault === 'collapse') setMode('tab');
    if(m.vault === 'hide') save({ mode:'tab', hiddenSites:[...new Set([...state.hiddenSites, site])] });
  });
  addEventListener('resize', paint);
  addEventListener('keydown', e => { if(e.key === 'Escape' && state.mode === 'open' && document.activeElement === host) setMode('tab'); }, true);

  const countOf = nodes => Array.isArray(nodes) ? nodes.filter(n => n.url).length : 0;
  chrome.storage.onChanged.addListener((ch, area) => {
    if(area !== 'local') return;
    if(ch.nodes){ state.count = countOf(ch.nodes.newValue); paint(); }
    if(ch.dock?.newValue){ const d = ch.dock.newValue; Object.assign(state, { y:d.y ?? state.y, w:d.w ?? state.w, hiddenSites:d.hiddenSites || [] }); paint(); }
  });
  chrome.runtime.onMessage.addListener(msg => {
    if(msg?.type !== 'dock') return;
    if(state.hiddenSites.includes(site)) state.hiddenSites = state.hiddenSites.filter(s => s !== site);
    setMode(state.mode === 'open' && msg.how === 'toggle' ? 'tab' : 'open');
  });

  chrome.storage.local.get(['dock', 'nodes']).then(({ dock, nodes }) => {
    if(dock) Object.assign(state, { y:dock.y ?? state.y, w:dock.w ?? state.w, hiddenSites:dock.hiddenSites || [] });
    state.count = countOf(nodes);
    paint();
  });
})();
