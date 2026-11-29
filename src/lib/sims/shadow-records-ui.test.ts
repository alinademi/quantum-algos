import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';

// Exercise the handler in the actual Astro component, without a real browser.
// Only DOM operations used by this tool are emulated; the lab and UI helpers
// are imported unchanged.
test('shadow records survive a Pauli change but not a change of prepared state',async()=>{
 class Element{
  children:Element[]=[];textContent='';dataset:Record<string,string>={};value='';
  hidden=false;disabled=false;nodes:Record<string,Element|Element[]>={};
  parent=new WeakMap<Element,Element>();callbacks:Record<string,()=>void>={};
  querySelector(s:string){return this.nodes[s];}
  querySelectorAll(s:string){return this.nodes[s];}
  append(...nodes:Element[]){this.children.push(...nodes);}
  replaceChildren(...nodes:Element[]){this.children=nodes;}
  closest(){if(!this.parent.has(this))this.parent.set(this,new Element());return this.parent.get(this);}
  addEventListener(event:string,handler:()=>void){this.callbacks[event]=handler;}
  fire(event:string){this.callbacks[event]();}
 }
 let registered:any;
 const component=new URL('../../components/tools/ShadowRecords.astro',import.meta.url);
 const source=readFileSync(component,'utf8').match(/<script>([\s\S]*?)<\/script>/)![1]
  .replace(/from '([^']+)'/g,(_,path)=>'from '+JSON.stringify(new URL(path,component).href));
 const original={HTMLElement:globalThis.HTMLElement,document:globalThis.document,customElements:globalThis.customElements};
 Object.assign(globalThis,{HTMLElement:Element,document:{createElement:()=>new Element()},customElements:{get:()=>undefined,define:(_:string,ctor:any)=>registered=ctor}});
 const random=Math.random;
 try{
  // Every record is the first outcome (X+); for |+⟩, switching to Z gives
  // zero contributions using the very same records, not a new sample.
  Math.random=()=>0;
  await import('data:text/javascript;base64,'+Buffer.from(stripTypeScriptTypes(source)).toString('base64'));
  const host=new registered();
  const state=new Element(),pauli=new Element();state.dataset.algControl='state';state.value='+';pauli.dataset.algControl='P';pauli.value='X';
  for(const s of ['tbody','dl','.algorithm-status','[data-add]','[data-reset]'])host.nodes[s]=new Element();
  host.nodes['[data-alg-control]']=[state,pauli];host.connectedCallback();
  host.nodes['[data-add]'].fire('click');
  const status=()=>host.nodes['.algorithm-status'].textContent;
  const counts=()=>host.nodes.tbody.children.map((tr:Element)=>tr.children[3].textContent);
  assert.match(status(),/Records 100; observed estimator average 3/);assert.deepEqual(counts(),['100','0','0','0','0','0']);
  pauli.value='Z';pauli.fire('change');
  assert.match(status(),/Records 100; observed estimator average 0/);assert.deepEqual(counts(),['100','0','0','0','0','0']);
  pauli.value='X';pauli.fire('change');assert.match(status(),/Records 100; observed estimator average 3/);
  state.value='0';state.fire('change');assert.match(status(),/No records yet/);assert.deepEqual(counts(),Array(6).fill('0'));
  host.nodes['[data-add]'].fire('click');host.nodes['[data-reset]'].fire('click');assert.match(status(),/No records yet/);
 }finally{Object.assign(globalThis,original);Math.random=random;}
});
