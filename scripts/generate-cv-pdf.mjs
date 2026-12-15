// Generates the downloadable CV PDF from the live /cv page, so the web version
// and the PDF can never drift — one content source (src/utils/cvData.js), two outputs.
//
// The email address is injected here via query param rather than living in the
// bundle; pass it as the second argument. Requires a running dev/preview server
// and Playwright (devDependency; browsers via `npx playwright install chromium`).
//
// Usage: node scripts/generate-cv-pdf.mjs <server-url> <email> [output.pdf] [lead]
// lead swaps the profile's first sentence: systems, consumer or engineer (see
// profileLeads in cvData.js). Omit it for the default.
// e.g.:  node scripts/generate-cv-pdf.mjs http://localhost:5173 tylerhagan@gmail.com

import { chromium } from 'playwright';

const [server, email, output = 'public/tyler-hagan-cv.pdf', lead] = process.argv.slice(2);
if (!server || !email) {
  console.error('Usage: node scripts/generate-cv-pdf.mjs <server-url> <email> [output.pdf] [lead]');
  process.exit(1);
}

const browser = await chromium.launch();
const page = await browser.newPage();
await page.emulateMedia({ media: 'print', colorScheme: 'light' });
// The site defaults to dark theme; print must derive from light-mode variables
await page.addInitScript(() => localStorage.setItem('theme', 'light'));
const query = new URLSearchParams({ email, ...(lead && { lead }) });
await page.goto(`${server}/cv?${query}`, {
  waitUntil: 'networkidle'
});
await page.waitForSelector('.cv-page h1');
// The static print fonts load lazily on first use; never print with a fallback face
await page.evaluate(() => document.fonts.ready);
await page.pdf({
  path: output,
  format: 'A4',
  margin: { top: '15mm', bottom: '15mm', left: '20mm', right: '20mm' },
  printBackground: false
});
await browser.close();
console.log(`CV PDF written to ${output}`);
