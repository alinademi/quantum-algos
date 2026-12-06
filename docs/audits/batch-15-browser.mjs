// Run after npm run build, with QCE_BROWSER_EXECUTABLE set to an installed Chromium.
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import axe from 'axe-core';
import {spawn} from 'node:child_process';
const ids=['no-go-theorems','hypothesis-testing','shannon-entropy','von-neumann-entropy','entropy-family','strong-subadditivity','data-processing','one-shot-entropies','entropic-uncertainty','open-systems'];
const keys=['No','Yes','≈ 1.750000 bits','≈ 0.000000 bits','−1 bit','Exactly 1 bit','No','Yes','0 bits','4 time units'];
const port=4900;
const server=spawn(process.execPath,['node_modules/astro/bin/astro.mjs','preview','--ignore-lock','--host','127.0.0.1','--port',String(port)], {cwd:new URL('../../',import.meta.url),stdio:'ignore'});
let browser;
try{
let ready=false;for(let i=0;i<600&&!ready;i++){ready=await fetch('http://127.0.0.1:'+port).then(r=>r.ok,()=>false);if(!ready)await new Promise(r=>setTimeout(r,100))}
if(!ready)throw new Error('preview server not ready after 60 s');
browser=await chromium.launch({executablePath:process.env.QCE_BROWSER_EXECUTABLE,args:['--no-sandbox','--disable-dev-shm-usage']});
console.log('Chromium',browser.version(),'axe',axe.version);
let issues=0;
const jobs=ids.flatMap((id,i)=>[320,390,768,1280].flatMap(width=>['light','dark'].map(scheme=>({id,i,width,scheme}))));
async function run({id,i,width,scheme}){
let levels=0,controls=0,combinations=0,violations=[],manual=new Set(),problems=[];
const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce',colorScheme:scheme});
page.setDefaultTimeout(8000);
const errs=[];page.on('pageerror',e=>errs.push(String(e)));page.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
try{
assert((await page.goto('http://127.0.0.1:'+port+'/learn/'+id+'/')).ok());
await page.evaluate(()=>document.fonts.ready);
await page.addScriptTag({content:axe.source});
const layout=async()=>assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'page overflow');
for(const level of ['kid','student','engineer']){
let d=page.locator('input[name=depth][value='+level+']');await d.focus();await page.keyboard.press('Space');assert(await d.isChecked());assert(await page.locator('[data-depth='+level+']').isVisible());await layout();
for(const el of await page.locator('[data-depth='+level+'] math').all())assert(await el.evaluate(e=>!e.closest('[aria-hidden=true]')&&e.namespaceURI==='http://www.w3.org/1998/Math/MathML'));
const r=await page.evaluate(async()=>{const r=await window.axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}});return {v:r.violations.map(x=>({id:x.id,nodes:x.nodes.map(n=>n.target)})),i:r.incomplete.map(x=>x.id)}});
for(const x of r.v)violations.push([level,x]);for(const x of r.i)manual.add(x);levels++;
}
const guess=page.locator('qce-guess');const radios=await guess.getByRole('radio').all();let bad;
for(const r of radios){let name=await r.evaluate(el=>el.closest('label').innerText.trim());if(name!==keys[i]){bad=r;break;}}
await bad.focus();await page.keyboard.press('Space');await guess.getByRole('button',{name:'Check my guess'}).press('Enter');assert.match(await guess.getByRole('status').innerText(),/^Not quite/);
await guess.getByRole('radio',{name:keys[i],exact:true}).focus();await page.keyboard.press('Space');await guess.getByRole('button',{name:'Check my guess'}).press('Enter');assert.match(await guess.getByRole('status').innerText(),/^Right/);await guess.locator('details[open]').waitFor();
const mathLab=page.locator('qce-math-lab'),calc=mathLab.getByRole('button',{name:'Calculate'}),reset=mathLab.getByRole('button',{name:'Reset'});
await page.waitForFunction(()=>!document.querySelector('qce-math-lab [data-run]').disabled);
const initial=await mathLab.locator('[data-result]').innerText();
for(const c of await mathLab.getByRole('combobox').all()){const before=await c.inputValue();const options=await c.locator('option').evaluateAll(o=>o.map(x=>x.value));for(const target of options.filter(x=>x!==before)){await c.selectOption(target);assert.equal(await mathLab.locator('[data-result] > div').count(),0);await calc.press('Enter');assert((await mathLab.locator('[data-result] > div').count())>0);controls++;}}
await reset.press('Enter');assert.equal(await mathLab.locator('[data-result]').innerText(),initial);await layout();
if(width===390&&scheme==='light'){
 const selects=await mathLab.getByRole('combobox').all();let domain=[[]];
 for(const c of selects){const o=await c.locator('option').evaluateAll(items=>items.map(x=>x.value));domain=domain.flatMap(v=>o.map(x=>[...v,x]));}
 const {mathLab:lab}=await import('../../src/lib/sims/'+id+'.ts');
 const {runMathLab}=await import('../../src/lib/sims/math-lab.ts');
 for(const values of domain){for(let i=0;i<selects.length;i++)await selects[i].selectOption(values[i]);await calc.press('Enter');
 const actual=await mathLab.locator('[data-result] > div').evaluateAll(rows=>rows.map(row=>({label:row.querySelector('dt').textContent,value:row.querySelector('dd').textContent})));
 const expected=runMathLab(lab,Object.fromEntries(lab.controls.map((c,i)=>[c.key,values[i]])));assert.deepEqual(actual,expected);combinations++;}
 await reset.press('Enter');assert.equal(await mathLab.locator('[data-result]').innerText(),initial);
}
for(const b of await mathLab.locator('select,button').all()){const rect=await b.boundingBox();assert(rect.width>=24&&rect.height>=24);}
assert.deepEqual(errs,[]);
}catch(e){problems.push(String(e).slice(0,400));}
finally {await page.close()}
issues+=violations.length+problems.length;
console.log(JSON.stringify({id,width,scheme,levels,controls,combinations,violations,manual:[...manual],problems,errors:errs}));
}
for(let j=0;j<jobs.length;j+=4)await Promise.all(jobs.slice(j,j+4).map(run));
console.log('TOTAL problems',issues);
if(issues)process.exitCode=1;
}finally{await browser?.close();server.kill()}
