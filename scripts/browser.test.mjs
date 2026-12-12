// Browser regression gate for the built Astro site. Runs with Node's existing test runner.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { createServer } from 'node:net';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import { before, after, test } from 'node:test';
import { chromium } from 'playwright';
import axe from 'axe-core';

const widths = [320, 390, 768, 1280];
const levels = ['kid', 'student', 'engineer'];
const tags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];
const routes = ['/', '/map/', '/words/', '/timeline/', '/faq/', '/blog/why-learn-quantum-now/'];
const lessons = ['binary', 'cnot', 'hadamard', 'measurement', 'private-capacity'];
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

// astro preview ignores public/_headers (Cloudflare applies it), so every page the suite opens gets the
// built dist/_headers rule for /* added to its document response. The Astro CSP <meta> tag is already in the HTML.
function builtHeaders() {
  const text = readFileSync(resolve('dist/_headers'), 'utf8');
  const lines = text.split('\n').filter(l => l.trim() && !l.startsWith('#'));
  const start = lines.findIndex(l => l === '/*');
  assert(start >= 0, 'dist/_headers has a /* rule');
  const headers = {};
  for (const line of lines.slice(start + 1)) {
    if (!/^\s/.test(line)) break;
    const i = line.indexOf(':');
    headers[line.slice(0, i).trim().toLowerCase()] = line.slice(i + 1).trim();
  }
  return headers;
}
async function applyHeaders(page, headers = builtHeaders()) {
  await page.route('**/*', async route => {
    if (route.request().resourceType() !== 'document') return route.continue();
    const response = await route.fetch();
    await route.fulfill({ response, headers: { ...response.headers(), ...headers } });
  });
}

