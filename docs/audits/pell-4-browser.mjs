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
  const units=[[2,3,2],[3,2,1],[5,9,4],[6,5,2],[7,8,3],[13,649,180]];
  const round=x=>String(Number(x.toPrecision(6)));
  function expected(d,a,b,k){
    const out=[];
    for(let p=1;p<=k;p++){
      let x=0n,y=0n,c=1n;
      for(let j=0;j<=p;j++){
        const term=c*BigInt(a)**BigInt(p-j)*BigInt(b)**BigInt(j)*BigInt(d)**BigInt(j>>1);
        if(j%2)y+=term;else x+=term;
        c=c*BigInt(p-j)/BigInt(j+1);
      }
      const log=Math.log(Number(x)+Number(y)*Math.sqrt(d));
      out.push(String(x),String(y),'1',round(log),round(Math.log(a+b*Math.sqrt(d))));
    }
    return out;
  }
  for(const width of [320,390,768,1280]){
    const page=await browser.newPage({viewport:{width,height:900}});
    page.setDefaultTimeout(8000);
    const errors=[];
    page.on('pageerror',e=>errors.push(String(e)));
    page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
    try{
      assert((await page.goto(origin+'/learn/pell-number-fields/')).ok());
      await page.evaluate(()=>document.fonts.ready);
      const layout=async()=>assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'page overflow at '+width);
      for(const level of ['kid','student','engineer']){
        await page.locator('label:has(input[name=depth][value='+level+'])').click();
        assert(await page.locator('[data-depth='+level+']').isVisible());
        await layout();
      }
      assert.match(await page.locator('[data-depth=engineer]').innerText(),/propose refined polynomial gate and memory bounds/);
      const g=page.locator('qce-guess');
      for(const [choice,result] of [['0',/^Not quite/],['1',/^Right/]]){
        await g.getByRole('radio',{name:choice,exact:true}).click();
        await g.getByRole('button',{name:'Check my guess'}).click();
        assert.match(await g.getByRole('status').innerText(),result);
      }
      const lab=page.locator('qce-pell-log-line'), ds=lab.locator('[data-alg-control=D]'), ks=lab.locator('[data-alg-control=k]');
      assert.deepEqual(await ds.locator('option').allTextContents(),units.map(u=>String(u[0])));
      assert.deepEqual(await ks.locator('option').allTextContents(),['1','2','3','4']);
      assert.deepEqual(await lab.locator('dd').allTextContents(),expected(2,3,2,1));
      for(const [d,a,b] of units)for(let k=1;k<=4;k++){
        await ds.selectOption(String(d));await ks.selectOption(String(k));
        assert.deepEqual(await lab.locator('dd').allTextContents(),expected(d,a,b,k));
        assert.equal(await lab.locator('svg circle').count(),k+1);
        await layout();
      }
      // Selects expose only the declared legal inputs. No reset button in this lab.
      assert.deepEqual(errors,[]);
      console.log(width+'px: three levels, 24 settings, both Guess paths passed; no overflow or console errors');
    } finally {await page.close();}
  }
} finally {
  try {await browser?.close();} finally {
    if(server.exitCode===null&&server.signalCode===null){const exit=once(server,'exit');server.kill();await exit;}
  }
}
