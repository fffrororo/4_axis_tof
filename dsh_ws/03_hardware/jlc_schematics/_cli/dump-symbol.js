// Dump symbol document sources to disk-readable JSON (returned to CLI stdout).
const SYSLIB = '0819f05c4eef4c71ace90d822a990e87';
const SYM = 'd9ee25e2d5114abe8890511ef4d452f2';
const src = await eda.lib_Symbol.getDocumentSource(SYM, SYSLIB);
return {
  ok: typeof src === 'string' && src.length > 0,
  length: typeof src === 'string' ? src.length : 0,
  source: src
};
