/* Renders the CV HTML to PDF with headless Chromium.
   Usage: node build.mjs            (both CVs)
          node build.mjs swedish    (one of them)

   The PDFs land in ../assets/, the paths the site already links to. */

import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import pw from '/opt/node22/lib/node_modules/playwright/index.js';

const here = dirname(fileURLToPath(import.meta.url));
const only = process.argv[2];

const CVS = [
  { name: 'swedish', src: 'cv-swedish.html', out: '../assets/cv-swedish.pdf' },
  { name: 'english', src: 'cv-english.html', out: '../assets/cv-english.pdf' },
].filter(cv => !only || cv.name === only);

const browser = await pw.chromium.launch();
let failed = false;

for (const cv of CVS) {
  const page = await browser.newPage();
  await page.goto('file://' + resolve(here, cv.src), { waitUntil: 'load' });
  await page.waitForTimeout(300);

  const out = resolve(here, cv.out);
  await page.pdf({ path: out, format: 'A4', printBackground: true });
  await page.close();

  const bytes = readFileSync(out);
  const pages = (bytes.toString('latin1').match(/\/Type\s*\/Page[^s]/g) || []).length;
  const ok = pages === 2;
  if (!ok) failed = true;

  console.log(`${ok ? 'OK  ' : 'FAIL'} ${cv.src} -> ${cv.out}  ${pages} page(s), ${(bytes.length / 1024).toFixed(0)} KB`);
}

await browser.close();

if (failed) {
  console.error('\nExpected 2 pages per CV. Adjust the spacing in cv.css and rebuild.');
  process.exit(1);
}
