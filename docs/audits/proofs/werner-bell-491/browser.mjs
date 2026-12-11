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
  if(size[0]>size[1]+1) console.log(await page.evaluate(()=>[...document.querySelectorAll("body *")].filter(el=>!el.closest(".katex")).map(el=>({el:el.tagName,cl:typeof el.className==="string"?el.className:"",text:el.textContent?.slice(0,100),right:el.getBoundingClientRect().right,left:el.getBoundingClientRect().left})).filter(x=>x.right>innerWidth+1&&x.left>=0).slice(0,30)));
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


const options=['0.2','1/3','0.4','0.5','0.6','0.6874','0.69','0.69505','0.6951','0.7','0.75','1'];
const bound={'2':Math.sqrt(2),'3':Math.sqrt(3),'6':1+Math.sqrt(5),'10':3+Math.sqrt(5)};
for (const width of widths) for (const scheme of ['light','dark']) test(`${width}px ${scheme} steering`, {timeout:180_000}, () => visit(width,'/learn/steering/',async page=>{
 await checkLevels(page,width,'steering/'+scheme);
 const text=await page.locator('[data-depth=engineer]').innerText();
 assert(text.includes('0.6874')&&text.includes('0.69505')&&text.includes('2026 preprint'));
 const guess=page.locator('qce-guess');
 await guess.getByRole('radio',{name:'Separable: this much noise removes all entanglement',exact:true}).press('Space');
 await guess.getByRole('button',{name:'Check my guess'}).press('Enter');
 assert.match(await guess.getByRole('status').innerText(),/^Not quite/);
 await guess.getByRole('radio',{name:'Steerable, yet a local model reproduces every projective-measurement Bell test',exact:true}).press('Space');
 await guess.getByRole('button',{name:'Check my guess'}).press('Enter');
 assert.match(await guess.getByRole('status').innerText(),/^Right/);
 const tool=page.locator('qce-math-lab');
 await page.waitForFunction(()=>customElements.get('qce-math-lab'));
 const read=label=>tool.locator('[data-result]>div').filter({has:page.getByText(label,{exact:true})}).locator('dd').innerText();
 const close=(actual,expected)=>assert(Math.abs(Number(actual.replace('−','-'))-expected)<1e-8,`${actual} != ${expected}`);
 for(const ov of options)for(const axes of ['2','3','6','10']){
   const p=ov==='1/3'?1/3:Number(ov),n=Number(axes);
   await tool.locator('select[data-control=p]').selectOption(ov);
   await tool.locator('select[data-control=axes]').selectOption(axes);
   await tool.getByRole('button',{name:'Calculate'}).press('Enter');
   close(await read('Smallest eigenvalue of the partial transpose, (1 − 3p)/4'),(1-3*p)/4);
   close(await read('Linear steering test with '+axes+' axes: quantum value of the sum'),n*p);
   close(await read("Largest value if Bob's qubit has a local hidden state"),bound[axes]);
   close(await read('CHSH value with the best settings (no settings do better for this state)'),2*Math.SQRT2*p);
   assert.equal(await read('Bell nonlocality, projective measurements (conservative cutoffs)'), 'local model guaranteed for p ≤ 0.6874; violation guaranteed for p > 0.69505; exact threshold unknown');
   const status=await read('Where this state sits');
   if(p>0.5&&p<=0.6874) assert.match(status,/local hidden variable model/);
   if(p>0.6874&&p<=0.69505) assert.match(status,/displayed projective Bell bounds do not classify/);
   if(p>0.69505) assert.match(status,/Bell nonlocal/);
 }
 await tool.getByRole('button',{name:'Reset'}).press('Enter');
 close(await read('CHSH value with the best settings (no settings do better for this state)'),2*Math.SQRT2*.6);
 await checkLayout(page);await checkAxe(page,`${width}px ${scheme} after lab`);
 console.log('48 control settings PASS');
},scheme));