async function visit(width, route, body, { status = 200, ...options } = {}) {
  const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce', ...options });
  page.setDefaultTimeout(10_000);
  await applyHeaders(page);
  const errors = [];
  page.on('pageerror', error => errors.push(String(error)));
  page.on('console', message => {
    // Chromium logs the expected non-200 status of the page itself; any other resource error still counts.
    if (message.type() === 'error' && !(status !== 200 && message.location().url === origin + route)) errors.push(message.text());
  });
  try {
    const response = await page.goto(origin + route, { waitUntil: 'load' });
    assert.equal(response?.status(), status, `${route} returned ${response?.status()}`);
    await page.evaluate(() => document.fonts.ready);
    assert.equal(await page.locator('main').count(), 1, 'One main landmark');
    assert.equal(await page.locator('h1').count(), 1, 'One page title');
    assert.equal(await page.evaluate(() => matchMedia('(prefers-reduced-motion: reduce)').matches), options.reducedMotion !== 'no-preference');
    await page.evaluate(axe.source); // not addScriptTag: the CSP blocks injected inline scripts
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
async function privateCapacityLab(page) {
  // #481: a pulse can carry several independent optical modes, each a use.
  const kid = await page.locator('[data-depth="kid"]').textContent();
  assert.match(kid, /two independent light modes/);
  assert.doesNotMatch(kid, /each sent pulse/);
  const engineer = await page.locator('[data-depth="engineer"]').innerText();
  assert.match(engineer, /bits per optical mode \(channel use\)/);
  assert.match(engineer, /vacuum environment/);
  assert.match(engineer, /unlimited authenticated public discussion/);
  assert.match(engineer, /no energy constraint/);
  const guess = page.locator('qce-guess');
  for (const [choice, verdict] of [['3/4 bit/use', /^Not quite\./], ['1/2 bit/use', /^Right\./]]) {
    await guess.getByRole('radio', { name: choice, exact: true }).focus();
    await page.keyboard.press('Space');
    await guess.getByRole('button', { name: 'Check my guess' }).press('Enter');
    assert.match(await guess.getByRole('status').innerText(), verdict);
  }
  const lab = page.locator('qce-math-lab');
  await page.waitForFunction(() => customElements.get('qce-math-lab'));
  const input = lab.getByRole('combobox', { name: 'Erasure probability' });
  for (const e of [0, .25, .5, .75, 1]) {
    // shortcut: a closed native select ignores Home/ArrowDown on macOS Chrome, so choose the option directly; the browser owns select keyboard use.
    await input.selectOption(String(e));
    assert.equal(await input.inputValue(), String(e));
    await lab.getByRole('button', { name: 'Calculate' }).press('Enter');
    const values = await lab.locator('[data-result] dd').allInnerTexts();
    // Independently count Bob's and Eve's flagged successful positions.
    const bob = 1 - e, eve = e, privateRate = Math.max(0, bob - eve);
    assert.deepEqual(values.slice(1, 8).map(Number), [bob, eve, bob - eve, privateRate, privateRate, bob, bob]);
    await page.waitForFunction(() => document.querySelector('qce-math-lab [data-announce]').textContent.includes('Unassisted private capacity'));
  }
  await lab.getByRole('button', { name: 'Reset' }).press('Enter');
  assert.equal(await input.inputValue(), '0.25');
}
const labChecks = { binary: mathLab, cnot: gateLab, hadamard: hadamardLab, measurement: measurementLab, 'private-capacity': privateCapacityLab };

for (const width of widths) {
  for (const route of routes) test(`${width}px ${route}`, { timeout: 180_000 }, () => visit(width, route, async page => {
    await checkLayout(page);
    await checkAxe(page, `${width}px ${route}`);
    if (route === '/') {
      await page.keyboard.press('Tab');
      assert(await page.getByRole('link', { name: 'Skip to content' }).evaluate(el => el === document.activeElement));
      await page.keyboard.press('Enter');
      await page.waitForURL(url => new URL(url).hash === '#main', { timeout: 5000 });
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

for (const width of widths) for (const colorScheme of ['light','dark']) for (const lesson of ['concatenated-codes','error-suppression','mitigation-zoo','qldpc','transversal-gates']) test(`math scroll ${width}px ${colorScheme} ${lesson}`, { timeout: 180_000 }, () => visit(width, `/learn/${lesson}/`, async page => {
  await page.emulateMedia({ colorScheme });
  await checkLevels(page, width, lesson);
  const boxes = page.locator('[data-depth="engineer"] .katex:has(> math[display="block"]), [data-depth="engineer"] .lesson-table-scroll');
  const overflow = await boxes.evaluateAll(es => es.filter(el => el.scrollWidth > el.clientWidth + 1).length);
  if (width === 320) assert(overflow > 0, 'Expected local scroll box');
  for (const box of await boxes.all()) {
    const need = await box.evaluate(el => el.scrollWidth > el.clientWidth + 1);
    if (!need) continue;
    await box.evaluate(el => el.scrollLeft = 0);
    await box.focus();
    assert.equal(await box.getAttribute('tabindex'), '0');
    assert.equal(await box.getAttribute('role'), 'region');
    assert.match(await box.getAttribute('aria-label'), /^Scrollable (equation|table)$/);
    await page.keyboard.press('ArrowRight');
    await page.waitForFunction(el => el.scrollLeft > 0, await box.elementHandle());
    await checkLayout(page);
  }
  await checkAxe(page, `math scroll ${width} ${colorScheme} ${lesson}`);
}));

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

for (const width of widths) for (const colorScheme of ['light', 'dark']) for (const route of [...routes, '/learn/double-slit/']) test(`enlarged text ${width}px ${colorScheme} ${route}`, { timeout: 180_000 }, () => visit(width, route, async page => {
  await page.emulateMedia({ colorScheme });
  await page.evaluate(() => document.documentElement.style.fontSize = '200%');
  await page.evaluate(() => document.fonts.ready);
  await checkLayout(page);
  if (route === '/map/') {
    await page.locator('[name="view"][value="region"]').focus();
    await page.keyboard.press('ArrowRight');
    assert(await page.locator('[name="view"][value="line"]').isChecked());
    await checkLayout(page);
    await page.getByRole('searchbox', { name: 'Search stops' }).fill('Grover');
    await checkLayout(page);
  }
  await checkAxe(page, `enlarged text ${width} ${colorScheme} ${route}`);
}));

// Pick a reading level the way a pointer user does: click its label (the radio itself is a hidden 1px input).
async function pickLevel(page, level) {
  const radio = page.locator(`input[name="depth"][value="${level}"]`);
  await page.locator('.dial label').filter({ has: radio }).click({ timeout: 10_000 });
  assert(await radio.isChecked(), `Depth dial ${level}`);
}

// Every lesson route at root 200% (text-enlargement proxy, not browser zoom), each depth level: no page overflow.
// Several pages per test keep the run to minutes. Wide tables and formulas scroll in their own box.
const lessonRoutes = readdirSync(resolve('dist/learn'), { withFileTypes: true }).filter(d => d.isDirectory()).map(d => `/learn/${d.name}/`);
for (const width of widths) for (const colorScheme of ['light', 'dark']) test(`enlarged text, all lessons ${width}px ${colorScheme}`, { timeout: 900_000 }, async () => {
  assert(lessonRoutes.length > 300, 'Lesson routes come from dist/learn');
  const failures = [], queue = [...lessonRoutes];
  await Promise.all(Array.from({ length: 6 }, async () => {
    for (let route; (route = queue.shift());) {
      const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce', colorScheme });
      await applyHeaders(page);
      page.on('console', message => { if (message.type() === 'error') failures.push(`${route}: ${message.text()}`); });
      try {
        const response = await page.goto(origin + route, { waitUntil: 'load' });
        assert(response?.ok(), `${route} returned ${response?.status()}`);
        await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; return document.fonts.ready; });
        for (const level of levels) {
          await pickLevel(page, level);
          const size = await page.evaluate(() => [document.documentElement.scrollWidth, innerWidth]);
          if (size[0] > size[1] + 1) failures.push(`${route} ${level}: ${size.join(' > ')}`);
        }
      } catch (error) { failures.push(`${route}: ${String(error.message).split('\n')[0]}`); } finally { await page.close(); }
    }
  }));
  assert.deepEqual(failures, [], `Lesson pages overflow at ${width}px with root 200%`);
});

// Pages that overflowed at root 200% before #549, with the level that showed it: layout and axe (scroll regions need a keyboard stop).
const enlargedLessons = [
  ['/learn/measurement/', 'student'], ['/learn/partial-measurement/', 'student'], ['/learn/contextuality/', 'student'], ['/learn/schmidt/', 'student'],
  ['/learn/multi-qubit/', 'student'], ['/learn/purification/', 'student'], ['/learn/superposition/', 'student'],
  ['/learn/steering/', 'engineer'], ['/learn/transversal-gates/', 'engineer'], ['/learn/amplitude-amplification/', 'engineer'],
];
for (const colorScheme of ['light', 'dark']) for (const [route, level] of enlargedLessons) test(`enlarged text axe 320px ${colorScheme} ${level} ${route}`, { timeout: 180_000 }, () => visit(320, route, async page => {
  await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; return document.fonts.ready; });
  await pickLevel(page, level);
  // Keyboard stops on scrolling boxes are set by a ResizeObserver after layout: let it run first.
  await page.evaluate(() => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done))));
  await checkLayout(page);
  await checkAxe(page, `enlarged text 320 ${colorScheme} ${level} ${route}`);
}, { colorScheme }));

