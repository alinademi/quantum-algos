// Smoke check for #524 on every lesson that uses the shared math lab: the page loads without console errors,
// nothing is in the announcement line after load, and Calculate and Reset each put one "Result: ..." sentence
// there that contains every visible result label and value. Run after `npx astro build`; serves dist with `astro preview`.
import {chromium} from 'playwright';
import {spawn} from 'node:child_process';
import fs from 'node:fs';
const port = +(process.env.PORT || 4896);
const up = () => fetch('http://127.0.0.1:' + port).then(r => r.ok, () => false);
const ids = fs.readdirSync(new URL('../../dist/learn/', import.meta.url)).filter(id => {
  try { return fs.readFileSync(new URL(`../../dist/learn/${id}/index.html`, import.meta.url), 'utf8').includes('<qce-math-lab'); } catch { return false; } });
const server = (await up()) ? null : spawn(process.execPath, ['node_modules/astro/bin/astro.mjs', 'preview', '--ignore-lock', '--host', '127.0.0.1', '--port', String(port)], {cwd: new URL('../../', import.meta.url), stdio: 'ignore'});
let browser, failures = 0;
try {
  for (let i = 0; i < 100; i++) { if (await up()) break; await new Promise(r => setTimeout(r, 100)); }
  browser = await chromium.launch({executablePath: process.env.QCE_BROWSER_EXECUTABLE, args: ['--no-sandbox', '--disable-dev-shm-usage']});
  for (const id of ids) {
    const page = await browser.newPage({viewport: {width: 390, height: 900}}), errs = [], problems = [];
    page.on('pageerror', e => errs.push(String(e))); page.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
    await page.goto(`http://127.0.0.1:${port}/learn/${id}/`);
    const lab = page.locator('qce-math-lab').first(), say = lab.locator('[data-announce]');
    await page.waitForFunction(() => !document.querySelector('qce-math-lab [data-run]').disabled);
    await page.waitForTimeout(300);
    if ((await say.textContent()) !== '') problems.push('announcement on load');
    if (await lab.locator('[data-result]').getAttribute('aria-live')) problems.push('result table is still a live region');
    for (const button of ['Calculate', 'Reset']) {
      await lab.getByRole('button', {name: button}).click(); await page.waitForTimeout(250);
      const text = await say.textContent(), rows = await lab.locator('[data-result] dt, [data-result] dd').allInnerTexts();
      if (!text.startsWith('Result: ')) problems.push(button + ': no result sentence');
      for (const r of rows) if (!text.includes(r.replace(/\s+/g, ' ').trim().replace(/\.+$/, ''))) problems.push(button + ': row missing: ' + r);
    }
    if (errs.length) problems.push('console: ' + errs.join(' | '));
    failures += problems.length;
    console.log(JSON.stringify({id, problems}));
    await page.close();
  }
  console.log(JSON.stringify({pages: ids.length, failures}));
} finally { await browser?.close(); server?.kill(); }
process.exit(failures ? 1 : 0);
