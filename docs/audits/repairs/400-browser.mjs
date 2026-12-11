// IQP: all 32 settings, independent Pauli-mask amplitudes, keyboard, shots and axe.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { createServer } from 'node:net';
import { resolve } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import { chromium } from 'playwright';
import axe from 'axe-core';
const selected=['iqp'];
const widths=[320,390,768,1280],levels=['kid','student','engineer'],schemes=['light','dark'];
const jobs=widths.flatMap(width=>schemes.map(colorScheme=>({width,lesson:'iqp',colorScheme})));
const server=createServer().listen(0,'127.0.0.1');await once(server,'listening');const {port}=server.address();await new Promise((ok,fail)=>server.close(e=>e?fail(e):ok()));
const origin='http://127.0.0.1:'+port;
const preview=spawn(process.execPath,[resolve('node_modules/astro/bin/astro.mjs'),'preview','--ignore-lock','--host','127.0.0.1','--port',String(port)],{env:{...process.env,ASTRO_TELEMETRY_DISABLED:'1'},stdio:'ignore'});
let browser;let failed=0;
try{
 for(let i=0;i<100;i++){if(await fetch(origin).then(r=>r.ok,()=>false))break;assert(i<99&&preview.exitCode===null);await delay(100);}
 browser=await chromium.launch(process.env.QCE_BROWSER_EXECUTABLE?{executablePath:process.env.QCE_BROWSER_EXECUTABLE}:{});
 console.log(JSON.stringify({chromium:browser.version(),axe:axe.version,settings:32,schemes,routes:selected,widths,visits:jobs.length}));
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
   const tool=page.locator('qce-gate-lab[data-lesson="iqp"]');
   const ac=tool.locator('[data-control="a"]'),bc=tool.locator('[data-control="b"]'),oc=tool.locator('[data-control="order"]'),slider=tool.locator('[data-step]');
   await page.waitForFunction(()=>document.querySelector('qce-gate-lab[data-lesson="iqp"] [data-step]').hasAttribute('aria-valuetext'));
   assert.equal(await tool.getByRole('combobox',{name:'Z exponent coefficient a (rad)',exact:true}).count(),1);
   assert.equal(await tool.getByRole('combobox',{name:'ZZ exponent coefficient b (rad)',exact:true}).count(),1);
   const av=[0,.3,.7,Math.PI/2],bv=[0,.4,Math.PI/4,Math.PI/2],orders=['forward','reverse'];
   for(const [o,v] of [[ac,av],[bc,bv],[oc,orders]])assert.deepEqual(await o.locator('option').evaluateAll(e=>e.map(x=>x.value)),v.map(String));
   const expected=(a,b,y)=>{
     const u=(y>>2)&1,v=(y>>1)&1,w=y&1,bits=[u^v^w,v^w,w],angles=[a,b,b];
     const m=angles.reduce((p,t,i)=>p*(bits[i]?Math.sin(t):Math.cos(t)),1);
     const [re,im]=[[m,0],[0,-m],[-m,0],[0,m]][bits.reduce((p,x)=>p+x,0)];
     return {re,im,p:re*re+im*im};
   };
   const close=(a,b,eps)=>assert(Number.isFinite(a)&&Math.abs(a-b)<=eps,a+' vs '+b);
   const outcomeRows=()=>tool.locator('[data-outcomes]').evaluate(el=>[...el.children].map(x=>({
     label:x.children[0].textContent,amplitude:x.children[1].textContent,probability:x.children[2].textContent,
     meter:parseFloat(x.querySelector('.meter i').style.width)/100})));
   for(const a of av)for(const b of bv)for(const order of orders){
     for(const [o,v] of [[ac,a],[bc,b],[oc,order]])await o.selectOption(String(v));
     assert.equal(await slider.inputValue(),'0');assert.equal(await tool.locator('[data-counts]').innerText(),'No shots yet.');
     await slider.focus();await slider.press('End');assert.equal(await slider.inputValue(),'9');
     assert.equal(await tool.locator('[data-step-count]').innerText(),'10 / 10');
     const titles=await tool.locator('[data-steps] button').allTextContents();
     const middle=order==='forward'?['exp(−iaZ) on q0','exp(−ibZZ) on q0, q1','exp(−ibZZ) on q1, q2']:['exp(−ibZZ) on q1, q2','exp(−ibZZ) on q0, q1','exp(−iaZ) on q0'];
     assert.deepEqual(titles.slice(4,7),middle.map((v,i)=>(i+5)+'. '+v));
     const diagram=await tool.locator('[data-diagram] svg').getAttribute('aria-label');assert(diagram.includes(middle.join('; ')));
     const status=tool.locator('[data-status]');assert.equal(await status.getAttribute('aria-live'),'polite');assert((await status.innerText()).includes('Step 10 of 10'));
     const rows=await outcomeRows();assert.equal(rows.length,8);
     for(const [y,r] of rows.entries()){
       assert.equal(r.label,'|'+y.toString(2).padStart(3,'0')+'⟩');
       const e=expected(a,b,y);assert.match(r.amplitude,/^-?[0-9.]+(?:e[+-]?\d+)?i?$/);
       const imaginary=r.amplitude.endsWith('i'),scalar=Number(r.amplitude.replace('i',''));
       close(imaginary?0:scalar,e.re,5e-6);close(imaginary?scalar:0,e.im,5e-6);close(r.meter,e.p,5e-7);
       assert.match(r.probability,/^≈?(?:[<>])?\d+(?:\.\d+)?%$/);
       if(e.p<1e-15)assert.match(r.probability,/^≈?0%$/);
       if(e.p>1-1e-15)assert.match(r.probability,/^≈?100%$/);
     }
     assert.equal(await tool.locator('[data-details] dt').innerText(),'Opposite order fidelity |⟨ψ|φ⟩|²');
     close(Number(await tool.locator('[data-details] dd').innerText()),1,1e-9);
     controls.push({a,b,order,rows,expected:rows.map((_,y)=>expected(a,b,y)),diagram,middle});
   }
   // Keyboard: choose the certain single-wire result, step backwards/forwards,
   // examine actual exponent title at its step, then verify sampled counts.
   await ac.focus();await ac.press('End');assert.equal(await ac.inputValue(),String(Math.PI/2));
   await bc.focus();await bc.press('Home');assert.equal(await bc.inputValue(),'0');
   await oc.focus();await oc.press('Home');assert.equal(await oc.inputValue(),'forward');
   await tool.locator('[data-next]').press('Enter');assert.equal(await slider.inputValue(),'1');
   await tool.locator('[data-back]').press('Enter');assert.equal(await slider.inputValue(),'0');
   await slider.focus();for(let i=0;i<4;i++)await slider.press('ArrowRight');
   assert((await tool.locator('[data-title]').innerText()).endsWith('exp(−iaZ) on q0'));
   await slider.press('End');
   await tool.locator('[data-run]').press('Enter');
   const count=await tool.locator('[data-counts]').innerText();assert(count.includes('100 fresh shots'));
   const counts=[...count.matchAll(/\|([01]{3})⟩ = (\d+)/g)].map(x=>[x[1],+x[2]]);
   assert.deepEqual(counts,Array.from({length:8},(_,i)=>[i.toString(2).padStart(3,'0'),i===4?100:0]));
   await slider.press('ArrowLeft');assert.equal(await tool.locator('[data-counts]').innerText(),'No shots yet.');
   await slider.press('End');
   await page.addScriptTag({content:axe.source});await page.locator('input[name="depth"][value="student"]').focus();await page.keyboard.press('ArrowLeft');
   for(const [i,level] of levels.entries()){
    if(i)await page.keyboard.press('ArrowRight');assert(await page.locator('input[name="depth"][value="'+level+'"]').isChecked());
    assert.equal(await page.locator('.katex-error').count(),0);
    const overflow=await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
    const a=await page.evaluate(async()=>{const r=await window.axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}});return {passes:r.passes.length,violations:r.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)})),incomplete:r.incomplete.map(v=>({id:v.id,count:v.nodes.length}))}});assert(a.passes>0);assert.deepEqual(a.violations,[]);assert(overflow<=1);scans.push({level,overflow,...a});
   }
   assert.deepEqual(errors,[]);console.log(JSON.stringify({lesson,width,colorScheme,guessCount,controls,scans,errors}));
  }catch(e){failed++;console.log(JSON.stringify({lesson,width,colorScheme,guessCount,controls,scans,errors,failure:String(e),stack:e.stack}));}
  finally{await page.close();}
 }
 await Promise.all(Array.from({length:4},async()=>{for(;;){const job=jobs.shift();if(!job)return;await visit(job);}}));
 console.log(JSON.stringify({finished:true,failed}));if(failed)process.exitCode=1;
}finally{await browser?.close();if(preview.exitCode===null){const done=once(preview,'exit');preview.kill();await done;}}
