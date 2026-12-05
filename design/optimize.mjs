import fs from 'node:fs';
import { execFileSync } from 'node:child_process';

const src = fs.readFileSync('design/Frame 1.svg', 'utf8');

// display width in the 1400 frame -> target raster width (~2x)
const targetW = [834, 906, 934, 904, 512, 1020, 506];

let out = src;
let idx = 0;
out = out.replace(/data:image\/(\w+);base64,([A-Za-z0-9+/=]+)/g, (full, fmt, b64) => {
  const i = idx++;
  const tmpIn = `design/extracted/_opt-${i}.png`;
  const tmpOut = `design/extracted/_opt-${i}.jpg`;
  fs.writeFileSync(tmpIn, Buffer.from(b64, 'base64'));
  try {
    execFileSync('sips', [
      '-s', 'format', 'jpeg',
      '-s', 'formatOptions', '80',
      '--resampleWidth', String(targetW[i] ?? 900),
      tmpIn, '--out', tmpOut,
    ], { stdio: 'ignore' });
    const jpg = fs.readFileSync(tmpOut);
    fs.unlinkSync(tmpIn);
    fs.unlinkSync(tmpOut);
    return `data:image/jpeg;base64,${jpg.toString('base64')}`;
  } catch (e) {
    return full;
  }
});

fs.writeFileSync('public/editorial/frame.svg', out);
const kb = (fs.statSync('public/editorial/frame.svg').size / 1024).toFixed(0);
console.log(`optimized frame.svg: ${kb} KB (was ${(src.length / 1024 / 1024).toFixed(1)} MB)`);