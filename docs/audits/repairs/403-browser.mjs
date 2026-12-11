// Physical/logical qubits: all 24 resource settings, independent repeated-multiplication oracle, keyboard and axe.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { createServer } from 'node:net';
import { resolve } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import { chromium } from 'playwright';
import axe from 'axe-core';
const selected=['physical-vs-logical'];
const widths=[320,390,768,1280],levels=['kid','student','engineer'],schemes=['light','dark'];
const jobs=widths.flatMap(width=>schemes.map(colorScheme=>({width,lesson:'physical-vs-logical',colorScheme})));
const server=createServer().listen(0,'127.0.0.1');await once(server,'listening');const {port}=server.address();await new Promise((ok,fail)=>server.close(e=>e?fail(e):ok()));
const origin='http://127.0.0.1:'+port;
const preview=spawn(process.execPath,[resolve('node_modules/astro/bin/astro.mjs'),'preview','--ignore-lock','--host','127.0.0.1','--port',String(port)],{env:{...process.env,ASTRO_TELEMETRY_DISABLED:'1'},stdio:'ignore'});
let browser;let failed=0;
try{
 for(let i=0;i<100;i++){if(await fetch(origin).then(r=>r.ok,()=>false))break;assert(i<99&&preview.exitCode===null);await delay(100);}
 browser=await chromium.launch(process.env.QCE_BROWSER_EXECUTABLE?{executablePath:process.env.QCE_BROWSER_EXECUTABLE}:{});
 console.log(JSON.stringify({chromium:browser.version(),axe:axe.version,settings:24,schemes,routes:selected,widths,visits:jobs.length}));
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
   const tool=page.locator('qce-math-lab[data-lesson="physical-vs-logical"]');
   const pc=tool.locator('[data-control="p"]'),tc=tool.locator('[data-control="target"]'),calculate=tool.locator('[data-run]'),reset=tool.locator('[data-reset]');
   await page.waitForFunction(()=>!document.querySelector('qce-math-lab[data-lesson="physical-vs-logical"] [data-run]').disabled);
   const weights=['0.05','0.1','0.2','0.3','0.5','0.7'],targets=['1e-6','1e-9','1e-12','1e-15'];
   const rows=()=>tool.locator('[data-result]').evaluate(el=>Object.fromEntries([...el.querySelectorAll('div')].map(x=>[x.querySelector('dt').textContent,x.querySelector('dd').textContent])));
   const initial=await rows(),live=tool.locator('[data-announce]');
   assert.equal(await live.getAttribute('role'),'status');assert.equal(await live.getAttribute('aria-live'),'polite');
   assert.equal(await pc.inputValue(),'0.1');assert.equal(await tc.inputValue(),'1e-12');
   assert.deepEqual(await pc.locator('option').evaluateAll(els=>els.map(x=>x.value)),weights);
   assert.deepEqual(await tc.locator('option').evaluateAll(els=>els.map(x=>x.value)),targets);
   const qubits=d=>(2*d-1)**2;
   const repeated=(d,ratio)=>{let v=.03;for(let i=0;i<(d+1)/2;i++)v*=ratio;return v;};
   for(const weight of weights)for(const target of targets){
     await pc.selectOption(weight);await tc.selectOption(target);
     assert.equal(await tool.locator('[data-result] div').count(),0);
     assert.equal(await tool.locator('[data-error]').innerText(),'Choose Calculate to update the result.');
     await calculate.press('Enter');
     const d=await rows(),p=Number(weight)/100,r=p/.0057,t=Number(target);
     assert.equal(d['Ratio p / p_th'],r.toFixed(3));
     assert.equal(Object.keys(d).length,r<1?12:8);
     const check=(v,expected)=>{assert(typeof v==='string');const actual=Number(v.replace(' × 10^','e'));assert(Math.abs(actual-expected)<=.005*expected,actual+' vs '+expected);};
     for(const dist of [3,7,11,25]){
       const key='Logical X error per cycle, d = '+dist+' ('+qubits(dist)+' qubits)';
       if(r>=1)assert.equal(d[key],'Not given: p is not below the threshold of this model');
       else check(d[key],repeated(dist,r));
     }
     let distance=null;
     if(r>=1){assert(d.Result.startsWith('In this model, above the threshold'));assert(!('Smallest odd distance d' in d));}
     else{
       // Independent repeated multiplication establishes minimality rather than using the app's exponent solve.
       let chance=.03*r*r,d0=3;
       while(chance>t&&d0<1001){chance*=r;d0+=2;}
       assert(chance<=t);assert(d0===3||chance/r>t);distance=d0;
       assert.equal(d['Smallest odd distance d'],String(d0));
       assert.equal(d['Physical qubits for one logical qubit'],String(qubits(d0)));
       check(d['Logical X error per cycle at that d'],chance);
       assert.equal(d['Logical qubits that fit in 1,000 physical qubits'],String(Math.floor(1e3/qubits(d0))));
       assert.equal(d['Logical qubits that fit in 1,000,000 physical qubits'],String(Math.floor(1e6/qubits(d0))));
     }
     assert.equal(await tool.locator('[data-error]').innerText(),'');
     await page.waitForFunction(({distance})=>{const v=document.querySelector('qce-math-lab[data-lesson="physical-vs-logical"] [data-announce]').textContent;return distance===null?v.includes('No qubit count reaches the target.'):v.includes('Smallest odd distance d, '+distance+'.');},{distance});
     controls.push({weight,target,p,ratio:r,distance,rows:d});
   }
   await pc.focus();await pc.press('Home');assert.equal(await pc.inputValue(),'0.05');await pc.press('ArrowDown');assert.equal(await pc.inputValue(),'0.1');
   assert.equal(await tool.locator('[data-result] div').count(),0);await calculate.press('Enter');
   assert.equal((await rows())['Ratio p / p_th'],'0.175');
   await reset.press('Enter');assert.equal(await pc.inputValue(),'0.1');assert.equal(await tc.inputValue(),'1e-12');assert.deepEqual(await rows(),initial);
   await page.waitForFunction(()=>document.querySelector('qce-math-lab[data-lesson="physical-vs-logical"] [data-announce]').textContent.includes('Smallest odd distance d, 27.'));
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
