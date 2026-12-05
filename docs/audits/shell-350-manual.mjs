// Targeted visual/focus/zoom evidence after the shell build. Screenshots are optional.
import assert from 'node:assert/strict';
import { createServer } from 'node:net';
import { once } from 'node:events';
import { spawn } from 'node:child_process';
import { resolve } from 'node:path';
import { mkdir } from 'node:fs/promises';
import { setTimeout as delay } from 'node:timers/promises';
import { chromium } from 'playwright';
const probe=createServer().listen(0,'127.0.0.1');await once(probe,'listening');const {port}=probe.address();await new Promise((a,b)=>probe.close(e=>e?b(e):a()));
const url=`http://127.0.0.1:${port}`;
const preview=spawn(process.execPath,[resolve('node_modules/astro/bin/astro.mjs'),'preview','--ignore-lock','--host','127.0.0.1','--port',String(port)],{stdio:'ignore'});
let browser;
try{
  for(let i=0;i<100;i++){if(await fetch(url).then(r=>r.ok,()=>false))break;assert(i<99&&preview.exitCode===null);await delay(100);}
  browser=await chromium.launch(process.env.QCE_BROWSER_EXECUTABLE?{executablePath:process.env.QCE_BROWSER_EXECUTABLE}:{});
  const dir=process.env.QCE_SHELL_SCREENSHOTS;if(dir)await mkdir(dir,{recursive:true});
  for(const scheme of ['light','dark'])for(const width of [320,390,768,1280]){
    const page=await browser.newPage({viewport:{width,height:900},colorScheme:scheme,reducedMotion:'reduce'});
    await page.goto(url+'/map/');await page.evaluate(()=>document.fonts.ready);
    const boundary=await page.evaluate(()=>{
      const ctx=document.createElement('canvas').getContext('2d',{willReadFrequently:true});
      const rgb=css=>{ctx.clearRect(0,0,1,1);ctx.fillStyle=css;ctx.fillRect(0,0,1,1);return [...ctx.getImageData(0,0,1,1).data].slice(0,3);};
      const lum=c=>c.map(v=>v/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((v,x,i)=>v+x*[.2126,.7152,.0722][i],0);
      const ratio=(a,b)=>(Math.max(lum(a),lum(b))+.05)/(Math.min(lum(a),lum(b))+.05);
      const plate=rgb(getComputedStyle(document.querySelector('.finder')).backgroundColor);
      return ['#q','#line-pick','.chips button','.view div'].map(selector=>{const e=document.querySelector(selector),s=getComputedStyle(e),fill=rgb(s.backgroundColor),border=rgb(s.borderTopColor);return {selector,border:s.borderTopColor,borderWidth:s.borderTopWidth,fill:s.backgroundColor,adjacentPlate:plate,borderPlate:+ratio(border,plate).toFixed(2),borderFill:+ratio(border,fill).toFixed(2),fillPlate:+ratio(fill,plate).toFixed(2)};});
    });
    const nav=[];
    for(let i=0;i<6;i++){await page.keyboard.press('Tab');nav.push(await page.evaluate(()=>{const e=document.activeElement,s=getComputedStyle(e),r=e.getBoundingClientRect();return {name:(e.innerText||e.getAttribute('aria-label')||'').trim().slice(0,50),href:e.getAttribute('href'),outline:s.outlineStyle,outlineWidth:s.outlineWidth,visible:r.x>=0&&r.right<=innerWidth&&r.y>=0&&r.bottom<=innerHeight};}));}
    if(dir&&width===320){await page.locator('#q').scrollIntoViewIfNeeded();await page.screenshot({path:`${dir}/map-${scheme}-default.png`});await page.locator('#q').focus();await page.screenshot({path:`${dir}/map-${scheme}-focus.png`});}
    const zoom=[];
    if(width===320||width===1280)for(const route of ['/','/map/','/words/','/blog/','/blog/why-learn-quantum-now/']){
      await page.goto(url+route);await page.evaluate(()=>document.fonts.ready);
      const r=await page.evaluate(()=>{document.documentElement.style.fontSize='200%';const bad=[...document.querySelectorAll('body *')].filter(e=>e.getClientRects().length&&e.getBoundingClientRect().right>innerWidth+1&&!e.closest('svg')).map(e=>({tag:e.tagName,cls:e.className.toString().slice(0,60),text:e.textContent.trim().slice(0,50),right:+e.getBoundingClientRect().right.toFixed(1)})).sort((a,b)=>b.right-a.right);return {overflow:document.documentElement.scrollWidth-innerWidth,offenders:bad.slice(0,4)};});zoom.push({route,...r});
      if(dir&&width===320&&route==='/'){await page.screenshot({path:`${dir}/home-${scheme}-text200.png`});}
    }
    await page.goto(url+'/words/');const jump=page.locator('.jump a').first();await jump.focus();await page.keyboard.press('Enter');const glossary=await page.evaluate(()=>({hash:location.hash,target:!!document.getElementById(location.hash.slice(1)),heading:document.getElementById(location.hash.slice(1))?.querySelector('h2')?.textContent}));
    await page.goto(url+'/blog/');const article=page.locator('main a[href^="/blog/"]').first();await article.focus();await page.keyboard.press('Enter');await page.waitForURL('**/blog/why-learn-quantum-now/**');const blog=await page.locator('main h1').innerText();
    console.log(JSON.stringify({scheme,width,boundary,nav,zoom,glossary,blog}));
    await page.close();
  }
}finally{await browser?.close();if(preview.exitCode===null){const done=once(preview,'exit');preview.kill();await done;}}
