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
  const options=[['0','0.000000000','No'],['60','0.250000000','No'],['90','0.500000000','Outside promise'],['120','0.750000000','Yes'],['180','1.000000000','Yes']];
  for(const width of [320,390,768,1280]){
    const page=await browser.newPage({viewport:{width,height:900}});
    page.setDefaultTimeout(8000);
    const errors=[];
    page.on('pageerror',e=>errors.push(String(e)));
    page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
    try{
      assert((await page.goto(origin+'/learn/bqp-complete/')).ok());
      await page.evaluate(()=>document.fonts.ready);
      const layout=async()=>assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'page overflow at '+width);
      for(const level of ['kid','student','engineer']){
        await page.locator('label:has(input[name=depth][value='+level+'])').click();
        assert(await page.locator('[data-depth='+level+']').isVisible());
        await layout();
      }
      assert.match(await page.locator('[data-depth=engineer]').innerText(),/total-variation error/);
      const g=page.locator('qce-guess');
      for(const [choice,result] of [['No',/^Not quite/],['Yes',/^Right/]]){
        await g.getByRole('radio',{name:choice,exact:true}).click();
        await g.getByRole('button',{name:'Check my guess'}).click();
        assert.match(await g.getByRole('status').innerText(),result);
      }
      const lab=page.locator('qce-math-lab'), select=lab.locator('select'), read=lab.locator('[data-result]');
      const expected=async(p,side)=>assert.deepEqual(await read.locator('dd').allTextContents(),[p,side]);
      await expected('0.750000000','Yes');
      for(const [theta,p,side] of options){
        await select.selectOption(theta);
        await lab.getByRole('button',{name:'Calculate'}).click();
        await expected(p,side);
        await layout();
      }
      await lab.getByRole('button',{name:'Reset'}).click();
      assert.equal(await select.inputValue(),'120');
      await expected('0.750000000','Yes');
      assert.deepEqual(errors,[]);
      console.log(width+'px: three levels, five settings, both Guess paths and Reset passed; no overflow or console errors');
    } finally {await page.close();}
  }
} finally {
  try {await browser?.close();} finally {
    if(server.exitCode===null&&server.signalCode===null){const exit=once(server,'exit');server.kill();await exit;}
  }
}
