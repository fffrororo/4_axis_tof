// Bundle a payload JSON + a logic JS file into a single code file for `invoke --code-file`.
// Usage: node make-code.mjs <payload.json|-> <logic.js> <out.js>
import fs from 'node:fs';

const [payloadPath, logicPath, outPath] = process.argv.slice(2);
let payload = 'null';
if (payloadPath !== '-' && fs.existsSync(payloadPath)) payload = fs.readFileSync(payloadPath, 'utf8');
else if (payloadPath !== '-') { console.error('payload not found:', payloadPath); process.exit(2); }

const logic = fs.readFileSync(logicPath, 'utf8');
const bundled = `// AUTO-GENERATED bundle — do not edit by hand.
// payload: ${payloadPath}
const PAYLOAD = ${payload};
${logic}
`;
fs.writeFileSync(outPath, bundled, 'utf8');
console.log('bundled', outPath, 'bytes', bundled.length);
