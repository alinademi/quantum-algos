// Browser regression gate for the built Astro site. Runs with Node's existing test runner.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { createServer } from 'node:net';
import { resolve } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import { before, after, test } from 'node:test';
import { chromium } from 'playwright';
import axe from 'axe-core';

const widths = [320, 390, 768, 1280];
const levels = ['kid', 'student', 'engineer'];
const tags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];
const routes = ['/', '/map/', '/words/', '/blog/', '/blog/why-learn-quantum-now/'];
const lessons = ['binary', 'cnot', 'hadamard', 'measurement'];
let preview, browser, origin;

before(async () => {
  // Reserve an available loopback port; Astro serves the already-built dist directory.
  const probe = createServer();
  probe.listen(0, '127.0.0.1');
  await once(probe, 'listening');
  const { port } = probe.address();
  await new Promise((done, reject) => probe.close(error => error ? reject(error) : done()));
  origin = `http://127.0.0.1:${port}`;
  preview = spawn(process.execPath, [resolve('node_modules/astro/bin/astro.mjs'), 'preview', '--ignore-lock', '--host', '127.0.0.1', '--port', String(port)], {
    env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1' }, stdio: ['ignore', 'inherit', 'inherit'],
  });
  for (let i = 0; i < 100; i++) {
    if (preview.exitCode !== null) throw new Error('Astro preview stopped. Run npm run build first.');
    if (await fetch(origin).then(r => r.ok, () => false)) break;
    assert(i < 99, 'Astro preview did not start');
    await delay(100);
  }
  const executablePath = process.env.QCE_BROWSER_EXECUTABLE;
  browser = await chromium.launch(executablePath ? { executablePath } : {});
  console.log(`Chromium ${browser.version()}; axe ${axe.version}`);
});

after(async () => {
  try { await browser?.close(); }
  finally {
    if (preview && preview.exitCode === null && preview.signalCode === null) {
      const exit = once(preview, 'exit');
      preview.kill();
      await exit;
    }
  }
});

async function visit(width, route, body, options = {}) {
  const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce', ...options });
  page.setDefaultTimeout(10_000);
  const errors = [];
  page.on('pageerror', error => errors.push(String(error)));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  try {
    const response = await page.goto(origin + route, { waitUntil: 'load' });
    assert(response?.ok(), `${route} returned ${response?.status()}`);
    await page.evaluate(() => document.fonts.ready);
    assert.equal(await page.locator('main').count(), 1, 'One main landmark');
    assert.equal(await page.locator('h1').count(), 1, 'One page title');
    assert.equal(await page.evaluate(() => matchMedia('(prefers-reduced-motion: reduce)').matches), options.reducedMotion !== 'no-preference');
    await page.addScriptTag({ content: axe.source });
    await body(page);
    assert.deepEqual(errors, [], 'Browser errors');
  } finally { await page.close(); }
}

async function checkLayout(page) {
  const size = await page.evaluate(() => [document.documentElement.scrollWidth, innerWidth]);
  assert(size[0] <= size[1] + 1, `Page overflows: ${size.join(' > ')}`);
}
async function checkAxe(page, location) {
  const result = await page.evaluate(async tags => {
    const { violations, passes, incomplete } = await window.axe.run(document, { runOnly: { type: 'tag', values: tags } });
    return { violations: violations.map(v => ({ id: v.id, nodes: v.nodes.map(n => ({ target: n.target, reason: n.failureSummary })) })), passes: passes.length, incomplete: incomplete.map(rule => rule.id) };
  }, tags);
  assert(result.passes > 0, 'axe must run actual checks');
  assert.deepEqual(result.violations, [], `axe WCAG violations: ${location}`);
  console.log(`axe ${location}: ${result.passes} rules passed; manual review: ${result.incomplete.join(", ") || "none"}`);
}

