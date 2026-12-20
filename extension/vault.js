const GH = 'https://api.github.com';
const DIGILOCKER = 'https://www.digilocker.gov.in/';
const STARTER = [['LinkedIn', 'https://www.linkedin.com/in/'], ['LeetCode', 'https://leetcode.com/u/'], ['Portfolio', null]];
const BLOCKED = {
  aadhaar:'For your safety, ToSpec Vault doesn’t store Aadhaar. Use DigiLocker when a form asks for it.',
  pan:'For your safety, ToSpec Vault doesn’t store PAN card details.',
  bank:'For your safety, ToSpec Vault doesn’t store bank account details.'
};
const ICON = {
  gear:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2.2"/><circle cx="10" cy="17" r="2.2"/></svg>',
  fold:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 6l6 6-6 6M5 6l6 6-6 6"/></svg>',
  caret:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>',
  search:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>',
  open:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',
  more:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/></svg>',
  sync:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11a8 8 0 0 0-14.3-4.9L4 8M4 4v4h4M4 13a8 8 0 0 0 14.3 4.9L20 16M20 20v-4h-4"/></svg>',
  plus:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
  edit:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg>',
  up:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg>',
  down:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6"/></svg>',
  del:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 7h14M10 7V5h4v2M7 7l1 13h8l1-13"/></svg>',
  folder:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>',
  gh:'<svg viewBox="0 0 24 24" aria-hidden="true" class="fill"><path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.4-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.6 2.4 1.1 3 .9.1-.7.4-1.1.6-1.4-2.2-.3-4.6-1.1-4.6-5a3.9 3.9 0 0 1 1-2.7c-.1-.3-.5-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 0 1 5 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7a3.9 3.9 0 0 1 1 2.7c0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9V21c0 .3.2.6.7.5A10 10 0 0 0 12 2z"/></svg>'
};
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[c]);
const inWindow = new URLSearchParams(location.search).has('window');

let nodes = [], gh = null, open = new Set(), openSaved = false;
let view = 'links', query = '', menu = null, editing = null, confirmDel = null, ghBusy = false, ghEditing = false, blocked = null, everySite = false;

