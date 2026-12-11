// Issue #401 scoped real-browser check; run after npm run build.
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
  for (const stop of ['error-mitigation', 'mitigation-limits']) for (const colorScheme of ['light', 'dark']) for (const width of [320, 390, 768, 1280]) {
    const page = await browser.newPage({ viewport: { width, height: 900 }, colorScheme, reducedMotion: 'reduce' });
    const errors = [];
    page.on('pageerror', e => errors.push(String(e)));
    page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
    try {
      assert((await page.goto(origin + '/learn/' + stop + '/')).ok());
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
        console.log(JSON.stringify({ stop, width, colorScheme, level, ...scan }));
      }
      const engineer = page.locator('[data-depth="engineer"]');
      for (const href of ['https://arxiv.org/pdf/2109.04457v5#page=6', 'https://arxiv.org/pdf/2210.11505v3#page=3']) assert.equal(await engineer.locator(`a[href="${href}"]`).count(), 1);
      assert(await engineer.locator('math').count() > 10);
      assert.equal(await engineer.locator('math').first().evaluate(el => el.namespaceURI), 'http://www.w3.org/1998/Math/MathML');
      const guess = page.locator('qce-guess');
      assert.match(await guess.locator('legend').innerText(), /range-based sufficient shot budget/);
      await guess.getByRole('radio').nth(0).focus();
      await page.keyboard.press('Space');
      await guess.getByRole('button', { name: 'Check my guess' }).press('Enter');
      assert.match(await guess.getByRole('status').innerText(), /^Not quite/);
      await guess.getByRole('radio').nth(2).focus();
      await page.keyboard.press('Space');
      await guess.getByRole('button', { name: 'Check my guess' }).press('Enter');
      assert.match(await guess.getByRole('status').innerText(), /^Right\./);
      const tool = page.locator('qce-math-lab');
      const calc = tool.getByRole('button', { name: 'Calculate', exact: true });
      await page.waitForFunction(() => !document.querySelector('qce-math-lab [data-run]').disabled);
      const row = label => tool.locator('[data-result] > div').filter({ has: page.locator('dt').filter({ hasText: new RegExp('^' + label) }) }).locator('dd');
      const output = async (label) => (await row(label).innerText()).replace(' × 10^', 'e');
      const label = stop === 'error-mitigation' ? 'PEC sufficient shot-budget factor' : 'Sufficient shot-budget factor';
      const gamma = e => (2 + e) / (2 * (1 - e));
      const check = async expected => assert(Math.abs(Number(await output(label)) / expected - 1) < .006, `budget factor ${await output(label)}, ${expected}`);
      if (stop === 'error-mitigation') {
        await check(gamma(.01) ** 40);
        await tool.locator('[data-control="layers"]').selectOption('100');
        await calc.press('Enter');
        await check(gamma(.01) ** 200);
      } else {
        await check(gamma(.001) ** 10000);
        assert(Math.abs(Number(await output('Raw spread-depth factor')) - (1 - .001) ** -50) < .001);
        await tool.locator('[data-control="depth"]').selectOption('100');
        await calc.press('Enter');
        await check(gamma(.001) ** 20000);
      }
      await page.waitForFunction(() => document.querySelector('qce-math-lab [data-announce]').textContent.toLowerCase().includes('shot-budget factor'));
      await tool.getByRole('button', { name: 'Reset' }).press('Enter');
      await check(stop === 'error-mitigation' ? gamma(.01) ** 40 : gamma(.001) ** 10000);
      assert.deepEqual(errors, []);
    } finally { await page.close(); }
  }
  console.log('16 visits, 48 depth scans; corrected MathML, source links, keyboard, lab, Guess and live DOM status passed. No native AT claim.');
} finally {
  await browser?.close();
  if (preview.exitCode === null) { const done = once(preview, 'exit'); preview.kill(); await done; }
}
