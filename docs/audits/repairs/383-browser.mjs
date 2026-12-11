// Real browser checks of all direct lesson consumers of changed code.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { createServer } from 'node:net';
import { resolve } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import { chromium } from 'playwright';
import axe from 'axe-core';
const cases=[
 ['grover','qce-grover-rotation',{n:'3',marked:'2',rounds:'1'},'Round 1',1],
 ['minimum-finding','qce-gate-lab',{i:'5',j:'1'},'Marked probability',1],
 ['collision-finding','qce-gate-lab',{k:'8',j:'1'},'Marked probability',.5],
 ['ctqw','qce-walk-graph',{n:'2',graph:'Path',time:'1'},'Vertex 0',Math.cos(1)**2],
 ['spatial-search','qce-walk-graph',{graph:'Complete',n:'8',gamma:'1',time:'Reference time'},'Vertex 0',1],
 ['glued-trees','qce-welded-columns',{d:'3',time:'0'},'Column 0 (1 vertices)',1],
 ['condensed-matter','qce-evolution-curve',{J:'0',t:'3'},'Probability of |10⟩',0],
 ['quantum-walks','qce-walk-spread',{steps:'1',coin:'+'},'Position -1','quantum 1; classical 0.5'],
 ['graph-queries','qce-graph-query-trail',{n:'6',graph:'Two components',rounds:'1'},'Connected components',2],
 ['triangle-finding','qce-graph-query-trail',{graph:'Cycle plus chord',rounds:'1'},'Marked fraction',.1],
];
const levels=['kid','student','engineer'],widths=[320,390,768,1280];
const probe=createServer().listen(0,'127.0.0.1');await once(probe,'listening');
const {port}=probe.address();await new Promise((ok,fail)=>probe.close(e=>e?fail(e):ok()));
const origin='http://127.0.0.1:'+port;
const preview=spawn(process.execPath,[resolve('node_modules/astro/bin/astro.mjs'),'preview','--ignore-lock','--host','127.0.0.1','--port',String(port)],{env:{...process.env,ASTRO_TELEMETRY_DISABLED:'1'},stdio:'ignore'});
let browser;
try{
 for(let i=0;i<100;i++){if(await fetch(origin).then(r=>r.ok,()=>false))break;assert(i<99&&preview.exitCode===null);await delay(100);}
 browser=await chromium.launch(process.env.QCE_BROWSER_EXECUTABLE?{executablePath:process.env.QCE_BROWSER_EXECUTABLE}:{});
 console.log(JSON.stringify({chromium:browser.version(),axe:axe.version}));
 for(const width of widths)for(const [lesson,tag,settings,label,expected] of cases){
  const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'}),errors=[];
  page.on('pageerror',e=>errors.push(String(e)));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
  try{
   assert((await page.goto(origin+'/learn/'+lesson+'/')).ok());
   await page.evaluate(()=>document.fonts.ready);
   await page.waitForFunction(tag=>customElements.get(tag),tag);
   const tool=page.locator(tag),gate=tag==='qce-gate-lab';
   const status=tool.locator(gate?'[data-status]':'.algorithm-status');
   // GateLab intentionally suppresses its first live announcement. Wait for its lazy import, then act.
   if(gate)await page.waitForLoadState('networkidle');
   else await page.waitForFunction(tag=>document.querySelector(tag).querySelector('.algorithm-status').textContent.trim().length>0,tag);
   for(const [key,value] of Object.entries(settings)){
    const control=tool.locator(gate?`[data-control="${key}"]`:`[data-alg-control="${key}"]`);
    await control.selectOption(value);
    assert(await control.evaluate(e=>e.labels?.length>0));
   }
   if(gate){
    await page.waitForFunction(()=>document.querySelector('qce-gate-lab [data-status]').textContent.trim().length>0);
    for(let i=0;i<Number(settings.j)*2;i++)await tool.locator('[data-next]').press('Enter');
   }else if(await tool.locator('details summary').count())await tool.locator('details summary').first().press('Enter');
   const row=tool.locator('dl > div').filter({has:page.locator('dt',{hasText:new RegExp('^'+label.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'$')})}).locator('dd');
   const actual=(await row.innerText()).trim();
   assert(typeof expected==='number'?Math.abs(Number(actual)-expected)<1e-6:actual===expected,`${lesson}: ${actual} != ${expected}`);
   const scans=[];
   await page.addScriptTag({content:axe.source});
   await page.locator('input[name="depth"][value="student"]').focus();await page.keyboard.press('ArrowLeft');
   for(const [i,level] of levels.entries()){
    if(i)await page.keyboard.press('ArrowRight');
    assert(await page.locator(`input[name="depth"][value="${level}"]`).isChecked());
    for(const other of levels)assert.equal(await page.locator(`[data-depth="${other}"]`).isVisible(),level===other);
    const overflow=await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
    const badMath=level==='engineer'?await page.locator('[data-depth="engineer"] .katex:has(> math[display="block"])').evaluateAll(es=>es.filter(e=>e.scrollWidth>e.clientWidth&&(e.tabIndex!==0||e.getAttribute('aria-label')!=='Scrollable equation')).length):0;
    const a=await page.evaluate(async()=>{const r=await window.axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}});return {passes:r.passes.length,violations:r.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)})),incomplete:r.incomplete.map(v=>({id:v.id,count:v.nodes.length}))};});
    assert(a.passes>0);scans.push({level,overflow,badMath,...a});
   }
   assert(!/NaN|Infinity|Could not load|could not be calculated/.test(await status.innerText()));
   console.log(JSON.stringify({lesson,width,actual,expected,scans,errors}));
   assert.deepEqual(errors,[]);
  }finally{await page.close();}
 }
}finally{await browser?.close();if(preview.exitCode===null){const done=once(preview,'exit');preview.kill();await done;}}
