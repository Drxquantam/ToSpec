const STR = {
  en:{
    lang:'हिन्दी', tagline:'Your links and documents, on this device only.', sections:'Sections',
    tabPage:'This page', tabLinks:'Links', tabDocs:'Documents', tabSettings:'Settings',
    noFields:'No upload fields found on this page yet.', connect:'Connect to this page', connectHint:'If nothing happens, click the ToSpec Vault icon in the toolbar and choose “Open Vault on this page”.', cannot:'This page can’t be used with extensions (for example the Chrome Web Store or a browser settings page).',
    field:'Upload field', detected:'Found on the page', nothingFound:'No limits found on the page', anyType:'any file type', maxKb:'up to {n} KB', minKb:'at least {n} KB', px:'{w}×{h} px', official:'Using official {exam} limits',
    change:'Change the limits', types:'File types (for example jpg, pdf)', min:'Smallest (KB)', max:'Largest (KB)', w:'Width (px)', h:'Height (px)', saveLimits:'Use these limits', resetLimits:'Back to what the page says',
    pickDoc:'Document to attach', noDocs:'Add documents in the Documents tab first.', attach:'Attach', show:'Show on page', working:'Preparing…',
    attached:'Attached {name} ({kb} KB).', attachFail:'The page did not accept the file. Try clicking the upload box on the page first, then attach again.', gone:'This upload field is no longer on the page. Reload the page and try again.',
    needImage:'This field takes images only, and this document is a PDF. Add a JPG version of it.', wrongType:'This field does not accept {type} files.', pdfTooBig:'This PDF is {kb} KB, above the {max} KB limit. Add a smaller version of it.', tooBig:'This can’t be made small enough for {max} KB at {w}×{h} px.', heic:'iPhone photos (HEIC) can’t be converted here. Convert it on the ToSpec website first.', openFail:'This image could not be opened.',
    asking:'What is this asking for?', rules:'Rules', aadhaarField:'This field asks for Aadhaar.', digilocker:'Use DigiLocker',
    blocked_aadhaar:'For your safety, ToSpec Vault doesn’t store Aadhaar. Use DigiLocker when a form asks for it.', blocked_pan:'For your safety, ToSpec Vault doesn’t store PAN card details.', blocked_bank:'For your safety, ToSpec Vault doesn’t store bank account details.',
    linksTitle:'Your links', linksEmpty:'Keep the links forms ask for: GitHub, each project’s repo and live link, LinkedIn, portfolio, Drive files.', starter:'Start with GitHub, LinkedIn, LeetCode, Portfolio', addGroup:'Add a link or group', addChild:'Add inside', title:'Name', url:'Link (optional for a group)', save:'Save', cancel:'Cancel', copy:'Copy', copied:'Copied', edit:'Edit', up:'Move up', down:'Move down', del:'Delete', sure:'Tap again to delete', badUrl:'Links must start with https:// or http://', needTitle:'Give it a name.',
    docsTitle:'Your documents', docsHint:'Degree, marksheets, certificates, photo, signature and resume versions. Drag one onto a page, or use “Attach” on the This page tab.', cat:'Type', label:'Name it (for example “Resume, on-campus”)', addFile:'Choose a file', added:'Saved {name}.', tooLarge:'Files must be under 25 MB.', download:'Save a copy',
    cat_resume:'Resume', cat_degree:'Degree', cat_marksheet:'Marksheet', cat_certificate:'Certificate', cat_photo:'Photo or signature', cat_other:'Other',
    alwaysTitle:'Run on a site automatically', alwaysHint:'Normally the Vault only reads a page after you click its icon there. You can let it run by itself on sites you trust.', alwaysOn:'Always run on {site}', alwaysNone:'Open a site and connect to it first.', sites:'Sites where it runs by itself', remove:'Stop',
    backupTitle:'Backup', backupHint:'Save everything to one ZIP file, or bring a backup back.', exportBtn:'Export backup', importBtn:'Import backup', exported:'Backup saved.', imported:'Imported {n} items.', skipped:'{n} items were skipped for your safety.', badBackup:'This is not a ToSpec Vault backup.',
    wipeTitle:'Delete everything', wipeHint:'Removes every link, document and setting from this device. This can’t be undone.', wipe:'Delete everything', wipeSure:'Yes, delete everything', wiped:'Everything was deleted.',
    privacyTitle:'Privacy and permissions', p1:'Documents and links never leave this device. There is no account, no sync and no server.', p2:'Aadhaar, PAN and bank details are never stored, by design. Use DigiLocker for government ID checks.', p3:'Permissions: side panel (this panel), storage (your settings), active tab and scripting (read upload fields on a page only after you click the icon there).'
  },
  hi:{
    lang:'English', tagline:'आपके लिंक और दस्तावेज़, सिर्फ इसी डिवाइस पर।', sections:'हिस्से',
    tabPage:'यह पेज', tabLinks:'लिंक', tabDocs:'दस्तावेज़', tabSettings:'सेटिंग',
    noFields:'इस पेज पर अभी कोई अपलोड खाना नहीं मिला।', connect:'इस पेज से जोड़ें', connectHint:'कुछ न हो तो टूलबार में ToSpec Vault आइकन दबाएँ और “इस पेज पर Vault खोलें” चुनें।', cannot:'इस पेज पर एक्सटेंशन नहीं चलते (जैसे Chrome Web Store या ब्राउज़र सेटिंग)।',
    field:'अपलोड खाना', detected:'पेज पर मिला', nothingFound:'पेज पर कोई सीमा नहीं मिली', anyType:'कोई भी फाइल', maxKb:'{n} KB तक', minKb:'कम से कम {n} KB', px:'{w}×{h} px', official:'{exam} की आधिकारिक सीमा लगाई',
    change:'सीमा बदलें', types:'फाइल के प्रकार (जैसे jpg, pdf)', min:'कम से कम (KB)', max:'ज़्यादा से ज़्यादा (KB)', w:'चौड़ाई (px)', h:'ऊँचाई (px)', saveLimits:'यही सीमा लगाएँ', resetLimits:'पेज वाली सीमा वापस लाएँ',
    pickDoc:'कौन सा दस्तावेज़ जोड़ें', noDocs:'पहले “दस्तावेज़” में फाइल डालें।', attach:'जोड़ें', show:'पेज पर दिखाएँ', working:'तैयार कर रहे हैं…',
    attached:'{name} ({kb} KB) जोड़ दी।', attachFail:'पेज ने फाइल नहीं ली। पहले पेज पर अपलोड वाला खाना दबाएँ, फिर दोबारा जोड़ें।', gone:'यह अपलोड खाना अब पेज पर नहीं है। पेज रीलोड करके फिर कोशिश करें।',
    needImage:'यह खाना सिर्फ इमेज लेता है, और यह दस्तावेज़ PDF है। इसका JPG वाला रूप जोड़ें।', wrongType:'यह खाना {type} फाइल नहीं लेता।', pdfTooBig:'यह PDF {kb} KB की है, जबकि सीमा {max} KB है। इसका छोटा रूप जोड़ें।', tooBig:'{w}×{h} px पर इसे {max} KB तक छोटा नहीं किया जा सकता।', heic:'iPhone फोटो (HEIC) यहाँ नहीं बदल सकती। पहले ToSpec वेबसाइट पर बदलें।', openFail:'यह इमेज नहीं खुली।',
    asking:'यहाँ क्या माँगा जा रहा है?', rules:'नियम', aadhaarField:'यह खाना आधार माँग रहा है।', digilocker:'DigiLocker इस्तेमाल करें',
    blocked_aadhaar:'आपकी सुरक्षा के लिए ToSpec Vault आधार नहीं रखता। फॉर्म माँगे तो DigiLocker इस्तेमाल करें।', blocked_pan:'आपकी सुरक्षा के लिए ToSpec Vault PAN कार्ड की जानकारी नहीं रखता।', blocked_bank:'आपकी सुरक्षा के लिए ToSpec Vault बैंक खाते की जानकारी नहीं रखता।',
    linksTitle:'आपके लिंक', linksEmpty:'फॉर्म में माँगे जाने वाले लिंक रखें: GitHub, हर प्रोजेक्ट का repo और live लिंक, LinkedIn, portfolio, Drive फाइलें।', starter:'GitHub, LinkedIn, LeetCode, Portfolio से शुरू करें', addGroup:'लिंक या ग्रुप जोड़ें', addChild:'इसके अंदर जोड़ें', title:'नाम', url:'लिंक (ग्रुप के लिए ज़रूरी नहीं)', save:'सेव करें', cancel:'रद्द करें', copy:'कॉपी', copied:'कॉपी हो गया', edit:'बदलें', up:'ऊपर', down:'नीचे', del:'हटाएँ', sure:'हटाने के लिए फिर दबाएँ', badUrl:'लिंक https:// या http:// से शुरू होना चाहिए', needTitle:'इसे एक नाम दें।',
    docsTitle:'आपके दस्तावेज़', docsHint:'डिग्री, मार्कशीट, सर्टिफिकेट, फोटो, हस्ताक्षर और रिज़्यूमे के अलग-अलग रूप। किसी को पेज पर खींचकर छोड़ें, या “यह पेज” में “जोड़ें” दबाएँ।', cat:'प्रकार', label:'नाम दें (जैसे “रिज़्यूमे, ऑन-कैंपस”)', addFile:'फाइल चुनें', added:'{name} सेव हो गई।', tooLarge:'फाइल 25 MB से छोटी होनी चाहिए।', download:'कॉपी सेव करें',
    cat_resume:'रिज़्यूमे', cat_degree:'डिग्री', cat_marksheet:'मार्कशीट', cat_certificate:'सर्टिफिकेट', cat_photo:'फोटो या हस्ताक्षर', cat_other:'अन्य',
    alwaysTitle:'किसी साइट पर अपने आप चलाएँ', alwaysHint:'आम तौर पर Vault किसी पेज को तभी पढ़ता है जब आप वहाँ उसका आइकन दबाते हैं। भरोसे वाली साइटों पर इसे अपने आप चलने दे सकते हैं।', alwaysOn:'{site} पर हमेशा चलाएँ', alwaysNone:'पहले कोई साइट खोलकर उससे जोड़ें।', sites:'जिन साइटों पर अपने आप चलता है', remove:'बंद करें',
    backupTitle:'बैकअप', backupHint:'सब कुछ एक ZIP फाइल में सेव करें, या बैकअप वापस लाएँ।', exportBtn:'बैकअप सेव करें', importBtn:'बैकअप वापस लाएँ', exported:'बैकअप सेव हो गया।', imported:'{n} चीज़ें वापस आ गईं।', skipped:'आपकी सुरक्षा के लिए {n} चीज़ें छोड़ दी गईं।', badBackup:'यह ToSpec Vault का बैकअप नहीं है।',
    wipeTitle:'सब कुछ हटाएँ', wipeHint:'इस डिवाइस से हर लिंक, दस्तावेज़ और सेटिंग हटा देता है। यह वापस नहीं होगा।', wipe:'सब कुछ हटाएँ', wipeSure:'हाँ, सब कुछ हटाएँ', wiped:'सब कुछ हटा दिया गया।',
    privacyTitle:'प्राइवेसी और अनुमतियाँ', p1:'दस्तावेज़ और लिंक इस डिवाइस से बाहर नहीं जाते। कोई अकाउंट, सिंक या सर्वर नहीं है।', p2:'आधार, PAN और बैंक की जानकारी कभी नहीं रखी जाती। सरकारी पहचान के लिए DigiLocker इस्तेमाल करें।', p3:'अनुमतियाँ: साइड पैनल (यह पैनल), स्टोरेज (आपकी सेटिंग), एक्टिव टैब और स्क्रिप्टिंग (पेज के अपलोड खाने सिर्फ तब पढ़ना जब आप वहाँ आइकन दबाएँ)।'
  }
};
const CATS = ['resume', 'degree', 'marksheet', 'certificate', 'photo', 'other'];
const DRAG = 'application/x-tospec-vault', TOKEN = 'tospec-vault:';
const DIGILOCKER = 'https://www.digilocker.gov.in/';
const SITE = 'https://drxquantam.github.io/ToSpec/';
const PORTALS = [[/ibps/, 'IBPS'], [/(^|\.)ssc\.(gov|nic)\.in$/, 'SSC'], [/upsc/, 'UPSC'], [/rrb/, 'RRB']];
const $ = id => document.getElementById(id);
const store = { get(k){ try{ return localStorage.getItem(k); } catch(_){ return null; } }, set(k, v){ try{ localStorage.setItem(k, v); } catch(_){} } };
const params = new URLSearchParams(location.search);
let lang = store.get('vault-lang') || ((navigator.language || '').startsWith('hi') ? 'hi' : 'en');
let tab = 'page', tabId = params.get('tab') ? +params.get('tab') : null, frames = {}, pending = null;
let nodes = [], docs = [], presets = [], overrides = {}, results = {}, editing = null, confirmDel = null;
const urls = new Map();

