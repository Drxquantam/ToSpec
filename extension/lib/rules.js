(function(root){
  const MIME = { jpg:'image/jpeg', jpeg:'image/jpeg', png:'image/png', pdf:'application/pdf', webp:'image/webp', gif:'image/gif', heic:'image/heic', doc:'application/msword', docx:'application/vnd.openxmlformats-officedocument.wordprocessingml.document' };
  const num = s => parseFloat(String(s).replace(',', '.'));
  const toKb = (v, unit) => Math.round(num(v) * (/m/i.test(unit || 'kb') ? 1024 : 1) * 100) / 100;
  const KB = '(kb|kib|mb|mib|k\\.?b\\.?|m\\.?b\\.?)';

  function typesFrom(accept, text){
    const out = new Set();
    String(accept || '').split(',').map(s => s.trim().toLowerCase()).filter(Boolean).forEach(a => {
      if(a === 'image/*'){ out.add('jpg'); out.add('png'); return; }
      if(a.startsWith('.')) a = a.slice(1);
      const ext = Object.keys(MIME).find(k => k === a || MIME[k] === a);
      if(ext) out.add(ext === 'jpeg' ? 'jpg' : ext);
    });
    if(!out.size){
      const said = String(text || '').toLowerCase().match(/\b(jpe?g|png|pdf|docx?|webp)\b/g) || [];
      said.forEach(x => out.add(x === 'jpeg' ? 'jpg' : x));
    }
    return [...out];
  }

  function parseLimits(text, accept){
    const s = ' ' + String(text || '').replace(/\s+/g, ' ') + ' ';
    const out = { types:typesFrom(accept, s), minKb:null, maxKb:null, w:null, h:null, dpi:null, kind:null, aadhaar:false };
    let m = s.match(new RegExp(`(\\d+(?:[.,]\\d+)?)\\s*${KB}?\\s*(?:-|–|—|to|and|~)\\s*(\\d+(?:[.,]\\d+)?)\\s*${KB}`, 'i'));
    if(m){ out.minKb = toKb(m[1], m[2] || m[4]); out.maxKb = toKb(m[3], m[4]); }
    if(out.maxKb === null){
      m = s.match(new RegExp(`(?:max(?:imum)?|up\\s*to|upto|(?:not|no)\\s+(?:more\\s+than|exceed(?:ing)?)|less\\s+than|under|within|limit|≤|<=?)[^0-9]{0,24}?(\\d+(?:[.,]\\d+)?)\\s*${KB}`, 'i'))
        || s.match(new RegExp(`(\\d+(?:[.,]\\d+)?)\\s*${KB}\\s*(?:max(?:imum)?|or\\s+less|limit)`, 'i'));
      if(m) out.maxKb = toKb(m[1], m[2]);
    }
    if(out.minKb === null){
      m = s.match(new RegExp(`(?:min(?:imum)?|at\\s+least|(?<!\\b(?:not|no)\\s+)more\\s+than|not\\s+less\\s+than)[^0-9]{0,24}?(\\d+(?:[.,]\\d+)?)\\s*${KB}`, 'i'));
      if(m) out.minKb = toKb(m[1], m[2]);
    }
    m = s.match(/(\d{2,4})\s*(?:px|pixels?)?\s*[x×*]\s*(\d{2,4})(?!\s*(?:cm|mm|in|inch))\s*(px|pixels?)?/i);
    if(m && (m[3] || /pixel|px/i.test(s.slice(Math.max(0, m.index - 30), m.index + m[0].length + 30)))){ out.w = +m[1]; out.h = +m[2]; }
    m = s.match(/(\d{2,4})\s*dpi/i);
    if(m) out.dpi = +m[1];
    const k = s.toLowerCase();
    out.kind = /thumb/.test(k) ? 'thumb' : /declaration/.test(k) ? 'declaration' : /signature|\bsign\b/.test(k) ? 'signature'
      : /resume|\bcv\b|curriculum/.test(k) ? 'resume' : /mark\s*sheet|marksheet|transcript/.test(k) ? 'marksheet'
      : /degree|diploma|certificate/.test(k) ? 'certificate' : /photo|photograph|picture|selfie/.test(k) ? 'photo' : null;
    out.aadhaar = /aadh?aa?r|adhaa?r|uidai/i.test(k);
    if(out.minKb !== null && out.maxKb !== null && out.minKb > out.maxKb) [out.minKb, out.maxKb] = [out.maxKb, out.minKb];
    return out;
  }

  const AADHAAR_WORD = /aadh?aa?r|adhaa?r|uidai|unique identification authority/i;
  const AADHAAR_NUM = /(?<!\d)\d{4}([\s-]?)\d{4}\1\d{4}(?!\d)/;
  const AADHAAR_NUM_GROUPED = /(?<!\d)\d{4}[\s-]\d{4}[\s-]\d{4}(?!\d)/;
  const PAN_NUM = /(?<![a-z0-9])[a-z]{5}\d{4}[a-z](?![a-z0-9])/i;
  const PAN_WORD = /\bpan\s*card\b|\bpancard\b|permanent account number|income tax department/i;
  const BANK_WORD = /passbook|bank\s*(?:account|statement|details|a\/?c\b)|cancel+ed\s*cheque|\bifsc\b|account\s*(?:no|number)\b|\bmicr\b/i;
  const IFSC = /(?<![a-z0-9])[a-z]{4}0[a-z0-9]{6}(?![a-z0-9])/i;

  function guard(value, kind){
    let s = String(value || '');
    if(kind === 'url'){ try{ s = decodeURIComponent(s); } catch(_){} }
    const n = s.replace(/[_.]+/g, ' ');
    if(AADHAAR_WORD.test(n)) return 'aadhaar';
    if(kind === 'url' ? AADHAAR_NUM_GROUPED.test(n) : AADHAAR_NUM.test(n)) return 'aadhaar';
    if(PAN_WORD.test(n) || (kind === 'name' && /(?:^|\s|-)pan(?:\s|-|$)/i.test(n))) return 'pan';
    if(kind !== 'url' && PAN_NUM.test(n)) return 'pan';
    if(BANK_WORD.test(n)) return 'bank';
    if(kind !== 'url' && IFSC.test(n)) return 'bank';
    return null;
  }

  function guardText(text){
    const s = String(text || '');
    if(AADHAAR_WORD.test(s)) return 'aadhaar';
    if(PAN_WORD.test(s) && PAN_NUM.test(s)) return 'pan';
    if(IFSC.test(s) && /account/i.test(s) && /\bbank\b/i.test(s)) return 'bank';
    return null;
  }

  const api = { parseLimits, typesFrom, guard, guardText, MIME };
  root.ToSpecRules = api;
  if(typeof module !== 'undefined') module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
