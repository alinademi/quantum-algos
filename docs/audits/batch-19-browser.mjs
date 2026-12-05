// Run after npm run build, with QCE_BROWSER_EXECUTABLE set to an installed Chromium.
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import axe from 'axe-core';
import {spawn} from 'node:child_process';
const ids=['noise-sources','qubit-control','readout','connectivity','neutral-atoms','photonic','annealing','nisq','error-mitigation','classical-codes'];
const keys=['Raises it a lot','1/2','It rises, because the qubit has more time to decay','4','1/4097','1/8','01, 10','Less than half the runs','About 20 times','1100'];
const port=4899;
const server=spawn(process.execPath,['node_modules/astro/bin/astro.mjs','preview','--host','127.0.0.1','--port',String(port)], {cwd:new URL('../../',import.meta.url),stdio:'ignore'});
let browser;
try{
for(let i=0;i<100;i++){if(await fetch('http://127.0.0.1:'+port).then(r=>r.ok,()=>false))break;await new Promise(r=>setTimeout(r,100))}
browser=await chromium.launch({executablePath:process.env.QCE_BROWSER_EXECUTABLE,args:['--no-sandbox','--disable-dev-shm-usage']});
console.log('Chromium',browser.version(),'axe',axe.version);
let issues=0;
const jobs=ids.flatMap((id,i)=>[320,390,768,1280].flatMap(width=>['light','dark'].map(scheme=>({id,i,width,scheme}))));
async function run({id,i,width,scheme}){
let levels=0,controls=0,violations=[],manual=new Set(),problems=[];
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
for(const c of await mathLab.getByRole('combobox').all()){const before=await c.inputValue();const options=await c.locator('option').evaluateAll(o=>o.map(x=>x.value));const target=options.find(x=>x!==before);await c.selectOption(target);assert.equal(await mathLab.locator('[data-result] > div').count(),0);await calc.press('Enter');assert((await mathLab.locator('[data-result] > div').count())>0);controls++;}
if(id==='annealing'||id==='classical-codes'){
const fields=await mathLab.getByRole('textbox').all();
const valid=id==='annealing'?['-9','9','0']:['0000','0'];
assert.equal(fields.length,valid.length);
for(let j=0;j<fields.length;j++){await fields[j].fill(valid[j]);controls++;}
await calc.press('Enter');assert((await mathLab.locator('[data-result] > div').count())>0);
await fields[0].fill('bad');await calc.press('Enter');assert.match(await mathLab.innerText(),id==='annealing'?/whole number/:/exactly four bits/);
}
if(id==='connectivity'){const sel=await mathLab.getByRole('combobox').all();await sel[2].selectOption(await sel[1].inputValue());await calc.press('Enter');assert.match(await mathLab.innerText(),/different sites/);}
await reset.press('Enter');assert.equal(await mathLab.locator('[data-result]').innerText(),initial);await layout();
for(const b of await mathLab.locator('select,input,button').all()){const rect=await b.boundingBox();assert(rect.width>=24&&rect.height>=24);}
assert.deepEqual(errs,[]);
}catch(e){problems.push(String(e).slice(0,400));}
finally {await page.close()}
issues+=violations.length+problems.length;
console.log(JSON.stringify({id,width,scheme,levels,controls,violations,manual:[...manual],problems,errors:errs}));
}
for(let j=0;j<jobs.length;j+=4)await Promise.all(jobs.slice(j,j+4).map(run));
console.log('TOTAL problems',issues);
if(issues)process.exitCode=1;
}finally{await browser?.close();server.kill()}
