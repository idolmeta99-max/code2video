// Menanam metadata (XMP Adobe + tag QuickTime/iTunes) ke file MP4 di browser.
// Butuh MP4 dengan 'moov' SETELAH 'mdat' (mp4-muxer fastStart: false), supaya
// offset data video tidak bergeser saat moov diperbesar.

const enc = new TextEncoder();
const u32 = n => new Uint8Array([(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255]);
const cat = (...parts) => { const len = parts.reduce((a, p) => a + p.length, 0);
  const out = new Uint8Array(len); let o = 0; for (const p of parts) { out.set(p, o); o += p.length; } return out; };
const fourcc = s => new Uint8Array([...s].map(c => c.charCodeAt(0) & 255));   // '©' = 0xA9
const box = (type, ...payload) => { const body = cat(...payload); return cat(u32(body.length + 8), fourcc(type), body); };

const xmlEsc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function buildXMP({ title, description, keywords }) {
  const li = keywords.map(k => `<rdf:li>${xmlEsc(k)}</rdf:li>`).join('');
  const alt = v => `<rdf:Alt><rdf:li xml:lang="x-default">${xmlEsc(v)}</rdf:li></rdf:Alt>`;
  return `<?xpacket begin="﻿" id="W5M0MpCehiHzreSzNTczkc9d"?>
<x:xmpmeta xmlns:x="adobe:ns:meta/"><rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">
<rdf:Description rdf:about="" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:xmp="http://ns.adobe.com/xap/1.0/">
<dc:title>${alt(title)}</dc:title>
<dc:description>${alt(description || title)}</dc:description>
<dc:subject><rdf:Bag>${li}</rdf:Bag></dc:subject>
<xmp:CreatorTool>Code2Video</xmp:CreatorTool>
<xmp:CreateDate>${new Date().toISOString()}</xmp:CreateDate>
</rdf:Description></rdf:RDF></x:xmpmeta>
<?xpacket end="w"?>`;
}

function ilstItem(type, text) {
  return box(type, box('data', u32(1), u32(0), enc.encode(text)));   // 1 = UTF-8
}

function buildUdta({ title, description, keywords }) {
  const hdlr = box('hdlr', u32(0), u32(0), fourcc('mdir'), fourcc('appl'), u32(0), u32(0), new Uint8Array([0]));
  const ilst = box('ilst',
    ilstItem('©nam', title),
    ilstItem('desc', description || title),
    ilstItem('©cmt', keywords.join(', ')),
    ilstItem('©too', 'Code2Video'));
  const meta = box('meta', u32(0), hdlr, ilst);
  return box('udta', meta);
}

// uuid XMP standar Adobe: BE7ACFCB-97A9-42E8-9C71-999491E3AFAC
const XMP_UUID = new Uint8Array([0xBE,0x7A,0xCF,0xCB,0x97,0xA9,0x42,0xE8,0x9C,0x71,0x99,0x94,0x91,0xE3,0xAF,0xAC]);

export function embedMp4Metadata(buffer, meta) {
  const src = new Uint8Array(buffer);
  const dv = new DataView(src.buffer, src.byteOffset, src.byteLength);
  const boxes = [];
  for (let o = 0; o < src.length;) {
    let size = dv.getUint32(o); const type = String.fromCharCode(...src.subarray(o + 4, o + 8));
    if (size === 1) size = Number(dv.getBigUint64(o + 8)); else if (size === 0) size = src.length - o;
    boxes.push({ type, start: o, size }); o += size;
  }
  const moov = boxes.find(b => b.type === 'moov'), mdat = boxes.find(b => b.type === 'mdat');
  if (!moov || !mdat || moov.start < mdat.start) throw new Error('Struktur MP4 tidak didukung (moov harus setelah mdat).');

  const udta = buildUdta(meta);
  const moovBody = src.subarray(moov.start + 8, moov.start + moov.size);
  const newMoov = cat(u32(moov.size + udta.length), fourcc('moov'), moovBody, udta);
  const xmp = box('uuid', XMP_UUID, enc.encode(buildXMP(meta)));
  return cat(src.subarray(0, moov.start), newMoov, src.subarray(moov.start + moov.size), xmp);
}
