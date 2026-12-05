// Pinned shell accessibility audit. Observations, not a native AT or WCAG certification.
import assert from 'node:assert/strict';
import { createServer } from 'node:net';
import { once } from 'node:events';
import { spawn } from 'node:child_process';
import { resolve } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import { chromium } from 'playwright';
import axe from 'axe-core';
const routes=['/','/map/','/words/','/blog/','/blog/why-learn-quantum-now/'];
const probe=createServer().listen(0,'127.0.0.1');await once(probe,'listening');
const {port}=probe.address();await new Promise((ok,fail)=>probe.close(e=>e?fail(e):ok()));
const url=`http://127.0.0.1:${port}`;
const preview=spawn(process.execPath,[resolve('node_modules/astro/bin/astro.mjs'),'preview','--ignore-lock','--host','127.0.0.1','--port',String(port)],{stdio:'ignore'});
let browser;
try {
  for(let i=0;i<100;i++){if(await fetch(url).then(r=>r.ok,()=>false))break;assert(i<99&&preview.exitCode===null);await delay(100);}
  browser=await chromium.launch(process.env.QCE_BROWSER_EXECUTABLE?{executablePath:process.env.QCE_BROWSER_EXECUTABLE}:{});
  console.log(JSON.stringify({chromium:browser.version(),axe:axe.version}));
  const scan=async page=>page.evaluate(async()=>{
    const r=await window.axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}});
    return {passes:r.passes.length,violations:r.violations.map(v=>({id:v.id,targets:v.nodes.slice(0,4).map(n=>n.target),total:v.nodes.length})),incomplete:r.incomplete.map(v=>({id:v.id,nodes:v.nodes.length}))};
  });
  const contrast=async page=>page.evaluate(()=>{
    const ctx=document.createElement('canvas').getContext('2d',{willReadFrequently:true});
    const rgb=css=>{ctx.clearRect(0,0,1,1);ctx.fillStyle='transparent';ctx.fillStyle=css;ctx.fillRect(0,0,1,1);const [r,g,b,a]=ctx.getImageData(0,0,1,1).data;return [r,g,b,a/255];};
    const blend=(a,b)=>[0,1,2].map(i=>a[i]*a[3]+b[i]*(1-a[3])).concat(1);
    const lum=c=>c.slice(0,3).map(v=>v/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((a,v,i)=>a+v*[.2126,.7152,.0722][i],0);
    const ratio=(a,b)=>(Math.max(lum(a),lum(b))+.05)/(Math.min(lum(a),lum(b))+.05);
    const background=el=>{let layers=[],bg=null;for(let a=el;a;a=a.parentElement){const s=getComputedStyle(a);if(s.backgroundImage!=='none'||Number(s.opacity)!==1)return null;const c=rgb(s.backgroundColor);if(c[3]===1){bg=c;break;}if(c[3])layers.push(c);}if(!bg)return null;for(const layer of layers.reverse())bg=blend(layer,bg);return bg;};
    let checked=0,uncertain=0;const problems=[];
    for(const el of document.querySelectorAll('body *')){
      if(el.closest('svg,math,[aria-hidden=true],.visually-hidden')||!el.getClientRects().length||![...el.childNodes].some(n=>n.nodeType===3&&n.textContent.trim()))continue;
      const s=getComputedStyle(el);
      if(s.visibility!=='visible'||+s.opacity===0)continue;
      const bg=background(el);
      if(!bg||s.textShadow!=='none'){uncertain++;continue;}
      const fg=blend(rgb(s.color),bg), threshold=parseFloat(s.fontSize)>=24||(parseFloat(s.fontSize)>=18.66&&+s.fontWeight>=700)?3:4.5;
      const value=ratio(fg,bg);checked++;
      if(value<threshold-.01)problems.push({text:el.textContent.trim().slice(0,70),tag:el.tagName,value:+value.toFixed(2),threshold,color:s.color,bg:bg.slice(0,3)});
    }
    const boundaries=[];
    for(const selector of ['#q','#line-pick','.jump a','.chips button','[data-mark] + .track']){
      const e=document.querySelector(selector);if(!e||!e.getClientRects().length)continue;const s=getComputedStyle(e),b=background(e.parentElement);if(!b)continue;
      const fg=rgb(s.borderTopColor),bs=rgb(s.backgroundColor);
      boundaries.push({selector,borderWidth:s.borderTopWidth,border:s.borderTopColor,background:s.backgroundColor,borderContrast:+ratio(blend(fg,b),b).toFixed(2),fillContrast:+ratio(blend(bs,b),b).toFixed(2)});
    }
    return {checked,uncertain,problemCount:problems.length,problems:problems.slice(0,12),boundaries};
  });
  const visibleTargets=async page=>page.evaluate(()=>{
    let checked=0;const small=[];
    for(const e of document.querySelectorAll('a[href],button,select,summary,input:not([type=hidden])')){
      if(!e.getClientRects().length||e.closest('[aria-hidden=true]'))continue;
      const target=e.matches('input[type=radio],input[type=checkbox]')&&e.closest('label')||e;
      const r=target.getBoundingClientRect();
      if(r.width<1||r.height<1)continue;
      checked++;
      if(r.width<24||r.height<24)small.push({text:(e.textContent||e.getAttribute('aria-label')||e.getAttribute('name')||'').trim().slice(0,60),tag:e.tagName,w:+r.width.toFixed(1),h:+r.height.toFixed(1)});
    }
    return {checked,smallCount:small.length,small:small.slice(0,8)};
  });
  for(const scheme of ['light','dark']) for(const width of [320,390,768,1280]) for(const route of routes){
    const page=await browser.newPage({viewport:{width,height:900},colorScheme:scheme,reducedMotion:'reduce'});
    const errors=[];page.on('pageerror',e=>errors.push(String(e)));
    try{
      assert((await page.goto(url+route)).ok());await page.evaluate(()=>document.fonts.ready);
      await page.addScriptTag({content:axe.source});
      const dom=await page.evaluate(()=>({overflow:document.documentElement.scrollWidth-innerWidth,headings:[...document.querySelectorAll('h1,h2,h3,h4')].filter(e=>e.getClientRects().length).slice(0,8).map(e=>[e.tagName,e.textContent.trim().slice(0,60)]),main:document.querySelectorAll('main').length,nav:[...document.querySelectorAll('nav')].map(n=>n.getAttribute('aria-label')),reduced:matchMedia('(prefers-reduced-motion: reduce)').matches,runningCss:document.getAnimations().filter(a=>a.playState==='running').length}));
      await page.keyboard.press('Tab');
      const skip=await page.evaluate(()=>{const a=document.activeElement,r=a.getBoundingClientRect(),s=getComputedStyle(a);return {href:a.getAttribute('href'),inside:r.left>=0&&r.right<=innerWidth&&r.top>=0&&r.bottom<=innerHeight,outline:s.outlineStyle,outlineWidth:s.outlineWidth}});
      await page.keyboard.press('Enter');await page.keyboard.press('Tab');
      const afterSkip=await page.evaluate(()=>({hash:location.hash,main:!!document.activeElement.closest('main'),tag:document.activeElement.tagName}));
      const focus=await page.evaluate(()=>{const a=document.activeElement,s=getComputedStyle(a),r=a.getBoundingClientRect();return {outline:s.outlineStyle,outlineWidth:s.outlineWidth,outlineColor:s.outlineColor,visible:r.width>0&&r.height>0&&r.bottom>0&&r.top<innerHeight};});
      const result={route,scheme,width,dom,skip,afterSkip,focus,axe:await scan(page),contrast:await contrast(page),targets:await visibleTargets(page)};
      if(route==='/map/'){
        // Record actual mismatch; this audit never edits the application.
        await page.locator('.chips [data-region="math"]').focus();await page.keyboard.press('Space');
        await page.locator('input[name=view][value=region]').focus();await page.keyboard.press('ArrowRight');
        await page.locator('#q').fill('Grover');
        const state=await page.evaluate(()=>({view:document.querySelector('input[name=view]:checked').value,announced:document.querySelector('#found').textContent.trim(),empty:!document.querySelector('.empty').hidden,visibleTrackItems:[...document.querySelectorAll('.by-line .track li')].filter(x=>x.getClientRects().length).length,hiddenChip:document.querySelector('.chips').getClientRects().length===0}));
        await page.locator('#q').fill('zz-no-stop-fixture-zz');
        const noMatch=await page.evaluate(()=>({announced:document.querySelector('#found').textContent.trim(),empty:!document.querySelector('.empty').hidden,visibleTrackItems:[...document.querySelectorAll('.by-line .track li')].filter(x=>x.getClientRects().length).length}));
        await page.locator('#q').fill('');
        result.lineAxe=await scan(page);result.filter={state,noMatch};
        await page.locator('input[name=view][value=line]').focus();await page.keyboard.press('ArrowLeft');
        await page.locator('.chips [data-region="math"]').focus();await page.keyboard.press('Space');
        const summary=page.locator('.tile:visible details summary').first();
        await summary.focus();await page.keyboard.press('Enter');
        result.details=await summary.evaluate(e=>({open:e.parentElement.open,visible:e.getBoundingClientRect().height>=24,focus:document.activeElement===e}));
        await page.keyboard.press('Enter');
      }
      if(width===320||width===1280){
        await page.evaluate(()=>document.documentElement.style.fontSize='200%');
        result.textResizeOverflow=await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
        await page.evaluate(()=>document.documentElement.style.removeProperty('font-size'));
      }
      result.errors=errors;console.log(JSON.stringify(result));
    }finally{await page.close();}
  }
  // Normal motion: show hero fully, measure changes after five seconds, no source mutation.
  const page=await browser.newPage({viewport:{width:1280,height:900},reducedMotion:'no-preference'});
  await page.goto(url+'/');const tool=page.locator('qce-double-slit');await tool.locator('canvas').scrollIntoViewIfNeeded();
  const started=Date.now(),values=[];for(let i=0;i<8;i++){values.push({ms:Date.now()-started,n:await tool.locator('[data-n]').innerText()});await delay(1000);}
  const controls=await tool.locator('button,input').evaluateAll(es=>es.map(e=>({tag:e.tagName,role:e.getAttribute('role'),label:e.getAttribute('aria-label'),text:e.textContent.trim(),type:e.getAttribute('type')})));
  console.log(JSON.stringify({normalMotion:values,controls}));
  await page.close();
}finally{await browser?.close();if(preview.exitCode===null){const done=once(preview,'exit');preview.kill();await done;}}
