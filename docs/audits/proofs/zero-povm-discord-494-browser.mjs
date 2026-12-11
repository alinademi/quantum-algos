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
  browser = await chromium.launch(executablePath ? { executablePath, args: ["--no-sandbox","--disable-dev-shm-usage"] } : {});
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

async function visit(width, route, body, colorScheme) {
  const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce', colorScheme });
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
    assert(await page.evaluate(() => matchMedia('(prefers-reduced-motion: reduce)').matches));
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


const entropy = probabilities => probabilities.reduce((sum,p)=>sum-(p>0?p*Math.log2(p):0),0);
for (const width of widths) for (const scheme of ['light','dark']) test(`${width}px ${scheme} discord`, {timeout:180_000}, () => visit(width,'/learn/discord/',async page=>{
 await checkLevels(page,width,'discord/'+scheme);
 const text=await page.locator('[data-depth=engineer]').innerText();
 assert(text.includes('POVM version of the discord introduced for projective measurements'));
 assert(text.includes('even allowing arbitrary POVMs'));
 const guess=page.locator('qce-guess');
 await guess.getByRole('radio',{name:'No',exact:true}).press('Space');
 await guess.getByRole('button',{name:'Check my guess'}).press('Enter');
 assert.match(await guess.getByRole('status').innerText(),/^Not quite/);
 await guess.getByRole('radio',{name:'Yes',exact:true}).press('Space');
 await guess.getByRole('button',{name:'Check my guess'}).press('Enter');
 assert.match(await guess.getByRole('status').innerText(),/^Right/);
 const tool=page.locator('qce-math-lab');
 await page.waitForFunction(()=>customElements.get('qce-math-lab'));
 const read=label=>tool.locator('[data-result]>div').filter({has:page.locator('dt',{hasText:label})}).locator('dd').innerText();
 const close=(actual,expected)=>assert(Math.abs(Number(actual)-expected)<1e-8,`${actual} != ${expected}`);
 for(const angle of [0,30,45,60,90])for(const basis of ['Z','X']){
   await tool.locator('select[data-control=angle]').selectOption(String(angle));
   await tool.locator('select[data-control=basis]').selectOption(basis);
   await tool.getByRole('button',{name:'Calculate'}).press('Enter');
   const t=angle*Math.PI/180, states=[[1,0],[Math.cos(t),Math.sin(t)]];
   const vectors=basis==='Z'?[[1,0],[0,1]]:[[Math.SQRT1_2,Math.SQRT1_2],[Math.SQRT1_2,-Math.SQRT1_2]];
   const probs=states.map(s=>vectors.map(m=>.5*(s[0]*m[0]+s[1]*m[1])**2));
   const marginal=vectors.map((_,j)=>probs[0][j]+probs[1][j]);
   let J=0;
   for(const r of probs) r.forEach((p,j)=>{if(p>0)J+=p*Math.log2(p/(.5*marginal[j]));});
   const eigen=(1+Math.sqrt(Math.max(0,1-Math.sin(t)**2)))/2;
   const I=entropy([eigen,1-eigen]);
   close(await read('Total mutual information'), I);
   close(await read('Classical information from chosen measurement'), J);
   close(await read('Fixed-measurement gap'), I-J);
   assert.equal(await read('Discord on B positive?'),angle!==0&&angle!==90?'Yes':'No');
   assert.equal(await read('Entangled?'),'No');
 }
 await tool.getByRole('button',{name:'Reset'}).press('Enter');
 close(await read('Total mutual information'),.6008760366928562);
 close(await read('Classical information from chosen measurement'),.31127812445913283);
 await checkLayout(page);await checkAxe(page,`${width}px ${scheme} after lab`);
 console.log('10 control settings PASS');
},scheme));
