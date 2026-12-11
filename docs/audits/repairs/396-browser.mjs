// Multi-qubit: all 240 product configurations across both bit orders, fresh shots, depth, keyboard and axe.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { createServer } from 'node:net';
import { resolve } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import { chromium } from 'playwright';
import axe from 'axe-core';
import { SHOTS,SETTINGS,readout,stateText,orderText } from '../../../src/lib/sims/multi-qubit.ts';
import { rng } from '../../../src/lib/quantum.ts';
const selected=['multi-qubit'];
const widths=[320,390,768,1280],levels=['kid','student','engineer'],schemes=['light','dark'];
const jobs=widths.flatMap(width=>schemes.map(colorScheme=>({width,lesson:'multi-qubit',colorScheme})));
const server=createServer().listen(0,'127.0.0.1');await once(server,'listening');const {port}=server.address();await new Promise((ok,fail)=>server.close(e=>e?fail(e):ok()));
const origin='http://127.0.0.1:'+port;
const preview=spawn(process.execPath,[resolve('node_modules/astro/bin/astro.mjs'),'preview','--ignore-lock','--host','127.0.0.1','--port',String(port)],{env:{...process.env,ASTRO_TELEMETRY_DISABLED:'1'},stdio:'ignore'});
let browser;let failed=0;
try{
 for(let i=0;i<100;i++){if(await fetch(origin).then(r=>r.ok,()=>false))break;assert(i<99&&preview.exitCode===null);await delay(100);}
 browser=await chromium.launch(process.env.QCE_BROWSER_EXECUTABLE?{executablePath:process.env.QCE_BROWSER_EXECUTABLE}:{});
 console.log(JSON.stringify({chromium:browser.version(),axe:axe.version,settings:240,schemes,routes:selected,widths,visits:jobs.length}));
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
   const tool=page.locator('qce-qubit-register');
   await page.waitForFunction(()=>customElements.get('qce-qubit-register'));
   async function choose(input){if(!await input.isChecked())await input.press('Space');assert(await input.isChecked());}
   const random=rng(1), draws=Array.from({length:SHOTS},()=>Array.from({length:4},()=>random()));
   const all=n=>n===0?[[]]:all(n-1).flatMap(s=>SETTINGS.map(x=>[...s,x]));
   const countFor=(s,order,us)=>{
     const counts=Array(2**s.length).fill(0);
     for(const u of us){
       const bits=s.map((v,k)=>v==='1'||(v==='+'&&u[k]<0.5)?1:0);
       if(order==='right')bits.reverse();
       counts[parseInt(bits.join(''),2)]++;
     }
     return counts;
   };
   const chooseOrder=o=>choose(tool.locator('[data-order-set] input[value="'+o+'"]'));
   const chooseSettings=async s=>{
     for(let k=0;k<s.length;k++)await choose(tool.locator('[data-q="'+k+'"] input[value="'+s[k]+'"]'));
   };
   async function check(s,order,us){
     const n=s.length,counts=countFor(s,order,us);
     const dom=await tool.evaluate(el=>({state:el.querySelector('[data-state]').textContent,order:el.querySelector('[data-order]').textContent,readout:el.querySelector('.tool-readout').textContent,live:el.querySelector('.tool-readout').getAttribute('aria-live'),visible:[...el.querySelectorAll('[data-q]')].map(f=>!f.hidden),canvas:el.querySelector('canvas').width>0&&el.querySelector('canvas').height>0}));
     assert.equal(dom.state,stateText(s,order));assert.equal(dom.order,orderText(n,order));assert.equal(dom.readout,readout(s,order,counts));assert.equal(dom.live,'polite');assert(dom.canvas);assert.deepEqual(dom.visible,[0,1,2,3].map(k=>k<n));
     assert.equal(counts.reduce((a,b)=>a+b,0),SHOTS);
     controls.push({settings:s,order,counts});
   }
   let first='left';
   for(const n of [1,2,3,4]){
     await choose(tool.locator('[data-count] input[value="'+n+'"]'));
     for(const s of all(n)){
       await chooseSettings(s);
       for(const order of [first,first==='left'?'right':'left']){
         await chooseOrder(order);await check(s,order,draws);
       }
       first=first==='left'?'right':'left';
     }
   }
   // Fresh batches use an independent tally parse and show the same sample after relabel.
   const fresh=[];
   function tally(str,n){
     const pairs=[...str.matchAll(/(\d+) gave ([01]{1,4})(?:,| and|\.)/g)];
     assert.equal(pairs.length,2);const counts=Array(2**n).fill(0);
     pairs.forEach(m=>{assert.equal(m[2].length,n);counts[parseInt(m[2],2)]=+m[1]});
     assert.equal(counts.reduce((a,b)=>a+b,0),SHOTS);return counts;
   }
   for(const n of [1,2,3,4]){
     await choose(tool.locator('[data-count] input[value="'+n+'"]'));
     const s=Array(n).fill('0');s[0]='+';await chooseSettings(s);
     await chooseOrder('left');await tool.locator('[data-new]').press('Enter');
     const left=tally(await tool.locator('.tool-readout').innerText(),n);
     await chooseOrder('right');const right=tally(await tool.locator('.tool-readout').innerText(),n);
     for(let i=0;i<left.length;i++){
       const j=parseInt(i.toString(2).padStart(n,'0').split('').reverse().join(''),2);
       assert.equal(left[i],right[j]);
       if(i!==0&&i!==2**(n-1))assert.equal(left[i],0);
     }
     fresh.push({n,left,right});
   }
   await page.addScriptTag({content:axe.source});await page.locator('input[name="depth"][value="student"]').focus();await page.keyboard.press('ArrowLeft');
   for(const [i,level] of levels.entries()){
    if(i)await page.keyboard.press('ArrowRight');assert(await page.locator('input[name="depth"][value="'+level+'"]').isChecked());
    assert.equal(await page.locator('.katex-error').count(),0);
    const overflow=await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
    const a=await page.evaluate(async()=>{const r=await window.axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}});return {passes:r.passes.length,violations:r.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)})),incomplete:r.incomplete.map(v=>({id:v.id,count:v.nodes.length}))}});assert(a.passes>0);assert.deepEqual(a.violations,[]);assert(overflow<=1);scans.push({level,overflow,...a});
   }
   assert.deepEqual(errors,[]);console.log(JSON.stringify({lesson,width,colorScheme,guessCount,controls,fresh,scans,errors}));
  }catch(e){failed++;console.log(JSON.stringify({lesson,width,colorScheme,guessCount,controls,scans,errors,failure:String(e),stack:e.stack}));}
  finally{await page.close();}
 }
 await Promise.all(Array.from({length:4},async()=>{for(;;){const job=jobs.shift();if(!job)return;await visit(job);}}));
 console.log(JSON.stringify({finished:true,failed}));if(failed)process.exitCode=1;
}finally{await browser?.close();if(preview.exitCode===null){const done=once(preview,'exit');preview.kill();await done;}}
