import {chromium} from 'playwright';
import axe from 'axe-core';
import {spawn} from 'node:child_process';
const ids=['holevo-bound','random-access-codes','schumacher','classical-capacity','quantum-capacity','ea-capacity','private-capacity','superactivation','entanglement-measures','entanglement-distillation'];
const port=4922;const s=spawn(process.execPath,['node_modules/astro/bin/astro.mjs','preview','--host','127.0.0.1','--port',String(port)],{stdio:'ignore'});
let b;
try{
for(let i=0;i<100;i++){if(await fetch('http://127.0.0.1:'+port).then(r=>r.ok,()=>false))break;await new Promise(r=>setTimeout(r,100))}
b=await chromium.launch({executablePath:process.env.QCE_BROWSER_EXECUTABLE,args:['--no-sandbox']});
for(const scheme of ['light','dark']){
 const p=await b.newPage({viewport:{width:320,height:900},reducedMotion:'reduce',colorScheme:scheme});
 for(const id of ids){
  await p.goto('http://127.0.0.1:'+port+'/learn/'+id+'/');await p.locator('input[name=depth][value=engineer]').check();await p.evaluate(()=>document.fonts.ready);await p.addScriptTag({content:axe.source});
  const d=await p.evaluate(async()=>{
   const a=await window.axe.run(document,{runOnly:['color-contrast']});
   const color=(s)=>s.match(/[\d.]+/g)?.map(Number);
   const lum=(v)=>v.slice(0,3).map(x=>x/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4).reduce((s,x,i)=>s+x*[.2126,.7152,.0722][i],0);
   const ratio=(a,b)=>(Math.max(lum(a),lum(b))+.05)/(Math.min(lum(a),lum(b))+.05);
   return {violations:a.violations.map(x=>x.id),incomplete:a.incomplete.flatMap(x=>x.nodes.map(n=>{
     let el;try{el=document.querySelector(n.target[0])}catch{}
     if(!el)return {target:n.target,manual:true};
     const style=getComputedStyle(el),fg=color(style.color);let e=el,bg=null,complex=false;
     while(e){let st=getComputedStyle(e),c=color(st.backgroundColor);if(st.backgroundImage!=='none'||+st.opacity<1)complex=true;if(c&&c.length===3||c&&c[3]===1){bg=c;break}if(c&&c[3]>0)complex=true;e=e.parentElement}
     return {target:n.target,text:el.textContent.trim().slice(0,80),fg:style.color,bg,ratio:fg&&bg?ratio(fg,bg):null,complex,detail:n.failureSummary?.slice(0,250)}
   }))};
  });console.log(JSON.stringify({id,scheme,...d}));
 }
 await p.close();
}
}finally{await b?.close();s.kill()}
