// Steering: all 32 menu settings, independent analytic results, keyboard and axe.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { createServer } from 'node:net';
import { resolve } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import { chromium } from 'playwright';
import axe from 'axe-core';
const selected=['steering'];
const widths=[320,390,768,1280],levels=['kid','student','engineer'],schemes=['light','dark'];
const jobs=widths.flatMap(width=>schemes.map(colorScheme=>({width,lesson:'steering',colorScheme})));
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
   const tool=page.locator('qce-math-lab[data-lesson="steering"]');
   const pc=tool.locator('[data-control="p"]'),ac=tool.locator('[data-control="axes"]'),calculate=tool.locator('[data-run]'),reset=tool.locator('[data-reset]');
   await page.waitForFunction(()=>!document.querySelector('qce-math-lab[data-lesson="steering"] [data-run]').disabled);
   const weights=['0.2','1/3','0.4','0.5','0.6','0.7','0.75','1'],axes=['2','3','6','10'];
   const bound={2:Math.sqrt(2),3:Math.sqrt(3),6:1+Math.sqrt(5),10:3+Math.sqrt(5)};
   const rows=()=>tool.locator('[data-result]').evaluate(el=>Object.fromEntries([...el.querySelectorAll('div')].map(x=>[x.querySelector('dt').textContent,x.querySelector('dd').textContent])));
   const initial=await rows(),live=tool.locator('[data-announce]');
   assert.equal(await live.getAttribute('role'),'status');assert.equal(await live.getAttribute('aria-live'),'polite');
   assert.equal(await pc.inputValue(),'0.6');assert.equal(await ac.inputValue(),'3');
   assert.deepEqual(await pc.locator('option').evaluateAll(els=>els.map(x=>x.value)),weights);
   assert.deepEqual(await ac.locator('option').evaluateAll(els=>els.map(x=>x.value)),axes);
   const close=(v,b)=>{assert.equal(typeof v,'string');assert(Math.abs(Number(v.replace('−','-'))-b)<=1e-9,v+' vs '+b);};
   const yn=b=>b?'yes':'no';
   for(const weight of weights)for(const n of axes){
     await pc.selectOption(weight);await ac.selectOption(n);
     assert.equal(await tool.locator('[data-result] div').count(),0);
     assert.equal(await tool.locator('[data-error]').innerText(),'Choose Calculate to update the result.');
     await calculate.press('Enter');
     const d=await rows(),p=weight==='1/3'?1/3:Number(weight),b=bound[n],chsh=2*Math.SQRT2*p;
     assert.equal(Object.keys(d).length,14);
     const scoreLabel='Linear steering test with '+n+' axes: score with Bob’s outcomes reversed';
     close(d['Smallest eigenvalue of the partial transpose, (1 − 3p)/4'],(1-3*p)/4);
     assert.equal(d['Entangled? (PPT test, exact for two qubits)'],yn(p>1/3));
     close(d[scoreLabel],Number(n)*p);
     close(d["Largest value if Bob's qubit has a local hidden state"],b);
     assert.equal(d['This test shows steering?'],yn(Number(n)*p>b));
     close(d['This test shows steering when p is above'],b/Number(n));
     close(d['All projective measurements: steerable exactly when p is above (Wiseman, Jones, Doherty 2007, published)'],.5);
     assert.equal(d['Steerable when arbitrary projective choices are allowed?'],yn(p>.5));
     close(d['CHSH value optimized over spin axes'],chsh);
     assert.equal(d['CHSH above the local bound 2?'],yn(chsh>2));
     const category=p<=1/3?'Separable:':p<=.5?'Entangled, but not steerable':p<=.6874?'Steerable, yet a local hidden variable':p<=.6961?'Steerable. This weight is not classified':'Steerable and Bell nonlocal:';
     assert(d['Where this state sits'].startsWith(category));
     assert(d['Bell nonlocality, projective measurements (Designolle et al. 2023, published bounds)'].includes('rounded historical bounds, not exact endpoints'));
     assert.equal(await tool.locator('[data-error]').innerText(),'');
     await page.waitForFunction(({label,value})=>document.querySelector('qce-math-lab[data-lesson="steering"] [data-announce]').textContent.includes(label+', '+value+'.'),{label:scoreLabel,value:d[scoreLabel]});
     controls.push({weight,n,p,expected:{raw:-p,score:Number(n)*p,bound:b,chsh},rows:d});
   }
   await pc.focus();await pc.press('Home');assert.equal(await pc.inputValue(),'0.2');await pc.press('ArrowDown');assert.equal(await pc.inputValue(),'1/3');
   assert.equal(await tool.locator('[data-result] div').count(),0);await calculate.press('Enter');
   assert.equal((await rows())['Entangled? (PPT test, exact for two qubits)'],'no');
   await reset.press('Enter');assert.equal(await pc.inputValue(),'0.6');assert.equal(await ac.inputValue(),'3');assert.deepEqual(await rows(),initial);
   await page.waitForFunction(()=>document.querySelector('qce-math-lab[data-lesson="steering"] [data-announce]').textContent.includes('score with Bob’s outcomes reversed, 1.8.'));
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
