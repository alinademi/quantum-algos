// Client-side behavior check for custom algorithm labs. This is not a browser or layout test.
import test from 'node:test';
import assert from 'node:assert/strict';
import {stops} from '../curriculum.ts';
import fs from 'node:fs';
import path from 'node:path';
test('custom Algorithm labs render each control combination and respond to buttons', async()=>{
const root=path.resolve('.'),dir=fs.mkdtempSync(path.join(root,'.algorithm-ui-'));
const mapping=Object.fromEntries([...stops.values()].filter(s=>s.region==='algorithms').flatMap(s=>{const mdx=fs.readFileSync('src/content/stops/'+s.id+'.mdx','utf8');const m=mdx.match(/import (\w+) from '..\/..\/components\/tools\/\w+\.astro';/);return m&&m[1]!=='GateLab'?[[s.id,{component:m[1],mode:mdx.includes('mode="'+s.id+'"')}]]:[];})),registered={};
try{
globalThis.customElements={define:(name,type)=>registered[name]=type,get:name=>registered[name]};
class El{
 constructor(tag='div'){this.tag=tag;this.children=[];this.hidden=false;this.dataset={};this.style={};this.listeners={};this.textContent='';this.value='';this.attrs={};}
 querySelector(s){return this.map?.[s]??null}
 querySelectorAll(s){return this.map?.[s]??[]}
 append(...els){this.children.push(...els)}
 replaceChildren(...els){this.children=els}
 setAttribute(k,v){this.attrs[k]=v}
 closest(){return this.parent??=new El('label')}
 addEventListener(e,cb){(this.listeners[e]??=[]).push(cb)}
 fire(e){for(const cb of this.listeners[e]??[])cb({target:this})}
}
globalThis.HTMLElement=El;
globalThis.document={createElement:t=>new El(t),createElementNS:(_,t)=>new El(t)};
let cases=0,clicks=0;let loaded=new Map();
for(const [id,{component,mode}] of Object.entries(mapping)){
 let info=loaded.get(component);
 if(!info){
  const source=fs.readFileSync(path.join(root,'src/components/tools',component+'.astro'),'utf8'),script=source.match(/<script>([\s\S]*?)<\/script>/)[1],name=source.match(/class="tool algorithm-tool"/)?source.match(/<(qce-[a-z-]+) class="tool algorithm-tool"/)[1]:null;
  assert.ok(name,id);
  const file=path.join(dir,component+'-smoke.ts');fs.writeFileSync(file,script.replace(/from '\.\.\/\.\.\/lib\/([^']+)'/g,(_,f)=>`from '${root}/src/lib/${f}'`));await import(file);
  const selectors=[...new Set([...script.matchAll(/(?:select(?:<[^>]+>)?\(this,|querySelector\()'([^']+)'/g)].map(x=>x[1]))];
  info={name,selectors,source};loaded.set(component,info);
 }
 const {lab}=await import(root+'/src/lib/sims/'+id+'.ts');
 const element=new registered[info.name]();if(mode)element.dataset.mode=id;
 element.map=Object.fromEntries(info.selectors.map(s=>[s,new El(s)]));
 const controls=element.map['[data-alg-control]']=lab.controls.map(c=>{const e=new El('select');e.dataset.algControl=c.key;e.value=c.options[0].value;return e});
 const inspect=(node)=>{
  for(const v of Object.values(node.attrs))assert.doesNotMatch(String(v),/NaN|Infinity|undefined/,id+': attribute');
  assert.doesNotMatch(node.textContent??'',/\b(?:NaN|Infinity|undefined)\b/,id+': label');
  for(const child of node.children)inspect(child);
 };
 element.connectedCallback();
 const verify=()=>{
  cases++;assert.ok(element.map['.algorithm-status']?.textContent?.length>2,id+': missing readout');
  for(const [key,n] of Object.entries(element.map)){if(Array.isArray(n))continue;
   if(n.listeners.click){n.fire('click');clicks++}
   inspect(n);
   if(key==='svg'||key.startsWith('[data-')&&info.source.includes('<svg')&&n.attrs.viewBox){assert.ok(n.children.length,id+': empty drawing');}
  }
 };
 const combos=(i=0)=>{
  if(i===controls.length){controls[0].fire('change');verify();return}
  for(const o of lab.controls[i].options){controls[i].value=o.value;combos(i+1)}
 };
 combos();

}
assert.ok(Object.keys(mapping).length>=51);
assert.ok(cases>=1834);
assert.ok(clicks>=313);
}finally{fs.rmSync(dir,{recursive:true,force:true});}
});
