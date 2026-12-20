(() => {
  if(window.__tospecVault){ window.__tospecVault.scan(); return; }
  const R = globalThis.ToSpecRules;
  const DRAG = 'application/x-tospec-vault';
  const TOKEN = 'tospec-vault:';
  const DIGILOCKER = 'https://www.digilocker.gov.in/';
  const hi = (document.documentElement.lang || navigator.language || '').startsWith('hi');
  const T = hi
    ? { attach:'Vault से जोड़ें', digi:'DigiLocker इस्तेमाल करें', digiTip:'आपकी सुरक्षा के लिए ToSpec Vault आधार नहीं रखता। फॉर्म माँगे तो DigiLocker इस्तेमाल करें।', added:'जुड़ गई ✓' }
    : { attach:'Attach from Vault', digi:'Use DigiLocker', digiTip:'For your safety, ToSpec Vault doesn\'t store Aadhaar. Use DigiLocker when a form asks for it.', added:'Attached ✓' };
  const fields = new Map();
  const known = new WeakMap();
  let count = 0, timer = 0;

  function inputs(root){
    const out = [...root.querySelectorAll('input[type=file]')];
    root.querySelectorAll('*').forEach(el => { if(el.shadowRoot) out.push(...inputs(el.shadowRoot)); });
    return out;
  }
  const visible = el => !!(el.offsetWidth || el.offsetHeight || el.getClientRects().length) && getComputedStyle(el).visibility !== 'hidden' && +getComputedStyle(el).opacity !== 0;

  function textNear(input){
    const bits = [];
    const add = v => { if(v) bits.push(String(v).trim()); };
    const doc = input.getRootNode();
    const byId = id => doc.getElementById ? doc.getElementById(id) : document.getElementById(id);
    if(input.id) doc.querySelectorAll?.(`label[for="${CSS.escape(input.id)}"]`).forEach(l => add(l.innerText));
    add(input.closest('label')?.innerText);
    add(input.getAttribute('aria-label'));
    ['aria-labelledby', 'aria-describedby'].forEach(a => (input.getAttribute(a) || '').split(/\s+/).forEach(id => id && add(byId(id)?.innerText)));
    add(input.title); add(input.placeholder);
    const own = bits.length;
    let el = input.parentElement, heading = null;
    for(let i = 0; el && i < 6; i++, el = el.parentElement){
      if(inputs(el).length > 1) break;
      if(!heading) heading = (el.querySelector(':scope > legend, :scope > h1, :scope > h2, :scope > h3, :scope > h4, :scope > h5, :scope > h6')?.innerText || '').trim() || null;
      const txt = (el.innerText || '').trim();
      if(txt) add(txt.slice(0, 600));
      if(txt.length > 300) break;
    }
    if(!bits.length){ add(input.name); add(input.id); }
    const text = [...new Set(bits.filter(Boolean))].join(' · ').slice(0, 1200);
    return { text, title:((own ? bits[0] : heading) || bits[0] || '').split('\n')[0].slice(0, 120) };
  }

  function anchor(input){
    let el = input;
    for(let i = 0; el && i < 6 && !visible(el); i++) el = el.parentElement;
    if(!el || el === document.body) el = input;
    return el.closest('label') || el;
  }

  function makeButton(field){
    const host = document.createElement('span');
    host.style.cssText = 'all:initial;display:inline-block;margin:6px 6px 6px 0;vertical-align:middle;';
    const shadow = host.attachShadow({ mode:'closed' });
    const css = `button,a{all:unset;box-sizing:border-box;font:600 14px/1.2 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;display:inline-flex;align-items:center;gap:6px;min-height:34px;padding:0 14px;border-radius:999px;cursor:pointer;background:#131c2e;color:#eef2fa;border:1.5px solid #ffb84d;box-shadow:0 2px 8px rgba(0,0,0,.18)}
      button:hover{background:#24334f}a{background:#fff4dc;color:#6a4100;border-color:#e8b75e}button:focus-visible,a:focus-visible{outline:3px solid #ffb84d;outline-offset:2px}
      p{all:unset;display:block;font:13px/1.4 system-ui,sans-serif;color:#6a4100;margin-top:4px;max-width:320px}
      i{all:unset;width:8px;height:10px;border:2px solid #ffb84d;border-radius:2px}`;
    if(field.limits.aadhaar){
      shadow.innerHTML = `<style>${css}</style><a href="${DIGILOCKER}" target="_blank" rel="noopener">🔒 ${T.digi}</a><p>${T.digiTip}</p>`;
    } else {
      shadow.innerHTML = `<style>${css}</style><button type="button"><i></i>${T.attach}</button>`;
      const b = shadow.querySelector('button');
      b.addEventListener('click', e => {
        e.preventDefault(); e.stopPropagation();
        if(!e.isTrusted) return;
        chrome.runtime.sendMessage({ type:'pick', fieldId:field.id }).catch(() => {});
      });
      field.say = text => { b.textContent = text; setTimeout(() => { b.innerHTML = '<i></i>' + T.attach; }, 2500); };
    }
    ['click', 'mousedown', 'pointerdown'].forEach(ev => host.addEventListener(ev, e => e.stopPropagation()));
    return host;
  }

  function scan(){
    const seen = new Set();
    for(const input of inputs(document)){
      let f = known.get(input);
      if(!f){
        f = { id:'f' + (++count), el:input };
        known.set(input, f);
        fields.set(f.id, f);
      }
      seen.add(f.id);
      const { text:label, title } = textNear(input);
      if(f.label !== label || !f.host?.isConnected){
        f.label = label;
        f.title = title;
        f.limits = R.parseLimits(label, input.accept);
        f.host?.remove();
        f.host = makeButton(f);
        anchor(input).after(f.host);
      }
    }
    for(const [id, f] of fields) if(!seen.has(id)){ f.host?.remove(); fields.delete(id); }
    report();
  }

  function report(){
    const list = [...fields.values()].map(f => ({ id:f.id, title:f.title, label:f.label.slice(0, 300), limits:f.limits, accept:f.el.accept || '', multiple:f.el.multiple }));
    chrome.runtime.sendMessage({ type:'fields', host:location.hostname, origin:location.origin, fields:list }).catch(() => {});
  }

  function attach(fieldId, file){
    const f = fields.get(fieldId);
    if(!f || !f.el.isConnected) return { ok:false, error:'gone' };
    const bin = atob(file.b64), bytes = new Uint8Array(bin.length);
    for(let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    const dt = new DataTransfer();
    if(f.el.multiple) [...(f.el.files || [])].forEach(x => dt.items.add(x));
    dt.items.add(new File([bytes], file.name, { type:file.type, lastModified:Date.now() }));
    f.el.files = dt.files;
    f.el.dispatchEvent(new Event('input', { bubbles:true, composed:true }));
    f.el.dispatchEvent(new Event('change', { bubbles:true, composed:true }));
    f.say?.(T.added);
    return { ok:f.el.files.length > 0, count:f.el.files.length };
  }

  function show(fieldId){
    const f = fields.get(fieldId);
    if(!f) return { ok:false };
    const t = f.host?.isConnected ? f.host : anchor(f.el);
    t.scrollIntoView({ block:'center', behavior:'smooth' });
    const old = t.style.outline;
    t.style.outline = '3px solid #f0a81c';
    setTimeout(() => { t.style.outline = old; }, 1600);
    return { ok:true };
  }

  const ours = dt => dt && ([...dt.types].includes(DRAG) || [...dt.types].includes('text/plain'));
  function docIdFrom(dt){
    const id = dt.getData(DRAG) || dt.getData('text/plain');
    return id.startsWith(TOKEN) ? id.slice(TOKEN.length) : null;
  }
  function fieldAt(target){
    for(let el = target; el; el = el.parentElement || el.getRootNode().host){
      if(el.tagName === 'INPUT' && known.get(el)) return known.get(el).id;
      const inside = [...fields.values()].filter(f => el.contains?.(f.el));
      if(inside.length === 1) return inside[0].id;
      if(inside.length > 1) break;
    }
    return fields.size === 1 ? [...fields.keys()][0] : null;
  }
  document.addEventListener('dragover', e => {
    if(!ours(e.dataTransfer) || ![...e.dataTransfer.types].includes(DRAG)) return;
    e.preventDefault(); e.dataTransfer.dropEffect = 'copy';
  }, true);
  document.addEventListener('drop', e => {
    if(!e.isTrusted || !ours(e.dataTransfer)) return;
    const docId = docIdFrom(e.dataTransfer);
    if(!docId) return;
    e.preventDefault(); e.stopPropagation();
    const fieldId = fieldAt(e.target);
    if(fieldId) chrome.runtime.sendMessage({ type:'drop', fieldId, docId }).catch(() => {});
  }, true);

  chrome.runtime.onMessage.addListener((msg, sender, reply) => {
    if(sender.id !== chrome.runtime.id) return;
    if(msg.type === 'attach') reply(attach(msg.fieldId, msg.file));
    else if(msg.type === 'show') reply(show(msg.fieldId));
    else if(msg.type === 'rescan'){ scan(); reply({ ok:true }); }
  });

  new MutationObserver(() => { clearTimeout(timer); timer = setTimeout(scan, 500); })
    .observe(document.documentElement, { childList:true, subtree:true, attributes:true, attributeFilter:['accept', 'type'] });
  window.__tospecVault = { scan };
  scan();
})();
