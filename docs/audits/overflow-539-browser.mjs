// Functional layout and lab smoke checks. Run after npx astro build. No accessibility checks.
import assert from 'node:assert/strict';
import {spawn,execFileSync} from 'node:child_process';
import {once} from 'node:events';
import {createServer} from 'node:net';
import {readFileSync} from 'node:fs';
import {chromium} from 'playwright';
import {defaults,runMathLab} from '../../src/lib/sims/math-lab.ts';
const base='fc4ef7e2987f2c49c44f43202b7465c601b72e53';
const root=new URL('../../',import.meta.url);
const lessons=['concatenated-codes','error-suppression','mitigation-zoo','qldpc','transversal-gates'];
const formulas={
 'concatenated-codes':String.raw`f(p)=21p^2(1-p)^5+7p^3(1-p)^4+28p^4(1-p)^3+7p^6(1-p)+p^7`,
 'error-suppression':String.raw`\mathrm{sgn}\cos(\pi nu)=\tfrac4\pi\sum_{k\text{ odd}}(-1)^{(k-1)/2}\cos(k\pi nu)/k`,
 'mitigation-zoo':String.raw`X^{\rm noisy}=(1-p)^mX^{\rm exact}+(1-(1-p)^m)\mathrm{tr}(X)/d`,
 'qldpc':String.raw`k=n-\mathrm{rank}\,H_X-\mathrm{rank}\,H_Z=2\dim(\ker A\cap\ker B)`
};
const maths=s=>[...s.matchAll(/\$\$([\s\S]*?)\$\$|\$([^$\n]+)\$/g)].map(m=>(m[1]??m[2]).trim());
const tableRows=s=>s.split('\n').filter(l=>l.startsWith('|'));
const modules={};
for(const id of lessons){
 const path=`src/content/stops/${id}.mdx`,before=execFileSync('git',['show',base+':'+path],{cwd:root,encoding:'utf8'}),after=readFileSync(new URL(path,root),'utf8');
 assert.deepEqual(maths(after),maths(before));assert.deepEqual(tableRows(after),tableRows(before));
 console.log(id+': '+maths(after).length+' exact expressions and '+tableRows(after).length+' table rows unchanged');
 modules[id]=await import('../../src/lib/sims/'+id+'.ts');
}
const probe=createServer();probe.listen(0,'127.0.0.1');await once(probe,'listening');const {port}=probe.address();await new Promise((ok,fail)=>probe.close(e=>e?fail(e):ok()));
const origin='http://127.0.0.1:'+port;
const server=spawn(process.execPath,['node_modules/astro/bin/astro.mjs','preview','--ignore-lock','--host','127.0.0.1','--port',String(port)],{cwd:root,env:{...process.env,ASTRO_TELEMETRY_DISABLED:'1'},stdio:'ignore'});
let browser, visits=0,settings=0;
try{
 for(let i=0;i<100;i++){if(await fetch(origin).then(r=>r.ok,()=>false))break;assert(i<99,'preview failed to start');await new Promise(r=>setTimeout(r,100));}
 browser=await chromium.launch({executablePath:process.env.QCE_BROWSER_EXECUTABLE,args:['--no-sandbox','--disable-dev-shm-usage']});console.log('Chromium',browser.version());
 for(const id of lessons)for(const width of [320,390,768,1280])for(const colorScheme of ['light','dark']){
  const page=await browser.newPage({viewport:{width,height:900},colorScheme});page.setDefaultTimeout(10000);const errors=[];
  page.on('pageerror',e=>errors.push(String(e)));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
  try{
   assert((await page.goto(origin+'/learn/'+id+'/')).ok());await page.evaluate(()=>document.fonts.ready);
   const layout=async()=>assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),id+' '+width+' '+colorScheme+' page overflow');
   for(const level of ['kid','student','engineer']){await page.locator('label:has(input[name=depth][value='+level+'])').click();assert(await page.locator('[data-depth='+level+']').isVisible());await layout();}
   // Exact expression moved into display math, or same first table in a local scroll box.
   const box=id==='transversal-gates'?page.locator('[data-depth=engineer] .lesson-table-scroll'):page.locator('[data-depth=engineer] .katex:has(> math[display="block"])').filter({hasText:formulas[id]});
   assert.equal(await box.count(),1,id+' expected one scroll box');
   if(id==='transversal-gates')assert.equal(await box.locator('table tr').count(),3);
   if(width===320){const scrolled=await box.evaluate(e=>{const old=e.scrollLeft;e.scrollLeft=e.scrollWidth;const result={client:e.clientWidth,scroll:e.scrollWidth,moved:e.scrollLeft>0};e.scrollLeft=old;return result;});assert(scrolled.scroll>scrolled.client && scrolled.moved,id+' local scroll missing');await layout();}
   const {mathLab:lab,guess}=modules[id], g=page.locator('qce-guess');
   for(const [i,pattern] of [[(guess.answer+1)%guess.choices.length,/^Not quite/],[guess.answer,/^Right/]]){await g.getByRole('radio',{name:guess.choices[i],exact:true}).click();await g.getByRole('button',{name:'Check my guess'}).click();assert.match(await g.getByRole('status').innerText(),pattern);}
   const tool=page.locator('qce-math-lab'),start=defaults(lab),values={...start};
   const verify=async()=>{const expected=runMathLab(lab,values);assert.deepEqual(await tool.locator('[data-result] dt').allTextContents(),expected.map(r=>r.label));assert.deepEqual(await tool.locator('[data-result] dd').allTextContents(),expected.map(r=>r.value));assert.equal(await tool.locator('[data-error]').textContent(),'');};
   await verify();
   for(const input of lab.controls){assert(input.options,'unexpected free input');const select=tool.locator('[data-control='+input.key+']');
    assert.deepEqual(await select.locator('option').evaluateAll(es=>es.map(e=>e.value)),input.options.map(o=>o.value));
    for(const opt of input.options){values[input.key]=opt.value;await select.selectOption(opt.value);await tool.getByRole('button',{name:'Calculate'}).click();await verify();await layout();settings++;}
    values[input.key]=start[input.key];await select.selectOption(start[input.key]);
   }
   await tool.getByRole('button',{name:'Reset'}).click();await verify();await layout();assert.deepEqual(errors,[]);visits++;
   console.log(id+' '+width+' '+colorScheme+': all depths, scroll/layout, controls and Guess passed');
  }finally{await page.close();}
 }
 console.log(visits+' browser visits; '+settings+' one-control option changes; no errors or overflow');
}finally{try{await browser?.close();}finally{if(server.exitCode===null&&server.signalCode===null){const done=once(server,'exit');server.kill();await done;}}}