// At default text the magic-square sheets fit their scroll boxes: no scrolling, no keyboard stop (#549).
for (const width of [320, 390, 1280]) test(`default text magic-square sheets do not scroll ${width}px`, { timeout: 180_000 }, () => visit(width, '/learn/contextuality/', async page => {
  await page.evaluate(() => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done))));
  const boxes = await page.locator('qce-magic-square .sheets .lesson-table-scroll').evaluateAll(list => list.map(el => ({ scroll: el.scrollWidth, client: el.clientWidth, table: el.querySelector('table').getBoundingClientRect().width, tab: el.hasAttribute('tabindex') })));
  assert.equal(boxes.length, 2, 'Two answer sheets');
  for (const box of boxes) {
    assert(box.scroll <= box.client && box.table <= box.client + 0.5 && !box.tab, `Sheet scrolls at default text: ${JSON.stringify(box)}`);
  }
  assert.equal(await page.locator('main .lesson-table-scroll[tabindex]').count(), 0, 'No table scroll stops at default text');
  await checkLayout(page);
}));

// At default text inline math in a table must not make a scroll box scroll (either axis), or the browser adds a Tab stop (#549).
// Only at 320px the weights table is wider than the screen, as on main: it scrolls sideways with its own labeled stop.
for (const width of [320, 390, 1280]) test(`default text transversal-gates scroll boxes ${width}px`, { timeout: 180_000 }, () => visit(width, '/learn/transversal-gates/', async page => {
  await pickLevel(page, 'engineer');
  await page.evaluate(() => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done))));
  const boxes = await page.evaluate(() => [...document.querySelectorAll('main *')].filter(el => {
    const cs = getComputedStyle(el);
    return el.getClientRects().length && /auto|scroll/.test(`${cs.overflowX} ${cs.overflowY}`);
  }).map(el => ({ cls: el.className, text: el.textContent.trim().slice(0, 30), v: el.scrollHeight - el.clientHeight, h: el.scrollWidth - el.clientWidth, stop: el.matches('.lesson-table-scroll[tabindex="0"][role="region"]') })));
  for (const box of boxes) {
    assert(box.v <= 0, `Box scrolls up and down: ${JSON.stringify(box)}`);
    assert(box.h <= 0 || (width === 320 && box.stop && box.text.includes('weights')), `Box scrolls sideways: ${JSON.stringify(box)}`);
  }
  assert.equal(boxes.filter(box => box.h > 0).length, width === 320 ? 1 : 0, 'Only the weights table scrolls, at 320px only');
  await checkLayout(page);
}));

