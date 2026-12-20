const SCRIPT = 'dock.js';
const EVERY = 'vault-every-site';

async function migrate(){
  const have = await chrome.storage.local.get('nodes');
  if(Array.isArray(have.nodes)) return;
  const nodes = await new Promise(ok => {
    let r;
    try{ r = indexedDB.open('tospec-vault'); } catch(_){ return ok([]); }
    r.onupgradeneeded = () => { r.transaction.abort(); };
    r.onerror = () => ok([]);
    r.onsuccess = () => {
      const db = r.result;
      if(!db.objectStoreNames.contains('nodes')){ db.close(); return ok([]); }
      const q = db.transaction('nodes').objectStore('nodes').getAll();
      q.onsuccess = () => { db.close(); ok(q.result || []); };
      q.onerror = () => { db.close(); ok([]); };
    };
  });
  await chrome.storage.local.set({ nodes });
}

chrome.runtime.onInstalled.addListener(() => { migrate(); });
chrome.runtime.onStartup.addListener(() => { migrate(); });

async function toggle(tab, how = 'toggle'){
  if(!tab?.id) return;
  try{
    await chrome.scripting.executeScript({ target:{ tabId:tab.id }, files:[SCRIPT] });
    await chrome.tabs.sendMessage(tab.id, { type:'dock', how });
  } catch(_){
    const [open] = await chrome.tabs.query({ url:chrome.runtime.getURL('dock.html') + '*' });
    if(open) return chrome.windows.update(open.windowId, { focused:true });
    chrome.windows.create({ url:chrome.runtime.getURL('dock.html?window=1'), type:'popup', width:400, height:720 });
  }
}

chrome.action.onClicked.addListener(tab => toggle(tab));
chrome.commands.onCommand.addListener((cmd, tab) => { if(cmd === 'toggle-dock') toggle(tab); });

async function setEverySite(on){
  const have = await chrome.scripting.getRegisteredContentScripts({ ids:[EVERY] });
  if(have.length) await chrome.scripting.unregisterContentScripts({ ids:[EVERY] });
  if(on) await chrome.scripting.registerContentScripts([{ id:EVERY, matches:['https://*/*', 'http://*/*'], js:[SCRIPT], runAt:'document_idle', persistAcrossSessions:true }]);
}

chrome.permissions.onRemoved.addListener(p => { if(p.origins?.length) setEverySite(false).catch(() => {}); });

chrome.runtime.onMessage.addListener((msg, sender, reply) => {
  if(!String(sender.url || '').startsWith(chrome.runtime.getURL(''))) return false;
  (async () => {
    if(msg.type === 'everySite'){ await setEverySite(!!msg.on); return { ok:true }; }
    if(msg.type === 'everySiteState') return { on:(await chrome.scripting.getRegisteredContentScripts({ ids:[EVERY] })).length > 0 };
    if(msg.type === 'resetAll'){
      await setEverySite(false);
      await chrome.storage.local.clear();
      await chrome.storage.local.set({ nodes:[] });
      await new Promise(ok => { const r = indexedDB.deleteDatabase('tospec-vault'); r.onsuccess = r.onerror = r.onblocked = () => ok(); });
      return { ok:true };
    }
    return { ok:false };
  })().then(reply, e => reply({ ok:false, error:String(e) }));
  return true;
});
