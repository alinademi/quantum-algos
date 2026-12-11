// Functional checks for the two reference repairs. Run after npx astro build.
// QCE_BROWSER_EXECUTABLE selects an installed Chromium. No external link or accessibility replay.
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {once} from 'node:events';
import {createServer} from 'node:net';
import {chromium} from 'playwright';
import {defaults,runMathLab} from '../../src/lib/sims/math-lab.ts';

const root=new URL('../../',import.meta.url);
const lessons={'oracle-separations':{page:10,key:'7'},forrelation:{page:2,key:'1'}};
const probe=createServer();
probe.listen(0,'127.0.0.1');await once(probe,'listening');
const {port}=probe.address();
await new Promise((ok,fail)=>probe.close(e=>e?fail(e):ok()));
const origin='http://127.0.0.1:'+port;
const server=spawn(process.execPath,['node_modules/astro/bin/astro.mjs','preview','--ignore-lock','--host','127.0.0.1','--port',String(port)],{cwd:root,env:{...process.env,ASTRO_TELEMETRY_DISABLED:'1'},stdio:'ignore'});
let browser,visits=0,settings=0;
try {
 for(let i=0;i<100;i++){if(await fetch(origin).then(r=>r.ok,()=>false))break;assert(i<99,'preview failed to start');await new Promise(r=>setTimeout(r,100));}
 browser=await chromium.launch({executablePath:process.env.QCE_BROWSER_EXECUTABLE,args:['--no-sandbox','--disable-dev-shm-usage']});
 console.log('Chromium',browser.version());
 for(const [id,{page:refPage,key}] of Object.entries(lessons)){
  const {mathLab:lab,guess}=await import('../../src/lib/sims/'+id+'.ts');
  let combos=[{}];for(const c of lab.controls)combos=combos.flatMap(v=>c.options.map(o=>({...v,[c.key]:o.value})));
  for(const width of [320,390,768,1280])for(const colorScheme of ['light','dark']){
   const page=await browser.newPage({viewport:{width,height:900},colorScheme});page.setDefaultTimeout(10000);
   const errors=[];page.on('pageerror',e=>errors.push(String(e)));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
   try {
    assert((await page.goto(origin+'/learn/'+id+'/')).ok());await page.evaluate(()=>document.fonts.ready);
    const layout=async()=>assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),id+' '+width+' page overflow');
    for(const level of ['kid','student','engineer']){await page.locator('label:has(input[name=depth][value='+level+'])').click();assert(await page.locator('[data-depth='+level+']').isVisible());await layout();}
    const href='https://par.nsf.gov/servlets/purl/10121211#page='+refPage;
    assert.equal(await page.locator('a[href="'+href+'"]').count(),2);
    assert.equal(await page.locator('a[href*="eccc.weizmann.ac.il/report/2018/107"]').count(),0);
    const g=page.locator('qce-guess');
    assert.equal(guess.choices[guess.answer],key);
    for(const [i,pattern] of [[(guess.answer+1)%guess.choices.length,/^Not quite/],[guess.answer,/^Right/]]){
     await g.getByRole('radio',{name:guess.choices[i],exact:true}).click();
     await g.getByRole('button',{name:'Check my guess'}).click();
     assert.match(await g.getByRole('status').innerText(),pattern);
    }
    const tool=page.locator('qce-math-lab');
    const verify=async values=>{
     const expected=runMathLab(lab,values);
     assert.deepEqual(await tool.locator('[data-result] dt').allTextContents(),expected.map(r=>r.label));
     assert.deepEqual(await tool.locator('[data-result] dd').allTextContents(),expected.map(r=>r.value));
     assert.equal(await tool.locator('[data-error]').textContent(),'');
    };
    await verify(defaults(lab));
    for(const values of combos){
     for(const c of lab.controls)await tool.locator('[data-control='+c.key+']').selectOption(values[c.key]);
     await tool.getByRole('button',{name:'Calculate'}).click();
     await verify(values);await layout();settings++;
    }
    await tool.getByRole('button',{name:'Reset'}).click();
    await verify(defaults(lab));await layout();assert.deepEqual(errors,[]);visits++;
    console.log(id+' '+width+' '+colorScheme+': '+combos.length+' settings, three depths, two links, both Guess outcomes, reset, no errors or overflow');
   }finally{await page.close();}
  }
 }
 console.log(visits+' browser visits; '+settings+' settings; no errors or overflow');
}finally{try{await browser?.close();}finally{if(server.exitCode===null&&server.signalCode===null){const done=once(server,'exit');server.kill();await done;}}}
