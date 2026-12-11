// Qudits: every dimension, every clock preset and a nonclock slider value, both modes.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { createServer } from 'node:net';
import { resolve } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import { chromium } from 'playwright';
import axe from 'axe-core';
import { LEVELS,SHOTS,presets,readout,valueText,circuitText,odds } from '../../../src/lib/sims/qudits.ts';
const selected=['qudits'];
const widths=[320,390,768,1280],levels=['kid','student','engineer'],schemes=['light','dark'];
const jobs=widths.flatMap(width=>schemes.map(colorScheme=>({width,lesson:'qudits',colorScheme})));
const server=createServer().listen(0,'127.0.0.1');await once(server,'listening');const {port}=server.address();await new Promise((ok,fail)=>server.close(e=>e?fail(e):ok()));
const origin='http://127.0.0.1:'+port;
const preview=spawn(process.execPath,[resolve('node_modules/astro/bin/astro.mjs'),'preview','--ignore-lock','--host','127.0.0.1','--port',String(port)],{env:{...process.env,ASTRO_TELEMETRY_DISABLED:'1'},stdio:'ignore'});
let browser;let failed=0;
try{
 for(let i=0;i<100;i++){if(await fetch(origin).then(r=>r.ok,()=>false))break;assert(i<99&&preview.exitCode===null);await delay(100);}
 browser=await chromium.launch(process.env.QCE_BROWSER_EXECUTABLE?{executablePath:process.env.QCE_BROWSER_EXECUTABLE}:{});
 console.log(JSON.stringify({chromium:browser.version(),axe:axe.version,settings:2*LEVELS.reduce((sum,d)=>sum+presets(d).length+2,0),schemes,routes:selected,widths,visits:jobs.length}));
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
   const tool=page.locator('qce-qudit-steps'),slider=tool.locator('input[type=range]');
   await page.waitForFunction(()=>customElements.get('qce-qudit-steps'));
   async function choose(input){await input.focus();if(!await input.isChecked())await input.press('Space');assert(await input.isChecked());}
   async function check(d,deg,undo){
     const expected=readout(d,deg,undo);
     await page.waitForFunction(t=>document.querySelector('qce-qudit-steps .tool-readout').textContent.startsWith(t+' This batch of 120 copies:'),expected);
     const actual=await tool.locator('.tool-readout').innerText();
     const batch=actual.slice(expected.length).match(/^ This batch of 120 copies: (.*)\.$/);assert(batch);
     const counts=batch[1].split(', ').map((entry,k)=>{const match=entry.match(/^(\d+) gave (\d+)$/);assert(match);assert.equal(+match[2],k);return +match[1]});
     assert.equal(counts.length,d);assert.equal(counts.reduce((n,k)=>n+k,0),SHOTS);
     const p=odds(d,deg,undo);for(let k=0;k<d;k++)if(p[k]===0)assert.equal(counts[k],0);
     assert.equal(await slider.inputValue(),String(deg));
     assert.equal(await slider.getAttribute('aria-valuetext'),valueText(d,deg,undo));
     assert.equal(await tool.locator('output').innerText(),deg+'°');
     assert.equal(await tool.locator('.circuit').getAttribute('aria-label'),circuitText(deg,undo));
     assert(await tool.locator('canvas').evaluate(c=>c.width>0&&c.height>0));
     controls.push({d,deg,undo,counts});
   }
   for(const d of LEVELS){
     await choose(tool.locator('input[name$="-d"][value="'+d+'"]'));
     for(const undo of [true,false]){
       await choose(tool.locator('input[name$="-undo"][value="'+Number(undo)+'"]'));
       const group=tool.locator('[data-for="'+d+'"]');assert(await group.isVisible());
       for(const deg of presets(d)){
         const button=group.locator('button[data-deg="'+deg+'"]');
         await button.press('Enter');assert.equal(await button.getAttribute('aria-pressed'),'true');await check(d,deg,undo);
       }
       await slider.press('Home');await slider.press('ArrowRight');await check(d,1,undo);
       await tool.locator('[data-new]').press('Enter');await check(d,1,undo);
     }
   }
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
