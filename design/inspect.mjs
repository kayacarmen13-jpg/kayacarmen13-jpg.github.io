import fs from 'node:fs';
import path from 'node:path';

const svg = fs.readFileSync('design/Frame 1.svg', 'utf8');
const outDir = 'design/extracted';
fs.mkdirSync(outDir, { recursive: true });

// Pull <image ...> tags (attributes + optional base64 href)
const imageRe = /<image\b([^>]*?)(?:\/>|>[\s\S]*?<\/image>)/g;
let m, i = 0;
const images = [];
while ((m = imageRe.exec(svg))) {
  const attrs = m[1];
  const get = (name) => {
    const r = new RegExp(name + '="([^"]*)"').exec(attrs);
    return r ? r[1] : null;
  };
  const hrefMatch = /(?:xlink:)?href="data:image\/(\w+);base64,([^"]+)"/.exec(attrs);
  const entry = {
    i,
    x: get('x'), y: get('y'),
    width: get('width'), height: get('height'),
    hrefPrefix: hrefMatch ? hrefMatch[1] : null,
    bytes: hrefMatch ? hrefMatch[2].length : 0,
  };
  if (hrefMatch) {
    const ext = hrefMatch[1] === 'jpeg' ? 'jpg' : hrefMatch[1];
    const file = path.join(outDir, `image-${i}.${ext}`);
    fs.writeFileSync(file, Buffer.from(hrefMatch[2], 'base64'));
    entry.file = file;
  }
  images.push(entry);
  i++;
}

// Pull <rect ...> with fills
const rectRe = /<rect\b([^>]*?)(?:\/>|>[\s\S]*?<\/rect>)/g;
const rects = [];
while ((m = rectRe.exec(svg))) {
  const a = m[1];
  const get = (n) => { const r = new RegExp(n + '="([^"]*)"').exec(a); return r ? r[1] : null; };
  rects.push({ x: get('x'), y: get('y'), width: get('width'), height: get('height'), fill: get('fill') });
}

// Collect all fill colors used anywhere
const fills = [...svg.matchAll(/fill="(#[0-9a-fA-F]{3,8})"/g)].map(x => x[1]);
const fillCounts = {};
for (const f of fills) fillCounts[f] = (fillCounts[f] || 0) + 1;

console.log(JSON.stringify({
  images,
  rects,
  topFills: Object.entries(fillCounts).sort((a,b)=>b[1]-a[1]).slice(0, 20),
}, null, 2));