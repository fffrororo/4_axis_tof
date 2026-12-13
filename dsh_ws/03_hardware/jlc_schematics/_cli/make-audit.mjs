// Bundle the in-editor connectivity audit with the build declaration it must check against.
// Usage: node _cli/make-audit.mjs <board:pdb|fc> <outFile.js>
import fs from 'node:fs';
import path from 'node:path';

const [, , board, outFile] = process.argv;
const CLI = 'dsh_ws/03_hardware/jlc_schematics/_cli';
const logFile = path.join(CLI, 'evidence', `build-${board}3-log.json`);
const env = JSON.parse(fs.readFileSync(logFile, 'utf8'));
const v = env.value || env;
if (!v.components || !v.components.length) throw new Error('no components in ' + logFile);
const decl = { board, projectId: v.projectId, components: v.components };
const src = fs.readFileSync(path.join(CLI, 'audit-pages.js'), 'utf8');
const bundled = `// AUTO-GENERATED audit bundle (board=${board}, ${decl.components.length} components)
const DECL = ${JSON.stringify(decl)};
${src}
`;
fs.writeFileSync(outFile, bundled, 'utf8');
console.log('bundled', outFile, 'bytes', bundled.length, 'components', decl.components.length);