const kids = p => nodes.filter(n => (n.parent || null) === p).sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
const liveOf = n => n.source === 'github' && n.ghKey?.startsWith('repo:') ? kids(n.id).find(c => c.ghKey?.startsWith('live:')) : null;
const shownKids = n => kids(n.id).filter(c => !(liveOf(n) === c));
const subtree = id => [id, ...kids(id).flatMap(c => subtree(c.id))];
const linkCount = () => nodes.filter(n => n.url).length;
const shortUrl = u => { try{ const x = new URL(u); return (x.host.replace(/^www\./, '') + x.pathname.replace(/\/$/, '') + x.search).slice(0, 120); } catch(_){ return u; } };
const id = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
const webUrl = u => { const s = String(u || '').trim(); if(!s) return null; const v = /^https?:\/\//i.test(s) ? s : 'https://' + s; try{ const x = new URL(v); return /^https?:$/.test(x.protocol) ? x.href : null; } catch(_){ return null; } };

async function load(){
  const s = await chrome.storage.local.get(['nodes', 'gh', 'open']);
  nodes = Array.isArray(s.nodes) ? s.nodes : [];
  gh = s.gh || null;
  if(!gh){ const r = nodes.find(n => n.source === 'github' && n.ghKey === 'root'); const m = /github\.com\/([^/?#]+)/.exec(r?.url || ''); if(m) gh = m[1]; }
  if(Array.isArray(s.open)){ open = new Set(s.open); openSaved = true; }
  else open = new Set(kids(null).map(n => n.id));
}
const saveNodes = () => chrome.storage.local.set({ nodes });
const saveOpen = () => chrome.storage.local.set({ open:[...open] });

let toastTimer;
function toast(msg, kind = ''){
  const t = $('toast');
  t.className = 'toast on ' + kind;
  t.textContent = msg + (t.textContent === msg ? '\u00a0' : '');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { t.className = 'toast'; }, 2600);
}

function hits(){
  if(!query) return null;
  const q = query.toLowerCase(), keep = new Set();
  nodes.forEach(n => {
    if(!(n.title + ' ' + (n.url || '')).toLowerCase().includes(q)) return;
    for(let x = n; x; x = nodes.find(p => p.id === x.parent)) keep.add(x.id);
  });
  return keep;
}
function hl(s){
  const e = esc(s);
  if(!query) return e;
  const q = esc(query).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return e.replace(new RegExp(q, 'ig'), m => `<mark>${m}</mark>`);
}
function glyph(n, isGroup){
  if(n.source === 'github' && n.ghKey === 'root') return `<span class="glyph ghroot">${ICON.gh}</span>`;
  if(isGroup && !n.url) return `<span class="glyph group">${ICON.folder}</span>`;
  let h = '';
  try{ h = new URL(n.url).host.replace(/^www\./, ''); } catch(_){}
  if(/(^|\.)github\.(com|io)$/.test(h)) return `<span class="glyph">${ICON.gh}</span>`;
  const ch = (n.title || h || '?').trim().charAt(0).toUpperCase();
  const hue = [...(h || n.title || '')].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 360, 40);
  return `<span class="glyph" style="background:hsl(${hue} 38% 30%)">${esc(ch)}</span>`;
}

function form(n, parent){
  const fid = n ? n.id : 'new-' + (parent || 'root');
  return `<form class="form" data-form="${fid}" data-parent="${esc(parent || '')}">
    <label>Name<input class="text" name="title" value="${esc(n?.title || '')}" autocomplete="off" required></label>
    <label>Link<input class="text" name="url" value="${esc(n?.url || '')}" placeholder="https://… (leave empty for a folder)" autocomplete="off" spellcheck="false"></label>
    <div class="btns"><button class="btn" type="submit">Save</button><button class="btn alt" type="button" data-act="cancel">Cancel</button></div>
  </form>`;
}

function rows(parent, keep, depth){
  const list = (parent ? shownKids(nodes.find(n => n.id === parent)) : kids(null)).filter(n => !keep || keep.has(n.id));
  const adding = editing === 'new-' + (parent || 'root');
  if(!list.length && !adding) return '';
  return `<ul class="${depth ? '' : 'list'}" role="list">${list.map((n, i) => {
    const sub = shownKids(n), has = sub.length > 0, isOpen = keep ? true : open.has(n.id);
    const live = liveOf(n), isRoot = n.source === 'github' && n.ghKey === 'root';
    const name = esc(n.title);
    const meta = n.url ? hl(shortUrl(n.url)) : `${sub.length} inside`;
    const ghMeta = isRoot && gh ? `@${esc(gh)} · ${nodes.filter(x => x.ghKey?.startsWith('repo:')).length} repos` : null;
    return `<li data-node="${n.id}">
      <div class="row ${menu === n.id ? 'menu-open' : ''}">
        ${has ? `<button class="fold" type="button" data-act="toggle" aria-expanded="${isOpen}" aria-label="${isOpen ? 'Fold' : 'Unfold'} ${name}">${ICON.caret}</button>` : '<span class="gap"></span>'}
        <button class="main" type="button" data-act="${n.url ? 'copy' : 'toggle'}" ${n.url ? `title="${esc(n.url)}" aria-label="Copy ${name} link"` : `aria-expanded="${isOpen}"`}>
          ${glyph(n, has)}<span class="txt"><span class="t">${hl(n.title)}</span><span class="u">${ghMeta || meta}</span></span>
        </button>
        ${live ? `<button class="live" type="button" data-act="copyLive" title="${esc(live.url)}" aria-label="Copy ${name} live site link">Live</button>` : ''}
        <span class="acts">
          ${isRoot ? `<button class="icon sm ${ghBusy ? 'spin' : ''}" type="button" data-act="ghSync" aria-label="Sync GitHub repos" title="Sync repos" ${ghBusy ? 'disabled' : ''}>${ICON.sync}</button>` : ''}
          ${n.url ? `<a class="icon sm" href="${esc(n.url)}" target="_blank" rel="noopener" aria-label="Open ${name} in a new tab" title="Open">${ICON.open}</a>` : ''}
          <button class="icon sm" type="button" data-act="more" aria-expanded="${menu === n.id}" aria-haspopup="true" aria-label="More for ${name}">${ICON.more}</button>
        </span>
        ${menu === n.id ? `<div class="menu" role="menu">
          ${live ? `<a class="mi" role="menuitem" href="${esc(live.url)}" target="_blank" rel="noopener">${ICON.open}Open live site</a>` : ''}
          <button class="mi" role="menuitem" type="button" data-act="child">${ICON.plus}Add inside</button>
          <button class="mi" role="menuitem" type="button" data-act="edit">${ICON.edit}Edit</button>
          <button class="mi" role="menuitem" type="button" data-act="up" ${i ? '' : 'disabled'}>${ICON.up}Move up</button>
          <button class="mi" role="menuitem" type="button" data-act="down" ${i < list.length - 1 ? '' : 'disabled'}>${ICON.down}Move down</button>
          <button class="mi danger" role="menuitem" type="button" data-act="del">${ICON.del}${confirmDel === n.id ? 'Delete for sure' : 'Delete'}</button>
        </div>` : ''}
      </div>
      ${editing === n.id ? form(n, n.parent || null) : ''}
      ${(has && isOpen) || editing === 'new-' + n.id ? rows(n.id, keep, depth + 1) : ''}
    </li>`;
  }).join('')}${adding ? `<li>${form(null, parent)}</li>` : ''}</ul>`;
}

function ghCard(){
  if(gh && !ghEditing) return '';
  return `<form class="gh" data-gh>
    <h2>${ICON.gh}Bring in your GitHub</h2>
    <p>Your profile, every public repo and its live site, in one go.</p>
    <div class="pick"><label class="sr" for="ghUser">GitHub username</label><input class="text" id="ghUser" name="login" placeholder="GitHub username" value="${esc(gh || '')}" autocomplete="off" autocapitalize="off" spellcheck="false">
    <button class="btn" type="submit" ${ghBusy ? 'disabled' : ''}>${ghBusy ? 'Importing…' : 'Import'}</button></div>
  </form>`;
}

function renderLinks(){
  const keep = hits();
  const blockHtml = blocked ? `<div class="block" role="alert"><span>${esc(BLOCKED[blocked])}</span>${blocked === 'aadhaar' ? `<a class="btn alt" href="${DIGILOCKER}" target="_blank" rel="noopener">Use DigiLocker</a>` : ''}</div>` : '';
  const list = rows(null, keep, 0);
  return `${nodes.length ? `<div class="search"><label>${ICON.search}<span class="sr">Search links</span><input id="q" type="search" placeholder="Search links" value="${esc(query)}" autocomplete="off" spellcheck="false"><kbd aria-hidden="true">/</kbd></label></div>` : ''}
    ${ghCard()}${blockHtml}
    ${list || (keep ? `<p class="empty">No links match “${esc(query)}”.</p>` : (nodes.length ? '' : `<div class="empty"><b>Your links live here</b>Click any link to copy it into a form.</div>`))}
    <div class="foot">${editing === 'new-root' ? '' : `<button class="btn alt" type="button" data-act="add">${ICON.plus}Add a link</button>`}
    ${nodes.length ? '' : `<button class="btn alt" type="button" data-act="starter">Add LinkedIn, LeetCode, Portfolio</button>`}</div>`;
}

function renderSettings(){
  let hidden = [];
  return chrome.storage.local.get('dock').then(({ dock }) => {
    hidden = dock?.hiddenSites || [];
    return `<section class="set"><h2>GitHub</h2>
      ${gh ? `<p>Connected as @${esc(gh)}. Sync brings in new repos and keeps names you changed.</p>
        <div class="btns"><button class="btn alt" type="button" data-act="ghSync" ${ghBusy ? 'disabled' : ''}>${ICON.sync}${ghBusy ? 'Syncing…' : 'Sync now'}</button><button class="btn alt" type="button" data-act="ghChange">Change account</button></div>`
        : `<p>Not connected.</p><div class="btns"><button class="btn alt" type="button" data-act="ghChange">Connect GitHub</button></div>`}</section>
    <section class="set"><div class="switch"><div><h2>Show the tab on every site</h2><p>Keeps the small Vault tab on the edge of every page. Chrome will ask to let it read sites.</p></div>
      <button type="button" role="switch" aria-checked="${everySite}" aria-label="Show the tab on every site" data-act="everySite"></button></div></section>
    ${hidden.length ? `<section class="set"><h2>Hidden on</h2>${hidden.map(h => `<div class="site"><span>${esc(h)}</span><button class="btn alt" type="button" data-act="unhide" data-site="${esc(h)}">Show again</button></div>`).join('')}</section>` : ''}
    <section class="set"><h2>Shortcut</h2><p><kbd>Alt</kbd> + <kbd>Shift</kbd> + <kbd>V</kbd> opens and folds the Vault. <kbd>/</kbd> jumps to search, <kbd>Esc</kbd> folds it.</p>
      <div class="btns"><button class="btn alt" type="button" data-act="shortcuts">Change shortcut</button></div></section>
    <section class="set"><h2>Backup</h2><p>One file with every link.</p><div class="btns"><button class="btn alt" type="button" data-act="export">Export</button><button class="btn alt" type="button" data-act="import">Import</button></div></section>
    <section class="set"><h2>Privacy</h2><p>Links stay on this device. Aadhaar, PAN and bank details are never stored. GitHub import only sends the username you type.</p></section>
    <section class="set"><h2>Delete everything</h2><p>Removes every link and setting from this device. This can’t be undone.</p>
      <div class="btns"><button class="btn danger ${confirmDel === 'all' ? 'sure' : ''}" type="button" data-act="wipe">${confirmDel === 'all' ? 'Yes, delete everything' : 'Delete everything'}</button></div></section>`;
  });
}

async function render(){
  $('setBtn').innerHTML = ICON.gear;
  $('foldBtn').innerHTML = ICON.fold;
  $('setBtn').setAttribute('aria-pressed', view === 'settings');
  $('setBtn').setAttribute('aria-label', view === 'settings' ? 'Back to links' : 'Settings');
  const n = linkCount();
  $('count').textContent = n ? `${n} link${n === 1 ? '' : 's'}` : '';
  const act = document.activeElement;
  const node = act?.closest?.('[data-node]')?.dataset.node, actName = act?.dataset?.act, caret = act?.id === 'q' ? act.selectionStart : null, actId = act?.id;
  $('main').innerHTML = view === 'settings' ? await renderSettings() : renderLinks();
  let el = null;
  if(actId && actId !== 'main') el = $(actId);
  else if(node && actName) el = document.querySelector(`[data-node="${node}"] [data-act="${actName}"]`);
  el?.focus({ preventScroll:true });
  if(el && caret !== null) el.setSelectionRange(caret, caret);
  const f = document.querySelector('[data-form] input');
  if(f && !document.activeElement?.closest('[data-form]')) f.focus();
}

async function copyText(text){
  try{ await navigator.clipboard.writeText(text); return true; } catch(_){}
  const ta = document.createElement('textarea');
  ta.value = text; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;opacity:0;left:-999px';
  document.body.append(ta); ta.select();
  let ok = false;
  try{ ok = document.execCommand('copy'); } catch(_){}
  ta.remove();
  return ok;
}
async function copyNode(btn, n, label){
  const ok = await copyText(n.url);
  const u = btn.querySelector('.u');
  const was = u ? u.innerHTML : btn.textContent;
  btn.classList.remove('copied', 'failed'); void btn.offsetWidth;
  btn.classList.add(ok ? 'copied' : 'failed');
  if(u) u.textContent = ok ? 'Copied' : 'Copy failed, use Open';
  else btn.textContent = ok ? 'Copied' : 'Failed';
  toast(ok ? `Copied ${label}` : `Couldn’t copy ${label}. Use Open instead.`, ok ? 'ok' : 'bad');
  setTimeout(() => { if(btn.isConnected){ btn.classList.remove('copied', 'failed'); if(u) u.innerHTML = was; else btn.textContent = was; } }, 1600);
}

async function ghJson(path){
  const r = await fetch(GH + path, { headers:{ Accept:'application/vnd.github+json' }, credentials:'omit', referrerPolicy:'no-referrer' });
  if(r.status === 404) throw 'No GitHub user with that name.';
  if(r.status === 403 || r.status === 429) throw 'GitHub is rate limiting. Try again in an hour.';
  if(!r.ok) throw 'Couldn’t reach GitHub. Check your connection.';
  return r.json();
}
async function importGitHub(login){
  login = String(login || '').trim().replace(/^@/, '').replace(/^https?:\/\/github\.com\//i, '').replace(/\/.*$/, '');
  if(!/^[A-Za-z0-9](?:[A-Za-z0-9]|-(?=[A-Za-z0-9])){0,38}$/.test(login)) return toast('That isn’t a GitHub username.', 'bad');
  ghBusy = true; render();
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
    const put = (ghKey, parent, title, url, order) => {
      if(ToSpecRules.guard(title, 'text') || (url && ToSpecRules.guard(url, 'url'))) return null;
      seen.add(ghKey);
      const old = byKey.get(ghKey);
      const n = old ? { ...old, url, parent, title:old.edited ? old.title : title } : { id:id(), parent, title, url, order, source:'github', ghKey };
      nodes = nodes.filter(x => x.id !== n.id).concat(n);
      return n;
    };
    const rootOrder = byKey.get('root')?.order ?? -1;
    const root = put('root', null, 'GitHub', user.html_url, rootOrder);
    for(const [i, r] of repos.entries()){
      const repo = put('repo:' + r.name, root.id, r.name, r.html_url, i);
      if(!repo) continue;
      const lower = user.login.toLowerCase();
      const live = webUrl(r.homepage) || (r.has_pages ? `https://${lower}.github.io/${r.name.toLowerCase() === lower + '.github.io' ? '' : r.name + '/'}` : null);
      if(live) put('live:' + r.name, repo.id, 'Live site', live, 0);
    }
    const blog = webUrl(user.blog);
    if(blog && !nodes.some(n => n.url === blog && n.source !== 'github')) put('blog', null, 'Portfolio', blog, rootOrder + 0.5);
    const stale = [...byKey.values()].filter(n => !seen.has(n.ghKey)).flatMap(n => subtree(n.id));
    nodes = nodes.filter(n => !stale.includes(n.id));
    gh = user.login; ghEditing = false;
    open.add(root.id);
    await chrome.storage.local.set({ nodes, gh, open:[...open] });
    toast(`Imported ${repos.length} repos from @${user.login}.`, 'ok');
  } catch(e){
    toast(typeof e === 'string' ? e : 'Couldn’t reach GitHub. Check your connection.', 'bad');
  } finally { ghBusy = false; render(); }
}

async function saveForm(f){
  const title = f.title.value.trim(), url = f.url.value.trim();
  if(!title) return toast('Give it a name.', 'bad');
  if(url && !/^https?:\/\/\S+$/i.test(url)) return toast('Links start with https://', 'bad');
  const why = ToSpecRules.guard(title, 'text') || (url && ToSpecRules.guard(url, 'url'));
  if(why){ blocked = why; return render(); }
  blocked = null;
  const fid = f.dataset.form;
  if(fid.startsWith('new-')){
    const parent = f.dataset.parent || null;
    nodes.push({ id:id(), parent, title, url:url || null, order:kids(parent).length });
    if(parent) open.add(parent);
  } else nodes = nodes.map(n => n.id === fid ? { ...n, title, url:url || null, edited:true } : n);
  editing = null;
  await chrome.storage.local.set({ nodes, open:[...open] });
  render();
}
async function move(nid, dir){
  const n = nodes.find(x => x.id === nid), sib = kids(n.parent || null), i = sib.findIndex(x => x.id === nid), j = i + dir;
  if(j < 0 || j >= sib.length) return;
  [sib[i], sib[j]] = [sib[j], sib[i]];
  const order = new Map(sib.map((x, k) => [x.id, k]));
  nodes = nodes.map(x => order.has(x.id) ? { ...x, order:order.get(x.id) } : x);
  await saveNodes(); render();
}

function download(text, name){
  const a = document.createElement('a'), u = URL.createObjectURL(new Blob([text], { type:'application/json' }));
  a.href = u; a.download = name; document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(u), 30000);
}
async function importFile(file){
  let data;
  try{ data = JSON.parse(await file.text()); } catch(_){ return toast('That isn’t a Vault backup.', 'bad'); }
  if(data?.app !== 'tospec-vault' || !Array.isArray(data.nodes)) return toast('That isn’t a Vault backup.', 'bad');
  const map = new Map(), have = new Set(nodes.map(n => n.id)), bad = new Set();
  let added = 0, skipped = 0;
  const ok = n => typeof n.title === 'string' && n.title && (!n.url || /^https?:\/\//i.test(n.url)) && !ToSpecRules.guard(n.title, 'text') && !(n.url && ToSpecRules.guard(n.url, 'url'));
  const rest = [...data.nodes];
  for(let pass = 0; pass < 20 && rest.length; pass++){
    for(let i = rest.length - 1; i >= 0; i--){
      const n = rest[i], par = n.parent || null;
      if(par && !map.has(par) && !bad.has(par) && data.nodes.some(x => x.id === par)) continue;
      rest.splice(i, 1);
      if(bad.has(par) || !ok(n)){ bad.add(n.id); skipped++; continue; }
      const nid = have.has(n.id) ? id() : String(n.id || id());
      map.set(n.id, nid);
      nodes.push({ id:nid, parent:par ? map.get(par) || null : null, title:n.title, url:n.url || null, order:+n.order || 0,
        ...(n.source === 'github' && typeof n.ghKey === 'string' ? { source:'github', ghKey:n.ghKey, edited:!!n.edited } : {}) });
      added++;
    }
  }
  await saveNodes();
  toast(`Imported ${added} links.${skipped ? ` ${skipped} skipped for your safety.` : ''}`, 'ok');
  render();
}

const post = m => { if(!inWindow) parent.postMessage({ vault:m }, '*'); };

document.addEventListener('click', async e => {
  const b = e.target.closest('[data-act]');
  if(!b){ if(menu && !e.target.closest('.menu')){ menu = null; render(); } return; }
  const act = b.dataset.act, nid = b.closest('[data-node]')?.dataset.node, n = nodes.find(x => x.id === nid);
  if(act !== 'del' && act !== 'wipe') confirmDel = null;
  if(act !== 'more' && act !== 'del') menu = null;
  if(act === 'collapse') return post('collapse');
  if(act === 'settings'){ view = view === 'settings' ? 'links' : 'settings'; editing = null; return render(); }
  if(act === 'toggle'){ open.has(nid) ? open.delete(nid) : open.add(nid); saveOpen(); return render(); }
  if(act === 'copy') return copyNode(b, n, n.title);
  if(act === 'copyLive'){ const l = liveOf(n); return copyNode(b, l, n.title + ' live site'); }
  if(act === 'more'){ menu = menu === nid ? null : nid; await render(); if(menu) document.querySelector(`[data-node="${nid}"] .menu .mi`)?.focus(); return; }
  if(act === 'child'){ editing = 'new-' + nid; open.add(nid); return render(); }
  if(act === 'edit'){ editing = nid; return render(); }
  if(act === 'cancel'){ editing = null; return render(); }
  if(act === 'add'){ editing = 'new-root'; return render(); }
  if(act === 'up' || act === 'down') return move(nid, act === 'up' ? -1 : 1);
  if(act === 'del'){
    if(confirmDel !== nid){ confirmDel = nid; return render(); }
    const gone = subtree(nid);
    nodes = nodes.filter(x => !gone.includes(x.id)); confirmDel = null; menu = null;
    await saveNodes(); toast(`Deleted ${n.title}.`); return render();
  }
  if(act === 'starter'){
    STARTER.forEach(([title, url], i) => nodes.push({ id:id(), parent:null, title, url, order:i }));
    await saveNodes(); return render();
  }
  if(act === 'ghSync') return gh ? importGitHub(gh) : null;
  if(act === 'ghChange'){ ghEditing = true; view = 'links'; await render(); return $('ghUser')?.focus(); }
  if(act === 'everySite'){
    const want = !everySite;
    if(want){
      let granted = false;
      try{ granted = await chrome.permissions.request({ origins:['https://*/*', 'http://*/*'] }); } catch(_){
        chrome.windows.create({ url:chrome.runtime.getURL('dock.html?window=1&view=settings'), type:'popup', width:400, height:720 });
        return;
      }
      if(!granted) return toast('Chrome didn’t allow it, so the tab shows only after you click the Vault icon.');
    }
    await chrome.runtime.sendMessage({ type:'everySite', on:want });
    if(!want) chrome.permissions.remove({ origins:['https://*/*', 'http://*/*'] }).catch(() => {});
    everySite = want;
    toast(want ? 'The Vault tab will show on every site.' : 'The Vault tab shows only after you click the icon.', 'ok');
    return render();
  }
  if(act === 'unhide'){
    const { dock } = await chrome.storage.local.get('dock');
    await chrome.storage.local.set({ dock:{ ...(dock || {}), hiddenSites:(dock?.hiddenSites || []).filter(s => s !== b.dataset.site) } });
    return render();
  }
  if(act === 'shortcuts') return chrome.tabs.create({ url:'chrome://extensions/shortcuts' });
  if(act === 'export'){ download(JSON.stringify({ app:'tospec-vault', version:2, exported:new Date().toISOString(), nodes }, null, 2), `tospec-vault-links-${new Date().toISOString().slice(0, 10)}.json`); return toast('Backup saved.', 'ok'); }
  if(act === 'import') return $('importInput').click();
  if(act === 'wipe'){
    if(confirmDel !== 'all'){ confirmDel = 'all'; return render(); }
    await chrome.runtime.sendMessage({ type:'resetAll' });
    nodes = []; gh = null; open.clear(); confirmDel = null; everySite = false; view = 'links';
    toast('Everything was deleted.', 'ok');
    return render();
  }
});

document.addEventListener('submit', e => {
  e.preventDefault();
  if(e.target.matches('[data-form]')) saveForm(e.target);
  if(e.target.matches('[data-gh]')) importGitHub(e.target.login.value);
});
document.addEventListener('input', e => {
  if(e.target.id === 'q'){ query = e.target.value.trim(); render(); }
});
$('importInput').addEventListener('change', e => { const f = e.target.files[0]; e.target.value = ''; if(f) importFile(f); });

document.addEventListener('keydown', e => {
  const typing = e.target.matches('input,textarea');
  if(e.key === '/' && !typing){ const q = $('q'); if(q){ e.preventDefault(); q.focus(); q.select(); } return; }
  if(e.key === 'Escape'){
    if(menu){ const m = menu; menu = null; render().then(() => document.querySelector(`[data-node="${m}"] [data-act="more"]`)?.focus()); return; }
    if(editing){ editing = null; render(); return; }
    if(e.target.id === 'q' && query){ query = ''; render(); return; }
    if(view === 'settings'){ view = 'links'; render(); return; }
    return post('collapse');
  }
  if((e.key === 'ArrowDown' || e.key === 'ArrowUp') && !typing || (e.key === 'ArrowDown' && e.target.id === 'q')){
    const all = [...document.querySelectorAll('.menu-open .mi:not([disabled])')].length && e.target.closest('.menu')
      ? [...document.querySelectorAll('.menu .mi:not([disabled])')]
      : [...document.querySelectorAll('.main')];
    if(!all.length) return;
    e.preventDefault();
    const i = all.indexOf(e.target);
    const next = e.target.id === 'q' ? all[0] : all[Math.min(Math.max(i + (e.key === 'ArrowDown' ? 1 : -1), 0), all.length - 1)];
    next?.focus();
  }
  if((e.key === 'ArrowRight' || e.key === 'ArrowLeft') && e.target.matches('.main')){
    const nid = e.target.closest('[data-node]').dataset.node;
    const has = !!e.target.closest('.row').querySelector('.fold');
    if(has && (e.key === 'ArrowRight') !== open.has(nid)){ e.preventDefault(); open.has(nid) ? open.delete(nid) : open.add(nid); saveOpen(); render(); }
  }
});

chrome.storage.onChanged.addListener((ch, area) => {
  if(area !== 'local') return;
  if(ch.nodes){ nodes = Array.isArray(ch.nodes.newValue) ? ch.nodes.newValue : []; if(!document.activeElement?.closest('[data-form],[data-gh]')) render(); }
  if(ch.gh) gh = ch.gh.newValue || null;
});
addEventListener('message', e => {
  if(e.source !== parent || !e.data || e.data.vault !== 'shown') return;
  const q = $('q') || document.querySelector('.main');
  q?.focus({ preventScroll:true });
});

(async () => {
  if(inWindow) document.body.classList.add('window');
  if(new URLSearchParams(location.search).get('view') === 'settings') view = 'settings';
  await load();
  everySite = (await chrome.runtime.sendMessage({ type:'everySiteState' }).catch(() => null))?.on || false;
  await render();
  post('ready');
})();