// Short values (readouts, counts, tool labels, table headers) must not split mid-token at default text size.
// Cases are pages where a body-wide overflow-wrap: anywhere once split them.
const atomic = '.tool output, .tool .val, .tool label, .doto, .count, main th';
const atomicCases = [
  ['/learn/entanglement-entropy/', 1280], ['/learn/entanglement-entropy/', 390], ['/learn/entanglement-entropy/', 320],
  ['/learn/state-discrimination/', 320], ['/learn/mixed-states/', 320], ['/learn/entanglement/', 390],
  ['/learn/interference/', 320], ['/learn/mach-zehnder/', 320], ['/map/', 320], ['/map/', 390],
  ['/learn/no-cloning/', 320], ['/learn/postulates/', 320], ['/learn/ghz-paradox/', 320], ['/learn/partial-measurement/', 320],
  ['/learn/classical-shadows/', 320],
];
for (const [route, width] of atomicCases) test(`default text keeps short values whole ${width}px ${route}`, { timeout: 180_000 }, () => visit(width, route, async page => {
  const els = page.locator(atomic);
  assert(await els.count() > 0, `No short values matched on ${route}`);
  const split = await els.evaluateAll(list => list.flatMap(el => {
    const out = [];
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    for (let n; (n = walker.nextNode());) for (const m of n.data.matchAll(/\S+/g)) {
      const r = document.createRange();
      r.setStart(n, m.index);
      r.setEnd(n, m.index + m[0].length);
      if (new Set([...r.getClientRects()].filter(b => b.width > 0).map(b => Math.round(b.top))).size > 1) out.push(m[0]);
    }
    return out;
  }));
  assert.deepEqual(split, [], `Split short values on ${route}`);
  await checkLayout(page);
}));

for (const width of widths) for (const colorScheme of ['light', 'dark']) test(`map view counts ${width}px ${colorScheme}`, { timeout: 180_000 }, () => visit(width, '/map/', async page => {
  await page.emulateMedia({ colorScheme });
  const search = page.getByRole('searchbox', { name: 'Search stops' });
  const math = page.locator('.chips [data-region="math"]');
  await math.press('Enter');
  assert.equal(await math.getAttribute('aria-pressed'), 'true');
  await page.locator('[name="view"][value="region"]').focus();
  await page.keyboard.press('ArrowRight');
  assert(await page.locator('[name="view"][value="line"]').isChecked());
  await search.fill('Grover');
  const entries = page.locator('.track:visible li:visible');
  const ids = await entries.evaluateAll(es => es.map(e => e.dataset.stop));
  assert(ids.length > 0);
  const unique = new Set(ids).size;
  const total = await page.locator('.tile').count();
  assert.equal(await page.locator('#found').innerText(), `${unique} of ${total} stops (${ids.length} line entries)`);
  assert.equal(await page.locator('.empty').isVisible(), false);
  await search.fill('definitely-not-a-quantum-stop-63');
  assert.equal(await entries.count(), 0);
  assert.equal(await page.locator('.empty').isVisible(), true);
  assert.match(await page.locator('#found').innerText(), /^0 of /);
  await search.fill('');
  assert.equal(await page.locator('.empty').isVisible(), false);
  await page.locator('[name="view"][value="line"]').focus();
  await page.keyboard.press('ArrowLeft');
  assert(await page.locator('[name="view"][value="region"]').isChecked());
  assert.equal(await math.getAttribute('aria-pressed'), 'true');
  const visible = await page.locator('.tile:visible').count();
  assert(visible > 0 && visible < total);
  assert.equal(await page.locator('#found').innerText(), `${visible} of ${total} stops`);
  await checkLayout(page);
  await checkAxe(page, `map filtering ${width} ${colorScheme}`);
}));

