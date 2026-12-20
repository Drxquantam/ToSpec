const ToSpec = (function(){
  const QUALITIES = [1,0.95,0.9,0.85,0.8,0.75,0.7,0.65,0.6,0.5,0.4,0.3,0.2,0.12,0.08];
  const MAX_COM_DATA = 65533;

  function hasJfif(bytes){
    return bytes[2]===0xFF && bytes[3]===0xE0 &&
      bytes[6]===0x4A && bytes[7]===0x46 && bytes[8]===0x49 && bytes[9]===0x46 && bytes[10]===0x00;
  }

  function withDpi(input, dpi){
    const d = Math.max(1, Math.min(65535, Math.round(dpi)));
    let bytes = new Uint8Array(input);
    if(!hasJfif(bytes)){
      const app0 = [0xFF,0xE0,0,16,0x4A,0x46,0x49,0x46,0,1,1,1,0,1,0,1,0,0];
      const out = new Uint8Array(bytes.length + app0.length);
      out.set(bytes.subarray(0,2), 0);
      out.set(app0, 2);
      out.set(bytes.subarray(2), 2 + app0.length);
      bytes = out;
    } else {
      bytes = bytes.slice();
    }
    bytes[13] = 1;
    bytes[14] = d>>8; bytes[15] = d&0xFF;
    bytes[16] = d>>8; bytes[17] = d&0xFF;
    return bytes;
  }

  function padTo(bytes, targetBytes){
    let need = targetBytes - bytes.length;
    if(need <= 0) return bytes;
    need = Math.max(4, need);
    const at = 4 + ((bytes[4]<<8) | bytes[5]);
    const out = new Uint8Array(bytes.length + need);
    out.set(bytes.subarray(0, at), 0);
    let pos = at;
    while(need > 0){
      let seg = Math.min(need, MAX_COM_DATA + 4);
      const left = need - seg;
      if(left > 0 && left < 4) seg -= 4;
      const len = seg - 2;
      out[pos] = 0xFF; out[pos+1] = 0xFE;
      out[pos+2] = len>>8; out[pos+3] = len&0xFF;
      pos += seg; need -= seg;
    }
    out.set(bytes.subarray(at), pos);
    return out;
  }

  function byteLimits(minKb, maxKb){
    const min = Math.ceil(minKb*1024);
    const strictMax = Math.floor(maxKb*1000);
    const max = strictMax > min + 512 ? strictMax : Math.floor(maxKb*1024);
    const target = Math.min(min + 1024, Math.floor((min + max)/2));
    return { min, max, target };
  }

  function canvasToBytes(cnv, quality){
    return new Promise((resolve, reject) => cnv.toBlob(async b => {
      if(!b){ reject(new Error('encode')); return; }
      resolve(new Uint8Array(await b.arrayBuffer()));
    }, 'image/jpeg', quality));
  }

  async function encode(cnv, { dpi, minKb, maxKb }, onStage = () => {}){
    const lim = byteLimits(minKb, maxKb);
    const w = cnv.width, h = cnv.height;
    let bytes = null, quality = null, smallest = null;
    onStage('compress');
    for(const q of QUALITIES){
      const candidate = withDpi(await canvasToBytes(cnv, q), dpi);
      smallest = candidate;
      if(candidate.length <= lim.max){ bytes = candidate; quality = q; break; }
    }
    if(!bytes){
      let sw = w, sh = h, size = smallest.length;
      for(let i=0; i<12 && size > lim.max && sw > 12 && sh > 12; i++){
        const k = Math.min(0.9, Math.sqrt(lim.max/size)*0.95);
        sw = Math.max(10, Math.floor(sw*k)); sh = Math.max(10, Math.floor(sh*k));
        const c = document.createElement('canvas');
        c.width = sw; c.height = sh;
        c.getContext('2d').drawImage(cnv, 0, 0, sw, sh);
        size = (await canvasToBytes(c, QUALITIES[QUALITIES.length-1])).length*1.04;
      }
      return { ok:false, reason:'too_big', kb:smallest.length/1024, w, h, dpi, suggest:{ w:sw, h:sh } };
    }
    const padded = bytes.length < lim.min;
    if(padded){ onStage('pad'); bytes = padTo(bytes, lim.target); }
    if(bytes.length < lim.min || bytes.length > lim.max) throw new Error('size_assert');
    return { ok:true, blob:new Blob([bytes], {type:'image/jpeg'}), bytes, kb:bytes.length/1024, w, h, dpi, quality, padded };
  }

  function isHeic(file, head){
    if(/image\/hei[cf]/i.test(file.type||'') || /\.(heic|heif)$/i.test(file.name||'')) return true;
    if(!head || head.length < 12) return false;
    const tag = String.fromCharCode(...head.subarray(4,12));
    return /^ftyp(heic|heix|hevc|hevx|heim|heis|mif1|msf1)$/.test(tag);
  }

  function readInfo(bytes){
    const u16 = o => (bytes[o]<<8)|bytes[o+1];
    const u32 = o => ((bytes[o]<<24)|(bytes[o+1]<<16)|(bytes[o+2]<<8)|bytes[o+3])>>>0;
    const text = (o, n) => String.fromCharCode(...bytes.subarray(o, o+n));
    const info = { format:'unknown', w:null, h:null, dpi:null };
    if(bytes[0]===0xFF && bytes[1]===0xD8){
      info.format = 'jpg';
      let exifDpi = null, p = 2;
      while(p + 4 <= bytes.length){
        if(bytes[p] !== 0xFF){ p++; continue; }
        const m = bytes[p+1];
        if(m===0xFF){ p++; continue; }
        if(m===0xD9 || m===0xDA) break;
        if(m===0x01 || (m>=0xD0 && m<=0xD8)){ p += 2; continue; }
        const len = u16(p+2), d = p+4;
        if(m===0xE0 && text(d,4)==='JFIF' && bytes[d+7]){
          const density = u16(d+8);
          info.dpi = bytes[d+7]===2 ? Math.round(density*2.54) : density;
        }
        if(m===0xE1 && text(d,4)==='Exif') exifDpi = readExifDpi(bytes.subarray(d+6, p+2+len));
        if(m>=0xC0 && m<=0xCF && m!==0xC4 && m!==0xC8 && m!==0xCC){ info.h = u16(d+1); info.w = u16(d+3); }
        p += 2 + len;
      }
      if(!info.dpi || info.dpi < 2) info.dpi = exifDpi;
    } else if(u32(0)===0x89504E47){
      info.format = 'png'; info.w = u32(16); info.h = u32(20);
      let p = 8;
      while(p + 12 <= bytes.length){
        const type = text(p+4, 4);
        if(type==='pHYs' && bytes[p+16]===1) info.dpi = Math.round(u32(p+8)*0.0254);
        if(type==='IDAT' || type==='IEND') break;
        p += 12 + u32(p);
      }
    } else if(text(0,4)==='%PDF') info.format = 'pdf';
    else if(text(0,4)==='RIFF' && text(8,4)==='WEBP') info.format = 'webp';
    else if(text(0,3)==='GIF') info.format = 'gif';
    else if(text(0,2)==='BM') info.format = 'bmp';
    else if(isHeic({}, bytes.subarray(0,16))) info.format = 'heic';
    return info;
  }

  function readExifDpi(t){
    if(t.length < 8) return null;
    const v = new DataView(t.buffer, t.byteOffset, t.byteLength);
    const le = v.getUint16(0)===0x4949;
    try{
      const ifd = v.getUint32(4, le), n = v.getUint16(ifd, le);
      let dpi = null, unit = 2;
      for(let i=0; i<n; i++){
        const o = ifd + 2 + i*12, tag = v.getUint16(o, le);
        if(tag===0x011A){ const r = v.getUint32(o+8, le); dpi = v.getUint32(r, le)/v.getUint32(r+4, le); }
        if(tag===0x0128) unit = v.getUint16(o+8, le);
      }
      return dpi && isFinite(dpi) ? Math.round(unit===3 ? dpi*2.54 : dpi) : null;
    } catch(_){ return null; }
  }

  function checkFile(bytes, spec){
    const i = readInfo(bytes), kb = bytes.length/1024, r = spec.px_check || { mode:'none' };
    const known = i.w > 0 && i.h > 0;
    const px = known && (
      r.mode==='exact' ? i.w===r.w && i.h===r.h :
      r.mode==='min' ? i.w>=r.w && i.h>=r.h :
      r.mode==='range' ? Math.min(i.w,i.h)>=r.min && Math.max(i.w,i.h)<=r.max :
      r.mode==='ratio' ? Math.abs((i.w/i.h)/(r.w/r.h) - 1) <= 0.1 : true);
    return { info:i, kb, rows:{
      format:{ ok:i.format==='jpg' }, px:{ ok:!!px },
      kb:{ ok:kb>=spec.minKb && kb<=spec.maxKb },
      dpi:{ ok:!spec.dpi_min || (i.dpi||0)>=spec.dpi_min }
    } };
  }

  function newCanvas(w, h){
    const c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h));
    const x = c.getContext('2d', { willReadFrequently:true });
    x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height);
    x.imageSmoothingQuality = 'high';
    return [c, x];
  }

  function toCanvas(img, maxSide = 2600){
    const iw = img.naturalWidth||img.width, ih = img.naturalHeight||img.height;
    const s = Math.min(1, maxSide/Math.max(iw, ih));
    const [c, x] = newCanvas(iw*s, ih*s);
    x.drawImage(img, 0, 0, c.width, c.height);
    return c;
  }

  function rotate(src){
    const [c, x] = newCanvas(src.height, src.width);
    x.translate(c.width, 0); x.rotate(Math.PI/2);
    x.drawImage(src, 0, 0);
    return c;
  }

  function draw(src, w, h, view = {}){
    const { fit = false, zoom = 1, offX = 0, offY = 0 } = view;
    const base = fit ? Math.min(w/src.width, h/src.height) : Math.max(w/src.width, h/src.height);
    const s = base*zoom, dw = src.width*s, dh = src.height*s;
    let from = src;
    while(from.width*0.5 > dw && from.width > 2 && from.height > 2){
      const [half, hx] = newCanvas(from.width/2, from.height/2);
      hx.drawImage(from, 0, 0, half.width, half.height);
      from = half;
    }
    const [c, x] = newCanvas(w, h);
    x.drawImage(from, (c.width-dw)/2 + offX*c.width, (c.height-dh)/2 + offY*c.height, dw, dh);
    return c;
  }

  function cleanSignature(src){
    const c = toCanvas(src, 1400), w = c.width, h = c.height, n = w*h;
    const x = c.getContext('2d'), im = x.getImageData(0, 0, w, h), d = im.data;
    const g = new Uint8Array(n);
    for(let i=0, p=0; i<n; i++, p+=4) g[i] = (d[p]*77 + d[p+1]*150 + d[p+2]*29)>>8;

    const tile = Math.max(12, Math.round(Math.max(w, h)/18));
    const cols = Math.ceil(w/tile), rows = Math.ceil(h/tile);
    const raw = new Float32Array(cols*rows), bg = new Float32Array(cols*rows);
    for(let ty=0; ty<rows; ty++) for(let tx=0; tx<cols; tx++){
      const hist = new Uint32Array(256);
      let count = 0;
      for(let y=ty*tile; y<Math.min(h,(ty+1)*tile); y++) for(let xx=tx*tile; xx<Math.min(w,(tx+1)*tile); xx++){ hist[g[y*w+xx]]++; count++; }
      let need = count*0.2, v = 255;
      while(v>1 && (need -= hist[v]) > 0) v--;
      raw[ty*cols+tx] = v;
    }
    for(let ty=0; ty<rows; ty++) for(let tx=0; tx<cols; tx++){
      let sum = 0, k = 0;
      for(let a=-1; a<=1; a++) for(let b=-1; b<=1; b++){
        const yy = ty+a, xx = tx+b;
        if(yy>=0 && yy<rows && xx>=0 && xx<cols){ sum += raw[yy*cols+xx]; k++; }
      }
      bg[ty*cols+tx] = Math.max(raw[ty*cols+tx], sum/k, 24);
    }

    const norm = new Uint8Array(n), hist = new Uint32Array(256);
    for(let y=0; y<h; y++){
      const fy = Math.max(0, Math.min(rows-1, y/tile-0.5)), y0 = Math.floor(fy), y1 = Math.min(rows-1, y0+1), wy = fy-y0;
      for(let xx=0; xx<w; xx++){
        const fx = Math.max(0, Math.min(cols-1, xx/tile-0.5)), x0 = Math.floor(fx), x1 = Math.min(cols-1, x0+1), wx = fx-x0;
        const b = (bg[y0*cols+x0]*(1-wx) + bg[y0*cols+x1]*wx)*(1-wy) + (bg[y1*cols+x0]*(1-wx) + bg[y1*cols+x1]*wx)*wy;
        const v = Math.min(255, g[y*w+xx]/b*255)|0;
        norm[y*w+xx] = v; hist[v]++;
      }
    }
    let total = 0, best = -1, cut = 180, wB = 0, sB = 0;
    for(let v=0; v<256; v++) total += v*hist[v];
    for(let v=0; v<256; v++){
      wB += hist[v]; sB += v*hist[v];
      const wF = n-wB;
      if(!wB || !wF) continue;
      const diff = sB/wB - (total-sB)/wF, score = wB*wF*diff*diff;
      if(score > best){ best = score; cut = v; }
    }
    cut = Math.max(110, Math.min(205, cut));

    const label = new Int32Array(n), stack = new Int32Array(n), parts = [];
    for(let i=0; i<n; i++){
      if(label[i] || norm[i] >= cut) continue;
      const id = parts.length+1;
      let top = 0, area = 0, x0 = w, x1 = 0, y0 = h, y1 = 0;
      stack[top++] = i; label[i] = id;
      while(top){
        const q = stack[--top], qx = q%w, qy = (q-qx)/w;
        area++;
        if(qx<x0) x0 = qx; if(qx>x1) x1 = qx; if(qy<y0) y0 = qy; if(qy>y1) y1 = qy;
        for(let a=-1; a<=1; a++) for(let b=-1; b<=1; b++){
          const nx = qx+b, ny = qy+a;
          if(nx<0 || ny<0 || nx>=w || ny>=h) continue;
          const t = ny*w+nx;
          if(!label[t] && norm[t] < cut){ label[t] = id; stack[top++] = t; }
        }
      }
      parts.push({ area, x0, x1, y0, y1, edge:x0<=1 || y0<=1 || x1>=w-2 || y1>=h-2 });
    }
    const minArea = Math.max(8, n*0.00002);
    let keep = parts.map(p => p.area >= minArea);
    const inner = parts.reduce((s, p, i) => s + (keep[i] && !p.edge ? p.area : 0), 0);
    if(inner >= n*0.0008) keep = keep.map((k, i) => k && !parts[i].edge);
    let x0 = w, x1 = -1, y0 = h, y1 = -1, ink = 0, inkSum = 0;
    for(let i=0; i<n; i++){ const l = label[i]; if(l && keep[l-1]){ ink++; inkSum += norm[i]; } }
    parts.forEach((p, i) => { if(keep[i]){ x0 = Math.min(x0,p.x0); x1 = Math.max(x1,p.x1); y0 = Math.min(y0,p.y0); y1 = Math.max(y1,p.y1); } });
    if(x1 < 0 || ink < 20) return null;

    const lo = Math.min(cut-20, inkSum/ink), hi = cut + (255-cut)*0.35;
    for(let y=0; y<h; y++) for(let xx=0; xx<w; xx++){
      const i = y*w+xx;
      let near = false;
      for(let a=-2; a<=2 && !near; a++) for(let b=-2; b<=2; b++){
        const ny = y+a, nx = xx+b;
        if(ny<0 || nx<0 || ny>=h || nx>=w) continue;
        const l = label[ny*w+nx];
        if(l && keep[l-1]){ near = true; break; }
      }
      const v = near ? Math.max(0, Math.min(1, (norm[i]-lo)/(hi-lo)))*235 + 20 : 255;
      const o = v > 250 ? 255 : v;
      d[i*4] = d[i*4+1] = d[i*4+2] = o; d[i*4+3] = 255;
    }
    x.putImageData(im, 0, 0);
    const iw = x1-x0+1, ih = y1-y0+1, m = Math.max(2, Math.round(Math.max(iw, ih)*0.03));
    const [out, ox] = newCanvas(iw+m*2, ih+m*2);
    ox.drawImage(c, x0, y0, iw, ih, m, m, iw, ih);
    return out;
  }

  function stack(list, w, h){
    const k = 2, [c, x] = newCanvas(w*k, h*k);
    const gap = h*k*0.06, rowH = (h*k - gap*(list.length+1))/list.length, rowW = w*k*0.9;
    list.forEach((s, i) => {
      const f = Math.min(rowW/s.width, rowH/s.height), dw = s.width*f, dh = s.height*f;
      x.drawImage(s, (c.width-dw)/2, gap + i*(rowH+gap) + (rowH-dh)/2, dw, dh);
    });
    return c;
  }

  return { QUALITIES, withDpi, padTo, byteLimits, encode, isHeic, readInfo, checkFile, toCanvas, rotate, draw, cleanSignature, stack };
})();
