// Hide the visible "yes" text of pin-level No-Connect marks in a .esch2 page file.
// The NO_CONNECT attribute has no CLI setter for visibility, so the document source is
// edited directly: valueVisible true -> false, nothing else touched.
// Writes <file> (in place) unless --check is given, in which case it only reports.
// Usage: node _cli/hide-nc-text.mjs <page.esch2> [more...] [--check]
import fs from 'node:fs';

const args = process.argv.slice(2);
const check = args.includes('--check');
const files = args.filter(a => !a.startsWith('--'));

let totalPatched = 0, totalVisible = 0, totalAtoms = 0;
for (const file of files) {
  const lines = fs.readFileSync(file, 'utf8').split('\n');
  let patched = 0, visible = 0, atoms = 0;
  const out = lines.map(line => {
    if (!line.includes('"key":"NO_CONNECT"')) return line;
    atoms++;
    if (line.includes('"valueVisible":true')) {
      visible++;
      if (check) return line;
      patched++;
      return line.replace('"valueVisible":true', '"valueVisible":false');
    }
    return line;
  });
  if (!check && patched) fs.writeFileSync(file, out.join('\n'), 'utf8');
  totalPatched += patched; totalVisible += visible; totalAtoms += atoms;
  console.log(`${file.split(/[\\/]/).pop()}: NO_CONNECT atoms=${atoms} visible=${visible} patched=${patched}`);
}
console.log(`TOTAL atoms=${totalAtoms} visible=${totalVisible} patched=${totalPatched}${check ? ' (check only)' : ''}`);
