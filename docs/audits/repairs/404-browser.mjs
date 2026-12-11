// FT demos: all 20 acceptance settings, independent repeated-multiplication oracle, keyboard and axe.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { createServer } from 'node:net';
import { resolve } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import { chromium } from 'playwright';
import axe from 'axe-core';
const selected=['ft-algorithm-demos'];
const widths=[320,390,768,1280],levels=['kid','student','engineer'],schemes=['light','dark'];
const jobs=widths.flatMap(width=>schemes.map(colorScheme=>({width,lesson:'ft-algorithm-demos',colorScheme})));
const server=createServer().listen(0,'127.0.0.1');await once(server,'listening');const {port}=server.address();await new Promise((ok,fail)=>server.close(e=>e?fail(e):ok()));
const origin='http://127.0.0.1:'+port;
const preview=spawn(process.execPath,[resolve('node_modules/astro/bin/astro.mjs'),'preview','--ignore-lock','--host','127.0.0.1','--port',String(port)],{env:{...process.env,ASTRO_TELEMETRY_DISABLED:'1'},stdio:'ignore'});
let browser;let failed=0;
try{
 for(let i=0;i<100;i++){if(await fetch(origin).then(r=>r.ok,()=>false))break;assert(i<99&&preview.exitCode===null);await delay(100);}
 browser=await chromium.launch(process.env.QCE_BROWSER_EXECUTABLE?{executablePath:process.env.QCE_BROWSER_EXECUTABLE}:{});
 console.log(JSON.stringify({chromium:browser.version(),axe:axe.version,settings:20,schemes,routes:selected,widths,visits:jobs.length}));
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
   const tool=page.locator('qce-math-lab[data-lesson="ft-algorithm-demos"]');
   const gc=tool.locator('[data-control="gates"]'),pc=tool.locator('[data-control="error"]'),calculate=tool.locator('[data-run]'),reset=tool.locator('[data-reset]');
   await page.waitForFunction(()=>!document.querySelector('qce-math-lab[data-lesson="ft-algorithm-demos"] [data-run]').disabled);
   const gates=['100','500','1132','2132','10000'],probs=['0.0005','0.001','0.002','0.005'];
   const rows=()=>tool.locator('[data-result]').evaluate(el=>Object.fromEntries([...el.querySelectorAll('div')].map(x=>[x.querySelector('dt').textContent,x.querySelector('dd').textContent])));
   const initial=await rows(),live=tool.locator('[data-announce]');
   assert.equal(await live.getAttribute('role'),'status');assert.equal(await live.getAttribute('aria-live'),'polite');
   assert.equal(await gc.inputValue(),'2132');assert.equal(await pc.inputValue(),'0.001');
   assert.deepEqual(await gc.locator('option').evaluateAll(els=>els.map(x=>x.value)),gates);
   assert.deepEqual(await pc.locator('option').evaluateAll(els=>els.map(x=>x.value)),probs);
   const keyKept='Fraction of runs kept, (1 − p)^G',keyShots='Runs needed for each kept run, (1 − p)^(−G)',keyMax='Most gates for which at least 1 run in 10 is kept';
   const check=(v,expected)=>{assert(typeof v==='string');const actual=Number(v.replace(' × 10^','e').replace('−','-'));assert(actual>0&&Math.abs(actual/expected-1)<=.005,actual+' vs '+expected);};
   for(const gs of gates)for(const ps of probs){
     await gc.selectOption(gs);await pc.selectOption(ps);
     assert.equal(await tool.locator('[data-result] div').count(),0);
     assert.equal(await tool.locator('[data-error]').innerText(),'Choose Calculate to update the result.');
     await calculate.press('Enter');
     const d=await rows(),G=Number(gs),p=Number(ps);let kept=1,expected=0;
     for(let i=0;i<G;i++){kept*=1-p;expected+=p;}
     let max=0,q=1;while(q*(1-p)>=.1){q*=1-p;max++;}
     assert.equal(Object.keys(d).length,6);
     assert.equal(d.Model,'Independent faults. Every faulty run is rejected and every fault-free run is accepted.');
     assert.equal(d.Precision,'Closed form for the stated model, four significant digits. No shots are drawn.');
     check(d['Expected faults in one run, G × p'],expected);check(d[keyKept],kept);check(d[keyShots],1/kept);assert.equal(d[keyMax],String(max));
     assert.equal(await tool.locator('[data-error]').innerText(),'');
     await page.waitForFunction(({key,max})=>document.querySelector('qce-math-lab[data-lesson="ft-algorithm-demos"] [data-announce]').textContent.includes(key+', '+max+'.'),{key:keyMax,max});
     controls.push({gs,ps,G,p,kept,max,rows:d});
   }
   await gc.focus();await gc.press('Home');assert.equal(await gc.inputValue(),'100');await gc.press('ArrowDown');assert.equal(await gc.inputValue(),'500');
   assert.equal(await tool.locator('[data-result] div').count(),0);await calculate.press('Enter');
   assert.equal((await rows())['Expected faults in one run, G × p'],'2.5');
   await reset.press('Enter');assert.equal(await gc.inputValue(),'2132');assert.equal(await pc.inputValue(),'0.001');assert.deepEqual(await rows(),initial);
   await page.waitForFunction(()=>document.querySelector('qce-math-lab[data-lesson="ft-algorithm-demos"] [data-announce]').textContent.includes('Fraction of runs kept, (1 − p)^G, 0.1185.'));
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