async function checkLevels(page, width, lesson) {
  const dial = page.locator('input[name="depth"]');
  assert.equal(await dial.count(), 3);
  // Use native arrow-key navigation on the actual depth-dial radio group.
  await page.locator('input[name="depth"][value="student"]').focus();
  await page.keyboard.press('ArrowLeft');
  for (const [i, level] of levels.entries()) {
    if (i) await page.keyboard.press('ArrowRight');
    assert(await page.locator(`input[name="depth"][value="${level}"]`).isChecked(), `Depth dial ${level}`);
    for (const other of levels) {
      assert.equal(await page.locator(`[data-depth="${other}"]`).isVisible(), level === other, `Only ${level} shown`);
    }
    if (level === 'engineer') {
      const math = page.locator('[data-depth="engineer"] math').first();
      assert(await math.isVisible(), 'Native MathML must be visible');
      assert.equal(await math.evaluate(el => el.namespaceURI), 'http://www.w3.org/1998/Math/MathML');
      assert.equal(await math.evaluate(el => !!el.closest('[aria-hidden="true"]')), false);
      assert.equal(await page.locator('.katex-html').count(), 0, 'No duplicate visual KaTeX subtree');
      // If display math exceeds its own width, it must scroll independently and be keyboard reachable.
      await page.waitForFunction(() => [...document.querySelectorAll('[data-depth="engineer"] .katex:has(> math[display="block"])')]
        .every(el => el.scrollWidth <= el.clientWidth || (el.tabIndex === 0 && el.getAttribute('aria-label') === 'Scrollable equation')));
    }
    await checkLayout(page);
    await checkAxe(page, `${width}px ${lesson} ${level}`);
  }
  assert.equal(await page.evaluate(() => localStorage.getItem('qce-depth')), 'engineer');
}

async function checkGuess(page) {
  // Independent expected answer: H applied to |+> yields |0>, never |1>.
  const guess = page.locator('qce-guess');
  await guess.getByRole('radio', { name: 'Always 1', exact: true }).focus();
  await page.keyboard.press('Space');
  await guess.getByRole('button', { name: 'Check my guess' }).press('Enter');
  assert.match(await guess.getByRole('status').innerText(), /^Not quite\./);
  await guess.locator('details[open]').waitFor();
  await guess.getByRole('radio', { name: 'Always 0', exact: true }).focus();
  await page.keyboard.press('Space');
  await guess.getByRole('button', { name: 'Check my guess' }).press('Enter');
  assert.match(await guess.getByRole('status').innerText(), /^Right\./);
  assert.match(await guess.locator('details').innerText(), /Answer: Always 0/);
}

async function mathLab(page) {
  const tool = page.locator('qce-math-lab');
  await page.waitForFunction(() => customElements.get('qce-math-lab'));
  const a = tool.getByRole('textbox', { name: 'Bit string A' });
  const xor = () => tool.locator('[data-result] > div').filter({ hasText: 'A XOR B (different bits)' }).locator('dd').innerText();
  assert.equal(await xor(), '011');
  await a.fill('111');
  await tool.getByRole('button', { name: 'Calculate' }).press('Enter');
  assert.equal(await xor(), '001'); // 111 XOR 110
  await a.fill('bad');
  await tool.getByRole('button', { name: 'Calculate' }).press('Enter');
  assert.equal(await tool.locator('[data-result] > div').count(), 0, 'Invalid input clears stale results');
  assert((await tool.locator('[data-error]').innerText()).trim(), 'Invalid input explanation');
  await tool.getByRole('button', { name: 'Reset' }).press('Enter');
  assert.equal(await xor(), '011');
}
async function gateLab(page) {
  const tool = page.locator('qce-gate-lab');
  await page.waitForFunction(() => customElements.get('qce-gate-lab'));
  const concurrence = () => tool.locator('[data-details] > div').filter({ hasText: 'Concurrence (0 product, 1 maximal)' }).locator('dd').innerText();
  assert.equal(Number(await concurrence()), 0);
  await tool.getByRole('button', { name: 'Next', exact: true }).press('Enter');
  assert.equal(Number(await concurrence()), 1); // Bell pair
  await tool.getByRole('button', { name: 'Next', exact: true }).press('Enter');
  assert.equal(Number(await concurrence()), 0); // CNOT squared is identity
  await tool.getByRole('button', { name: 'Back', exact: true }).press('Enter');
  assert.equal(Number(await concurrence()), 1);
}
async function hadamardLab(page) {
  await page.waitForFunction(() => customElements.get('qce-hadamard-mirror'));
  await checkGuess(page);
  const tool = page.locator('qce-hadamard-mirror');
  const slider = tool.getByRole('slider');
  await slider.focus();
  await page.keyboard.press('ArrowRight');
  assert.equal(await slider.inputValue(), '1');
  await tool.getByRole('button', { name: '|+⟩', exact: true }).press('Enter');
  await tool.getByRole('button', { name: 'New batch of shots' }).press('Enter');
  // Reduced motion: no wait for animated reveal. Every one of 100 Z shots is zero.
  assert.equal(await tool.locator('[data-n1="zAfter"]').innerText(), '100');
  assert.equal(await tool.locator('[data-n2="zAfter"]').innerText(), '0');
  const transition = await tool.getByRole('button', { name: 'New batch of shots' }).evaluate(el => getComputedStyle(el).transitionDuration);
  assert.equal(transition, '0s');
}
async function measurementLab(page) {
  const tool = page.locator('qce-measure-again');
  await page.waitForFunction(() => customElements.get('qce-measure-again'));
  await tool.locator('[data-b="1"]').press('Enter');
  await tool.getByRole('radio', { name: 'two fresh copies' }).press('Space');
  await tool.getByRole('button', { name: 'Run 10 times' }).press('Enter');
  assert.equal(await tool.locator('[data-n0]').innerText(), '0');
  assert.equal(await tool.locator('[data-n1]').innerText(), '10');
  assert.equal(await tool.locator('[data-m]').innerText(), '20 of 20');
  await tool.getByRole('button', { name: 'Clear', exact: true }).press('Enter');
  assert.equal(await tool.locator('[data-m]').innerText(), '0 of 0');
}
const labChecks = { binary: mathLab, cnot: gateLab, hadamard: hadamardLab, measurement: measurementLab };

