import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'docs');
const SITE = 'https://drxquantam.github.io/ToSpec/';
const { presets, updated } = JSON.parse(fs.readFileSync(path.join(root, 'presets.json'), 'utf8'));
const byId = id => presets.find(p => p.id === id);

const PAGES = [
  { slug:'ibps-po-clerk-photo-signature-thumb-declaration', ids:['ibps_photo','ibps_sign','ibps_thumb','ibps_decl'],
    title:'IBPS PO, Clerk photo, signature, thumb and declaration size (official)',
    h1:'IBPS photo, signature, left thumb and declaration size',
    desc:'Official IBPS upload sizes: photo 200×230 px 20–50 KB, signature 140×60 px 10–20 KB, thumb 240×240 px 20–50 KB, declaration 800×400 px 50–100 KB. Make all four free.',
    intro:'IBPS forms for PO, Clerk (CSA), SO and RRB ask for four scanned files. These are the sizes from the IBPS notification, with a free tool that makes each file, or all four in one ZIP.',
    set:true },
  { slug:'ssc-signature-10-20-kb', ids:['ssc_sign_6x2','ssc_sign','ssc_photo'],
    title:'SSC signature size 10–20 KB, 6 × 2 cm (official notice)',
    h1:'SSC signature size: 10–20 KB',
    desc:'SSC CGL, CHSL and other SSC forms need a JPG signature of 10–20 KB, about 6.0 × 2.0 cm. The photo is taken live. Make your signature file free, on your phone.',
    intro:'Current SSC forms take your photo live through the camera, so the only image you upload is the signature. SSC gives the size in cm, not pixels, and rejects small (“miniature”) signatures.' },
  { slug:'upsc-cse-photo-signature', ids:['upsc_photo','upsc_sign'],
    title:'UPSC CSE photo 20–200 KB and triple signature 350–500 px (official)',
    h1:'UPSC photo and triple signature size',
    desc:'UPSC needs a JPG photo of 20–200 KB with the face covering 75%, and one image with three signatures, 350–500 px and 20–100 KB. Make both free.',
    intro:'UPSC asks for a photo and one image with your signature three times, one below the other. The portal also takes a live photo and matches it with the uploaded one.' },
  { slug:'rrb-signature-30-49-kb', ids:['rrb_sign'],
    title:'RRB signature size 30–49 KB, 140 × 60 px, 100 DPI',
    h1:'RRB signature size: 30–49 KB',
    desc:'RRB forms need a JPG signature of 30–49 KB, at least 140 × 60 px and 100 DPI, in a 35 × 20 mm box. RRB photos are taken live. Make your signature free.',
    intro:'Railway Recruitment Board forms take the photo live, so you only upload a signature. Limits can differ between notices, so check your own CEN.' }
];

const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' })[c]);
const date = d => new Date(d + 'T00:00:00Z').toLocaleDateString('en-GB', { day:'numeric', month:'short', year:'numeric', timeZone:'UTC' });
const pxText = p => ({ exact:`${p.w} × ${p.h} px`, min:`at least ${p.px_check.w} × ${p.px_check.h} px (we make ${p.w} × ${p.h})`,
  range:`${p.px_check.min}–${p.px_check.max} px each side (we make ${p.w} × ${p.h})`, ratio:`no official size (we make ${p.w} × ${p.h})`, none:`no official size (we make ${p.w} × ${p.h})` })[p.px_check.mode];

const CSS = `*{box-sizing:border-box}body{margin:0;font:17px/1.6 system-ui,-apple-system,"Segoe UI",Roboto,"Noto Sans","Noto Sans Devanagari",sans-serif;color:#14202e;background:#eef2f6}
header{background:#0f2338;color:#fff;padding:16px}header a{color:#fff;font-weight:700;text-decoration:none;font-size:20px}
main{max-width:760px;margin:0 auto;padding:20px 16px 48px}h1{font-size:clamp(26px,6vw,36px);line-height:1.2;margin:8px 0 12px}h2{font-size:22px;margin:32px 0 10px}h3{font-size:18px;margin:20px 0 6px}
a{color:#0b57a4}.card{background:#fff;border:1px solid #d3dce5;border-radius:16px;padding:18px;margin:16px 0}
.btn{display:inline-flex;align-items:center;min-height:48px;padding:10px 20px;border-radius:12px;background:#0b57a4;color:#fff;font-weight:700;text-decoration:none;margin:4px 8px 4px 0}
.btn:focus-visible,a:focus-visible,summary:focus-visible{outline:3px solid #f0a81c;outline-offset:2px}
table{width:100%;border-collapse:collapse;font-size:16px}th,td{text-align:left;padding:9px 8px;border-top:1px solid #d3dce5;vertical-align:top}th{width:38%}
.ok{background:#e6f5ec;color:#0a6b3d;border-radius:10px;padding:10px 12px}.warn{background:#fff4dc;color:#7a4b00;border-radius:10px;padding:10px 12px}
details{border-top:1px solid #d3dce5}summary{min-height:48px;display:flex;align-items:center;font-weight:600;cursor:pointer}ul{padding-left:22px}li{margin:4px 0}
.small{font-size:15px;color:#4b5b6c}footer{max-width:760px;margin:0 auto;padding:0 16px 40px;font-size:15px;color:#4b5b6c}`;

