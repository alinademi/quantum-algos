// Hamiltonian simulation: all 80 menu settings and 101 independently computed curve points, keyboard and axe.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { createServer } from 'node:net';
import { resolve } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import { chromium } from 'playwright';
import axe from 'axe-core';
const selected=['simulation'];
const widths=[320,390,768,1280],levels=['kid','student','engineer'],schemes=['light','dark'];
const jobs=widths.flatMap(width=>schemes.map(colorScheme=>({width,lesson:'simulation',colorScheme})));
const server=createServer().listen(0,'127.0.0.1');await once(server,'listening');const {port}=server.address();await new Promise((ok,fail)=>server.close(e=>e?fail(e):ok()));
const origin='http://127.0.0.1:'+port;
const preview=spawn(process.execPath,[resolve('node_modules/astro/bin/astro.mjs'),'preview','--ignore-lock','--host','127.0.0.1','--port',String(port)],{env:{...process.env,ASTRO_TELEMETRY_DISABLED:'1'},stdio:'ignore'});
let browser;let failed=0;
try{
 for(let i=0;i<100;i++){if(await fetch(origin).then(r=>r.ok,()=>false))break;assert(i<99&&preview.exitCode===null);await delay(100);}
 browser=await chromium.launch(process.env.QCE_BROWSER_EXECUTABLE?{executablePath:process.env.QCE_BROWSER_EXECUTABLE}:{});
 console.log(JSON.stringify({chromium:browser.version(),axe:axe.version,settings:80,schemes,routes:selected,widths,visits:jobs.length}));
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
   const tool=page.locator('qce-evolution-curve[data-mode="simulation"]');
   await page.waitForFunction(()=>customElements.get('qce-evolution-curve'));
   const options=[0,.5,1,2],times=[0,.5,1,2,3];
   const close=(a,b,eps=1e-8)=>assert(Math.abs(a-b)<=eps,a+' vs '+b);
   const probability=(a,b,t)=>{const r=Math.hypot(a,b);return r?(a/r*Math.sin(r*t))**2:0};
   for(const a of options)for(const b of options)for(const t of times){
     for(const [k,v] of Object.entries({a,b,t}))await tool.locator('[data-alg-control="'+k+'"]').selectOption(String(v));
     const dom=await tool.evaluate(el=>({values:[...el.querySelectorAll('select')].map(v=>v.value),status:el.querySelector('.algorithm-status').textContent,live:el.querySelector('.algorithm-status').getAttribute('aria-live'),data:Object.fromEntries([...el.querySelectorAll('dl div')].map(x=>[x.querySelector('dt').textContent,x.querySelector('dd').textContent])),label:el.querySelector('svg').getAttribute('aria-label'),curve:el.querySelector('svg path[stroke-width="2.4"]').getAttribute('d'),marker:[el.querySelector('svg circle[r="6"]').getAttribute('cx'),el.querySelector('svg circle[r="6"]').getAttribute('cy')]}));
     const p=probability(a,b,t),r=Math.hypot(a,b);
     assert.deepEqual(dom.values,[a,b,t].map(String));assert.equal(dom.live,'polite');assert.equal(dom.label,'Exact population versus time, with selected time marked');
     assert(dom.status.startsWith('Start: |0⟩. Selected time '+t+': transfer probability '));
     const shown=Number(dom.status.match(/transfer probability ([0-9.e+-]+)\. /)[1]);close(shown,p,1e-5);
     close(Number(dom.data['Hamiltonian scale √(a²+b²)']),r,1e-5);
     close(Number(dom.data['Transition probability']),p,1e-6);
     if(a===0||t===0)assert.equal(shown,0);
     const coords=[...dom.curve.matchAll(/[ML]([-0-9.e+]+) ([-0-9.e+]+)/g)].map(x=>[+x[1],+x[2]]);
     assert.equal(coords.length,101);
     coords.forEach(([x,y],i)=>{close(x,45+283*i/100);close(y,177-154*probability(a,b,3*i/100));});
     close(+dom.marker[0],45+283*t/3);close(+dom.marker[1],177-154*p);
     controls.push({a,b,t,p,shown,marker:dom.marker,curvePoints:coords.length});
   }
   // Actual keyboard change on the native select, then check status was refreshed.
   const ac=tool.locator('[data-alg-control="a"]');await ac.focus();await ac.press('Home');
   assert.equal(await ac.inputValue(),'1');await ac.press('ArrowDown');assert.equal(await ac.inputValue(),'0');
   assert((await tool.locator('.algorithm-status').innerText()).startsWith('Start: |0⟩. Selected time 3: transfer probability 0.'));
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