for (const width of widths) {
  for (const route of routes) test(`${width}px ${route}`, { timeout: 180_000 }, () => visit(width, route, async page => {
    await checkLayout(page);
    await checkAxe(page, `${width}px ${route}`);
    if (route === '/') {
      await page.keyboard.press('Tab');
      assert(await page.getByRole('link', { name: 'Skip to content' }).evaluate(el => el === document.activeElement));
      await page.keyboard.press('Enter');
      assert.equal(new URL(page.url()).hash, '#main');
    }
    if (route === '/map/') {
      const search = page.getByRole('searchbox', { name: 'Search stops' });
      await search.fill('definitely-not-a-quantum-stop-63');
      assert.equal(await page.locator('.tile:visible').count(), 0);
      await search.fill('hadamard');
      assert(await page.locator('.tile:visible').count() > 0);
      await checkLayout(page);
    }
  }));
  for (const lesson of lessons) test(`${width}px /learn/${lesson}/`, { timeout: 180_000 }, () => visit(width, `/learn/${lesson}/`, async page => {
    await checkLevels(page, width, lesson);
    await labChecks[lesson](page);
    await checkLayout(page);
    await checkAxe(page, `${width}px ${lesson} after lab interaction`);
  }));
}

for (const width of widths) for (const colorScheme of ['light', 'dark']) test(`double slit pause ${width}px ${colorScheme}`, { timeout: 180_000 }, async () => {
  await visit(width, '/', async page => {
    const tool = page.locator('qce-double-slit');
    const count = () => tool.locator('[data-n]').evaluate(e => Number(e.textContent.replaceAll(',', '')));
    await tool.locator('canvas').scrollIntoViewIfNeeded();
    await page.waitForFunction(() => Number(document.querySelector('qce-double-slit [data-n]').textContent.replaceAll(',', '')) > 0);
    await tool.getByRole('button', { name: 'Pause sampling' }).press('Enter');
    const paused = await count();
    assert(paused > 0 && paused < 9000);
    await tool.locator('canvas').scrollIntoViewIfNeeded();
    await delay(5200);
    assert.equal(await count(), paused, 'No sampling while paused, even on screen');
    await tool.getByRole('button', { name: 'Resume sampling' }).press('Enter');
    await tool.locator('canvas').scrollIntoViewIfNeeded();
    await page.waitForFunction(n => Number(document.querySelector('qce-double-slit [data-n]').textContent.replaceAll(',', '')) > n, paused);
    await checkLayout(page);
    await checkAxe(page, `double slit pause ${width} ${colorScheme}`);
  }, { reducedMotion: 'no-preference', colorScheme });
  await visit(width, '/', async page => {
    const tool = page.locator('qce-double-slit');
    await tool.locator('canvas').scrollIntoViewIfNeeded();
    await page.waitForFunction(() => document.querySelector('qce-double-slit [data-n]').textContent === '9,000');
    await tool.getByRole('button', { name: 'Sample 1,000 more' }).press('Enter');
    await tool.locator('canvas').scrollIntoViewIfNeeded();
    await page.waitForFunction(() => document.querySelector('qce-double-slit [data-n]').textContent === '10,000');
    await checkLayout(page);
  }, { colorScheme });
});

