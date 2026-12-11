// Noisy CHSH: all 35 and 32 settings, independent closed forms, keyboard and axe.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { createServer } from 'node:net';
import { resolve } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import { chromium } from 'playwright';
import axe from 'axe-core';
const selected=['tsirelson','steering'];
const widths=[320,390,768,1280],levels=['kid','student','engineer'],schemes=['light','dark'];
const jobs=selected.flatMap(lesson=>widths.flatMap(width=>schemes.map(colorScheme=>({width,lesson,colorScheme}))));
const server=createServer().listen(0,'127.0.0.1');await once(server,'listening');const {port}=server.address();await new Promise((ok,fail)=>server.close(e=>e?fail(e):ok()));
const origin='http://127.0.0.1:'+port;
const preview=spawn(process.execPath,[resolve('node_modules/astro/bin/astro.mjs'),'preview','--ignore-lock','--host','127.0.0.1','--port',String(port)],{env:{...process.env,ASTRO_TELEMETRY_DISABLED:'1'},stdio:'ignore'});
let browser;let failed=0;
try{
 for(let i=0;i<100;i++){if(await fetch(origin).then(r=>r.ok,()=>false))break;assert(i<99&&preview.exitCode===null);await delay(100);}
 browser=await chromium.launch(process.env.QCE_BROWSER_EXECUTABLE?{executablePath:process.env.QCE_BROWSER_EXECUTABLE}:{});
 console.log(JSON.stringify({chromium:browser.version(),axe:axe.version,settings:67,schemes,routes:selected,widths,visits:jobs.length}));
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
   const sel='qce-math-lab[data-lesson="'+lesson+'"]', tool=page.locator(sel);
   const ts=lesson==='tsirelson', first=ts?'delta':'p', second=ts?'v':'axes';
   const fc=tool.locator('[data-control="'+first+'"]'),sc=tool.locator('[data-control="'+second+'"]'),calculate=tool.locator('[data-run]'),reset=tool.locator('[data-reset]');
   await page.waitForFunction(sel=>!document.querySelector(sel+' [data-run]').disabled,sel);
   const aopts=ts?['0','15','30','45','60','75','90']:['0.2','1/3','0.4','0.5','0.6','0.7','0.75','1'];
   const bopts=ts?['1','0.9','0.8','invsqrt2','0.5']:['2','3','6','10'];
   const rows=()=>tool.locator('[data-result]').evaluate(el=>Object.fromEntries([...el.querySelectorAll('div')].map(x=>[x.querySelector('dt').textContent,x.querySelector('dd').textContent])));
   const initial=await rows(),live=tool.locator('[data-announce]');
   const fa=ts?'0':'0.6',fb=ts?'1':'3';
   assert.equal(await live.getAttribute('role'),'status');assert.equal(await live.getAttribute('aria-live'),'polite');
   assert.equal(await fc.inputValue(),fa);assert.equal(await sc.inputValue(),fb);
   assert.deepEqual(await fc.locator('option').evaluateAll(els=>els.map(x=>x.value)),aopts);
   assert.deepEqual(await sc.locator('option').evaluateAll(els=>els.map(x=>x.value)),bopts);
   const num=s=>Number(s.replace('−','-')), close=(s,x)=>{assert(typeof s==='string');assert(Math.abs(num(s)-x)<=5.1e-10,s+' vs '+x);};
   const fmt=x=>String(Number(x.toFixed(9))).replace('-','−'), yes=x=>x?'yes':'no';
   const assertRows=(a,b,d)=>{
    let key;
    if(ts){
     const delta=+a,v=b==='invsqrt2'?Math.SQRT1_2:+b,angle=delta*Math.PI/180;
     const S=2*v*(Math.cos(angle)+Math.sin(angle)),best=2*(Math.cos(angle)+Math.sin(angle));
     assert.equal(Object.keys(d).length,14);
     assert.equal(d.Pair,'ρ = v|Φ+⟩⟨Φ+| + (1 − v) I/4 with |Φ+⟩ = (|00⟩ + |11⟩)/√2, v = '+fmt(v));
     assert.equal(d["Alice's dials (degrees)"],'0 and '+a);
     assert.equal(d["Bob's spin-axis dials, best for hers (degrees)"],fmt(delta/2)+' and '+fmt(delta/2-45));
     key='CHSH value S for this pair (spin axes)';close(d[key],S);
     close(d['Chance to win the CHSH game, 1/2 + S/8'],.5+S/8);
     assert.equal(d['Above the local bound 2?'],yes(S>2+1e-9));
     close(d['Largest S any state can give with these four dials (largest eigenvalue of the CHSH operator)'],best);
     close(d["Size of Alice's commutator ‖[A0, A1]‖"],2*Math.abs(Math.sin(2*angle)));
     close(d["Size of Bob's commutator ‖[B0, B1]‖"],2);
     close(d['Square root of 4 + ‖[A0, A1]‖ × ‖[B0, B1]‖'],best);
     close(d['Tsirelson bound 2√2'],2*Math.SQRT2);
     close(d['PR box (not a quantum state): CHSH value S'],4);
     assert.equal(d['PR box: chance Alice answers 0, for each question pair (x, y) = 00, 01, 10, 11'],'0.5, 0.5, 0.5, 0.5');
     assert.equal(d.Precision,'Exact matrix calculation, no shots. Numbers rounded to nine decimal places.');
    }else{
     const p=a==='1/3'?1/3:+a,n=+b,L=[0,0,Math.SQRT2,Math.sqrt(3),0,0,1+Math.sqrt(5),0,0,0,3+Math.sqrt(5)][n];
     assert.equal(Object.keys(d).length,14);
     assert.equal(d.State,'ρ = p|ψ−⟩⟨ψ−| + (1 − p) I/4, singlet |ψ−⟩ = (|01⟩ − |10⟩)/√2, p = '+fmt(p));
     close(d['Smallest eigenvalue of the partial transpose, (1 − 3p)/4'],(1-3*p)/4);
     assert.equal(d['Entangled? (PPT test, exact for two qubits)'],yes(p>1/3+1e-12));
     close(d['Linear steering test with '+n+' axes: quantum value of the sum'],n*p);
     close(d["Largest value if Bob's qubit has a local hidden state"],L);
     assert.equal(d['This test shows steering?'],yes(n*p>L+1e-12));
     close(d['This test shows steering when p is above'],L/n);
     close(d['All projective measurements: steerable exactly when p is above (Wiseman, Jones, Doherty 2007, published)'],.5);
     assert.equal(d['Steerable with all projective measurements?'],yes(p>.5+1e-12));
     key='CHSH value with the best nontrivial spin axes';close(d[key],2*Math.SQRT2*p);
     assert.equal(d['CHSH above the local bound 2?'],yes(2*Math.SQRT2*p>2+1e-9));
     assert.equal(d['Bell nonlocality, projective measurements (Designolle et al. 2023, published bounds)'],'local model known for p up to about 0.6875; violation known for p above about 0.6961; exact threshold unknown');
     const st=p<=1/3?'Separable: no entanglement.':p<=.5?'Entangled, but not steerable with projective measurements (a local hidden state model exists). No Bell violation either.':p<=.6875?'Steerable, yet a local hidden variable model reproduces every projective-measurement Bell test.':p<=.6961?'Steerable. Whether some Bell inequality is violated with projective measurements is not settled for this p.':'Steerable and Bell nonlocal: a Bell inequality violation with projective measurements is known.';
     assert.equal(d['Where this state sits'],st);
     assert.equal(d.Precision,'Matrix calculation, no shots, rounded to nine decimal places. Projective measurements only; the two thresholds just above are published values, not calculated here.');
    }
    return key;
   };
   for(const a of aopts)for(const b of bopts){
     await fc.selectOption(a);await sc.selectOption(b);
     // selectOption may choose the existing value at the first iteration; UI still invalidates the previous result.
     assert.equal(await tool.locator('[data-result] div').count(),0);assert.equal(await tool.locator('[data-error]').innerText(),'Choose Calculate to update the result.');
     await calculate.press('Enter');const d=await rows(),key=assertRows(a,b,d);
     assert.equal(await tool.locator('[data-error]').innerText(),'');
     await page.waitForFunction(({sel,key,val})=>document.querySelector(sel+' [data-announce]').textContent.includes(key+', '+val+'.'),{sel,key,val:d[key]});
     controls.push({a,b,rows:d});
   }
   await sc.focus();await sc.press('Home');assert.equal(await sc.inputValue(),bopts[0]);await sc.press('ArrowDown');assert.equal(await sc.inputValue(),bopts[1]);
   assert.equal(await tool.locator('[data-result] div').count(),0);await calculate.press('Enter');assertRows(aopts.at(-1),bopts[1],await rows());
   await reset.press('Enter');assert.equal(await fc.inputValue(),fa);assert.equal(await sc.inputValue(),fb);assert.deepEqual(await rows(),initial);
   const key=assertRows(fa,fb,initial);await page.waitForFunction(({sel,key,val})=>document.querySelector(sel+' [data-announce]').textContent.includes(key+', '+val+'.'),{sel,key,val:initial[key]});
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
