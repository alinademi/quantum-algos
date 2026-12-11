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


const r=Math.SQRT1_2, rad=Math.PI/180, xi=Math.atan(Math.sin(Math.PI/3))/rad;
const cases=[
 ['textbook', [r,0,0,r], [0,45], [22.5,-22.5], false,2*Math.SQRT2],
 ['singlet', [0,r,-r,0], [0,45], [22.5,-22.5], true,2*Math.SQRT2],
 ['junk',[r,0,0,r],[0,45],[22.5,-22.5],false,2*Math.SQRT2],
 ['partial',[Math.sqrt(3)/2,0,0,.5],[0,45],[xi/2,-xi/2],false,Math.sqrt(7)],
 ['product',[1,0,0,0],[0,0],[0,0],false,2],
];
const ket=(t,a)=>a===0?[Math.cos(t*rad),Math.sin(t*rad)]:[-Math.sin(t*rad),Math.cos(t*rad)];
for (const width of widths) for (const scheme of ['light','dark']) test(`${width}px ${scheme} self-testing`, {timeout:180_000}, () => visit(width,'/learn/self-testing/',async page=>{
 await checkLevels(page,width,'self-testing/'+scheme);
 const guess=page.locator('qce-guess');
 await guess.getByRole('radio',{name:'Exactly the state |Φ+⟩ = (|00⟩ + |11⟩)/√2',exact:true}).press('Space');
 await guess.getByRole('button',{name:'Check my guess'}).press('Enter');
 assert.match(await guess.getByRole('status').innerText(),/^Not quite/);
 await guess.getByRole('radio',{name:'One maximally entangled qubit pair, but only up to local isometries (relabelled answers, rotations, unused extras)',exact:true}).press('Space');
 await guess.getByRole('button',{name:'Check my guess'}).press('Enter');
 assert.match(await guess.getByRole('status').innerText(),/^Right/);
 const tool=page.locator('qce-math-lab');
 await page.waitForFunction(()=>customElements.get('qce-math-lab'));
 const read=label=>tool.locator('[data-result]>div').filter({has:page.getByText(label,{exact:true})}).locator('dd').innerText();
 const close=(actual,expected)=>assert(Math.abs(Number(actual)-expected)<1e-8,`${actual} != ${expected}`);
 for(const [id,psi,anglesA,anglesB,flip,S] of cases){
   await tool.locator('select[data-control=device]').selectOption(id);
   await tool.getByRole('button',{name:'Calculate'}).press('Enter');
   for(const x of [0,1])for(const y of [0,1]){
     const actual=(await read(`p(a,b | x=${x}, y=${y}) for ab = 00, 01, 10, 11`)).split(', ');
     assert.equal(actual.length,4);
     for(const a of [0,1])for(const b of [0,1]){
        const A=ket(anglesA[x],a),B=ket(anglesB[y],flip?1-b:b);
        let amp=0;for(const i of [0,1])for(const j of [0,1])amp+=A[i]*B[j]*psi[2*i+j];
        close(actual[2*a+b],amp**2);
     }
   }
   close(await read('CHSH value S'),S);
   const verdict=await read('What the CHSH value says');
   if(['textbook','singlet','junk'].includes(id)){
     assert.match(verdict,/quantum tensor-product realization, separate devices that cannot communicate, and free inputs/);
     assert.match(verdict,/No i\.i\.d\. rounds are required for the exact theorem/);
     assert.match(verdict,/anticommuting measurement actions on the state/);
   }else{
     assert.doesNotMatch(verdict,/exact CHSH self-test applies|i\.i\.d\./);
     assert.match(verdict,id==='partial'?/exact maximal-score self-test does not apply/:/score alone cannot certify entanglement/);
   }
   assert.equal(await read('Qubits in the device'),id==='junk'?'4':'2');
   assert.equal((await read('Same 16 probabilities as the textbook device?')).startsWith('yes'),['textbook','singlet','junk'].includes(id));
 }
 await tool.getByRole('button',{name:'Reset'}).press('Enter');
 close(await read('CHSH value S'),2*Math.SQRT2);
 await checkLayout(page); await checkAxe(page,`${width}px ${scheme} after lab`);
 console.log('5 device settings PASS');
},scheme));
