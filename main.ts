import { createRequire } from 'node:module';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const require = createRequire(import.meta.url);
const { generateEntry } = require('./generator.js') as {
  generateEntry: () => string;
};

// Trim once up front so validation, stdout, and the output file
// all see exactly the same single-line entry.
const entry: string = generateEntry().trim();
const charCount = [...entry].length;
const wordCount = entry === '' ? 0 : entry.split(/\s+/).length;

if (charCount < 1 || charCount > 150) {
  throw new Error(`Entry must be 1-150 characters, got ${charCount}`);
}
if (wordCount > 20) {
  throw new Error(`Entry must be at most 20 words, got ${wordCount}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), entry + '\n', 'utf8');
console.log(entry);
