import fs from 'node:fs';
const j = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
let total = 0;
for (const f of j.files) {
  if (!f.overlaps) continue;
  console.log('==', f.file, 'overlaps', f.overlaps);
  total += f.overlaps;
  for (const h of f.hits.slice(0, 8)) {
    console.log(`  [${h.ratio}] "${h.a.text.slice(0, 30)}" (${h.a.src}) x "${h.b.text.slice(0, 30)}" (${h.b.src})`);
  }
}
console.log('TOTAL', total);
