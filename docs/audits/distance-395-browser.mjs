// Functional browser check only. Run after npx astro build.
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {once} from 'node:events';
import {createServer} from 'node:net';
import {chromium} from 'playwright';
const probe=createServer();
probe.listen(0,'127.0.0.1');
await once(probe,'listening');
const {port}=probe.address();
await new Promise((ok,fail)=>probe.close(e=>e?fail(e):ok()));
const origin='http://127.0.0.1:'+port;
const server=spawn(process.execPath,['node_modules/astro/bin/astro.mjs','preview','--ignore-lock','--host','127.0.0.1','--port',String(port)],{cwd:new URL('../../',import.meta.url),env:{...process.env,ASTRO_TELEMETRY_DISABLED:'1'},stdio:'ignore'});
let browser;
try {
  for(let i=0;i<100;i++){
    if(await fetch(origin).then(r=>r.ok,()=>false))break;
    assert(i<99,'preview failed to start');
    await new Promise(r=>setTimeout(r,100));
  }
  browser=await chromium.launch({executablePath:process.env.QCE_BROWSER_EXECUTABLE,args:['--no-sandbox','--disable-dev-shm-usage']});
  console.log('Chromium',browser.version());
  const presets=[['0.707','0.500','0.707','85%'],['1','0','1','100%'],['0.500','0.750','0.500','75%'],['0.500','0.500','0.500','75%'],['0.250','0.750','0.250','63%']];
  for(const width of [320,390,768,1280]){
    const page=await browser.newPage({viewport:{width,height:900}});
    page.setDefaultTimeout(8000);
    const errors=[];
    page.on('pageerror',e=>errors.push(String(e)));
    page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
    try{
      assert((await page.goto(origin+'/learn/distance-measures/')).ok());
      await page.evaluate(()=>document.fonts.ready);
      const layout=async()=>assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'page overflow at '+width);
      for(const level of ['kid','student','engineer']){
        await page.locator('label:has(input[name=depth][value='+level+'])').click();
        assert(await page.locator('[data-depth='+level+']').isVisible());
        await layout();
      }
      assert.match(await page.locator('[data-depth=student]').textContent(),/measurement axis on the Bloch sphere 45°/ );
      const g=page.locator('qce-guess');
      for(const [choice,result] of [['50%',/^Not quite/],['About 71%',/^Right/]]){
        await g.getByRole('radio',{name:choice,exact:true}).click();
        await g.getByRole('button',{name:'Check my guess'}).click();
        assert.match(await g.getByRole('status').innerText(),result);
      }
      const lab=page.locator('qce-two-states-apart');
      const vals=async()=>Promise.all(['t','f','gap','guess'].map(k=>lab.locator('[data-v='+k+']').textContent()));
      const range=async(key,v)=>lab.locator('[data-k='+key+']').evaluate((e,x)=>{
        e.value=String(x);e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));return e.value;
      },v);
      assert.deepEqual(await vals(),presets[0]);
      for(let i=0;i<presets.length;i++){
        await lab.locator('[data-preset="'+i+'"]').click();assert.deepEqual(await vals(),presets[i]);await layout();
      }
      await lab.locator('[data-preset="0"]').click();
      await lab.getByText('My axis',{exact:true}).click();
      for(const [axis,gap,p] of [[0,'0.500','75%'],[315,'0.707','85%'],[270,'0.500','75%'],[45,'0','50%']]){
        assert.equal(await range('axis',axis),String(axis));
        const v=await vals();assert.equal(v[2],gap);assert.equal(v[3],p);await layout();
      }
      await lab.getByText('Best axis for A and B',{exact:true}).click();
      assert.deepEqual(await vals(),presets[0]);
      for(const key of ['a-angle','b-angle','a-len','b-len']){
        const max=key.endsWith('angle')?359:100;
        assert.equal(await range(key,-1),'0');
        assert.equal(await range(key,max+1),String(max));
        assert.equal(await range(key,Math.floor(max/2)),String(Math.floor(max/2)));
        for(const v of await vals())assert.doesNotMatch(v,/NaN|Infinity/);
        await layout();
      }
      assert.equal(await range('axis',-1),'0');assert.equal(await range('axis',360),'359');
      await lab.locator('[data-preset="1"]').click();
      await lab.locator('button.again').click();
      await page.waitForFunction(()=>document.querySelector('qce-two-states-apart .tool-readout')?.textContent?.includes('100 guesses were right'));
      assert.deepEqual(await vals(),presets[1]);
      await layout();
      assert.deepEqual(errors,[]);
      console.log(width+'px: three levels, five presets, four angle cases, five sliders/bounds, both Guess paths and new-copy action passed; no overflow or console errors');
    } finally {await page.close();}
  }
} finally {
  try {await browser?.close();} finally {
    if(server.exitCode===null&&server.signalCode===null){const exit=once(server,'exit');server.kill();await exit;}
  }
}
