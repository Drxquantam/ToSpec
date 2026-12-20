const VaultDB = (() => {
  let ready = null;
  function open(){
    if(ready) return ready;
    ready = new Promise((ok, no) => {
      const r = indexedDB.open('tospec-vault', 1);
      r.onupgradeneeded = () => {
        const db = r.result;
        if(!db.objectStoreNames.contains('nodes')) db.createObjectStore('nodes', { keyPath:'id' });
        if(!db.objectStoreNames.contains('docs')) db.createObjectStore('docs', { keyPath:'id' });
      };
      r.onsuccess = () => ok(r.result);
      r.onerror = () => no(r.error);
    });
    return ready;
  }
  async function tx(store, mode, fn){
    const db = await open();
    return new Promise((ok, no) => {
      const t = db.transaction(store, mode), s = t.objectStore(store);
      let out;
      Promise.resolve(fn(s)).then(v => { out = v; });
      t.oncomplete = () => ok(out);
      t.onerror = () => no(t.error);
      t.onabort = () => no(t.error);
    });
  }
  const req = r => new Promise((ok, no) => { r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
  return {
    all:store => tx(store, 'readonly', s => req(s.getAll())),
    get:(store, id) => tx(store, 'readonly', s => req(s.get(id))),
    put:(store, value) => tx(store, 'readwrite', s => { s.put(value); }),
    remove:(store, ids) => tx(store, 'readwrite', s => { [].concat(ids).forEach(id => s.delete(id)); }),
    clear:() => Promise.all(['nodes', 'docs'].map(store => tx(store, 'readwrite', s => { s.clear(); }))),
    id:() => Date.now().toString(36) + Math.random().toString(36).slice(2, 8)
  };
})();
