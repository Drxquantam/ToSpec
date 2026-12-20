const STR = {
  en:{
    lang:'हिन्दी', settings:'Settings', sections:'Sections',
    tabPage:'This page', tabLinks:'Links', tabDocs:'Files',
    noFields:'No upload boxes found on this page', connect:'Scan this page', connectHint:'Open a form with an upload box, then press Scan.', cannot:'Browser pages like the Chrome Web Store can’t be scanned.',
    field:'Upload box', anyType:'Any file', maxKb:'≤ {n}', minKb:'≥ {n}', px:'{w}×{h} px', official:'{exam} official size',
    change:'Change the limits', types:'File types', min:'Min KB', max:'Max KB', w:'Width px', h:'Height px', saveLimits:'Use these limits', resetLimits:'Use the page’s limits',
    noDocs:'Add files in the Files tab first.', attach:'Attach', show:'Find on page', working:'Fitting…',
    attached:'Attached {name}, {kb} KB', attachFail:'The page didn’t take the file. Click its upload box once, then attach again.', gone:'This upload box is gone. Reload the page and scan again.',
    needImage:'This box takes images only. Add a JPG of this document.', wrongType:'This box doesn’t take {type} files.', pdfTooBig:'This PDF is {kb} KB and the box allows {max} KB. Add a smaller copy.', tooBig:'Can’t get this under {max} KB at {w}×{h} px.', heic:'iPhone photos (HEIC) can’t be converted here. Convert it on the ToSpec website first.', openFail:'This image couldn’t be opened.',
    asking:'What is this asking for?', digilocker:'Use DigiLocker',
    blocked_aadhaar:'For your safety, ToSpec Vault doesn’t store Aadhaar. Use DigiLocker when a form asks for it.', blocked_pan:'For your safety, ToSpec Vault doesn’t store PAN card details.', blocked_bank:'For your safety, ToSpec Vault doesn’t store bank account details.',
    ghTitle:'Bring in your GitHub', ghHint:'Adds your profile, every public repo and its live site.', ghUser:'GitHub username', ghImport:'Import', ghSync:'Sync', ghChange:'Change', ghSynced:'@{login}, {n} repos', ghWorking:'Importing…', ghDone:'Imported {n} repos from @{login}.', ghNotFound:'No GitHub account called “{login}”.', ghLimit:'GitHub is limiting requests right now. Try again in an hour.', ghFail:'Couldn’t reach GitHub. Check your connection and try again.', ghBad:'Usernames use letters, numbers and single dashes.',
    search:'Search links', noMatch:'No links match “{q}”.', starter:'Or start with LinkedIn, LeetCode and Portfolio',
    addLink:'Add a link', addChild:'Add inside', title:'Name', url:'Link', urlHint:'Leave empty to make a group', save:'Save', cancel:'Cancel', copy:'Copy', copied:'Copied', open:'Open', edit:'Edit', up:'Move up', down:'Move down', del:'Delete', sure:'Delete for sure', more:'More for {name}', expand:'Show what’s inside {name}', inside:'{n} inside', badUrl:'Links start with https:// or http://', needTitle:'Give it a name.', live:'Live site',
    addTitle:'Add a file', cat:'Type', label:'Name (optional)', labelHint:'Resume, on-campus', addFile:'Choose file', added:'Saved {name}.', tooLarge:'Files must be under 25 MB.', download:'Save a copy', filesEmpty:'Your resume, degree, marksheets, photo and signature go here. Drag any of them onto a form.',
    cat_resume:'Resume', cat_degree:'Degree', cat_marksheet:'Marksheet', cat_certificate:'Certificate', cat_photo:'Photo or signature', cat_other:'Other',
    alwaysTitle:'Scan sites automatically', alwaysHint:'Only for sites you trust. Otherwise the Vault reads a page only after you press Scan.', alwaysOn:'Always scan {site}', alwaysNone:'Scan a site first to add it here.', remove:'Stop',
    backupTitle:'Backup', backupHint:'One ZIP with every link and file.', exportBtn:'Export', importBtn:'Import', exported:'Backup saved.', imported:'Imported {n} items.', skipped:'{n} skipped for your safety.', badBackup:'This isn’t a ToSpec Vault backup.',
    wipeTitle:'Delete everything', wipeHint:'Removes every link, file and setting from this device. This can’t be undone.', wipe:'Delete everything', wipeSure:'Yes, delete everything', wiped:'Everything was deleted.',
    privacyTitle:'Privacy', p1:'Your files and links stay on this device. No account, no sync, no server.', p2:'Aadhaar, PAN and bank details are never stored. Use DigiLocker for ID checks.', p3:'GitHub import only sends the username you type to GitHub.'
  },
  hi:{
    lang:'English', settings:'सेटिंग', sections:'हिस्से',
    tabPage:'यह पेज', tabLinks:'लिंक', tabDocs:'फाइलें',
    noFields:'इस पेज पर कोई अपलोड खाना नहीं मिला', connect:'पेज स्कैन करें', connectHint:'अपलोड खाने वाला फॉर्म खोलें, फिर स्कैन दबाएँ।', cannot:'Chrome Web Store जैसे ब्राउज़र पेज स्कैन नहीं होते।',
    field:'अपलोड खाना', anyType:'कोई भी फाइल', maxKb:'≤ {n}', minKb:'≥ {n}', px:'{w}×{h} px', official:'{exam} का आधिकारिक साइज़',
    change:'सीमा बदलें', types:'फाइल के प्रकार', min:'कम से कम KB', max:'ज़्यादा से ज़्यादा KB', w:'चौड़ाई px', h:'ऊँचाई px', saveLimits:'यही सीमा लगाएँ', resetLimits:'पेज वाली सीमा लगाएँ',
    noDocs:'पहले “फाइलें” में फाइल डालें।', attach:'जोड़ें', show:'पेज पर दिखाएँ', working:'साइज़ कर रहे हैं…',
    attached:'{name} जोड़ दी, {kb} KB', attachFail:'पेज ने फाइल नहीं ली। उसके अपलोड खाने को एक बार दबाएँ, फिर दोबारा जोड़ें।', gone:'यह अपलोड खाना अब नहीं है। पेज रीलोड करके फिर स्कैन करें।',
    needImage:'यह खाना सिर्फ इमेज लेता है। इस दस्तावेज़ का JPG डालें।', wrongType:'यह खाना {type} फाइल नहीं लेता।', pdfTooBig:'यह PDF {kb} KB की है और सीमा {max} KB है। छोटी कॉपी डालें।', tooBig:'{w}×{h} px पर इसे {max} KB से कम नहीं किया जा सकता।', heic:'iPhone फोटो (HEIC) यहाँ नहीं बदलती। पहले ToSpec वेबसाइट पर बदलें।', openFail:'यह इमेज नहीं खुली।',
    asking:'यहाँ क्या माँगा जा रहा है?', digilocker:'DigiLocker इस्तेमाल करें',
    blocked_aadhaar:'आपकी सुरक्षा के लिए ToSpec Vault आधार नहीं रखता। फॉर्म माँगे तो DigiLocker इस्तेमाल करें।', blocked_pan:'आपकी सुरक्षा के लिए ToSpec Vault PAN कार्ड की जानकारी नहीं रखता।', blocked_bank:'आपकी सुरक्षा के लिए ToSpec Vault बैंक खाते की जानकारी नहीं रखता।',
    ghTitle:'अपना GitHub जोड़ें', ghHint:'आपकी प्रोफाइल, हर पब्लिक repo और उसकी live साइट जुड़ जाएगी।', ghUser:'GitHub यूज़रनेम', ghImport:'जोड़ें', ghSync:'फिर से लाएँ', ghChange:'बदलें', ghSynced:'@{login}, {n} repo', ghWorking:'ला रहे हैं…', ghDone:'@{login} से {n} repo आ गए।', ghNotFound:'“{login}” नाम का GitHub अकाउंट नहीं मिला।', ghLimit:'GitHub अभी रोक रहा है। एक घंटे बाद कोशिश करें।', ghFail:'GitHub तक नहीं पहुँच पाए। इंटरनेट देखकर फिर कोशिश करें।', ghBad:'यूज़रनेम में अक्षर, अंक और एक-एक डैश ही होते हैं।',
    search:'लिंक खोजें', noMatch:'“{q}” से कोई लिंक नहीं मिला।', starter:'या LinkedIn, LeetCode और Portfolio से शुरू करें',
    addLink:'लिंक जोड़ें', addChild:'इसके अंदर जोड़ें', title:'नाम', url:'लिंक', urlHint:'ग्रुप बनाने के लिए खाली छोड़ें', save:'सेव करें', cancel:'रद्द करें', copy:'कॉपी', copied:'कॉपी हो गया', open:'खोलें', edit:'बदलें', up:'ऊपर', down:'नीचे', del:'हटाएँ', sure:'पक्का हटाएँ', more:'{name} के विकल्प', expand:'{name} के अंदर देखें', inside:'अंदर {n}', badUrl:'लिंक https:// या http:// से शुरू होता है', needTitle:'इसे एक नाम दें।', live:'Live साइट',
    addTitle:'फाइल जोड़ें', cat:'प्रकार', label:'नाम (ज़रूरी नहीं)', labelHint:'रिज़्यूमे, ऑन-कैंपस', addFile:'फाइल चुनें', added:'{name} सेव हो गई।', tooLarge:'फाइल 25 MB से छोटी होनी चाहिए।', download:'कॉपी सेव करें', filesEmpty:'रिज़्यूमे, डिग्री, मार्कशीट, फोटो और हस्ताक्षर यहाँ रखें। किसी को भी फॉर्म पर खींचकर छोड़ें।',
    cat_resume:'रिज़्यूमे', cat_degree:'डिग्री', cat_marksheet:'मार्कशीट', cat_certificate:'सर्टिफिकेट', cat_photo:'फोटो या हस्ताक्षर', cat_other:'अन्य',
    alwaysTitle:'साइट अपने आप स्कैन करें', alwaysHint:'सिर्फ भरोसे वाली साइटों के लिए। वरना Vault पेज तभी पढ़ता है जब आप स्कैन दबाते हैं।', alwaysOn:'{site} हमेशा स्कैन करें', alwaysNone:'पहले कोई साइट स्कैन करें।', remove:'बंद करें',
    backupTitle:'बैकअप', backupHint:'हर लिंक और फाइल एक ZIP में।', exportBtn:'सेव करें', importBtn:'वापस लाएँ', exported:'बैकअप सेव हो गया।', imported:'{n} चीज़ें वापस आ गईं।', skipped:'सुरक्षा के लिए {n} छोड़ी गईं।', badBackup:'यह ToSpec Vault का बैकअप नहीं है।',
    wipeTitle:'सब कुछ हटाएँ', wipeHint:'इस डिवाइस से हर लिंक, फाइल और सेटिंग हटा देता है। यह वापस नहीं होगा।', wipe:'सब कुछ हटाएँ', wipeSure:'हाँ, सब कुछ हटाएँ', wiped:'सब कुछ हटा दिया गया।',
    privacyTitle:'प्राइवेसी', p1:'आपकी फाइलें और लिंक इसी डिवाइस पर रहते हैं। कोई अकाउंट, सिंक या सर्वर नहीं।', p2:'आधार, PAN और बैंक की जानकारी कभी नहीं रखी जाती। पहचान के लिए DigiLocker इस्तेमाल करें।', p3:'GitHub से लाने पर सिर्फ आपका लिखा यूज़रनेम GitHub को जाता है।'
  }
};
const CATS = ['resume', 'degree', 'marksheet', 'certificate', 'photo', 'other'];
const DRAG = 'application/x-tospec-vault', TOKEN = 'tospec-vault:';
const DIGILOCKER = 'https://www.digilocker.gov.in/';
const SITE = 'https://drxquantam.github.io/ToSpec/';
const GH = 'https://api.github.com';
const PORTALS = [[/ibps/, 'IBPS'], [/(^|\.)ssc\.(gov|nic)\.in$/, 'SSC'], [/upsc/, 'UPSC'], [/rrb/, 'RRB']];
const ICON = {
  copy:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg>',
  more:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/></svg>',
  caret:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>',
  gear:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2.2"/><circle cx="10" cy="17" r="2.2"/></svg>',
  gh:'<svg viewBox="0 0 24 24" aria-hidden="true" class="fill"><path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.4-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.6 2.4 1.1 3 .9.1-.7.4-1.1.6-1.4-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 0 1 5 0c1.9-1.3 2.7-1 2.7-1 .6 1.4.2 2.4.1 2.7.7.7 1 1.6 1 2.7 0 3.9-2.3 4.7-4.6 5 .4.3.7.9.7 1.9V21c0 .3.2.6.7.5A10 10 0 0 0 12 2z"/></svg>',
  file:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/></svg>',
  plus:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
  target:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/></svg>'
};
const $ = id => document.getElementById(id);
const store = { get(k){ try{ return localStorage.getItem(k); } catch(_){ return null; } }, set(k, v){ try{ localStorage.setItem(k, v); } catch(_){} } };
const params = new URLSearchParams(location.search);
let lang = store.get('vault-lang') || ((navigator.language || '').startsWith('hi') ? 'hi' : 'en');
let tab = 'page', tabId = params.get('tab') ? +params.get('tab') : null, frames = {}, pending = null;
let nodes = [], docs = [], presets = [], overrides = {}, results = {}, editing = null, confirmDel = null;
let openNodes = new Set(), menu = null, query = '', ghBusy = false, ghEditing = false, ghGuess = '';
const urls = new Map();

