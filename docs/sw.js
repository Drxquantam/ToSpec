const VERSION = 'tospec-v3-1';
const SHELL = [
  './', 'index.html', 'presets.json', 'manifest.json', 'fonts/bricolage.woff2',
  'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/apple-touch-icon.png',
  'ibps-po-clerk-photo-signature-thumb-declaration/', 'ssc-signature-10-20-kb/', 'upsc-cse-photo-signature/', 'rrb-signature-30-49-kb/',
  'https://cdn.jsdelivr.net/npm/jszip@3.10.2/dist/jszip.min.js'
];
const CDN = 'https://cdn.jsdelivr.net/';

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => Promise.all(SHELL.map(u =>
    c.add(new Request(u, u.startsWith(CDN) ? { mode:'cors' } : {})).catch(() => {})
  ))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

function fromNetwork(req){
  return Promise.race([
    fetch(req).then(res => {
      if(res.ok){ const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
      return res;
    }),
    new Promise((_, no) => setTimeout(() => no(new Error('slow')), 4000))
  ]);
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if(req.method !== 'GET') return;
  const url = new URL(req.url);
  if(url.origin === location.origin){
    e.respondWith(fromNetwork(req).catch(() =>
      caches.match(req, { ignoreSearch:true }).then(hit => hit || caches.match('index.html'))));
    return;
  }
  if(req.url.startsWith(CDN)){
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
      if(res.ok){ const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
      return res;
    })));
  }
});
