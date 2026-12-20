const VaultPdf = (() => {
  const enc = s => new TextEncoder().encode(s);

  function fromJpeg(jpeg, w, h, dpi = 150){
    const pw = +(w*72/dpi).toFixed(2), ph = +(h*72/dpi).toFixed(2);
    const draw = enc(`q ${pw} 0 0 ${ph} 0 0 cm /Im0 Do Q`);
    const parts = [], offsets = [];
    let size = 0;
    const push = b => { const u = typeof b === 'string' ? enc(b) : b; parts.push(u); size += u.length; };
    push('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');
    const obj = (n, body, stream) => {
      offsets[n] = size;
      push(`${n} 0 obj\n${body}\n`);
      if(stream){ push('stream\n'); push(stream); push('\nendstream\n'); }
      push('endobj\n');
    };
    obj(1, '<< /Type /Catalog /Pages 2 0 R >>');
    obj(2, '<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
    obj(3, `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pw} ${ph}] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>`);
    obj(4, `<< /Type /XObject /Subtype /Image /Width ${w} /Height ${h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpeg.length} >>`, jpeg);
    obj(5, `<< /Length ${draw.length} >>`, draw);
    const xref = size;
    push(`xref\n0 6\n0000000000 65535 f \n${offsets.slice(1).map(o => String(o).padStart(10, '0') + ' 00000 n \n').join('')}trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`);
    return new Blob(parts, { type:'application/pdf' });
  }

  async function inflate(part){
    const reader = new Blob([part]).stream().pipeThrough(new DecompressionStream('deflate')).getReader();
    const dec = new TextDecoder('latin1');
    let out = '';
    try{
      for(;;){
        const { done, value } = await reader.read();
        if(done) break;
        out += dec.decode(value, { stream:true });
        if(out.length > 2e6) break;
      }
    } catch(_){}
    return out;
  }

  async function text(bytes){
    const raw = new TextDecoder('latin1').decode(bytes);
    let out = raw.replace(/[^\x20-\x7e\n]+/g, ' ');
    const re = /stream\r?\n/g;
    let m, n = 0;
    while((m = re.exec(raw)) && n < 200){
      n++;
      const start = m.index + m[0].length, end = raw.indexOf('endstream', start);
      if(end < 0) break;
      const head = raw.slice(Math.max(0, m.index - 300), m.index);
      if(!/FlateDecode/.test(head) || /Subtype\s*\/Image/.test(head)) continue;
      try{
        const s = await inflate(bytes.subarray(start, end));
        out += ' ' + (s.match(/\((?:\\.|[^\\)])*\)/g) || []).map(x => x.slice(1, -1)).join('');
        out += ' ' + s.replace(/[^\x20-\x7e]+/g, ' ');
      } catch(_){}
    }
    return out;
  }

  return { fromJpeg, text };
})();
