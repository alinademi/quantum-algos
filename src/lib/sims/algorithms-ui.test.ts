// Client-side behavior check for custom algorithm labs. This is not a browser or layout test.
import test from 'node:test';
import assert from 'node:assert/strict';
import {stops} from '../curriculum.ts';
import fs from 'node:fs';
import path from 'node:path';
import type {Lab} from './gate-lab.ts';
test('custom Algorithm labs render each control combination and respond to buttons', async()=>{
const root=path.resolve('.'),dir=fs.mkdtempSync(path.join(root,'.algorithm-ui-'));
const mapping: Record<string,{component:string;mode:boolean}>=Object.fromEntries([...stops.values()].filter(s=>s.region==='algorithms').flatMap(s=>{const mdx=fs.readFileSync('src/content/stops/'+s.id+'.mdx','utf8');const m=mdx.match(/import (\w+) from '..\/..\/components\/tools\/\w+\.astro';/);return m&&m[1]!=='GateLab'?[[s.id,{component:m[1],mode:mdx.includes('mode="'+s.id+'"')}]]:[];}));
try{
class El {
 tag: string;
 children: El[]=[];
 hidden=false;
 disabled=false;
 dataset: Record<string,string>={};
 style: Record<string,string>={};
 listeners: Record<string, ((e:{target:El})=>void)[]>={};
 textContent='';
 value='';
 attrs: Record<string,string>={};
 map: Record<string, El | El[]>={};
 parent?: El;
 constructor(tag='div'){this.tag=tag;}
 querySelector(s:string){const el=this.map[s];return Array.isArray(el)?el[0]??null:el??null;}
 querySelectorAll(s:string){const el=this.map[s];return Array.isArray(el)?el:el?[el]:[];}
 append(...els:El[]){this.children.push(...els);}
 replaceChildren(...els:El[]){this.children=els;}
 setAttribute(k:string,v:string){this.attrs[k]=v;}
 closest(){return this.parent??=new El('label');}
 addEventListener(e:string,cb:(e:{target:El})=>void){(this.listeners[e]??=[]).push(cb);}
 fire(e:string){for(const cb of this.listeners[e]??[])cb({target:this});}
}
const registered: Record<string, new () => El & { connectedCallback(): void }> = {};
// Install a deliberately small fake DOM for client scripts, not real DOM implementations.
// Define globals dynamically so the test double's own interface stays checked independently.
Object.defineProperty(globalThis,'customElements',{configurable:true,writable:true,value:{
 define:(name:string,type:new()=>El & {connectedCallback():void})=>registered[name]=type,
 get:(name:string)=>registered[name],
}});
Object.defineProperty(globalThis,'HTMLElement',{configurable:true,writable:true,value:El});
Object.defineProperty(globalThis,'document',{configurable:true,writable:true,value:{
 createElement:(t:string)=>new El(t),createElementNS:(_:string,t:string)=>new El(t),
}});
let cases=0,clicks=0;
const loaded=new Map<string,{name:string;selectors:string[];source:string}>();
for(const [id,{component,mode}] of Object.entries(mapping)){
 let info=loaded.get(component);
 if(!info){
  const source=fs.readFileSync(path.join(root,'src/components/tools',component+'.astro'),'utf8');
  const script=source.match(/<script>([\s\S]*?)<\/script>/)?.[1];
  const name=source.match(/<(qce-[a-z-]+) class="tool algorithm-tool"/)?.[1];
  assert.ok(script,id);assert.ok(name,id);
  const file=path.join(dir,component+'-smoke.ts');fs.writeFileSync(file,script.replace(/from '\.\.\/\.\.\/lib\/([^']+)'/g,(_,f)=>`from '${root}/src/lib/${f}'`));await import(file);
  const selectors=[...new Set([...script.matchAll(/(?:select(?:<[^>]+>)?\(this,|querySelector\()'([^']+)'/g)].map(x=>x[1]))];
  info={name,selectors,source};loaded.set(component,info);
 }
 const {lab}: {lab: Lab}=await import(root+'/src/lib/sims/'+id+'.ts');
 const element=new registered[info.name]();if(mode)element.dataset.mode=id;
 element.map=Object.fromEntries(info.selectors.map(s=>[s,new El(s)]));
 const controls=element.map['[data-alg-control]']=lab.controls.map(c=>{const e=new El('select');e.dataset.algControl=c.key;e.value=c.options[0].value;return e});
 const inspect=(node:El)=>{
  for(const v of Object.values(node.attrs))assert.doesNotMatch(String(v),/NaN|Infinity|undefined/,id+': attribute');
  assert.doesNotMatch(node.textContent??'',/\b(?:NaN|Infinity|undefined)\b/,id+': label');
  for(const child of node.children)inspect(child);
 };
 element.connectedCallback();
 const verify=()=>{
  cases++;const status=element.querySelector('.algorithm-status');
  assert.ok(status&&status.textContent.length>2,id+': missing readout');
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