for (const width of widths) for (const colorScheme of ['light', 'dark']) test(`double slit lesson pause ${width}px ${colorScheme}`, { timeout: 180_000 }, async () => {
  const route = '/learn/double-slit/';
  await visit(width, route, async page => {
    await checkLevels(page, width, 'double-slit');
    const tool = page.locator('qce-double-slit');
    const canvas = tool.locator('canvas');
    const count = () => tool.locator('[data-n]').evaluate(e => Number(e.textContent.replaceAll(',', '')));
    const pause = tool.locator('[data-pause]');
    const mark = tool.getByRole('switch', { name: 'Mark which slit' });
    const slider = tool.getByRole('slider', { name: 'Slit spacing' });
    await canvas.scrollIntoViewIfNeeded();
    await page.waitForFunction(() => Number(document.querySelector('qce-double-slit [data-n]').textContent.replaceAll(',', '')) > 0);
    await pause.press('Enter');
    assert.equal(await pause.innerText(), 'Resume sampling');
    const focused = await pause.evaluate(el => ({ focus: el === document.activeElement, style: getComputedStyle(el).outlineStyle, width: parseFloat(getComputedStyle(el).outlineWidth) }));
    assert(focused.focus && focused.style !== 'none' && focused.width > 0, 'Pause button has visible keyboard focus');
    await canvas.scrollIntoViewIfNeeded();
    const paused = await count();
    const pixels = await canvas.evaluate(el => el.toDataURL());
    await delay(5200);
    assert.equal(await count(), paused, 'Lesson sampling stays paused');
    assert.equal(await canvas.evaluate(el => el.toDataURL()), pixels, 'Lesson canvas stays frozen');
    await mark.press('Space');
    assert(await mark.isChecked());
    assert.equal(await count(), 0);
    const spacing = await slider.inputValue();
    await slider.press('ArrowRight');
    assert.notEqual(await slider.inputValue(), spacing);
    assert.equal(await pause.innerText(), 'Resume sampling');
    await tool.getByRole('button', { name: 'Sample 1,000 more' }).press('Enter');
    await canvas.scrollIntoViewIfNeeded();
    await delay(800);
    assert.equal(await count(), 0, 'Marker, spacing and manual queue preserve pause');
    await pause.press('Enter');
    await canvas.scrollIntoViewIfNeeded();
    await page.waitForFunction(() => Number(document.querySelector('qce-double-slit [data-n]').textContent.replaceAll(',', '')) > 0);
    await checkLayout(page);
    await checkAxe(page, `double slit lesson pause ${width} ${colorScheme}`);
  }, { reducedMotion: 'no-preference', colorScheme });
  await visit(width, route, async page => {
    const tool = page.locator('qce-double-slit');
    await tool.locator('canvas').scrollIntoViewIfNeeded();
    await page.waitForFunction(() => document.querySelector('qce-double-slit [data-n]').textContent === '5,000');
    await tool.getByRole('button', { name: 'Sample 1,000 more' }).press('Enter');
    await tool.locator('canvas').scrollIntoViewIfNeeded();
    await page.waitForFunction(() => document.querySelector('qce-double-slit [data-n]').textContent === '6,000');
    await checkLayout(page);
  }, { colorScheme });
});
