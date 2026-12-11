// Dequantization all nine settings, all depths, four widths and both system color schemes.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { createServer } from 'node:net';
import { resolve } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import { chromium } from 'playwright';
import axe from 'axe-core';
import { defaults,runMathLab,resultAnnouncement } from '../../../src/lib/sims/math-lab.ts';
const {mathLab:lab}=await import('../../../src/lib/sims/dequantization.ts');
const start=defaults(lab),initial=runMathLab(lab,start);
let variants=[{}];
for(const c of lab.controls)variants=variants.flatMap(v=>c.options.map(o=>({...v,[c.key]:o.value})));
assert.equal(variants.length,9);
const selected=['dequantization'];
const widths=[320,390,768,1280],levels=['kid','student','engineer'],schemes=['light','dark'];
const jobs=widths.flatMap(width=>schemes.map(colorScheme=>({width,lesson:'dequantization',colorScheme})));
const server=createServer().listen(0,'127.0.0.1');await once(server,'listening');const {port}=server.address();await new Promise((ok,fail)=>server.close(e=>e?fail(e):ok()));
const origin='http://127.0.0.1:'+port;
const preview=spawn(process.execPath,[resolve('node_modules/astro/bin/astro.mjs'),'preview','--ignore-lock','--host','127.0.0.1','--port',String(port)],{env:{...process.env,ASTRO_TELEMETRY_DISABLED:'1'},stdio:'ignore'});
let browser;let failed=0;
const domRows=tool=>tool.locator('[data-result]>div').evaluateAll(es=>es.map(e=>({label:e.querySelector('dt').textContent,value:e.querySelector('dd').textContent})));
try{
 for(let i=0;i<100;i++){if(await fetch(origin).then(r=>r.ok,()=>false))break;assert(i<99&&preview.exitCode===null);await delay(100);}
 browser=await chromium.launch(process.env.QCE_BROWSER_EXECUTABLE?{executablePath:process.env.QCE_BROWSER_EXECUTABLE}:{});
 console.log(JSON.stringify({chromium:browser.version(),axe:axe.version,settings:variants.length,schemes,routes:selected,widths,visits:jobs.length}));
 async function visit({lesson,width,colorScheme}){
  const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce',colorScheme}),errors=[],scans=[],controls=[];let guessCount=0;
  page.setDefaultTimeout(12000);page.on('pageerror',e=>errors.push(String(e)));page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
  try{
   assert((await page.goto(origin+'/learn/'+lesson+'/')).ok());await page.evaluate(()=>document.fonts.ready);
   await page.waitForFunction(()=>customElements.get('qce-guess'));
   for(const g of await page.locator('qce-guess').all()){
    const answer=Number(await g.getAttribute('data-answer')),radios=g.locator('input[type=radio]'),n=await radios.count();
    assert(n>=2&&n<=4&&answer>=0&&answer<n);const labels=await g.locator('fieldset label span').allTextContents();
    assert.equal(new Set(labels.map(s=>s.trim().replace(/\s+/g,' '))).size,n);
    const submit=g.getByRole('button',{name:'Check my guess'}),verdict=g.locator('.verdict');
    await radios.nth((answer+1)%n).check();await submit.press('Enter');await verdict.waitFor({state:'visible'});assert((await verdict.innerText()).startsWith('Not quite.'));
    await radios.nth(answer).check();await submit.press('Enter');assert((await verdict.innerText()).startsWith('Right.'));guessCount++;
   }
   assert(guessCount>0);
   const tool=page.locator('qce-math-lab'),run=tool.locator('[data-run]'),reset=tool.locator('[data-reset]');
   await page.waitForFunction(()=>customElements.get('qce-math-lab')&&!document.querySelector('qce-math-lab [data-run]').disabled);
   assert.deepEqual(await domRows(tool),initial);
   for(const v of variants){
     for(const [key,value] of Object.entries(v)){
       const input=tool.locator('[data-control="'+key+'"]');assert(await input.evaluate(el=>el.labels?.length>0));
       if(await input.inputValue()!==value){await input.selectOption(value);assert.equal(await tool.locator('[data-result]>div').count(),0);}
     }
     await run.press('Enter');
     const actual=await domRows(tool),expected=runMathLab(lab,v);
     assert.deepEqual(actual,expected);
     assert.equal(await tool.locator('[data-error]').innerText(),'');
     await page.waitForFunction(s=>document.querySelector('qce-math-lab [data-announce]').textContent===s,resultAnnouncement(expected));
     controls.push({settings:v,rows:actual});
   }
   await reset.press('Enter');assert.deepEqual(await domRows(tool),initial);
   for(const [key,value] of Object.entries(start))assert.equal(await tool.locator('[data-control="'+key+'"]').inputValue(),value);
   await page.addScriptTag({content:axe.source});await page.locator('input[name="depth"][value="student"]').focus();await page.keyboard.press('ArrowLeft');
   for(const [i,level] of levels.entries()){
    if(i)await page.keyboard.press('ArrowRight');assert(await page.locator('input[name="depth"][value="'+level+'"]').isChecked());
    assert.equal(await page.locator('.katex-error').count(),0);
    const overflow=await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
    const a=await page.evaluate(async()=>{const r=await window.axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}});return {passes:r.passes.length,violations:r.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)})),incomplete:r.incomplete.map(v=>({id:v.id,count:v.nodes.length}))}});assert(a.passes>0);scans.push({level,overflow,...a});
   }
   assert.deepEqual(errors,[]);console.log(JSON.stringify({lesson,width,colorScheme,guessCount,controls,scans,errors}));
  }catch(e){failed++;console.log(JSON.stringify({lesson,width,colorScheme,guessCount,controls,scans,errors,failure:String(e),stack:e.stack}));}
  finally{await page.close();}
 }
 await Promise.all(Array.from({length:6},async()=>{for(;;){const job=jobs.shift();if(!job)return;await visit(job);}}));
 console.log(JSON.stringify({finished:true,failed}));if(failed)process.exitCode=1;
}finally{await browser?.close();if(preview.exitCode===null){const done=once(preview,'exit');preview.kill();await done;}}
