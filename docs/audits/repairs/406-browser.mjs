// Concatenation: all 30 IID settings, independent repeated-multiplication oracle, keyboard and axe.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { createServer } from 'node:net';
import { resolve } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import { chromium } from 'playwright';
import axe from 'axe-core';
const selected=['concatenated-codes'];
const widths=[320,390,768,1280],levels=['kid','student','engineer'],schemes=['light','dark'];
const jobs=widths.flatMap(width=>schemes.map(colorScheme=>({width,lesson:'concatenated-codes',colorScheme})));
const server=createServer().listen(0,'127.0.0.1');await once(server,'listening');const {port}=server.address();await new Promise((ok,fail)=>server.close(e=>e?fail(e):ok()));
const origin='http://127.0.0.1:'+port;
const preview=spawn(process.execPath,[resolve('node_modules/astro/bin/astro.mjs'),'preview','--ignore-lock','--host','127.0.0.1','--port',String(port)],{env:{...process.env,ASTRO_TELEMETRY_DISABLED:'1'},stdio:'ignore'});
let browser;let failed=0;
try{
 for(let i=0;i<100;i++){if(await fetch(origin).then(r=>r.ok,()=>false))break;assert(i<99&&preview.exitCode===null);await delay(100);}
 browser=await chromium.launch(process.env.QCE_BROWSER_EXECUTABLE?{executablePath:process.env.QCE_BROWSER_EXECUTABLE}:{});
 console.log(JSON.stringify({chromium:browser.version(),axe:axe.version,settings:30,schemes,routes:selected,widths,visits:jobs.length}));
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
   const tool=page.locator('qce-math-lab[data-lesson="concatenated-codes"]');
   const pc=tool.locator('[data-control="p"]'),lc=tool.locator('[data-control="levels"]'),calculate=tool.locator('[data-run]'),reset=tool.locator('[data-reset]');
   await page.waitForFunction(()=>!document.querySelector('qce-math-lab[data-lesson="concatenated-codes"] [data-run]').disabled);
   const probs=['0.001','0.01','0.05','0.06','0.07','0.1'],ks=['0','1','2','3','4'];
   const rows=()=>tool.locator('[data-result]').evaluate(el=>Object.fromEntries([...el.querySelectorAll('div')].map(x=>[x.querySelector('dt').textContent,x.querySelector('dd').textContent])));
   const initial=await rows(),live=tool.locator('[data-announce]');
   assert.equal(await live.getAttribute('role'),'status');assert.equal(await live.getAttribute('aria-live'),'polite');
   assert.equal(await pc.inputValue(),'0.01');assert.equal(await lc.inputValue(),'2');
   assert.deepEqual(await pc.locator('option').evaluateAll(els=>els.map(x=>x.value)),probs);
   assert.deepEqual(await lc.locator('option').evaluateAll(els=>els.map(x=>x.value)),ks);
   // Independent enumeration with explicit Hamming columns; enumerate probabilities directly.
   const f=p=>{let fail=0;for(let m=0;m<128;m++){let syn=0,w=0,pr=1;for(let j=0;j<7;j++){if(m&(1<<j)){syn^=j+1;w++;pr*=p;}else pr*=1-p;}if((w+(syn!==0?1:0))%2)fail+=pr;}return fail;};
   const q=(9-Math.sqrt(57))/24,star=(1-Math.sqrt(1-4*q))/2;
   const superdigits='⁰¹²³⁴⁵⁶⁷⁸⁹';
   const real=s=>{const t=s.trim();if(!t.includes(' × 10'))return Number(t);const [man,exp]=t.split(' × 10');return Number(man)*10**Number([...exp].map(c=>c==='⁻'?'-':superdigits.indexOf(c)).join(''));};
   const check=(v,expected)=>{assert(typeof v==='string');const actual=real(v);assert(actual>0&&Math.abs(actual/expected-1)<.0006,actual+' vs '+expected);};
   const flip='Logical flip chance at level k (exact)',need='Levels needed for logical flip chance at most 10⁻¹²',minimum='Smallest flip pattern that defeats this decoder',leading='Leading-order estimate 21 p²  (k = 1 only)';
   for(const ps of probs)for(const ls of ks){
     await pc.selectOption(ps);await lc.selectOption(ls);
     assert.equal(await tool.locator('[data-result] div').count(),0);assert.equal(await tool.locator('[data-error]').innerText(),'Choose Calculate to update the result.');
     await calculate.press('Enter');const d=await rows(),p=Number(ps),k=Number(ls); let x=p,prev=null;
     for(let i=0;i<k;i++){prev=x;x=f(x);}let v=p,kneed=0;while(v>1e-12&&kneed<=12){v=f(v);kneed++;}
     assert.equal(Object.keys(d).length,8);assert.equal(d['Noise and decoder'],'Independent bit flips, chance p per qubit. Perfect checks. Each block decoded on its own, innermost level first.');
     assert.equal(d['Code at level k'],'[['+7**k+', 1, '+3**k+']] (Steane code inside Steane code, k times)');
     const [val,trend]=d[flip].split(', ');check(val,x);
     assert(trend.startsWith(k===0?'level 0 is the bare qubit':x<prev?'lower than level '+(k-1):'higher than level '+(k-1)));if(k)check(trend.match(/\(([^)]*)\)/)[1],prev);
     if(k===1)check(d[leading].split(' (')[0],21*p*p);else assert.equal(d[leading],'shown for k = 1');
     assert.equal(d[minimum],2**k+' flips (the code distance is '+3**k+'; a better decoder could use it)');
     check(d['Fixed point p* (one level leaves p* unchanged)'].split('. Below')[0].replace('≈ ',''),star);
     assert.equal(d[need],kneed>12?'None: p is not below the fixed point':kneed+' levels, '+7**kneed+' qubits per logical qubit');
     assert.equal(d.Precision,'Exact sums over all 128 flip patterns of one block, four significant digits shown. Fixed point by bisection to 10⁻¹².');
     assert.equal(await tool.locator('[data-error]').innerText(),'');await page.waitForFunction(({key,val})=>document.querySelector('qce-math-lab[data-lesson="concatenated-codes"] [data-announce]').textContent.includes(key+', '+val+'.'),{key:need,val:d[need]});
     controls.push({ps,ls,p,k,x,prev,kneed:kneed>12?null:kneed,rows:d});
   }
   await lc.focus();await lc.press('Home');assert.equal(await lc.inputValue(),'0');await lc.press('ArrowDown');assert.equal(await lc.inputValue(),'1');
   assert.equal(await tool.locator('[data-result] div').count(),0);await calculate.press('Enter');check((await rows())[flip].split(', ')[0],f(.1));
   await reset.press('Enter');assert.equal(await pc.inputValue(),'0.01');assert.equal(await lc.inputValue(),'2');assert.deepEqual(await rows(),initial);
   await page.waitForFunction(()=>document.querySelector('qce-math-lab[data-lesson="concatenated-codes"] [data-announce]').textContent.includes('4 levels, 2401 qubits per logical qubit'));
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