for (const width of widths) for (const colorScheme of ['light', 'dark']) test(`map control contrast ${width}px ${colorScheme}`, { timeout: 180_000 }, () => visit(width, '/map/', async page => {
  await page.emulateMedia({ colorScheme });
  const ratios = await page.evaluate(() => {
    const luminance = rgb => {
      const v = rgb.match(/[\d.]+/g).slice(0, 3).map(Number).map(x => x / 255).map(x => x <= .04045 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4);
      return .2126*v[0] + .7152*v[1] + .0722*v[2];
    };
    const ratio = (a,b) => (Math.max(a,b)+.05)/(Math.min(a,b)+.05);
    const plate = luminance(getComputedStyle(document.querySelector('.finder')).backgroundColor);
    return [...document.querySelectorAll('#q, #line-pick, .view div, .chips button')].map(el => {
      const s = getComputedStyle(el);
      return { name: el.id || el.textContent.trim(), ratio: ratio(luminance(s.borderTopColor), plate) };
    });
  });
  assert(ratios.length > 3);
  for (const entry of ratios) assert(entry.ratio >= 3, JSON.stringify(entry));
  console.log(colorScheme, width, 'minimum boundary contrast', Math.min(...ratios.map(x => x.ratio)));
  const search = page.locator('#q');
  await search.focus();
  assert.equal(await search.evaluate(el => getComputedStyle(el).outlineStyle), 'solid');
  await checkLayout(page);
  await checkAxe(page, `map contrast ${width} ${colorScheme}`);
}));

// 404 page (#569): an unknown path shows the site 404 page with status 404, and the page is noindex.
for (const width of widths) test(`${width}px unknown path shows the 404 page`, { timeout: 180_000 }, () => visit(width, '/no-such-page-xyz/', async page => {
  assert.equal(await page.locator('h1').innerText(), 'Page not found');
  assert.equal(await page.locator('main a[href="/"]').count(), 1);
  assert.equal(await page.locator('main a[href="/map/"]').count(), 1);
  await checkLayout(page);
  await checkAxe(page, `${width}px 404`);
}, { status: 404 }));

test('headers: dist/_headers exists and has every security header', () => {
  assert(existsSync(resolve('dist/_headers')), 'dist/_headers is built from public/_headers');
  const h = builtHeaders();
  assert.equal(h['x-content-type-options'], 'nosniff');
  assert.equal(h['x-frame-options'], 'DENY');
  assert.equal(h['referrer-policy'], 'strict-origin-when-cross-origin');
  for (const feature of ['camera', 'microphone', 'geolocation', 'payment']) assert(h['permissions-policy'].includes(`${feature}=()`), `Permissions-Policy denies ${feature}`);
  assert(h['content-security-policy'].includes("frame-ancestors 'none'"), 'CSP frame-ancestors');
  assert(!/script-src|style-src|default-src/.test(h['content-security-policy']), 'header CSP must not narrow the hashed meta policy');
  assert(!('strict-transport-security' in h), 'HSTS is a separate owner decision');
});

test('headers: every page carries an Astro CSP meta with hashes and no unsafe-inline for scripts', () => {
  for (const file of builtPages()) {
    const meta = readFileSync(resolve(file), 'utf8').match(/<meta http-equiv="content-security-policy" content="([^"]*)"/);
    assert(meta, `${file} has a CSP meta`);
    const script = meta[1].match(/script-src ([^;]*)/)?.[1] ?? '';
    assert(script.startsWith("'self'") && !script.includes('unsafe-inline') && !script.includes('unsafe-eval'), `${file} script-src`);
    // Only 'self', Astro's hashes and the Cloudflare Web Analytics beacon origin (#576).
    const extra = script.split(' ').filter(t => t && t !== "'self'" && !/^'sha(256|384|512)-/.test(t));
    assert.deepEqual(extra, ['https://static.cloudflareinsights.com'], `${file} script-src extra sources`);
    // Automatic injection reports to the page's own origin (Cloudflare Web Analytics CSP FAQ), so connect-src stays 'self'.
    assert.equal(meta[1].match(/connect-src ([^;]*)/)?.[1], "'self'", `${file} connect-src`);
    assert(/style-src 'self'/.test(meta[1]) && !/style-src [^;]*unsafe-inline/.test(meta[1].replace(/style-src-attr[^;]*/, '')), `${file} style-src`);
  }
});

