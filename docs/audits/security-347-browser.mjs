// Local-only security smoke probes on the pinned static build. No external requests.
import assert from 'node:assert/strict';
import { createServer } from 'node:net';
import { once } from 'node:events';
import { spawn } from 'node:child_process';
import { resolve } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import { chromium } from 'playwright';
import katex from 'katex';
import { katexOptions } from '../../src/lib/katex-options.mjs';

// Benign synthetic trust gadget, not evidence of a site pollution path.
const expr = String.raw`\href{https://example.invalid/marker}{fixture}`;
const clean = katex.renderToString(expr, { ...katexOptions, throwOnError: false });
const inherited = katex.renderToString(expr, Object.assign(Object.create({ trust: true }), katexOptions, { throwOnError: false }));
assert(!clean.includes('href="https://example.invalid/marker"'));
assert(inherited.includes('href="https://example.invalid/marker"'));
console.log('KaTeX', katex.version, 'clean MathML blocks href, synthetic inherited trust emits href; no click/request.');

const probe = createServer().listen(0, '127.0.0.1');
await once(probe, 'listening');
const { port } = probe.address();
await new Promise((ok, fail) => probe.close(error => error ? fail(error) : ok()));
const origin = `http://127.0.0.1:${port}`;
const preview = spawn(process.execPath, [resolve('node_modules/astro/bin/astro.mjs'), 'preview', '--ignore-lock', '--host', '127.0.0.1', '--port', String(port)], { stdio: 'ignore' });
let browser;
try {
  for (let i=0;i<100;i++) {
    if (await fetch(origin).then(r=>r.ok,()=>false)) break;
    assert(i<99 && preview.exitCode===null);
    await delay(100);
  }
  browser=await chromium.launch(process.env.QCE_BROWSER_EXECUTABLE ? {executablePath:process.env.QCE_BROWSER_EXECUTABLE}: {});
  const context=await browser.newContext({ viewport:{width:1280,height:900} });
  const external=[], errors=[];
  await context.route('**/*',r=>{
    if(new URL(r.request().url()).origin!==origin) {
      external.push(r.request().url());
      return r.abort();
    }
    return r.continue();
  });
  const page=await context.newPage();
  page.on('pageerror',e=>errors.push(String(e)));
  const marker='<img id="qce-security-fixture" src="https://example.invalid/fixture" onerror="globalThis.__qceSecurityMarker=1">';
  await context.addInitScript(value => { localStorage.setItem('qce-depth', value); }, marker);
  const safe=async()=>{
    assert.equal(await page.locator('#qce-security-fixture').count(),0);
    assert.equal(await page.evaluate(()=>globalThis.__qceSecurityMarker),undefined);
  };
  assert((await page.goto(origin+'/map/?q='+encodeURIComponent(marker)+'#'+encodeURIComponent(marker))).ok());
  await page.locator('#q').fill(marker);
  await page.locator('#q').fill(marker+' '.repeat(4096));
  await safe();
  await page.locator('#q').fill('grover');
  assert.match(await page.locator('#found').innerText(),/stops/);
  assert((await page.goto(origin+'/learn/binary/?q='+encodeURIComponent(marker))).ok());
  assert.equal(await page.locator('input[name=depth]:checked').inputValue(),'student');
  await page.locator('input[name=depth][value=engineer]').check();
  assert.equal(await page.evaluate(()=>localStorage.getItem('qce-depth')),'engineer');
  const lab=page.locator('qce-math-lab');
  await page.waitForFunction(()=>!document.querySelector('qce-math-lab [data-run]').disabled);
  for(const text of [marker, '1'.repeat(129), '1e309']) {
    await lab.locator('[data-control=a]').fill(text);
    await lab.locator('[data-run]').click();
    assert.match(await lab.locator('[data-error]').innerText(),/1 to 128 digits/);
    await safe();
  }
  await lab.locator('[data-reset]').click();
  assert.equal(await lab.locator('[data-control=a]').inputValue(),'101');
  assert((await page.goto(origin+'/learn/circuit-languages/')).ok());
  const circuit=page.locator('qce-circuit-code');
  for(const text of [marker,'h q[9];',Array(13).fill('h q[0];').join('\n')]) {
    await circuit.locator('[data-source]').fill(text);
    await circuit.locator('[data-run]').click();
    assert.match(await circuit.locator('.tool-readout').innerText(),/Line|12/);
    await safe();
  }
  await circuit.locator('[data-source]').fill('h q[0];\ncx q[0], q[1];');
  await circuit.locator('[data-run]').click();
  assert(await circuit.locator('[data-diagram] svg').count()>0);
  assert.deepEqual(external,[]);
  assert.deepEqual(errors,[]);
  console.log('Chromium',browser.version(),'local map, depth storage, math form and circuit malformed probes passed. No marker element/execution, external request or page error.');
} finally {
  await browser?.close();
  if(preview.exitCode===null){const done=once(preview,'exit');preview.kill();await done;}
}
