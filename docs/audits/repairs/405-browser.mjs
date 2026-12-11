// Transversal gates: all 27 one-block settings, independent repeated-multiplication oracle, keyboard and axe.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { createServer } from 'node:net';
import { resolve } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import { chromium } from 'playwright';
import axe from 'axe-core';
// Independent code support and bit-product overlaps. Complex numbers are pairs.
const add=([a,b],[c,d])=>[a+c,b+d], mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c], conj=([a,b])=>[a,-b], mag2=([a,b])=>a*a+b*b;
const z=[0,0],one=[1,0],r=Math.SQRT1_2;
const X=[[z,one],[one,z]], Z=[[one,z],[z,[-1,0]]],H=[[[r,0],[r,0]],[[r,0],[-r,0]]], S=[[one,z],[z,[0,1]]],T=[[one,z],[z,[r,r]]];
const adj=M=>M[0].map((_,i)=>M.map(row=>conj(row[i]))), mm=(A,B)=>A.map(row=>B[0].map((_,j)=>row.reduce((s,v,k)=>add(s,mul(v,B[k][j])),z)));
const F=mm(S,H), gates={X,Z,H,S,Sdg:adj(S),F,Fdg:adj(F),T,Tdg:adj(T)};
const labels={X:'X',Z:'Z',H:'H (Hadamard)',S:'S (phase, i)',Sdg:'S† (inverse phase)',F:'SH (H first, then S)',Fdg:'(SH)† (S† first, then H)',T:'T (phase, e^(iπ/4))',Tdg:'T† (inverse T)'};
const shorts={X:'X',Z:'Z',H:'H',S:'S',Sdg:'S†',F:'SH',Fdg:'(SH)†',T:'T',Tdg:'T†'};
const named={X,Z,H,S,'S†':adj(S),SH:F,'(SH)†':adj(F),'S†H':mm(adj(S),H),HS:mm(H,S),T,'T†':adj(T)};
const codeSpec={five:[5,'Five-qubit code [[5,1,3]]'],steane:[7,'Steane code [[7,1,3]]'],rm15:[15,'Reed-Muller code [[15,1,3]]']};
const parity=x=>{let p=0;while(x){p^=x&1;x>>>=1;}return p;};
function support(code){
 const [n]=codeSpec[code];let a=[];
 if(code==='five'){
  // Product (I+g) applied to |0>; exact signed supports, all 16 terms.
  let m=new Map([[0,1]]);
  for(const g of ['XZZXI','IXZZX','XIXZZ','ZXIXZ']){
   const t=new Map(m);for(const [i,v] of m){let j=i,s=v;for(let q=0;q<n;q++){const b=1<<(n-1-q);if(g[q]==='Z'&&(i&b))s=-s;if(g[q]==='X')j^=b;}t.set(j,(t.get(j)||0)+s);}m=t;
  }
  const norm=Math.sqrt([...m.values()].reduce((s,v)=>s+v*v,0));a=[...m].filter(([,v])=>v).map(([i,v])=>[i,v/norm]);
 } else {const k=code==='steane'?3:4;for(let i=0;i<1<<k;i++){let w=0;for(let j=1;j<=n;j++)w=(w<<1)|parity(i&j);a.push([w,1/Math.sqrt(1<<k)]);}}
 return [a,a.map(([i,v])=>[i^((1<<n)-1),v])];
}
const proj=(code,gate)=>{
 const [n]=codeSpec[code],b=support(code),U=gates[gate];const M=b.map(left=>b.map(right=>{let sum=z;for(const [x,a] of left)for(const [y,d] of right){let v=[a*d,0];for(let j=0;j<n;j++)v=mul(v,U[(x>>j)&1][(y>>j)&1]);sum=add(sum,v);}return sum;}));
 const leakage=[0,1].map(j=>Math.max(0,1-mag2(M[0][j])-mag2(M[1][j]))),preserved=leakage.every(x=>x<1e-9);
 const logical=preserved?Object.entries(named).find(([,V])=>Math.abs(Math.sqrt(mag2(M.flat().reduce((s,m,k)=>add(s,mul(m,conj(V.flat()[k]))),z)))/2-1)<1e-9)?.[0]:null;
 assert(!preserved||logical);return {M,leakage,preserved,logical};
};
const oracle=Object.fromEntries(Object.keys(codeSpec).map(c=>[c,Object.fromEntries(Object.keys(gates).map(g=>[g,proj(c,g)]))]));
const selected=['transversal-gates'];
const widths=[320,390,768,1280],levels=['kid','student','engineer'],schemes=['light','dark'];
const jobs=widths.flatMap(width=>schemes.map(colorScheme=>({width,lesson:'transversal-gates',colorScheme})));
const server=createServer().listen(0,'127.0.0.1');await once(server,'listening');const {port}=server.address();await new Promise((ok,fail)=>server.close(e=>e?fail(e):ok()));
const origin='http://127.0.0.1:'+port;
const preview=spawn(process.execPath,[resolve('node_modules/astro/bin/astro.mjs'),'preview','--ignore-lock','--host','127.0.0.1','--port',String(port)],{env:{...process.env,ASTRO_TELEMETRY_DISABLED:'1'},stdio:'ignore'});
let browser;let failed=0;
try{
 for(let i=0;i<100;i++){if(await fetch(origin).then(r=>r.ok,()=>false))break;assert(i<99&&preview.exitCode===null);await delay(100);}
 browser=await chromium.launch(process.env.QCE_BROWSER_EXECUTABLE?{executablePath:process.env.QCE_BROWSER_EXECUTABLE}:{});
 console.log(JSON.stringify({chromium:browser.version(),axe:axe.version,settings:27,schemes,routes:selected,widths,visits:jobs.length}));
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
   const tool=page.locator('qce-math-lab[data-lesson="transversal-gates"]');
   const cc=tool.locator('[data-control="code"]'),gc=tool.locator('[data-control="gate"]'),calculate=tool.locator('[data-run]'),reset=tool.locator('[data-reset]');
   await page.waitForFunction(()=>!document.querySelector('qce-math-lab[data-lesson="transversal-gates"] [data-run]').disabled);
   const codes=Object.keys(codeSpec),gs=Object.keys(gates),rows=()=>tool.locator('[data-result]').evaluate(el=>Object.fromEntries([...el.querySelectorAll('div')].map(x=>[x.querySelector('dt').textContent,x.querySelector('dd').textContent])));
   const initial=await rows(),live=tool.locator('[data-announce]');
   assert.equal(await live.getAttribute('role'),'status');assert.equal(await live.getAttribute('aria-live'),'polite');
   assert.equal(await cc.inputValue(),'steane');assert.equal(await gc.inputValue(),'T');
   assert.deepEqual(await cc.locator('option').evaluateAll(els=>els.map(x=>x.value)),codes);
   assert.deepEqual(await gc.locator('option').evaluateAll(els=>els.map(x=>x.value)),gs);
   const leakKey='Probability outside the code space after the gate, from |0_L⟩ and from |1_L⟩',presKey='Does the gate map the code space onto itself?',logicKey='Logical action (up to a global phase)';
   function parseComplex(raw){const s=raw.replaceAll('−','-').trim();if(!s.endsWith('i'))return [Number(s),0];const t=s.slice(0,-1);const k=Math.max(t.lastIndexOf('+'),t.lastIndexOf('-'));if(k>0)return [Number(t.slice(0,k)),Number(t.slice(k))];return [0,Number(t)];}
   for(const code of codes)for(const gate of gs){
     await cc.selectOption(code);await gc.selectOption(gate);
     assert.equal(await tool.locator('[data-result] div').count(),0);
     assert.equal(await tool.locator('[data-error]').innerText(),'Choose Calculate to update the result.');
     await calculate.press('Enter');
     const d=await rows(),o=oracle[code][gate],[n,label]=codeSpec[code];
     assert.equal(Object.keys(d).length,8);assert.equal(d.Code,label+', '+n+' physical qubits, one block');assert.equal(d['Gate on each qubit'],labels[gate]+' applied to all '+n+' qubits');
     d[leakKey].split(' and ').map(Number).forEach((v,i)=>assert(Math.abs(v-o.leakage[i])<5.1e-7));
     assert.equal(d[presKey],o.preserved?'Yes':'No: part of the state leaves the code space, so it is not a logical gate');
     if(o.preserved){
       assert(d[logicKey].startsWith(o.logical+' (matrix'));const text=d[logicKey].match(/\[\[(.*?)\]\]/)[1];const entries=text.replace('], [',', ').split(', ').map(parseComplex);assert.equal(entries.length,4);
       // Matrix's displayed phase is arbitrary: recover its phase using an independent nonzero anchor.
       const ideal=o.M.flat(),k=ideal.findIndex(v=>mag2(v)>0.1),phase=mul(entries[k],conj(ideal[k])).map(x=>x/mag2(ideal[k]));
       assert(Math.abs(mag2(phase)-1)<.0003);entries.forEach((v,j)=>assert(mag2(add(v,mul([-1,0],mul(phase,ideal[j]))))<1e-7));
     } else assert.equal(d[logicKey],'None');
     assert.equal(d['Same gate on every qubit: gates that work on this code'],gs.filter(g=>oracle[code][g].preserved).map(g=>shorts[g]+' → logical '+oracle[code][g].logical).join('; '));
     assert.equal(d['Same gate on every qubit: gates that leave the code space'],gs.filter(g=>!oracle[code][g].preserved).map(g=>shorts[g]).join(', '));
     assert(d.Precision.includes('Not shown: gates that differ from qubit to qubit, or act on two blocks.'));
     assert.equal(await tool.locator('[data-error]').innerText(),'');await page.waitForFunction(({key,val})=>document.querySelector('qce-math-lab[data-lesson="transversal-gates"] [data-announce]').textContent.includes(key+', '+val+'.'),{key:presKey,val:d[presKey]});
     controls.push({code,gate,oracle:o,rows:d});
   }
   await cc.focus();await cc.press('Home');assert.equal(await cc.inputValue(),'five');await cc.press('ArrowDown');assert.equal(await cc.inputValue(),'steane');
   assert.equal(await tool.locator('[data-result] div').count(),0);await calculate.press('Enter');assert.equal((await rows())[leakKey],'0.437500 and 0.437500');
   await reset.press('Enter');assert.equal(await cc.inputValue(),'steane');assert.equal(await gc.inputValue(),'T');assert.deepEqual(await rows(),initial);
   await page.waitForFunction(()=>document.querySelector('qce-math-lab[data-lesson="transversal-gates"] [data-announce]').textContent.includes('0.437500 and 0.437500'));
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
