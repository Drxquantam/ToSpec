const FILES = ['lib/rules.js', 'content.js'];
const SELF = chrome.runtime.getURL('');

chrome.runtime.onInstalled.addListener(() => {
  chrome.sidePanel.setPanelBehavior({ openPanelOnActionClick:false }).catch(() => {});
});

async function inject(tabId){
  try{
    await chrome.scripting.executeScript({ target:{ tabId, allFrames:true }, files:FILES });
    return { ok:true };
  } catch(_){
    try{
      await chrome.scripting.executeScript({ target:{ tabId }, files:FILES });
      return { ok:true, topOnly:true };
    } catch(e){ return { ok:false, error:String(e.message || e) }; }
  }
}

async function frames(tabId){
  const key = 'fields:' + tabId;
  return (await chrome.storage.session.get(key))[key] || {};
}

function siteId(origin){
  return 'vault-' + [...origin].reduce((h, c) => (h*31 + c.charCodeAt(0)) >>> 0, 7).toString(36);
}

async function setAlwaysOn(origin, on){
  const id = siteId(origin);
  const have = await chrome.scripting.getRegisteredContentScripts({ ids:[id] });
  if(have.length) await chrome.scripting.unregisterContentScripts({ ids:[id] });
  if(on) await chrome.scripting.registerContentScripts([{ id, matches:[origin + '/*'], js:FILES, allFrames:true, runAt:'document_idle', persistAcrossSessions:true }]);
}

chrome.tabs.onRemoved.addListener(tabId => chrome.storage.session.remove('fields:' + tabId));
chrome.tabs.onUpdated.addListener((tabId, info) => { if(info.status === 'loading') chrome.storage.session.remove('fields:' + tabId); });

chrome.runtime.onMessage.addListener((msg, sender, reply) => {
  const fromPage = !!sender.tab && sender.id === chrome.runtime.id && !String(sender.url || '').startsWith(SELF);
  const fromUs = String(sender.url || '').startsWith(SELF);
  if(fromPage && msg.type === 'pick') chrome.sidePanel.open({ tabId:sender.tab.id }).catch(() => {});
  (async () => {
    if(fromPage && msg.type === 'fields'){
      const all = await frames(sender.tab.id);
      all[sender.frameId] = { host:String(msg.host || ''), origin:/^https?:\/\//.test(msg.origin) ? msg.origin : null, fields:Array.isArray(msg.fields) ? msg.fields.slice(0, 50) : [], at:Date.now() };
      for(const f of Object.keys(all)) if(f !== String(sender.frameId) && Date.now() - all[f].at > 600000) delete all[f];
      await chrome.storage.session.set({ ['fields:' + sender.tab.id]:all });
      return { ok:true };
    }
    if(fromPage && (msg.type === 'pick' || msg.type === 'drop')){
      const pending = { tabId:sender.tab.id, frameId:sender.frameId, fieldId:msg.fieldId, docId:msg.docId || null, at:Date.now() };
      await chrome.storage.session.set({ pending });
      return { ok:true };
    }
    if(fromUs && msg.type === 'inject') return inject(msg.tabId);
    if(fromUs && msg.type === 'frames') return frames(msg.tabId);
    if(fromUs && msg.type === 'alwaysOn'){ await setAlwaysOn(msg.origin, msg.on); return { ok:true }; }
    if(fromUs && msg.type === 'resetAll'){
      const all = await chrome.scripting.getRegisteredContentScripts();
      if(all.length) await chrome.scripting.unregisterContentScripts({ ids:all.map(s => s.id) });
      await chrome.storage.session.clear();
      return { ok:true };
    }
    return { ok:false };
  })().then(reply, e => reply({ ok:false, error:String(e) }));
  return true;
});
