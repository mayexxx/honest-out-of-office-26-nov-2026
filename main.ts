import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const text = 'I am currently out of office, trading the anxiety of answering emails for the anxiety of knowing how many are piling up.';
const characterCount = Array.from(text).length;
if (characterCount < 1 || characterCount > 200 || /[\r\n\u2028\u2029]/u.test(text)) {
  throw new Error('Entry must be a single line of 1 to 200 characters');
}

const scriptDirectory = fileURLToPath(new URL('.', import.meta.url));
const outputDirectory = resolve(scriptDirectory, process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
const outputFile = resolve(outputDirectory, 'entry.txt');
const expected = Buffer.from(`${text}\n`, 'utf8');
await mkdir(outputDirectory, { recursive: true });
await writeFile(outputFile, expected);
if (!(await readFile(outputFile)).equals(expected)) {
  throw new Error('Entry file did not match the expected bytes');
}
