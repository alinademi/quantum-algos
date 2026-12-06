import {chromium} from 'playwright';
import {spawn} from 'node:child_process';
import assert from 'node:assert/strict';
const ids=["qldpc", "logical-qubits", "error-suppression", "zne", "pec", "twirling", "mitigation-zoo", "mitigation-limits", "ft-algorithm-demos", "advantage"];
const guesses=["About 288 qubits (data and check qubits for all 12)", "20", "Goes down", "0.96", "About 0.88", "About 20 times", "The same as the unmitigated value, because no run is discarded", "About 3 million times more shots", "About 12%", "Classical costs less"];
const port=4930;
const server=spawn(process.execPath,['node_modules/astro/bin/astro.mjs','preview','--ignore-lock','--host','127.0.0.1','--port',String(port)], {stdio:'ignore',env:{...process.env,ASTRO_TELEMETRY_DISABLED:'1'}});
let browser,errors=0;
try {
 let ready=false;
 for(let i=0;i<100;i++){if(await fetch('http://127.0.0.1:'+port).then(r=>r.ok,()=>false)){ready=true;break;}await new Promise(r=>setTimeout(r,100))}
 assert(ready,'preview startup');
 browser=await chromium.launch({executablePath:process.env.QCE_BROWSER_EXECUTABLE,args:['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--no-zygote','--single-process','--disable-background-networking','--disable-component-update','--disable-sync']});
 const page=await browser.newPage({viewport:{width:320,height:900}});
 await page.route('**/*',route=>new URL(route.request().url()).origin==='http://127.0.0.1:'+port?route.continue():route.abort());
 for(const [i,id] of ids.entries()) for(const width of [320,390,768,1280]){
  await page.setViewportSize({width,height:900});
  const problems=[],consoleErrors=[];
  page.on('pageerror',e=>consoleErrors.push(String(e)));page.on('console',m=>{if(m.type()==='error')consoleErrors.push(m.text())});
  try {
   assert((await page.goto('http://127.0.0.1:'+port+'/learn/'+id+'/')).ok());
   await page.evaluate(()=>document.fonts.ready);
   const layout=async()=>assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'page overflow');
   for(const level of ['kid','student','engineer']){await page.locator('label:has(input[name=depth][value='+level+'])').click();assert(await page.locator('input[name=depth][value='+level+']').isChecked());assert(await page.locator('[data-depth='+level+']').isVisible());await layout();}
   const guess=page.locator('qce-guess');
   await guess.locator('label').filter({has:page.getByRole('radio',{name:guesses[i],exact:true})}).click();await guess.getByRole('button',{name:'Check my guess'}).click();assert.match(await guess.getByRole('status').innerText(),/^Right/);
   const lab=page.locator('qce-math-lab'),calc=lab.getByRole('button',{name:'Calculate'}),reset=lab.getByRole('button',{name:'Reset'});
   await page.waitForFunction(()=>!document.querySelector('qce-math-lab [data-run]').disabled);
   const initial=await lab.locator('[data-result]').innerText();
   for(const c of await lab.getByRole('combobox').all()){
    const options=await c.locator('option').evaluateAll(o=>o.map(x=>x.value));
    for(const value of options){await c.selectOption(value);await calc.click();assert((await lab.locator('[data-result] > div').count())>0);await layout();}
   }
   await reset.click();assert.equal(await lab.locator('[data-result]').innerText(),initial);await layout();assert.deepEqual(consoleErrors,[]);
  } catch(e) {problems.push(String(e).slice(0,400));errors++;}
  finally{page.removeAllListeners('pageerror');page.removeAllListeners('console');}
  console.log(JSON.stringify({id,width,problems,consoleErrors}));
 }
} finally {await browser?.close();server.kill();}
console.log('TOTAL problems',errors);if(errors)process.exitCode=1;
