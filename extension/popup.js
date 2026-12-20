const hi = (navigator.language || '').startsWith('hi') || (() => { try{ return localStorage.getItem('vault-lang') === 'hi'; } catch(_){ return false; } })();
if(hi){
  document.documentElement.lang = 'hi';
  document.getElementById('open').textContent = 'इस पेज पर Vault खोलें';
  document.getElementById('msg').textContent = 'आपके लिंक और दस्तावेज़ इसी डिवाइस पर रहते हैं।';
}
let tab = null;
chrome.tabs.query({ active:true, currentWindow:true }).then(([t]) => {
  tab = t;
  if(t) chrome.runtime.sendMessage({ type:'inject', tabId:t.id });
});
document.getElementById('open').addEventListener('click', () => {
  const opened = tab ? chrome.sidePanel.open({ tabId:tab.id }) : chrome.windows.getCurrent().then(w => chrome.sidePanel.open({ windowId:w.id }));
  opened.then(() => window.close(), () => window.close());
});