function card(p){
  return `<section class="card" id="${p.id}">
<h2>${esc(p.exam)} ${esc(p.document.toLowerCase())}</h2>
<p class="${p.verified ? 'ok' : 'warn'}">${p.verified ? `✓ From official notice · Last checked: ${date(p.verified_on)}` : '⚠ Not yet verified, check your notification'} · <a href="${esc(p.source_url)}" rel="noopener">${esc(p.source_title)}</a></p>
<table>
<tr><th>Pixel size</th><td>${esc(pxText(p))}</td></tr>
<tr><th>File size</th><td>${p.minKb}–${p.maxKb} KB</td></tr>
<tr><th>Format</th><td>JPG / JPEG</td></tr>
<tr><th>DPI</th><td>${p.dpi_min ? `${p.dpi_min} or more (we use ${p.dpi})` : `not stated (we use ${p.dpi})`}</td></tr>
</table>
<h3>What is this asking for?</h3>
<p>${esc(p.explain_en)}</p>
<p lang="hi">${esc(p.explain_hi)}</p>
<h3>Rules</h3>
<ul>${p.rules.map(r => `<li>${esc(r)}</li>`).join('')}</ul>
${p.notes ? `<p class="small">${esc(p.notes)}</p>` : ''}
<p><a class="btn" href="../?preset=${p.id}">Make my ${esc(p.document.toLowerCase())}</a><a class="btn" style="background:#fff;color:#0b57a4;border:1.5px solid #0b57a4" href="../?preset=${p.id}&amp;mode=check">Check a file I have</a></p>
</section>`;
}

function page(cfg){
  const list = cfg.ids.map(byId);
  const faq = list.map(p => ({ q:`Why is ${/^[AEFHILMNORSX]/.test(p.exam) ? 'an' : 'a'} ${p.exam} ${p.document.toLowerCase()} rejected?`, a:p.rejections_en.join('. ') + '.', src:p.rejections_url }));
  faq.push({ q:'Do my photos get uploaded to ToSpec?', a:'No. The photo is resized and compressed inside your browser. It never leaves your device.' });
  const ld = { '@context':'https://schema.org', '@type':'FAQPage', mainEntity:faq.map(f => ({ '@type':'Question', name:f.q, acceptedAnswer:{ '@type':'Answer', text:f.a } })) };
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(cfg.title)}</title>
<meta name="description" content="${esc(cfg.desc)}">
<link rel="canonical" href="${SITE}${cfg.slug}/">
<link rel="icon" href="../icons/icon.svg" type="image/svg+xml">
<meta name="theme-color" content="#0f2338">
<meta property="og:title" content="${esc(cfg.title)}">
<meta property="og:description" content="${esc(cfg.desc)}">
<meta property="og:url" content="${SITE}${cfg.slug}/">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
<style>${CSS}</style>
</head>
<body>
<header><a href="../">ToSpec</a></header>
<main>
<h1>${esc(cfg.h1)}</h1>
<p>${esc(cfg.intro)}</p>
${cfg.set ? `<p><a class="btn" href="../?mode=set">Make all four and download a ZIP</a></p>` : ''}
${list.map(card).join('\n')}
<h2>Common rejection reasons</h2>
${faq.map(f => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}${f.src ? ` <a href="${esc(f.src)}" rel="noopener">Source</a>` : ''}</p></details>`).join('\n')}
<h2>px, cm, DPI and KB</h2>
<ul><li><b>px</b>: the dots that make up the image.</li><li><b>cm</b>: the printed size, px ÷ DPI × 2.54.</li><li><b>DPI</b>: dots per inch when printed, a label inside the file.</li><li><b>KB</b>: how heavy the file is.</li></ul>
</main>
<footer><p>Your files never leave your device. ToSpec is free and is not run by any exam body. Rules change every cycle, so check your own notification before you submit. Sizes last reviewed ${date(updated)}.</p><p><a href="../">Open ToSpec</a></p></footer>
</body>
</html>
`;
}

for(const cfg of PAGES){
  fs.mkdirSync(path.join(root, cfg.slug), { recursive:true });
  fs.writeFileSync(path.join(root, cfg.slug, 'index.html'), page(cfg));
}
const urls = ['', ...PAGES.map(p => p.slug + '/')];
fs.writeFileSync(path.join(root, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url><loc>${SITE}${u}</loc><lastmod>${updated}</lastmod></url>`).join('\n')}
</urlset>
`);
fs.writeFileSync(path.join(root, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}sitemap.xml\n`);
console.log('wrote', PAGES.length, 'pages, sitemap.xml, robots.txt');
