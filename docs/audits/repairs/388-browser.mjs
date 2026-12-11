// #388: purification lesson, explicit unequal-marginal check.
// Reuse the verified GateLab and general-tool procedures.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { createServer } from 'node:net';
import { resolve } from 'node:path';
import { readdirSync,readFileSync,existsSync } from 'node:fs';
import { setTimeout as delay } from 'node:timers/promises';
import { chromium } from 'playwright';
import axe from 'axe-core';

const routes=readdirSync('dist/learn',{withFileTypes:true})
 .filter(d=>d.isDirectory()&&existsSync('dist/learn/'+d.name+'/index.html')&&
   readFileSync('dist/learn/'+d.name+'/index.html','utf8').includes('<qce-gate-lab ')).map(d=>d.name).sort();
assert(routes.length>=79);
const widths=[320,390,768,1280],levels=['kid','student','engineer'];
const selected=['purification'];
const jobs=widths.flatMap(width=>selected.map(lesson=>({width,lesson})));
const probe=createServer().listen(0,'127.0.0.1');await once(probe,'listening');
const {port}=probe.address();await new Promise((ok,fail)=>probe.close(e=>e?fail(e):ok()));
const origin='http://127.0.0.1:'+port;
const preview=spawn(process.execPath,[resolve('node_modules/astro/bin/astro.mjs'),'preview','--ignore-lock','--host','127.0.0.1','--port',String(port)],{env:{...process.env,ASTRO_TELEMETRY_DISABLED:'1'},stdio:'ignore'});
let browser;
const checkShot=async(tool)=>{
 if(!await tool.locator('[data-shots]').isVisible())return null;
 await tool.locator('[data-shot-size]').selectOption('100');
 await tool.locator('[data-run]').press('Enter');
 const counts=await tool.locator('[data-counts]').innerText();
 const results=await tool.locator('[data-outcomes] .outcome').evaluateAll(es=>es.map(e=>({label:e.children[0].textContent,p:e.children[2].textContent,n:Number(e.querySelector('.observed span')?.textContent?.match(/Observed: (\d+) \/ 100/)?.[1])})));
 assert(results.length>0&&results.every(x=>Number.isInteger(x.n)&&x.n>=0));
 assert.equal(results.reduce((s,x)=>s+x.n,0),100);
 for(const x of results)if(x.p==='0%')assert.equal(x.n,0,'forbidden outcome '+x.label);
 assert(!/NaN|Infinity/.test(counts));
 return {counts,outcomes:results.length};
};
try{
 for(let i=0;i<100;i++){if(await fetch(origin).then(r=>r.ok,()=>false))break;assert(i<99&&preview.exitCode===null);await delay(100);}
 browser=await chromium.launch(process.env.QCE_BROWSER_EXECUTABLE?{executablePath:process.env.QCE_BROWSER_EXECUTABLE}:{});
 console.log(JSON.stringify({chromium:browser.version(),axe:axe.version,routes:selected,widths,visits:jobs.length}));
 let failed=0;
 async function visit({lesson,width}){
  const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'}),errors=[],scans=[],labs=[];
  page.setDefaultTimeout(12000);
  page.on('pageerror',e=>errors.push(String(e)));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
  try{
   assert((await page.goto(origin+'/learn/'+lesson+'/')).ok());
   await page.evaluate(()=>document.fonts.ready);
   if(routes.includes(lesson))await page.waitForFunction(()=>customElements.get('qce-gate-lab'));
   await page.waitForLoadState('networkidle');
   if(!routes.includes(lesson)){
    const controls=[];
    const tools=page.locator('main .tool');
    assert(await tools.count()>0,'No tool on '+lesson);
    for(const tool of await tools.all()){
     for(const input of await tool.locator('select,input[type=range]').all()){
      if(!await input.isVisible()||!await input.isEnabled())continue;
      const tag=await input.evaluate(e=>e.tagName);
      if(tag==='SELECT'){
       const options=await input.locator('option:not([disabled])').all();
       if(options.length>1){
        const previous=await input.inputValue(),first=await options[0].evaluate(e=>e.value);
        await input.selectOption(await options[previous===first?1:0].evaluate(e=>e.value));
        controls.push({kind:'select',value:await input.inputValue()});
       }
      }else{
       await input.press('ArrowRight');controls.push({kind:'range',value:await input.inputValue()});
      }
     }
     for(const btn of await tool.getByRole('button',{name:/^(Run|Measure|Sample|Flip|Shoot|Calculate|Play|Next|Half flip|Generate|Send|Test|Try|Start)/i}).all()){
      if(await btn.isVisible()&&await btn.isEnabled()){
       const name=(await btn.innerText()).trim();await btn.press('Enter');controls.push({kind:'button',name});break;
      }
     }
     assert(!/\bNaN\b/.test(await tool.innerText()),'Nonfinite tool result');
    }
    assert(controls.length>0,'No exercised control');
    labs.push({controls});
   }
   for(const tool of await page.locator('qce-gate-lab').all()){
    const changes={};
    for(const input of await tool.locator('select[data-control]').all()){
     if(!await input.isVisible()||!await input.isEnabled())continue;
     const options=await input.locator('option').all();
     assert(await input.evaluate(e=>e.labels?.length>0));
     if(options.length>1){
      const val=await input.inputValue(), choice=await options[val===await options[0].getAttribute('value')?1:0].getAttribute('value');
      await input.selectOption(choice);
      changes[await input.getAttribute('data-control')]=choice;
      await tool.locator('[data-status]').waitFor({state:'visible'});
      assert(!/could not/i.test(await tool.locator('[data-status]').innerText()));
     }
    }
    const initial=await checkShot(tool);
    const step=tool.locator('[data-step]');
    if(await step.isEnabled()){
     await tool.locator('[data-next]').press('Enter');
     if(await step.isEnabled())await step.press('End');
    }
    // A details-only final step has no sampling readout; use the last with one.
    for(let i=0;i<30&&!await tool.locator('[data-shots]').isVisible()&&await tool.locator('[data-back]').isEnabled();i++)
      await tool.locator('[data-back]').press('Enter');
    const final=await checkShot(tool);
    const status=await tool.locator('[data-status]').innerText();
    assert(!/NaN|Infinity|could not/i.test(status));
    labs.push({changes,initial,final,status:status.slice(0,180)});
   }
   const lab=page.locator('qce-hidden-partner');
   const odds=lab.locator('input[name="odds"]'),turn=lab.locator('input[name="turn"]');
   await odds.press('Home');for(let i=0;i<30;i++)await odds.press('ArrowRight');
   assert.equal(await odds.inputValue(),'80');
   await lab.getByRole('button',{name:'No gate'}).press('Enter');
   assert.equal(await turn.inputValue(),'0');
   const rho0=await lab.locator('[data-v="rho"]').innerText();
   const pure0=await lab.locator('[data-v="pa"]').innerText();
   assert(rho0.includes('0.80')&&rho0.includes('0.20'),rho0);
   assert(pure0.includes('0.68'),pure0);
   await lab.getByRole('button',{name:'Quarter turn, 90°'}).press('Enter');
   assert.equal(await turn.inputValue(),'90');
   assert.equal(await lab.locator('[data-v="rho"]').innerText(),rho0);
   assert.equal(await lab.locator('[data-v="pa"]').innerText(),pure0);
   await lab.getByRole('button',{name:/Measure .* new pairs/}).press('Enter');
   const tally=await lab.locator('[data-tally]').innerText();
   assert(!/NaN|Infinity/.test(tally),tally);
   assert((await page.locator('[data-depth="kid"]').innerText()).includes('After the controlled flip'));
   labs.push({unequalMarginal:rho0,purity:pure0,tally});
   await page.addScriptTag({content:axe.source});
   await page.locator('input[name="depth"][value="student"]').focus();await page.keyboard.press('ArrowLeft');
   for(const [i,level] of levels.entries()){
    if(i)await page.keyboard.press('ArrowRight');
    assert(await page.locator('input[name="depth"][value="'+level+'"]').isChecked());
    const overflow=await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
    const badMath=level==='engineer'?await page.locator('[data-depth="engineer"] .katex:has(> math[display="block"])').evaluateAll(es=>es.filter(e=>e.scrollWidth>e.clientWidth&&(e.tabIndex!==0||e.getAttribute('aria-label')!=='Scrollable equation')).length):0;
    const a=await page.evaluate(async()=>{const r=await window.axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}});return {passes:r.passes.length,violations:r.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)})),incomplete:r.incomplete.map(v=>({id:v.id,count:v.nodes.length}))};});
    assert(a.passes>0);
    scans.push({level,overflow,badMath,...a});
   }
   assert.deepEqual(errors,[]);
   console.log(JSON.stringify({lesson,width,labs,scans,errors}));
  }catch(e){failed++;console.log(JSON.stringify({lesson,width,labs,scans,errors,failure:String(e),stack:e.stack}));}
  finally{await page.close();}
 }
 // Bounded concurrency avoids an unbounded number of native browser contexts.
 await Promise.all(Array.from({length:4},async()=>{for(;;){const job=jobs.shift();if(!job)return;await visit(job);}}));
 console.log(JSON.stringify({finished:true,failed}));
 if(failed)process.exitCode=1;
}finally{await browser?.close();if(preview.exitCode===null){const done=once(preview,'exit');preview.kill();await done;}}