test('CSP is enforced in the browser: an injected inline script is blocked', async () => {
  const page = await browser.newPage();
  await applyHeaders(page);
  const violations = [];
  page.on('console', m => { if (/Content Security Policy/.test(m.text())) violations.push(m.text()); });
  try {
    await page.goto(origin + '/', { waitUntil: 'load' });
    await page.addScriptTag({ content: 'window.__injected = 1' }).catch(() => {});
    assert.equal(await page.evaluate(() => window.__injected), undefined, 'inline script ran despite CSP');
    assert(violations.length > 0, 'CSP violation was reported');
  } finally { await page.close(); }
});

test('CSP allows the Cloudflare Web Analytics beacon script and nothing else foreign (#576)', async () => {
  const page = await browser.newPage();
  await applyHeaders(page);
  const violations = [];
  page.on('console', m => { if (/Content Security Policy/.test(m.text())) violations.push(m.text()); });
  // No real network: the beacon host is stubbed with a script that sets a flag.
  await page.route('https://static.cloudflareinsights.com/**', route => route.fulfill({ status: 200, contentType: 'application/javascript', body: 'window.__beacon = 1;' }));
  await page.route('https://example.invalid/**', route => route.fulfill({ status: 200, contentType: 'application/javascript', body: 'window.__other = 1;' }));
  const load = (src) => page.evaluate(src => new Promise(done => {
    const s = document.createElement('script');
    s.src = src; s.onload = () => done('load'); s.onerror = () => done('error');
    document.head.append(s);
  }), src);
  try {
    await page.goto(origin + '/', { waitUntil: 'load' });
    assert.equal(await load('https://static.cloudflareinsights.com/beacon.min.js'), 'load');
    assert.equal(await page.evaluate(() => window.__beacon), 1, 'beacon script ran');
    assert.deepEqual(violations, [], 'no CSP violation for the beacon');
    assert.equal(await load('https://example.invalid/x.js'), 'error');
    assert.equal(await page.evaluate(() => window.__other), undefined, 'other origin must stay blocked');
    assert(violations.length > 0, 'other origin violation was reported');
  } finally { await page.close(); }
});

test('404: dist/404.html exists, is noindex, and is not in the sitemap', () => {
  const html = readFileSync(resolve('dist/404.html'), 'utf8');
  assert(html.includes('<meta name="robots" content="noindex"'), 'noindex');
  assert(!readFileSync(resolve('dist/sitemap.xml'), 'utf8').includes('/404'), 'sitemap lists 404');
});

// SEO basics (#558): every built page has a canonical, is in the sitemap, and has valid JSON-LD.
const origin0 = 'https://quantumcomputingcentral.com';
function builtPages(dir = 'dist') {
  const out = [];
  for (const d of readdirSync(resolve(dir), { withFileTypes: true })) {
    const p = `${dir}/${d.name}`;
    if (d.isDirectory()) out.push(...builtPages(p));
    else if (d.name === 'index.html') out.push(p);
  }
  return out;
}
const seoPages = builtPages();
const seoUrl = file => origin0 + file.replace(/^dist/, '').replace(/index\.html$/, '');
const seoHtml = file => readFileSync(resolve(file), 'utf8');

test('SEO: every page has its own canonical and og:url', () => {
  for (const file of seoPages) {
    const url = seoUrl(file), html = seoHtml(file);
    assert(html.includes(`<link rel="canonical" href="${url}"`), `canonical ${url}`);
    assert(html.includes(`<meta property="og:url" content="${url}"`), `og:url ${url}`);
  }
});

test('SEO: sitemap lists every built page, robots.txt points to it', () => {
  const xml = readFileSync(resolve('dist/sitemap.xml'), 'utf8');
  const listed = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
  const built = seoPages.map(seoUrl);
  assert.deepEqual(built.filter(u => !listed.includes(u)), [], 'built pages missing from sitemap');
  assert.deepEqual(listed.filter(u => !built.includes(u)), [], 'sitemap lists pages that are not built');
  assert(readFileSync(resolve('dist/robots.txt'), 'utf8').includes(`Sitemap: ${origin0}/sitemap.xml`));
});

test('SEO: every JSON-LD block is valid JSON with a type', () => {
  for (const file of seoPages) {
    const blocks = [...seoHtml(file).matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
    assert(blocks.length >= 1, `JSON-LD on ${file}`);
    for (const [, json] of blocks) {
      const data = JSON.parse(json);
      assert.equal(data['@context'], 'https://schema.org');
      assert(data['@type'], `@type in ${file}`);
    }
  }
});

// SEO tags and structured data over dist/ (#566): importing registers its tests in this run.
import './seo.test.mjs';
