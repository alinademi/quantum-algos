import {chromium} from 'playwright';
import axe from 'axe-core';
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
const port=4911;
const s=spawn(process.execPath,['node_modules/astro/bin/astro.mjs','preview','--ignore-lock','--host','127.0.0.1','--port',String(port)],{stdio:'ignore'});
let b;
try{
let ready=false;for(let i=0;i<600&&!ready;i++){ready=await fetch('http://127.0.0.1:'+port).then(r=>r.ok,()=>false);if(!ready)await new Promise(r=>setTimeout(r,100))}
if(!ready)throw new Error('preview server not ready after 60 s');
b=await chromium.launch({executablePath:process.env.QCE_BROWSER_EXECUTABLE,args:['--no-sandbox']});
for(const scheme of ['light','dark']){
const p=await b.newPage({viewport:{width:320,height:900},reducedMotion:'reduce',colorScheme:scheme});
await p.goto('http://127.0.0.1:'+port+'/learn/one-shot-entropies/');
await p.locator('input[name=depth][value=engineer]').check();
await p.evaluate(()=>document.fonts.ready);
const sc=p.locator('[data-depth=engineer] .katex[role=region]').filter({hasText:'F_'});
await sc.waitFor();
assert.equal(await sc.getAttribute('aria-label'),'Scrollable equation');
await sc.focus();
assert(await sc.evaluate(el=>document.activeElement===el&&el.scrollWidth>el.clientWidth&&el.tabIndex===0));
await p.keyboard.press('ArrowRight');await p.waitForFunction(el=>el.scrollLeft>0,await sc.elementHandle());
assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
await p.addScriptTag({content:axe.source});
const data=await p.evaluate(async()=>{let a=await window.axe.run(document,{runOnly:['color-contrast']});return {violations:a.violations.map(x=>x.id),incomplete:a.incomplete.flatMap(x=>x.nodes.map(n=>({target:n.target,summary:n.failureSummary,checks:n.any.map(q=>({id:q.id,data:q.data,message:q.message}))})))}});
console.log(JSON.stringify({scheme,keyboardScroll:true,documentWidth:await p.evaluate(()=>document.documentElement.scrollWidth),contrast:data}));
await p.close();
}
}finally{await b?.close();s.kill()}