const t = (k, v = {}) => (STR[lang][k] ?? STR.en[k] ?? k).replace(/\{(\w+)\}/g, (_, x) => v[x] ?? '');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[c]);
const kbOf = n => n/1024 < 10 ? (n/1024).toFixed(1) : String(Math.round(n/1024));
const extOf = name => (String(name).match(/\.([a-z0-9]+)$/i)?.[1] || '').toLowerCase().replace('jpeg', 'jpg');
function say(s){ $('live').textContent = ''; setTimeout(() => { $('live').textContent = s; }, 30); }
function note(key, vars, kind = '', extra = ''){
  const n = $('note');
  n.hidden = !key;
  n.className = 'note ' + kind;
  n.innerHTML = key ? esc(t(key, vars)) + extra : '';
  if(key){ say(t(key, vars)); n.scrollIntoView({ block:'nearest' }); }
}
const blockedNote = why => note('blocked_' + why, {}, '', why === 'aadhaar' ? ` <a href="${DIGILOCKER}" target="_blank" rel="noopener">${esc(t('digilocker'))}</a>` : '');

function b64(bytes){
  let s = '';
  for(let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
  return btoa(s);
}

async function loadAll(){
  [nodes, docs] = await Promise.all([VaultDB.all('nodes'), VaultDB.all('docs')]);
  nodes.sort((a, b) => a.order - b.order);
  docs.sort((a, b) => a.added - b.added);
}

async function currentTab(){
  if(params.get('tab')) return;
  const [x] = await chrome.tabs.query({ active:true, currentWindow:true });
  if(x && x.id !== tabId){ tabId = x.id; frames = {}; await refreshFrames(); }
}
async function refreshFrames(){
  if(tabId === null) return;
  frames = await chrome.runtime.sendMessage({ type:'frames', tabId }) || {};
  render();
}
async function connect(){
  if(tabId === null) return;
  const r = await chrome.runtime.sendMessage({ type:'inject', tabId });
  if(!r?.ok) note(/cannot be scripted|chrome:|webstore|extensions gallery/i.test(r?.error || '') ? 'cannot' : 'connectHint', {}, 'info');
  else { note(null); setTimeout(refreshFrames, 400); }
}
function portal(host){ return PORTALS.find(([re]) => re.test(host || ''))?.[1] || null; }
function officialFor(host, kind){
  const exam = portal(host);
  return exam && kind ? presets.find(p => p.exam === exam && p.kind === kind) || null : null;
}
function limitsFor(frameId, f, host){
  const key = frameId + ':' + f.id, d = f.limits, p = officialFor(host, d.kind);
  const base = { types:d.types, minKb:d.minKb, maxKb:d.maxKb, w:d.w, h:d.h, dpi:d.dpi, kind:d.kind, official:null };
  if(p){
    if(base.maxKb === null){ base.minKb = p.minKb; base.maxKb = p.maxKb; base.official = p.exam; }
    if(base.w === null && p.px_check.mode === 'exact'){ base.w = p.w; base.h = p.h; base.official = p.exam; }
    if(!base.types.length) base.types = ['jpg'];
    base.dpi = base.dpi || p.dpi;
  }
  return overrides[key] ? { ...base, ...overrides[key], official:null } : base;
}
function limitChips(l){
  const c = [];
  c.push(l.types.length ? l.types.map(x => x.toUpperCase()).join(', ') : t('anyType'));
  if(l.minKb) c.push(t('minKb', { n:l.minKb }));
  if(l.maxKb) c.push(t('maxKb', { n:l.maxKb }));
  if(l.w && l.h) c.push(t('px', l));
  return c;
}

async function decodeImage(blob){
  const url = URL.createObjectURL(blob);
  try{
    const im = new Image();
    im.src = url;
    await im.decode();
    return ToSpec.toCanvas(im, 2600);
  } finally { URL.revokeObjectURL(url); }
}

async function convert(doc, l){
  const types = l.types.length ? l.types : null, ext = extOf(doc.name) || (doc.type === 'application/pdf' ? 'pdf' : '');
  const isPdf = doc.type === 'application/pdf' || ext === 'pdf', isImg = /^image\//.test(doc.type);
  const wantImg = !types || types.some(x => ['jpg', 'png', 'webp'].includes(x)), wantPdf = !types || types.includes('pdf');
  const max = l.maxKb ? l.maxKb*1000 : Infinity, min = l.minKb ? l.minKb*1024 : 0;
  const stem = doc.name.replace(/\.[^.]+$/, '') || 'document';
  if(isPdf){
    if(!wantPdf) throw { key:'needImage' };
    if(doc.size > max) throw { key:'pdfTooBig', vars:{ kb:kbOf(doc.size), max:l.maxKb } };
    return { blob:doc.blob, name:doc.name, type:'application/pdf' };
  }
  if(!isImg){
    if(types && !types.includes(ext)) throw { key:'wrongType', vars:{ type:ext.toUpperCase() || '?' } };
    if(doc.size > max) throw { key:'pdfTooBig', vars:{ kb:kbOf(doc.size), max:l.maxKb } };
    return { blob:doc.blob, name:doc.name, type:doc.type };
  }
  if(/hei[cf]/.test(doc.type) || /^hei[cf]$/.test(ext)) throw { key:'heic' };
  const sizeOk = !(l.w && l.h) && doc.size <= max && doc.size >= min;
  if(sizeOk && (!types || types.includes(ext))) return { blob:doc.blob, name:doc.name, type:doc.type };
  let src;
  try{ src = await decodeImage(doc.blob); } catch(_){ throw { key:'openFail' }; }
  const dpi = l.dpi || 200;
  let w = l.w || src.width, h = l.h || src.height;
  const view = { fit:l.kind !== 'photo', zoom:1, offX:0, offY:0 };
  const pdfOnly = types && !wantImg && wantPdf;
  const spec = { dpi, minKb:pdfOnly ? 0.001 : (l.minKb || 0.001), maxKb:l.maxKb ? (pdfOnly ? l.maxKb - 2 : l.maxKb) : 20480 };
  for(let i = 0; i < 6; i++){
    const r = await ToSpec.encode(ToSpec.draw(src, w, h, view), spec);
    if(r.ok){
      if(pdfOnly) return { blob:VaultPdf.fromJpeg(r.bytes, r.w, r.h, dpi), name:stem + '.pdf', type:'application/pdf' };
      return { blob:r.blob, name:`${stem}_${r.w}x${r.h}_${Math.round(r.kb)}kb.jpg`, type:'image/jpeg' };
    }
    if(l.w && l.h) throw { key:'tooBig', vars:{ max:l.maxKb, w, h } };
    w = r.suggest.w; h = r.suggest.h;
  }
  throw { key:'tooBig', vars:{ max:l.maxKb, w, h } };
}

async function attach(frameId, fieldId, docId){
  const fr = frames[frameId], f = fr?.fields.find(x => x.id === fieldId), doc = docs.find(d => d.id === docId);
  const key = frameId + ':' + fieldId;
  if(!f || !doc) return;
  results[key] = { busy:true };
  render();
  try{
    const out = await convert(doc, limitsFor(frameId, f, fr.host));
    const bytes = new Uint8Array(await out.blob.arrayBuffer());
    const r = await chrome.tabs.sendMessage(tabId, { type:'attach', fieldId, file:{ name:out.name, type:out.type, b64:b64(bytes) } }, { frameId:+frameId });
    results[key] = r?.ok ? { ok:true, text:t('attached', { name:out.name, kb:kbOf(bytes.length) }) } : { ok:false, text:t(r?.error === 'gone' ? 'gone' : 'attachFail') };
  } catch(e){
    results[key] = { ok:false, text:e?.key ? t(e.key, e.vars) : t('attachFail') };
  }
  say(results[key].text);
  render();
}

function renderPage(){
  const el = $('page'), list = Object.entries(frames).flatMap(([fid, fr]) => fr.fields.map(f => ({ fid, f, host:fr.host })));
  if(!list.length){
    el.innerHTML = `<div class="card"><h2>${esc(t('noFields'))}</h2><button class="btn" type="button" data-act="connect">${esc(t('connect'))}</button><p class="small">${esc(t('connectHint'))}</p></div>`;
    return;
  }
  el.innerHTML = list.map(({ fid, f, host }) => {
    const key = fid + ':' + f.id, l = limitsFor(fid, f, host), p = officialFor(host, f.limits.kind);
    const now = pending && pending.tabId === tabId && String(pending.frameId) === fid && pending.fieldId === f.id;
    const title = esc(String(f.title || f.label.split(' · ')[0]).slice(0, 90) || t('field'));
    if(f.limits.aadhaar) return `<div class="card field"><h3>${title}</h3><div class="note">${esc(t('aadhaarField'))} ${esc(t('blocked_aadhaar'))}<br><a class="btn alt" style="margin-top:8px" href="${DIGILOCKER}" target="_blank" rel="noopener">🔒 ${esc(t('digilocker'))}</a></div></div>`;
    const res = results[key], o = overrides[key] || {};
    const options = docs.map(d => `<option value="${d.id}">${esc(d.label || d.name)} · ${esc(t('cat_' + d.cat))}</option>`).join('');
    const found = f.limits.types.length || f.limits.maxKb || f.limits.w;
    return `<div class="card field ${now ? 'now' : ''}" data-key="${esc(key)}">
      <h3>${title}</h3>
      <div><span class="small">${esc(found ? t('detected') : t('nothingFound'))}${l.official ? ' · ' + esc(t('official', { exam:l.official })) : ''}</span><div class="chips">${limitChips(l).map(c => `<span class="chip">${esc(c)}</span>`).join('')}</div></div>
      ${p ? `<div class="ask"><h3>${esc(t('asking'))}</h3><p>${esc(lang === 'hi' ? p.explain_hi : p.explain_en)}</p><p class="small"><a href="${SITE}?preset=${p.id}" target="_blank" rel="noopener">ToSpec · ${esc(p.exam)} ${esc(lang === 'hi' ? p.document_hi : p.document)}</a></p></div>` : ''}
      <details><summary>${esc(t('change'))}</summary>
        <div class="grid2">
          <div style="grid-column:1/-1"><label class="lbl" for="ty-${esc(key)}">${esc(t('types'))}</label><input class="text" id="ty-${esc(key)}" data-o="types" value="${esc((o.types || l.types).join(', '))}"></div>
          <div><label class="lbl" for="mn-${esc(key)}">${esc(t('min'))}</label><input class="text" type="number" min="0" id="mn-${esc(key)}" data-o="minKb" value="${esc(l.minKb ?? '')}"></div>
          <div><label class="lbl" for="mx-${esc(key)}">${esc(t('max'))}</label><input class="text" type="number" min="1" id="mx-${esc(key)}" data-o="maxKb" value="${esc(l.maxKb ?? '')}"></div>
          <div><label class="lbl" for="w-${esc(key)}">${esc(t('w'))}</label><input class="text" type="number" min="10" id="w-${esc(key)}" data-o="w" value="${esc(l.w ?? '')}"></div>
          <div><label class="lbl" for="h-${esc(key)}">${esc(t('h'))}</label><input class="text" type="number" min="10" id="h-${esc(key)}" data-o="h" value="${esc(l.h ?? '')}"></div>
        </div>
        <div class="row" style="margin-top:8px"><button class="btn alt" type="button" data-act="limits">${esc(t('saveLimits'))}</button>${overrides[key] ? `<button class="btn alt" type="button" data-act="unlimits">${esc(t('resetLimits'))}</button>` : ''}</div>
      </details>
      ${docs.length ? `<div><label class="lbl" for="d-${esc(key)}">${esc(t('pickDoc'))}</label><select id="d-${esc(key)}" data-pick>${options}</select></div>
      <div class="row"><button class="btn grow" type="button" data-act="attach" ${res?.busy ? 'disabled' : ''}>${esc(res?.busy ? t('working') : t('attach'))}</button><button class="btn alt" type="button" data-act="show">${esc(t('show'))}</button></div>`
      : `<p class="small">${esc(t('noDocs'))}</p>`}
      ${res && !res.busy ? `<p class="${res.ok ? 'ok-text' : 'bad-text'}" role="status">${esc(res.text)}</p>` : ''}
    </div>`;
  }).join('');
  list.forEach(({ fid, f }) => {
    const sel = el.querySelector(`[data-key="${CSS.escape(fid + ':' + f.id)}"] [data-pick]`);
    const pick = results[fid + ':' + f.id]?.doc || bestDoc(f.limits.kind);
    if(sel && pick) sel.value = pick;
  });
}
function bestDoc(kind){
  const want = { resume:'resume', marksheet:'marksheet', certificate:'certificate', photo:'photo', signature:'photo', thumb:'photo', declaration:'photo' }[kind];
  return (docs.find(d => d.cat === want) || docs[0])?.id;
}

function childrenOf(parent){ return nodes.filter(n => (n.parent || null) === parent).sort((a, b) => a.order - b.order); }
function nodeForm(n, parent){
  const id = n ? n.id : 'new-' + (parent || 'root');
  return `<form class="card" data-form="${esc(id)}" data-parent="${esc(parent || '')}" style="padding:10px">
    <div><label class="lbl" for="nt-${esc(id)}">${esc(t('title'))}</label><input class="text" id="nt-${esc(id)}" name="title" value="${esc(n?.title || '')}" required></div>
    <div><label class="lbl" for="nu-${esc(id)}">${esc(t('url'))}</label><input class="text" id="nu-${esc(id)}" name="url" type="url" inputmode="url" value="${esc(n?.url || '')}" placeholder="https://"></div>
    <div class="row"><button class="btn" type="submit">${esc(t('save'))}</button><button class="btn alt" type="button" data-act="cancel">${esc(t('cancel'))}</button></div>
  </form>`;
}
function tree(parent){
  const kids = childrenOf(parent);
  if(!kids.length && editing !== 'new-' + (parent || 'root')) return '';
  return `<ul class="tree">${kids.map((n, i) => `<li class="${childrenOf(n.id).length ? 'group' : ''}" data-node="${n.id}">
    ${editing === n.id ? nodeForm(n, parent) : `<div class="node"><span class="t">${esc(n.title)}${n.url ? `<span class="u">${esc(n.url)}</span>` : ''}</span>
      ${n.url ? `<button class="btn" type="button" data-act="copy" aria-label="${esc(t('copy'))}: ${esc(n.title)}">${esc(t('copy'))}</button>` : ''}
      <button class="icon" type="button" data-act="child" title="${esc(t('addChild'))}" aria-label="${esc(t('addChild'))}: ${esc(n.title)}">＋</button>
      <button class="icon" type="button" data-act="edit" title="${esc(t('edit'))}" aria-label="${esc(t('edit'))}: ${esc(n.title)}">✎</button>
      <button class="icon" type="button" data-act="up" title="${esc(t('up'))}" aria-label="${esc(t('up'))}: ${esc(n.title)}" ${i ? '' : 'disabled'}>↑</button>
      <button class="icon" type="button" data-act="down" title="${esc(t('down'))}" aria-label="${esc(t('down'))}: ${esc(n.title)}" ${i < kids.length - 1 ? '' : 'disabled'}>↓</button>
      <button class="icon" type="button" data-act="del" title="${esc(confirmDel === n.id ? t('sure') : t('del'))}" aria-label="${esc(confirmDel === n.id ? t('sure') : t('del'))}: ${esc(n.title)}" ${confirmDel === n.id ? 'style="border-color:#a3231a;color:#a3231a"' : ''}>🗑</button></div>`}
    ${tree(n.id)}</li>`).join('')}${editing === 'new-' + (parent || 'root') ? `<li>${nodeForm(null, parent)}</li>` : ''}</ul>`;
}
function renderLinks(){
  $('links').innerHTML = `<div class="card"><h2>${esc(t('linksTitle'))}</h2>
    ${nodes.length ? '' : `<p class="small">${esc(t('linksEmpty'))}</p><button class="btn alt" type="button" data-act="starter">${esc(t('starter'))}</button>`}
    ${tree(null)}
    ${editing === 'new-root' ? '' : `<button class="btn" type="button" data-act="add">${esc(t('addGroup'))}</button>`}</div>`;
}

function renderDocs(){
  const keepCat = $('newCat')?.value, keepLabel = $('newLabel')?.value;
  docs.forEach(d => { if(/^image\//.test(d.type) && !urls.has(d.id)) urls.set(d.id, URL.createObjectURL(d.blob)); });
  $('docs').innerHTML = `<div class="card"><h2>${esc(t('docsTitle'))}</h2><p class="small">${esc(t('docsHint'))}</p>
    <div class="grid2"><div><label class="lbl" for="newCat">${esc(t('cat'))}</label><select id="newCat">${CATS.map(c => `<option value="${c}">${esc(t('cat_' + c))}</option>`).join('')}</select></div>
    <div><label class="lbl" for="newLabel">${esc(t('label'))}</label><input class="text" id="newLabel"></div></div>
    <button class="btn" type="button" data-act="addfile">${esc(t('addFile'))}</button></div>
    ${CATS.filter(c => docs.some(d => d.cat === c)).map(c => `<div class="card"><h3>${esc(t('cat_' + c))}</h3>${docs.filter(d => d.cat === c).map(d => `
      <div class="doc" draggable="true" data-doc="${d.id}">
        <span class="thumb" style="${urls.has(d.id) ? `background-image:url(${urls.get(d.id)})` : ''}">${urls.has(d.id) ? '' : esc((extOf(d.name) || 'file').toUpperCase())}</span>
        <span class="grow"><b style="display:block;overflow-wrap:anywhere">${esc(d.label || d.name)}</b><span class="small" style="overflow-wrap:anywhere">${esc(d.name)} · ${kbOf(d.size)} KB</span></span>
        <button class="icon" type="button" data-act="save" title="${esc(t('download'))}" aria-label="${esc(t('download'))}: ${esc(d.label || d.name)}">⤓</button>
        <button class="icon" type="button" data-act="deldoc" title="${esc(confirmDel === d.id ? t('sure') : t('del'))}" aria-label="${esc(confirmDel === d.id ? t('sure') : t('del'))}: ${esc(d.label || d.name)}" ${confirmDel === d.id ? 'style="border-color:#a3231a;color:#a3231a"' : ''}>🗑</button>
      </div>`).join('')}</div>`).join('')}`;
  if(keepCat) $('newCat').value = keepCat;
  if(keepLabel) $('newLabel').value = keepLabel;
}

async function renderSettings(){
  const hosts = [...new Set(Object.values(frames).map(f => f.origin).filter(Boolean))];
  const origin = hosts[0] || null;
  const reg = await chrome.scripting.getRegisteredContentScripts().catch(() => []);
  $('settings').innerHTML = `<div class="card"><h2>${esc(t('alwaysTitle'))}</h2><p class="small">${esc(t('alwaysHint'))}</p>
      ${origin ? `<button class="btn alt" type="button" data-act="always" data-origin="${esc(origin)}">${esc(t('alwaysOn', { site:new URL(origin).host }))}</button>` : `<p class="small">${esc(t('alwaysNone'))}</p>`}
      ${reg.length ? `<h3>${esc(t('sites'))}</h3>${reg.map(r => `<div class="row"><span class="grow">${esc(r.matches[0].replace(/\/\*$/, ''))}</span><button class="btn alt" type="button" data-act="never" data-origin="${esc(r.matches[0].replace(/\/\*$/, ''))}">${esc(t('remove'))}</button></div>`).join('')}` : ''}</div>
    <div class="card"><h2>${esc(t('backupTitle'))}</h2><p class="small">${esc(t('backupHint'))}</p><div class="row"><button class="btn" type="button" data-act="export">${esc(t('exportBtn'))}</button><button class="btn alt" type="button" data-act="import">${esc(t('importBtn'))}</button></div></div>
    <div class="card"><h2>${esc(t('wipeTitle'))}</h2><p class="small">${esc(t('wipeHint'))}</p><button class="btn danger ${confirmDel === 'all' ? 'sure' : ''}" type="button" data-act="wipe">${esc(t(confirmDel === 'all' ? 'wipeSure' : 'wipe'))}</button></div>
    <div class="card"><h2>${esc(t('privacyTitle'))}</h2><ul class="plain"><li>${esc(t('p1'))}</li><li>${esc(t('p2'))} <a href="${DIGILOCKER}" target="_blank" rel="noopener">DigiLocker</a></li><li>${esc(t('p3'))}</li></ul></div>`;
}

function render(){
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(n => { n.textContent = t(n.dataset.i18n); });
  document.querySelectorAll('[data-i18n-label]').forEach(n => n.setAttribute('aria-label', t(n.dataset.i18nLabel)));
  $('langBtn').textContent = t('lang');
  document.querySelectorAll('[data-tab]').forEach(b => { b.setAttribute('aria-selected', b.dataset.tab === tab); b.tabIndex = b.dataset.tab === tab ? 0 : -1; });
  ['page', 'links', 'docs', 'settings'].forEach(s => { $(s).hidden = s !== tab; });
  const keep = document.activeElement?.closest('[data-form]') ? null : document.activeElement;
  const keepSel = keep && (keep.dataset.act ? `[data-act="${keep.dataset.act}"]` : keep.id ? '#' + CSS.escape(keep.id) : null);
  const keepIn = keep?.closest('[data-key],[data-node],[data-doc]');
  if(tab === 'page') renderPage();
  if(tab === 'links') renderLinks();
  if(tab === 'docs') renderDocs();
  if(tab === 'settings') renderSettings();
  if(keepSel && keepIn){
    const attr = ['key', 'node', 'doc'].find(a => keepIn.dataset[a] !== undefined);
    document.querySelector(`[data-${attr}="${CSS.escape(keepIn.dataset[attr])}"] ${keepSel}`)?.focus();
  }
  const f = document.querySelector('[data-form] input');
  if(f && document.activeElement?.closest('[data-form]') == null) f.focus();
}

async function addNode(parent, title, url){
  const order = childrenOf(parent).length;
  await VaultDB.put('nodes', { id:VaultDB.id(), parent, title, url, order });
}
async function saveForm(form){
  const title = form.title.value.trim(), url = form.url.value.trim();
  if(!title) return note('needTitle');
  if(url && !/^https?:\/\/\S+$/i.test(url)) return note('badUrl');
  const why = ToSpecRules.guard(title, 'text') || (url && ToSpecRules.guard(url, 'url'));
  if(why) return blockedNote(why);
  const id = form.dataset.form;
  if(id.startsWith('new-')) await addNode(form.dataset.parent || null, title, url || null);
  else { const n = nodes.find(x => x.id === id); await VaultDB.put('nodes', { ...n, title, url:url || null }); }
  editing = null; note(null);
  await loadAll(); render();
}
async function move(id, dir){
  const n = nodes.find(x => x.id === id), sib = childrenOf(n.parent || null), i = sib.findIndex(x => x.id === id), j = i + dir;
  if(j < 0 || j >= sib.length) return;
  [sib[i], sib[j]] = [sib[j], sib[i]];
  for(const [k, x] of sib.entries()) await VaultDB.put('nodes', { ...x, order:k });
  await loadAll(); render();
  document.querySelector(`[data-node="${id}"] [data-act="${dir < 0 ? 'up' : 'down'}"]:not([disabled])`)?.focus();
}
function subtree(id){ return [id, ...childrenOf(id).flatMap(c => subtree(c.id))]; }

async function addFile(file){
  const cat = $('newCat').value, label = $('newLabel').value.trim();
  if(file.size > 25*1024*1024) return note('tooLarge');
  let why = ToSpecRules.guard(file.name, 'name') || ToSpecRules.guard(label, 'name');
  const bytes = new Uint8Array(await file.arrayBuffer());
  if(!why && (file.type === 'application/pdf' || extOf(file.name) === 'pdf')) why = ToSpecRules.guardText(await VaultPdf.text(bytes));
  if(why) return blockedNote(why);
  await VaultDB.put('docs', { id:VaultDB.id(), cat, label, name:file.name, type:file.type || 'application/octet-stream', size:file.size, blob:new Blob([bytes], { type:file.type }), added:Date.now() });
  $('newLabel').value = '';
  await loadAll(); note('added', { name:file.name }, 'ok'); render();
}

function download(blob, name){
  const a = document.createElement('a'), u = URL.createObjectURL(blob);
  a.href = u; a.download = name; document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(u), 30000);
}
async function exportAll(){
  const z = new JSZip();
  z.file('vault.json', JSON.stringify({ app:'tospec-vault', version:1, exported:new Date().toISOString(), nodes, docs:docs.map(({ blob, ...d }) => ({ ...d, file:`files/${d.id}-${d.name}` })) }, null, 2));
  docs.forEach(d => z.file(`files/${d.id}-${d.name}`, d.blob));
  download(await z.generateAsync({ type:'blob' }), `tospec-vault-backup-${new Date().toISOString().slice(0, 10)}.zip`);
  note('exported', {}, 'ok');
}
async function importAll(file){
  let data, z;
  try{ z = await JSZip.loadAsync(file); data = JSON.parse(await z.file('vault.json').async('string')); } catch(_){ return note('badBackup'); }
  if(data?.app !== 'tospec-vault' || !Array.isArray(data.nodes) || !Array.isArray(data.docs)) return note('badBackup');
  let added = 0, skipped = 0;
  const ids = new Map(), have = new Set(nodes.map(n => n.id));
  const ok = n => typeof n.title === 'string' && n.title && (!n.url || /^https?:\/\//i.test(n.url)) && !ToSpecRules.guard(n.title, 'text') && !(n.url && ToSpecRules.guard(n.url, 'url'));
  const blockedTree = new Set();
  const order = [...data.nodes];
  for(let pass = 0; pass < 20 && order.length; pass++){
    for(let i = order.length - 1; i >= 0; i--){
      const n = order[i], par = n.parent || null;
      if(par && !ids.has(par) && !blockedTree.has(par) && data.nodes.some(x => x.id === par)) continue;
      order.splice(i, 1);
      if(blockedTree.has(par) || !ok(n)){ blockedTree.add(n.id); skipped++; continue; }
      const id = have.has(n.id) ? VaultDB.id() : n.id;
      ids.set(n.id, id);
      await VaultDB.put('nodes', { id, parent:par ? ids.get(par) || null : null, title:n.title, url:n.url || null, order:+n.order || 0 });
      added++;
    }
  }
  for(const d of data.docs){
    const entry = z.file(d.file);
    if(!entry || ToSpecRules.guard(d.name, 'name') || ToSpecRules.guard(d.label, 'name')){ skipped++; continue; }
    const bytes = await entry.async('uint8array');
    if(/pdf/.test(d.type) && ToSpecRules.guardText(await VaultPdf.text(bytes))){ skipped++; continue; }
    await VaultDB.put('docs', { id:VaultDB.id(), cat:CATS.includes(d.cat) ? d.cat : 'other', label:String(d.label || ''), name:String(d.name), type:String(d.type || ''), size:bytes.length, blob:new Blob([bytes], { type:d.type }), added:Date.now() });
    added++;
  }
  await loadAll();
  note('imported', { n:added }, skipped ? 'info' : 'ok', skipped ? ' ' + esc(t('skipped', { n:skipped })) : '');
  render();
}

document.addEventListener('click', async e => {
  const b = e.target.closest('[data-act],[data-tab]');
  if(!b) return;
  if(b.dataset.tab){ tab = b.dataset.tab; confirmDel = null; note(null); render(); return; }
  const act = b.dataset.act, node = b.closest('[data-node]')?.dataset.node, card = b.closest('[data-key]'), doc = b.closest('[data-doc]')?.dataset.doc;
  if(act !== 'del' && act !== 'deldoc' && act !== 'wipe') confirmDel = null;
  if(act === 'connect') return connect();
  if(card){
    const [fid, fieldId] = card.dataset.key.split(':');
    if(act === 'attach'){ const d = card.querySelector('[data-pick]').value; results[card.dataset.key] = { doc:d }; return attach(fid, fieldId, d); }
    if(act === 'show') return chrome.tabs.sendMessage(tabId, { type:'show', fieldId }, { frameId:+fid }).catch(() => {});
    if(act === 'limits'){
      const v = n => { const x = card.querySelector(`[data-o="${n}"]`).value.trim(); return x === '' ? null : +x; };
      overrides[card.dataset.key] = { types:ToSpecRules.typesFrom(card.querySelector('[data-o="types"]').value.split(/[\s,]+/).filter(Boolean).map(x => '.' + x.replace(/^\./, '')).join(',')), minKb:v('minKb'), maxKb:v('maxKb'), w:v('w'), h:v('h') };
      return render();
    }
    if(act === 'unlimits'){ delete overrides[card.dataset.key]; return render(); }
  }
  if(act === 'add'){ editing = 'new-root'; return render(); }
  if(act === 'child'){ editing = 'new-' + node; return render(); }
  if(act === 'edit'){ editing = node; return render(); }
  if(act === 'cancel'){ editing = null; return render(); }
  if(act === 'up' || act === 'down') return move(node, act === 'up' ? -1 : 1);
  if(act === 'copy'){
    const n = nodes.find(x => x.id === node);
    await navigator.clipboard.writeText(n.url).catch(() => {});
    b.textContent = t('copied'); say(t('copied') + ': ' + n.title);
    setTimeout(() => { if(b.isConnected) b.textContent = t('copy'); }, 1500);
    return;
  }
  if(act === 'del'){
    if(confirmDel !== node){ confirmDel = node; render(); return; }
    await VaultDB.remove('nodes', subtree(node)); confirmDel = null; await loadAll(); return render();
  }
  if(act === 'starter'){
    for(const [title, url] of [['GitHub', 'https://github.com/'], ['LinkedIn', 'https://www.linkedin.com/in/'], ['LeetCode', 'https://leetcode.com/u/'], ['Portfolio', null]]) await addNode(null, title, url);
    await loadAll(); return render();
  }
  if(act === 'addfile') return $('fileInput').click();
  if(act === 'save'){ const d = docs.find(x => x.id === doc); return download(d.blob, d.name); }
  if(act === 'deldoc'){
    if(confirmDel !== doc){ confirmDel = doc; render(); return; }
    await VaultDB.remove('docs', doc); URL.revokeObjectURL(urls.get(doc)); urls.delete(doc); confirmDel = null; await loadAll(); return render();
  }
  if(act === 'always'){
    const origin = b.dataset.origin;
    if(await chrome.permissions.request({ origins:[origin + '/*'] })) await chrome.runtime.sendMessage({ type:'alwaysOn', origin, on:true });
    return render();
  }
  if(act === 'never'){
    const origin = b.dataset.origin;
    await chrome.runtime.sendMessage({ type:'alwaysOn', origin, on:false });
    await chrome.permissions.remove({ origins:[origin + '/*'] }).catch(() => {});
    return render();
  }
  if(act === 'export') return exportAll();
  if(act === 'import') return $('importInput').click();
  if(act === 'wipe'){
    if(confirmDel !== 'all'){ confirmDel = 'all'; render(); return; }
    await VaultDB.clear();
    await chrome.runtime.sendMessage({ type:'resetAll' });
    for(const o of (await chrome.permissions.getAll()).origins || []) await chrome.permissions.remove({ origins:[o] }).catch(() => {});
    await chrome.storage.local.clear();
    try{ localStorage.clear(); } catch(_){}
    urls.forEach(u => URL.revokeObjectURL(u)); urls.clear();
    confirmDel = null; overrides = {}; results = {}; frames = {};
    await loadAll(); note('wiped', {}, 'ok'); render();
  }
});
document.addEventListener('submit', e => { const f = e.target.closest('[data-form]'); if(f){ e.preventDefault(); saveForm(f); } });
document.addEventListener('keydown', e => {
  const b = e.target.closest('[role=tab]');
  if(!b || !['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
  const all = [...document.querySelectorAll('[role=tab]')], i = all.indexOf(b), n = all[(i + (e.key === 'ArrowRight' ? 1 : all.length - 1)) % all.length];
  tab = n.dataset.tab; render(); n.focus();
});
document.addEventListener('dragstart', e => {
  const d = e.target.closest?.('[data-doc]');
  if(!d) return;
  e.dataTransfer.effectAllowed = 'copy';
  e.dataTransfer.setData(DRAG, TOKEN + d.dataset.doc);
  e.dataTransfer.setData('text/plain', TOKEN + d.dataset.doc);
});
$('fileInput').addEventListener('change', e => { const f = e.target.files[0]; e.target.value = ''; if(f) addFile(f); });
$('importInput').addEventListener('change', e => { const f = e.target.files[0]; e.target.value = ''; if(f) importAll(f); });
$('langBtn').onclick = () => { lang = lang === 'hi' ? 'en' : 'hi'; store.set('vault-lang', lang); render(); };

chrome.storage.session.onChanged.addListener(changes => {
  if(tabId !== null && changes['fields:' + tabId]){ frames = changes['fields:' + tabId].newValue || {}; if(tab === 'page' || tab === 'settings') render(); }
  if(changes.pending?.newValue){
    pending = changes.pending.newValue;
    if(pending.tabId !== tabId) return;
    tab = 'page'; render();
    const key = pending.frameId + ':' + pending.fieldId;
    document.querySelector(`[data-key="${CSS.escape(key)}"]`)?.scrollIntoView({ block:'center' });
    if(pending.docId && docs.some(d => d.id === pending.docId)){ results[key] = { doc:pending.docId }; attach(String(pending.frameId), pending.fieldId, pending.docId); }
  }
});
if(!params.get('tab')){
  chrome.tabs.onActivated.addListener(currentTab);
  chrome.tabs.onUpdated.addListener((id, info) => { if(id === tabId && info.status === 'complete') setTimeout(refreshFrames, 600); });
}

(async () => {
  render();
  try{ presets = (await (await fetch('presets.json')).json()).presets; } catch(_){}
  await loadAll();
  await currentTab();
  await refreshFrames();
  pending = (await chrome.storage.session.get('pending')).pending || null;
  render();
})();
