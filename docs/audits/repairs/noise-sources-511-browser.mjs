// Candidate-specific check: run after npm run build. Real browser, not a lesson/runtime change.
import assert from 'node:assert/strict';
import { createServer } from 'node:net';
import { once } from 'node:events';
import { spawn } from 'node:child_process';
import { resolve } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import { chromium } from 'playwright';
import axe from 'axe-core';

const probe = createServer().listen(0, '127.0.0.1');
await once(probe, 'listening');
const { port } = probe.address();
await new Promise((ok, fail) => probe.close(error => error ? fail(error) : ok()));
const origin = `http://127.0.0.1:${port}`;
const preview = spawn(process.execPath, [resolve('node_modules/astro/bin/astro.mjs'), 'preview', '--ignore-lock', '--host', '127.0.0.1', '--port', String(port)], { stdio: 'ignore' });
let browser;
try {
  for (let i = 0; i < 100; i++) {
    if (await fetch(origin).then(r => r.ok, () => false)) break;
    assert(i < 99 && preview.exitCode === null, 'Preview did not start');
    await delay(100);
  }
  const executablePath = process.env.QCE_BROWSER_EXECUTABLE;
  browser = await chromium.launch(executablePath ? { executablePath } : {});
  console.log(`Chromium ${browser.version()}, axe ${axe.version}`);
  for (const colorScheme of ['light', 'dark']) for (const width of [320, 390, 768, 1280]) {
    const page = await browser.newPage({ viewport: { width, height: 900 }, colorScheme, reducedMotion: 'reduce' });
    const errors = [];
    page.on('pageerror', e => errors.push(String(e)));
    page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
    try {
      assert((await page.goto(origin + '/learn/noise-sources/')).ok());
      await page.evaluate(() => document.fonts.ready);
      assert(await page.evaluate(() => matchMedia('(prefers-reduced-motion: reduce)').matches));
      await page.addScriptTag({ content: axe.source });
      await page.locator('input[name="depth"][value="student"]').focus();
      await page.keyboard.press('ArrowLeft');
      for (const [i, level] of ['kid', 'student', 'engineer'].entries()) {
        if (i) await page.keyboard.press('ArrowRight');
        for (const other of ['kid', 'student', 'engineer']) assert.equal(await page.locator(`[data-depth="${other}"]`).isVisible(), level === other);
        assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), 'No document overflow');
        const scan = await page.evaluate(async () => {
          const r = await window.axe.run({ runOnly: { type: 'tag', values: ['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa'] } });
          return { passes: r.passes.length, violations: r.violations.map(v => v.id), incomplete: r.incomplete.map(v => v.id) };
        });
        assert(scan.passes > 0); assert.deepEqual(scan.violations, []);
        console.log(JSON.stringify({ width, colorScheme, level, ...scan }));
      }
      const crosstalk = page.locator('[data-depth="engineer"] p').filter({ hasText: 'partition-coverage failure probability' });
      assert.equal(await crosstalk.count(), 1);
      assert(await crosstalk.isVisible());
      assert.match(await crosstalk.innerText(), /distinct circuit settings/);
      assert.match(await crosstalk.innerText(), /repeated shots/);
      assert.match(await crosstalk.innerText(), /faithfulness/);
      assert.doesNotMatch(await crosstalk.innerText(), /at most cubically/);
      assert.equal(await crosstalk.locator('a').getAttribute('href'), 'https://quantum-journal.org/papers/q-2020-09-11-321/pdf/#page=16');
      const math = await crosstalk.locator('math annotation[encoding="application/x-tex"]').allTextContents();
      assert(math.includes('O(n^3\\log n)') && math.includes('O(n^2\\log n)'), `Rendered bounds: ${math}`);
      assert.equal(await crosstalk.locator('math').first().evaluate(el => el.namespaceURI), 'http://www.w3.org/1998/Math/MathML');
      const guess = page.locator('qce-guess');
      await guess.getByRole('radio', { name: 'Raises it a lot', exact: true }).focus();
      await page.keyboard.press('Space');
      await guess.getByRole('button', { name: 'Check my guess' }).press('Enter');
      assert.match(await guess.getByRole('status').innerText(), /^Right\./);
      const tool = page.locator('qce-math-lab');
      const calc = tool.getByRole('button', { name: 'Calculate', exact: true });
      await calc.waitFor();
      await page.waitForFunction(() => !document.querySelector('qce-math-lab [data-run]').disabled);
      const value = async label => Number((await tool.locator('[data-result] > div').filter({ hasText: label }).locator('dd').innerText()).replace('≈ ',''));
      assert(Math.abs(await value('Ramsey coherence after T') - .6165) < .001);
      await tool.locator('[data-control="tau"]').selectOption('0.01');
      await tool.locator('[data-control="sigma"]').selectOption('10');
      await calc.press('Enter');
      assert(Math.abs(await value('Ramsey coherence after T') - .3716) < .001);
      assert(Math.abs(await value('Echo coherence after T') - .3791) < .001);
      await page.waitForFunction(() => document.querySelector('qce-math-lab [data-announce]').textContent.includes('coherence'));
      await tool.getByRole('button', { name: 'Reset' }).press('Enter');
      assert.equal(await tool.locator('[data-control="tau"]').inputValue(), '10');
      assert.equal(await tool.locator('[data-control="sigma"]').inputValue(), '1');
      assert(Math.abs(await value('Ramsey coherence after T') - .6165) < .001);
      assert.deepEqual(errors, []);
    } finally { await page.close(); }
  }
  console.log('8 visits, 24 depth scans; corrected MathML, source link, keyboard, lab, Guess and live DOM status passed. No native AT claim.');
} finally {
  await browser?.close();
  if (preview.exitCode === null) { const done = once(preview, 'exit'); preview.kill(); await done; }
}