const t = (k, v = {}) => (STR[lang][k] ?? STR.en[k] ?? k).replace(/\{(\w+)\}/g, (_, x) => v[x] ?? '');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[c]);
const kbOf = n => n/1024 < 10 ? (n/1024).toFixed(1) : String(Math.round(n/1024));
const extOf = name => (String(name).match(/\.([a-z0-9]+)$/i)?.[1] || '').toLowerCase().replace('jpeg', 'jpg');
const shortUrl = u => String(u || '').replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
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
  const size = n => n >= 1024 && n % 1024 === 0 ? n/1024 + ' MB' : n + ' KB';
  if(l.minKb) c.push(t('minKb', { n:size(l.minKb) }));
  if(l.maxKb) c.push(t('maxKb', { n:size(l.maxKb) }));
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
    el.innerHTML = `<div class="empty"><div class="scanmark" aria-hidden="true">${ICON.target}</div><h2>${esc(t('noFields'))}</h2><p>${esc(t('connectHint'))}</p><button class="btn" type="button" data-act="connect">${esc(t('connect'))}</button></div>`;
    return;
  }
  el.innerHTML = list.map(({ fid, f, host }) => {
    const key = fid + ':' + f.id, l = limitsFor(fid, f, host), p = officialFor(host, f.limits.kind);
    const now = pending && pending.tabId === tabId && String(pending.frameId) === fid && pending.fieldId === f.id;
    const title = esc(String(f.title || f.label.split(' · ')[0]).slice(0, 90) || t('field'));
    if(f.limits.aadhaar) return `<article class="field lock" data-key="${esc(key)}"><h3>${title}</h3><p>${esc(t('blocked_aadhaar'))}</p><a class="btn ghost-btn" href="${DIGILOCKER}" target="_blank" rel="noopener">${esc(t('digilocker'))}</a></article>`;
    const res = results[key], o = overrides[key] || {};
    const options = docs.map(d => `<option value="${d.id}">${esc(d.label || d.name)} · ${esc(t('cat_' + d.cat))}</option>`).join('');
    const k = esc(key);
    return `<article class="field ${now ? 'now' : ''} ${res?.ok ? 'is-ok' : ''}" data-key="${k}">
      <div class="fh"><h3>${title}</h3><button class="icon" type="button" data-act="show" title="${esc(t('show'))}" aria-label="${esc(t('show'))}: ${title}">${ICON.target}</button></div>
      <div class="chips">${limitChips(l).map(c => `<span class="chip">${esc(c)}</span>`).join('')}${l.official ? `<span class="chip gold">${esc(t('official', { exam:l.official }))}</span>` : ''}</div>
      ${docs.length ? `<div class="pick"><label class="sr" for="d-${k}">${esc(t('attach'))}</label><select id="d-${k}" data-pick>${options}</select><button class="btn" type="button" data-act="attach" ${res?.busy ? 'disabled' : ''}>${esc(res?.busy ? t('working') : t('attach'))}</button></div>` : `<p class="muted">${esc(t('noDocs'))}</p>`}
      ${res?.text && !res.busy ? `<p class="${res.ok ? 'ok-text' : 'bad-text'}" role="status">${esc(res.text)}</p>` : ''}
      ${p ? `<details class="sub"><summary>${esc(t('asking'))}</summary><p>${esc(lang === 'hi' ? p.explain_hi : p.explain_en)}</p><a href="${SITE}?preset=${p.id}" target="_blank" rel="noopener">ToSpec: ${esc(p.exam)} ${esc(lang === 'hi' ? p.document_hi : p.document)}</a></details>` : ''}
      <details class="sub"><summary>${esc(t('change'))}</summary>
        <div class="grid2">
          <div class="wide"><label class="lbl" for="ty-${k}">${esc(t('types'))}</label><input class="text" id="ty-${k}" data-o="types" value="${esc((o.types || l.types).join(', '))}" placeholder="jpg, pdf"></div>
          <div><label class="lbl" for="mn-${k}">${esc(t('min'))}</label><input class="text" type="number" min="0" id="mn-${k}" data-o="minKb" value="${esc(l.minKb ?? '')}"></div>
          <div><label class="lbl" for="mx-${k}">${esc(t('max'))}</label><input class="text" type="number" min="1" id="mx-${k}" data-o="maxKb" value="${esc(l.maxKb ?? '')}"></div>
          <div><label class="lbl" for="w-${k}">${esc(t('w'))}</label><input class="text" type="number" min="10" id="w-${k}" data-o="w" value="${esc(l.w ?? '')}"></div>
          <div><label class="lbl" for="h-${k}">${esc(t('h'))}</label><input class="text" type="number" min="10" id="h-${k}" data-o="h" value="${esc(l.h ?? '')}"></div>
        </div>
        <div class="row"><button class="btn alt" type="button" data-act="limits">${esc(t('saveLimits'))}</button>${overrides[key] ? `<button class="btn alt" type="button" data-act="unlimits">${esc(t('resetLimits'))}</button>` : ''}</div>
      </details>
    </article>`;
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
function countLinks(id){ return childrenOf(id).reduce((s, c) => s + (c.url ? 1 : 0) + countLinks(c.id), 0); }
function nodeForm(n, parent){
  const id = n ? n.id : 'new-' + (parent || 'root');
  return `<form class="edit" data-form="${esc(id)}" data-parent="${esc(parent || '')}">
    <div><label class="lbl" for="nt-${esc(id)}">${esc(t('title'))}</label><input class="text" id="nt-${esc(id)}" name="title" value="${esc(n?.title || '')}" autocomplete="off"></div>
    <div><label class="lbl" for="nu-${esc(id)}">${esc(t('url'))}</label><input class="text" id="nu-${esc(id)}" name="url" type="url" inputmode="url" value="${esc(n?.url || '')}" placeholder="https://" autocomplete="off"><p class="hint">${esc(t('urlHint'))}</p></div>
    <div class="row"><button class="btn" type="submit">${esc(t('save'))}</button><button class="btn alt" type="button" data-act="cancel">${esc(t('cancel'))}</button></div>
  </form>`;
}
function matches(){
  if(!query) return null;
  const q = query.toLowerCase(), keep = new Set();
  nodes.forEach(n => {
    if(!(n.title + ' ' + (n.url || '')).toLowerCase().includes(q)) return;
    for(let x = n; x; x = nodes.find(p => p.id === x.parent)) keep.add(x.id);
  });
  return keep;
}
function tree(parent, depth, keep){
  const kids = childrenOf(parent).filter(n => !keep || keep.has(n.id));
  const adding = editing === 'new-' + (parent || 'root');
  if(!kids.length && !adding) return '';
  return `<ul class="tree ${depth ? 'nested' : ''}">${kids.map((n, i) => {
    const has = childrenOf(n.id).length > 0, shown = keep ? true : depth === 0 || openNodes.has(n.id);
    const name = esc(n.title), gh = n.source === 'github' && depth === 0;
    return `<li data-node="${n.id}">
      <div class="node ${menu === n.id ? 'menu-open' : ''}">
        ${has ? `<button class="caret ${shown ? 'on' : ''}" type="button" data-act="toggle" aria-expanded="${shown}" aria-label="${esc(t('expand', { name:n.title }))}">${ICON.caret}</button>` : '<span class="caret-gap"></span>'}
        ${n.url
          ? `<button class="link" type="button" data-act="copy" title="${esc(t('copy'))}"><span class="t">${name}<span class="u">${esc(shortUrl(n.url))}</span></span><span class="cp">${ICON.copy}<span>${esc(t('copy'))}</span></span></button>`
          : `<button class="link group" type="button" data-act="toggle" aria-expanded="${shown}"><span class="t">${name}<span class="u">${esc(t('inside', { n:countLinks(n.id) }))}</span></span></button>`}
        ${gh ? `<span class="ghmark" aria-hidden="true">${ICON.gh}</span>` : ''}
        <button class="icon ghost" type="button" data-act="more" aria-expanded="${menu === n.id}" aria-label="${esc(t('more', { name:n.title }))}">${ICON.more}</button>
      </div>
      ${menu === n.id ? `<div class="menu">
        ${n.url ? `<a class="mi" href="${esc(n.url)}" target="_blank" rel="noopener">${esc(t('open'))}</a>` : ''}
        <button class="mi" type="button" data-act="child">${esc(t('addChild'))}</button>
        <button class="mi" type="button" data-act="edit">${esc(t('edit'))}</button>
        <button class="mi" type="button" data-act="up" ${i ? '' : 'disabled'}>${esc(t('up'))}</button>
        <button class="mi" type="button" data-act="down" ${i < kids.length - 1 ? '' : 'disabled'}>${esc(t('down'))}</button>
        <button class="mi danger ${confirmDel === n.id ? 'sure' : ''}" type="button" data-act="del">${esc(confirmDel === n.id ? t('sure') : t('del'))}</button>
      </div>` : ''}
      ${editing === n.id ? nodeForm(n, parent) : ''}
      ${shown || editing === 'new-' + n.id ? tree(n.id, depth + 1, keep) : ''}
    </li>`;
  }).join('')}${adding ? `<li>${nodeForm(null, parent)}</li>` : ''}</ul>`;
}
function ghCard(){
  const login = store.get('vault-gh'), repos = nodes.filter(n => n.source === 'github' && n.ghKey?.startsWith('repo:')).length;
  if(login && !ghEditing) return `<div class="gh synced">${ICON.gh}<span class="grow">${esc(t('ghSynced', { login, n:repos }))}</span>
    <button class="btn alt sm" type="button" data-act="ghSync" ${ghBusy ? 'disabled' : ''}>${esc(ghBusy ? t('ghWorking') : t('ghSync'))}</button><button class="btn alt sm" type="button" data-act="ghChange">${esc(t('ghChange'))}</button></div>`;
  return `<form class="gh" data-gh>
    <div class="ghhead">${ICON.gh}<div><h2>${esc(t('ghTitle'))}</h2><p>${esc(t('ghHint'))}</p></div></div>
    <div class="pick"><label class="sr" for="ghUser">${esc(t('ghUser'))}</label><input class="text" id="ghUser" name="login" placeholder="${esc(t('ghUser'))}" value="${esc(login || ghGuess)}" autocomplete="off" autocapitalize="off" spellcheck="false"><button class="btn" type="submit" ${ghBusy ? 'disabled' : ''}>${esc(ghBusy ? t('ghWorking') : t('ghImport'))}</button></div>
  </form>`;
}
function renderLinks(){
  const keep = matches();
  $('links').innerHTML = `${ghCard()}
    ${nodes.length ? `<div class="search"><label class="sr" for="q">${esc(t('search'))}</label><input class="text" id="q" type="search" placeholder="${esc(t('search'))}" value="${esc(query)}" autocomplete="off"></div>` : ''}
    <div class="treebox">${tree(null, 0, keep)}${keep && !keep.size ? `<p class="muted pad">${esc(t('noMatch', { q:query }))}</p>` : ''}</div>
    <div class="row">${editing === 'new-root' ? '' : `<button class="btn alt" type="button" data-act="add">${ICON.plus}${esc(t('addLink'))}</button>`}
    ${nodes.length ? '' : `<button class="btn link-btn" type="button" data-act="starter">${esc(t('starter'))}</button>`}</div>`;
}

function renderDocs(){
  const keepCat = $('newCat')?.value, keepLabel = $('newLabel')?.value;
  docs.forEach(d => { if(/^image\//.test(d.type) && !urls.has(d.id)) urls.set(d.id, URL.createObjectURL(d.blob)); });
  $('docs').innerHTML = `<div class="add">
      <div class="grid2"><div><label class="lbl" for="newCat">${esc(t('cat'))}</label><select id="newCat">${CATS.map(c => `<option value="${c}">${esc(t('cat_' + c))}</option>`).join('')}</select></div>
      <div><label class="lbl" for="newLabel">${esc(t('label'))}</label><input class="text" id="newLabel" placeholder="${esc(t('labelHint'))}" autocomplete="off"></div></div>
      <button class="btn wide" type="button" data-act="addfile">${ICON.plus}${esc(t('addFile'))}</button></div>
    ${docs.length ? '' : `<p class="muted pad">${esc(t('filesEmpty'))}</p>`}
    ${CATS.filter(c => docs.some(d => d.cat === c)).map(c => `<section class="group-docs"><h3>${esc(t('cat_' + c))}</h3>${docs.filter(d => d.cat === c).map(d => `
      <div class="doc" draggable="true" data-doc="${d.id}">
        <span class="thumb" style="${urls.has(d.id) ? `background-image:url(${urls.get(d.id)})` : ''}">${urls.has(d.id) ? '' : esc((extOf(d.name) || 'file').toUpperCase())}</span>
        <span class="grow"><b>${esc(d.label || d.name)}</b><small>${esc(d.label ? d.name + ', ' : '')}${kbOf(d.size)} KB</small></span>
        <button class="icon ghost" type="button" data-act="save" title="${esc(t('download'))}" aria-label="${esc(t('download'))}: ${esc(d.label || d.name)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg></button>
        <button class="icon ghost ${confirmDel === d.id ? 'sure' : ''}" type="button" data-act="deldoc" title="${esc(confirmDel === d.id ? t('sure') : t('del'))}" aria-label="${esc(confirmDel === d.id ? t('sure') : t('del'))}: ${esc(d.label || d.name)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 7h14M10 7V5h4v2M7 7l1 13h8l1-13"/></svg></button>
      </div>`).join('')}</section>`).join('')}`;
  if(keepCat) $('newCat').value = keepCat;
  if(keepLabel) $('newLabel').value = keepLabel;
}

async function renderSettings(){
  const origin = [...new Set(Object.values(frames).map(f => f.origin).filter(Boolean))][0] || null;
  const reg = await chrome.scripting.getRegisteredContentScripts().catch(() => []);
  $('settings').innerHTML = `<section class="set"><h2>${esc(t('alwaysTitle'))}</h2><p>${esc(t('alwaysHint'))}</p>
      ${origin ? `<button class="btn alt" type="button" data-act="always" data-origin="${esc(origin)}">${esc(t('alwaysOn', { site:new URL(origin).host }))}</button>` : `<p class="muted">${esc(t('alwaysNone'))}</p>`}
      ${reg.map(r => `<div class="row site"><span class="grow">${esc(shortUrl(r.matches[0].replace(/\/\*$/, '')))}</span><button class="btn alt sm" type="button" data-act="never" data-origin="${esc(r.matches[0].replace(/\/\*$/, ''))}">${esc(t('remove'))}</button></div>`).join('')}</section>
    <section class="set"><h2>${esc(t('backupTitle'))}</h2><p>${esc(t('backupHint'))}</p><div class="row"><button class="btn alt" type="button" data-act="export">${esc(t('exportBtn'))}</button><button class="btn alt" type="button" data-act="import">${esc(t('importBtn'))}</button></div></section>
    <section class="set"><h2>${esc(t('privacyTitle'))}</h2><ul><li>${esc(t('p1'))}</li><li>${esc(t('p2'))} <a href="${DIGILOCKER}" target="_blank" rel="noopener">DigiLocker</a></li><li>${esc(t('p3'))}</li></ul></section>
    <section class="set danger-zone"><h2>${esc(t('wipeTitle'))}</h2><p>${esc(t('wipeHint'))}</p><button class="btn danger ${confirmDel === 'all' ? 'sure' : ''}" type="button" data-act="wipe">${esc(t(confirmDel === 'all' ? 'wipeSure' : 'wipe'))}</button></section>`;
}

function render(){
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(n => { n.textContent = t(n.dataset.i18n); });
  document.querySelectorAll('[data-i18n-label]').forEach(n => n.setAttribute('aria-label', t(n.dataset.i18nLabel)));
  $('langBtn').textContent = t('lang');
  $('gearBtn').innerHTML = ICON.gear;
  $('gearBtn').setAttribute('aria-label', t('settings'));
  $('gearBtn').setAttribute('aria-pressed', tab === 'settings');
  const fieldCount = Object.values(frames).reduce((s, f) => s + f.fields.length, 0);
  const counts = { page:fieldCount, links:nodes.filter(n => n.url).length, docs:docs.length };
  document.querySelectorAll('[role=tab]').forEach(b => {
    b.setAttribute('aria-selected', b.dataset.tab === tab); b.tabIndex = b.dataset.tab === tab ? 0 : -1;
    b.querySelector('.n').textContent = counts[b.dataset.tab] || '';
  });
  ['page', 'links', 'docs', 'settings'].forEach(s => { $(s).hidden = s !== tab; });
  const act = document.activeElement;
  const keepSel = act && act !== document.body && !act.closest('[data-form]') ? (act.id ? '#' + CSS.escape(act.id) : act.dataset?.act ? `[data-act="${act.dataset.act}"]` : null) : null;
  const keepIn = act?.closest?.('[data-key],[data-node],[data-doc]');
  const caret = act?.id === 'q' ? act.selectionStart : null;
  if(tab === 'page') renderPage();
  if(tab === 'links') renderLinks();
  if(tab === 'docs') renderDocs();
  if(tab === 'settings') renderSettings();
  if(keepSel){
    const attr = keepIn && ['key', 'node', 'doc'].find(a => keepIn.dataset[a] !== undefined);
    const el = attr ? document.querySelector(`[data-${attr}="${CSS.escape(keepIn.dataset[attr])}"] ${keepSel}`) : document.querySelector(keepSel);
    el?.focus();
    if(el && caret !== null) el.setSelectionRange(caret, caret);
  }
  const f = document.querySelector('[data-form] input');
  if(f && !document.activeElement?.closest('[data-form]')) f.focus();
}

async function guessGitHub(){
  if(tabId === null || store.get('vault-gh')) return;
  const tb = await chrome.tabs.get(tabId).catch(() => null);
  const m = /^https:\/\/github\.com\/([A-Za-z0-9](?:[A-Za-z0-9]|-(?=[A-Za-z0-9])){0,38})(?:[/?#]|$)/.exec(tb?.url || '');
  const reserved = /^(settings|orgs|marketplace|explore|topics|trending|notifications|login|signup|features|pricing|about|search|new|issues|pulls|codespaces|sponsors|apps|enterprise|collections|events|security|site|join)$/i;
  if(m && !reserved.test(m[1])){ ghGuess = m[1]; if(tab === 'links') render(); }
}
async function ghJson(path){
  const r = await fetch(GH + path, { headers:{ Accept:'application/vnd.github+json' }, credentials:'omit', referrerPolicy:'no-referrer' });
  if(r.status === 404) throw 'ghNotFound';
  if(r.status === 403 || r.status === 429) throw 'ghLimit';
  if(!r.ok) throw 'ghFail';
  return r.json();
}
const webUrl = u => { const s = String(u || '').trim(); if(!s) return null; const v = /^https?:\/\//i.test(s) ? s : 'https://' + s; try{ const x = new URL(v); return /^https?:$/.test(x.protocol) ? x.href : null; } catch(_){ return null; } };
async function importGitHub(login){
  login = String(login || '').trim().replace(/^@/, '').replace(/^https?:\/\/github\.com\//i, '').replace(/\/.*$/, '');
  if(!/^[A-Za-z0-9](?:[A-Za-z0-9]|-(?=[A-Za-z0-9])){0,38}$/.test(login)) return note('ghBad');
  ghBusy = true; note(null); render();
  try{
    const user = await ghJson(`/users/${encodeURIComponent(login)}`);
    let repos = [];
    for(let page = 1; page <= 5; page++){
      const batch = await ghJson(`/users/${encodeURIComponent(user.login)}/repos?per_page=100&sort=pushed&page=${page}`);
      repos.push(...batch);
      if(batch.length < 100) break;
    }
    repos = repos.filter(r => !r.fork && !r.archived && !r.private);
    const byKey = new Map(nodes.filter(n => n.source === 'github').map(n => [n.ghKey, n]));
    const seen = new Set();
    const put = async (ghKey, parent, title, url, order) => {
      if(ToSpecRules.guard(title, 'text') || (url && ToSpecRules.guard(url, 'url'))) return null;
      seen.add(ghKey);
      const old = byKey.get(ghKey);
      const n = old ? { ...old, url, parent, title:old.edited ? old.title : title } : { id:VaultDB.id(), parent, title, url, order, source:'github', ghKey };
      await VaultDB.put('nodes', n);
      return n;
    };
    const rootOrder = byKey.get('root')?.order ?? -1;
    const root = await put('root', null, 'GitHub', user.html_url, rootOrder);
    for(const [i, r] of repos.entries()){
      const repo = await put('repo:' + r.name, root.id, r.name, r.html_url, i);
      if(!repo) continue;
      const live = webUrl(r.homepage) || (r.has_pages ? `https://${user.login.toLowerCase()}.github.io/${r.name === user.login.toLowerCase() + '.github.io' ? '' : r.name + '/'}` : null);
      if(live) await put('live:' + r.name, repo.id, t('live'), live, 0);
    }
    const blog = webUrl(user.blog);
    if(blog && !nodes.some(n => n.url === blog && n.source !== 'github')) await put('blog', null, 'Portfolio', blog, rootOrder + 0.5);
    const stale = [...byKey.values()].filter(n => !seen.has(n.ghKey)).map(n => n.id);
    if(stale.length) await VaultDB.remove('nodes', stale.flatMap(id => subtree(id)));
    store.set('vault-gh', user.login);
    ghEditing = false;
    await loadAll();
    note('ghDone', { n:repos.length, login:user.login }, 'ok');
  } catch(e){
    note(typeof e === 'string' ? e : 'ghFail', { login });
  } finally { ghBusy = false; render(); }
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
  else { const n = nodes.find(x => x.id === id); await VaultDB.put('nodes', { ...n, title, url:url || null, edited:true }); }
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
      await VaultDB.put('nodes', { id, parent:par ? ids.get(par) || null : null, title:n.title, url:n.url || null, order:+n.order || 0, ...(n.source === 'github' && typeof n.ghKey === 'string' ? { source:'github', ghKey:n.ghKey, edited:!!n.edited } : {}) });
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
  if(!b || b.disabled) return;
  if(b.dataset.tab){ tab = tab === 'settings' && b.dataset.tab === 'settings' ? 'page' : b.dataset.tab; confirmDel = null; menu = null; note(null); render(); return; }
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
  if(act === 'toggle'){ openNodes.has(node) ? openNodes.delete(node) : openNodes.add(node); return render(); }
  if(act === 'more'){ menu = menu === node ? null : node; return render(); }
  if(act === 'add'){ editing = 'new-root'; menu = null; return render(); }
  if(act === 'child'){ editing = 'new-' + node; openNodes.add(node); menu = null; return render(); }
  if(act === 'edit'){ editing = node; menu = null; return render(); }
  if(act === 'cancel'){ editing = null; return render(); }
  if(act === 'up' || act === 'down') return move(node, act === 'up' ? -1 : 1);
  if(act === 'copy'){
    const n = nodes.find(x => x.id === node);
    await navigator.clipboard.writeText(n.url).catch(() => {});
    b.classList.add('done');
    b.querySelector('.cp span').textContent = t('copied');
    say(t('copied') + ': ' + n.title);
    setTimeout(() => { if(b.isConnected){ b.classList.remove('done'); b.querySelector('.cp span').textContent = t('copy'); } }, 1400);
    return;
  }
  if(act === 'del'){
    if(confirmDel !== node){ confirmDel = node; render(); return; }
    await VaultDB.remove('nodes', subtree(node)); confirmDel = null; menu = null; await loadAll(); return render();
  }
  if(act === 'starter'){
    for(const [title, url] of [['LinkedIn', 'https://www.linkedin.com/in/'], ['LeetCode', 'https://leetcode.com/u/'], ['Portfolio', null]]) await addNode(null, title, url);
    await loadAll(); return render();
  }
  if(act === 'ghSync') return importGitHub(store.get('vault-gh'));
  if(act === 'ghChange'){ ghEditing = true; render(); $('ghUser')?.select(); return; }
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
    confirmDel = null; overrides = {}; results = {}; frames = {}; openNodes.clear(); menu = null; query = '';
    await loadAll(); note('wiped', {}, 'ok'); render();
  }
});
document.addEventListener('submit', e => {
  const f = e.target.closest('[data-form]');
  if(f){ e.preventDefault(); saveForm(f); return; }
  const g = e.target.closest('[data-gh]');
  if(g){ e.preventDefault(); importGitHub(g.login.value); }
});
document.addEventListener('change', e => {
  const sel = e.target.closest('[data-pick]'), key = sel?.closest('[data-key]')?.dataset.key;
  if(key) results[key] = { ...(results[key] || {}), doc:sel.value };
});
document.addEventListener('input', e => { if(e.target.id === 'q'){ query = e.target.value.trim(); renderLinks(); const q = $('q'); q.focus(); q.setSelectionRange(q.value.length, q.value.length); } });
document.addEventListener('keydown', e => {
  if(e.key === 'Escape' && menu){ const id = menu; menu = null; render(); document.querySelector(`[data-node="${id}"] [data-act="more"]`)?.focus(); return; }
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
  chrome.tabs.onUpdated.addListener((id, info) => { if(id === tabId && info.status === 'complete'){ setTimeout(refreshFrames, 600); guessGitHub(); } });
}

(async () => {
  render();
  try{ presets = (await (await fetch('presets.json')).json()).presets; } catch(_){}
  await loadAll();
  await currentTab();
  await refreshFrames();
  guessGitHub();
  pending = (await chrome.storage.session.get('pending')).pending || null;
  render();
})();

