// Assemble a build payload (target + pages) from the paginated data and bundle it with engine2.js.
// Usage: node make-build.mjs <board:pdb|fc> <projectId> <outFile.js>
import fs from 'node:fs';
import path from 'node:path';

const [, , board, projectId, outFile] = process.argv;
const CLI = 'dsh_ws/03_hardware/jlc_schematics/_cli';
const pages = JSON.parse(fs.readFileSync(path.join(CLI, '_gen', board + '2.json'), 'utf8')).pages;
const payload = { target: { project: projectId, schematic: 'Schematic1' }, pages };
const engine = fs.readFileSync(path.join(CLI, 'engine2.js'), 'utf8');
const bundled = `// AUTO-GENERATED build bundle (board=${board})
const PAYLOAD = ${JSON.stringify(payload)};
${engine}
`;
fs.writeFileSync(outFile, bundled, 'utf8');
console.log('bundled', outFile, 'bytes', bundled.length, 'pages', pages.length);
