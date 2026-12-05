import {chromium} from 'playwright';
import {spawn} from 'node:child_process';
const s=spawn(process.execPath,['node_modules/astro/bin/astro.mjs','preview','--host','127.0.0.1','--port','4921'],{stdio:'ignore'});
let b;
try{
for(let i=0;i<100;i++){if(await fetch('http://127.0.0.1:4921').then(r=>r.ok,()=>false))break;await new Promise(r=>setTimeout(r,100))}
b=await chromium.launch({executablePath:process.env.QCE_BROWSER_EXECUTABLE,args:['--no-sandbox']});
const p=await b.newPage({viewport:{width:320,height:900}});
await p.goto('http://127.0.0.1:4921/learn/entanglement-distillation/');
await p.locator('input[name=depth][value=engineer]').check();
await p.evaluate(()=>document.fonts.ready);
console.log(await p.evaluate(()=>({width:innerWidth,scroll:document.documentElement.scrollWidth,bad:[...document.querySelectorAll('body *')].filter(e=>e.getBoundingClientRect().right>321&&e.getBoundingClientRect().width>0&&e.getBoundingClientRect().height>0).map(e=>[e.tagName,e.className?.baseVal??e.className,Math.round(e.getBoundingClientRect().right),e.textContent?.slice(0,150)]).slice(0,40)})));
}finally{await b?.close();s.kill()}
