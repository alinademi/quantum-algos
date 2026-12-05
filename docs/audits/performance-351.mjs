// Local production-build performance baseline, not field data or deployed timings.
import assert from 'node:assert/strict';
import { createServer } from 'node:net';
import { once } from 'node:events';
import { spawn, execFileSync } from 'node:child_process';
import { readdir, readFile } from 'node:fs/promises';
import { extname, join, resolve } from 'node:path';
import { createHash } from 'node:crypto';
import { gzipSync } from 'node:zlib';
import { cpus, totalmem, platform, arch } from 'node:os';
import { setTimeout as delay } from 'node:timers/promises';
import { chromium } from 'playwright';

const heroOnly=process.argv.includes('--hero-only');
const routes=['/','/map/','/learn/probabilistic-bits/','/learn/szegedy-walk/'];
const profiles=[
  {name:'desktop',viewport:{width:1280,height:900},deviceScaleFactor:1,cpu:1,network:null},
  {name:'mobile-shaped',viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true,cpu:4,network:{latency:150,downloadThroughput:200000,uploadThroughput:93750,connectionType:'cellular4g'}}
];
const logs=x=>console.log(JSON.stringify(x));
async function files(dir){
  const entries=await readdir(dir,{withFileTypes:true});
  return (await Promise.all(entries.map(e=>e.isDirectory()?files(join(dir,e.name)):[join(dir,e.name)]))).flat();
}
const all=(await files('dist')).sort(), groups={}, largest=[], fingerprint=createHash('sha256');
for(const f of all){
  const b=await readFile(f),ext=extname(f),g=groups[ext]??={count:0,raw:0,gzipText:0};
  g.count++;g.raw+=b.length;
  const gz=['.html','.css','.js','.svg'].includes(ext)?gzipSync(b).length:null;
  if(gz!==null)g.gzipText+=gz;
  fingerprint.update(f+'\0').update(createHash('sha256').update(b).digest());
  largest.push({file:f,raw:b.length,gzipText:gz});
}
logs({kind:'inventory',pin:execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim(),buildFingerprint:fingerprint.digest('hex'),fileCount:all.length,groups,largest:largest.sort((a,b)=>b.raw-a.raw).slice(0,12),routes:routes.map(route=>largest.find(r=>r.file===join('dist',route,'index.html'))),host:{cpu:cpus()[0]?.model,reportedCPUs:cpus().length,memoryBytes:totalmem(),platform:platform(),arch:arch(),node:process.version}});
const probe=createServer().listen(0,'127.0.0.1');await once(probe,'listening');const {port}=probe.address();await new Promise((ok,fail)=>probe.close(e=>e?fail(e):ok()));
const url='http://127.0.0.1:'+port;
const preview=spawn(process.execPath,[resolve('node_modules/astro/bin/astro.mjs'),'preview','--ignore-lock','--host','127.0.0.1','--port',String(port)],{stdio:'ignore',env:{...process.env,ASTRO_TELEMETRY_DISABLED:'1'}});
let browser;
const rounded=n=>+n.toFixed(2);
try{
  for(let i=0;i<100;i++){if(await fetch(url).then(r=>r.ok,()=>false))break;assert(i<99&&preview.exitCode===null);await delay(100);}
  browser=await chromium.launch(process.env.QCE_BROWSER_EXECUTABLE?{executablePath:process.env.QCE_BROWSER_EXECUTABLE}:{});
  logs({kind:'settings',browser:browser.version(),profiles,repeats:3,dwellAfterLoadMs:1500,cache:'fresh context cold; same context reload warm, cache enabled; HTTPS requests blocked, loopback HTTP only used'});
  async function setup(p){
    const {name,cpu,network,...device}=p,ctx=await browser.newContext({...device, colorScheme:'light',reducedMotion:'no-preference'});
    const page=await ctx.newPage(),cdp=await ctx.newCDPSession(page),errors=[];
    page.on('pageerror',e=>errors.push(String(e)));
    await cdp.send('Network.enable');
    await cdp.send('Network.setBlockedURLs',{urls:['https://*']});
    await cdp.send('Network.setCacheDisabled',{cacheDisabled:false});
    await cdp.send('Emulation.setCPUThrottlingRate',{rate:cpu});
    if(network)await cdp.send('Network.emulateNetworkConditions',{offline:false,...network});
    await cdp.send('Performance.enable');
    await page.addInitScript(()=>{
      window.__perf351={lcp:null,long:[],fontDone:[]};
      document.fonts.addEventListener('loadingdone',()=>window.__perf351.fontDone.push(performance.now()));
      for(const type of ['largest-contentful-paint','longtask']){
        if(!PerformanceObserver.supportedEntryTypes.includes(type))continue;
        new PerformanceObserver(list=>{for(const e of list.getEntries()){
          if(type==='largest-contentful-paint')window.__perf351.lcp={start:e.startTime,size:e.size,element:e.element?.tagName??null};
          else window.__perf351.long.push(e.duration);
        }}).observe({type,buffered:true});
      }
    });
    return {ctx,page,cdp,errors};
  }
  const load=async (page,cdp,route,warm)=>{
    const requests=new Map(),responses=[];
    const served=e=>{const r=requests.get(e.requestId)??{};r.cache=true;requests.set(e.requestId,r);};
    const response=e=>{
      const r=requests.get(e.requestId)??{};const h=Object.fromEntries(Object.entries(e.response.headers).map(([k,v])=>[k.toLowerCase(),String(v)]));
      Object.assign(r,{path:new URL(e.response.url).pathname,status:e.response.status,kind:e.type,diskCache:!!e.response.fromDiskCache,headers:Object.fromEntries(['cache-control','content-encoding','content-length','etag','last-modified'].filter(k=>h[k]!==undefined).map(k=>[k,h[k]]))});
      requests.set(e.requestId,r);responses.push(r);
    };
    cdp.on('Network.requestServedFromCache',served);cdp.on('Network.responseReceived',response);
    try{
      const resp=warm?await page.reload({waitUntil:'load',timeout:90000}):await page.goto(url+route,{waitUntil:'load',timeout:90000});
      assert(resp?.ok());
      await page.evaluate(async()=>{await document.fonts.ready; performance.mark('fonts-observed-351');});await delay(1500);
      const data=await page.evaluate(()=>{
        const n=performance.getEntriesByType('navigation')[0],rs=performance.getEntriesByType('resource');
        const by={};for(const e of rs){const path=new URL(e.name).pathname,ext=path.split('.').at(-1),g=by[ext]??={count:0,encoded:0,decoded:0,transfer:0,zeroTransfer:0};g.count++;g.encoded+=e.encodedBodySize;g.decoded+=e.decodedBodySize;g.transfer+=e.transferSize;g.zeroTransfer+=Number(e.transferSize===0);}
        const paint=Object.fromEntries(performance.getEntriesByType('paint').map(e=>[e.name,e.startTime]));
        return {nav:{domContentLoaded:n.domContentLoadedEventEnd,load:n.loadEventEnd,ttfb:n.responseStart,encoded:n.encodedBodySize,decoded:n.decodedBodySize,transfer:n.transferSize},paint,lcp:window.__perf351.lcp,longTasks:{count:window.__perf351.long.length,total:window.__perf351.long.reduce((s,t)=>s+t,0),max:Math.max(0,...window.__perf351.long)},fonts:{observedReadyAt:performance.getEntriesByName('fonts-observed-351').at(-1)?.startTime,loadingDone:window.__perf351.fontDone,lastFontResponseEnd:Math.max(0,...rs.filter(e=>/\.(woff2?|ttf)$/.test(new URL(e.name).pathname)).map(e=>e.responseEnd)),status:document.fonts.status,loadedFaces:[...document.fonts].filter(f=>f.status==='loaded').length},resources:by,domNodes:document.getElementsByTagName('*').length,ua:navigator.userAgent,dpr:devicePixelRatio,viewport:[innerWidth,innerHeight]};
      });
      return {...data,network:responses};
    }finally{cdp.off('Network.requestServedFromCache',served);cdp.off('Network.responseReceived',response);}
  };
  // Capture event-dispatch to second RAF, including page handler, style/layout and frame opportunity.
  // This is not INP or measured device input latency.
  const action=async(page,selector,event,fn)=>{
    await page.evaluate(({selector,event})=>{window.__action351=null;const el=document.querySelector(selector);el.addEventListener(event,()=>{const t=performance.now();requestAnimationFrame(()=>requestAnimationFrame(()=>{window.__action351=performance.now()-t;}));},{capture:true,once:true});},{selector,event});
    await fn();await page.waitForFunction(()=>window.__action351!==null,null,{timeout:15000});
    return rounded(await page.evaluate(()=>window.__action351));
  };
  const interactions=async(page,route)=>{
    const values=[];
    if(route==='/map/'){
      const q=page.locator('#q');await q.scrollIntoViewIfNeeded();
      for(const term of ['Grover','zz-no-stop-fixture-zz',''])values.push({term,ms:await action(page,'#q','input',()=>q.fill(term)),count:await page.locator('#found').innerText()});
    }else if(route.includes('probabilistic-bits')){
      const b=page.locator('qce-random-bit [data-flip="100"]');await b.scrollIntoViewIfNeeded();
      values.push({action:'flip 100',ms:await action(page,'qce-random-bit [data-flip="100"]','click',()=>b.click())});
      await page.waitForFunction(()=>[...document.querySelectorAll('qce-random-bit [data-n0],qce-random-bit [data-n1]')].reduce((s,e)=>s+Number(e.textContent.replaceAll(',','')),0)===100);
    }else if(route.includes('szegedy-walk')){
      const s=page.locator('qce-gate-lab [data-control="j"]');await s.scrollIntoViewIfNeeded();
      for(const v of ['4','0','2'])values.push({value:v,ms:await action(page,'qce-gate-lab [data-control="j"]','change',()=>s.selectOption(v)),step:await page.locator('[data-step-count]').innerText()});
    }
    return values;
  };
  if(!heroOnly)for(const p of profiles)for(const route of routes)for(let run=1;run<=3;run++){
    const {ctx,page,cdp,errors}=await setup(p);
    try{
      for(const warm of [false,true]){
        const result=await load(page,cdp,route,warm);
        const controls=warm?await interactions(page,route):[];
        logs({kind:'load',profile:p.name,route,run,warm,...result,controls,errors:[...errors]});
      }
    }finally{await ctx.close();}
  }
  const snapshot=async cdp=>Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map(m=>[m.name,m.value]));
  async function windowSample(cdp,page,label,ms,selector){
    const before=await snapshot(cdp),start=await page.locator(selector).innerText(),t=performance.now();
    await delay(ms);
    const elapsed=performance.now()-t,end=await page.locator(selector).innerText(),after=await snapshot(cdp);
    return {label,elapsedMs:rounded(elapsed),start,end,deltas:Object.fromEntries(['TaskDuration','ScriptDuration','LayoutDuration','RecalcStyleDuration','LayoutCount','RecalcStyleCount'].map(k=>[k,rounded(after[k]-before[k])])),heap:[before.JSHeapUsedSize,after.JSHeapUsedSize],nodes:[before.Nodes,after.Nodes]};
  }
  if(!heroOnly)for(const p of profiles)for(let run=1;run<=3;run++){
    const {ctx,page,cdp,errors}=await setup(p);
    try{
      await page.goto(url+'/learn/time-evolution/',{waitUntil:'load'});await page.evaluate(()=>document.fonts.ready);
      const lab=page.locator('qce-precession'),clock=lab.locator('[data-run]'),selector='qce-precession [data-out="time"]';
      await clock.scrollIntoViewIfNeeded();await delay(300);
      await cdp.send('HeapProfiler.collectGarbage');
      const baseline=await snapshot(cdp),samples=[];
      samples.push(await windowSample(cdp,page,'visible-idle',3000,selector));
      await clock.click();samples.push(await windowSample(cdp,page,'visible-playing',3000,selector));
      // Preserve playing state but move the entire lab offscreen.
      await page.evaluate(()=>window.scrollTo(0,0));await delay(300);
      const offscreen=await lab.evaluate(e=>e.getBoundingClientRect().top>=innerHeight);
      assert(offscreen);
      samples.push(await windowSample(cdp,page,'offscreen-playing',4000,selector));
      await clock.scrollIntoViewIfNeeded();await delay(250);
      samples.push(await windowSample(cdp,page,'resumed-playing',1500,selector));
      if(await clock.innerText()==='Pause')await clock.click();
      samples.push(await windowSample(cdp,page,'visible-paused',3000,selector));
      const retained=[];
      for(let j=0;j<5;j++){
        await clock.click();await delay(500);if(await clock.innerText()==='Pause')await clock.click();
        await cdp.send('HeapProfiler.collectGarbage');const g=await snapshot(cdp);retained.push({heap:g.JSHeapUsedSize,nodes:g.Nodes});
      }
      logs({kind:'runtime',profile:p.name,run,route:'/learn/time-evolution/',offscreen,baseline:{heap:baseline.JSHeapUsedSize,nodes:baseline.Nodes},samples,retained,errors});
    }finally{await ctx.close();}
  }
  if(heroOnly)for(const p of profiles)for(let run=1;run<=3;run++){
    const {ctx,page,cdp,errors}=await setup(p);
    try{
      await page.goto(url+'/',{waitUntil:'load'});await page.evaluate(()=>document.fonts.ready);
      const lab=page.locator('qce-double-slit'),canvas=lab.locator('canvas'),selector='qce-double-slit [data-n]';
      await lab.locator('[data-mark]').focus();await page.keyboard.press('Space');assert(await lab.locator('[data-mark]').isChecked());await canvas.scrollIntoViewIfNeeded();await delay(250);
      const samples=[await windowSample(cdp,page,'visible-sampling',3000,selector)];
      await page.evaluate(()=>window.scrollTo(0,document.documentElement.scrollHeight));await delay(300);
      const offscreen=await canvas.evaluate(e=>e.getBoundingClientRect().bottom<=0);
      assert(offscreen);
      samples.push(await windowSample(cdp,page,'offscreen-sampling',4000,selector));
      await canvas.scrollIntoViewIfNeeded();await delay(250);
      samples.push(await windowSample(cdp,page,'resumed-sampling',1500,selector));
      await page.waitForFunction(()=>Number(document.querySelector('qce-double-slit [data-n]').textContent.replaceAll(',',''))===9000,null,{timeout:60000});
      await delay(1000);samples.push(await windowSample(cdp,page,'visible-settled',3000,selector));
      logs({kind:'hero-runtime',profile:p.name,run,route:'/',offscreen,samples,errors});
    }finally{await ctx.close();}
  }
}finally{await browser?.close();if(preview.exitCode===null){const done=once(preview,'exit');preview.kill();await done;}}
