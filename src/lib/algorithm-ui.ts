// DOM and SVG presentation helpers for the individually designed algorithm tools.
// No simulation, sampling, or algorithm-specific decisions are made here.
import type {Lab,Values,Row} from './sims/gate-lab.ts';
export const select = <T extends Element>(root:Element,s:string)=>root.querySelector<T>(s)!;
export function connect(root:HTMLElement,lab:Lab,update:(v:Values)=>void){
 const inputs=[...root.querySelectorAll<HTMLSelectElement>('[data-alg-control]')];
 const run=()=>{const v=Object.fromEntries(inputs.map(e=>[e.dataset.algControl!,e.value]));
  for(const e of inputs){const active=lab.controls.find(c=>c.key===e.dataset.algControl)?.active?.(v)!==false;e.disabled=!active;e.closest('label')!.hidden=!active;}
  update(v);
 };
 for(const e of inputs)e.addEventListener('change',run);run();
}
export function rows(root:Element,entries:Row[]){
 root.replaceChildren(...entries.map(r=>{const d=document.createElement('div'),a=document.createElement('dt'),b=document.createElement('dd');a.textContent=r.label;b.textContent=r.value;d.append(a,b);return d;}));
}
export const fmt=(x:number)=>Math.abs(x)<1e-12?'0':Number(x.toPrecision(5)).toString();
export const svg=(tag:string,attrs:Record<string,string|number>,label?:string)=>{
 const e=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,String(v));if(label!==undefined)e.textContent=label;return e;
};
export function put(svgEl:SVGSVGElement,tag:string,attrs:Record<string,string|number>,label?:string){svgEl.append(svg(tag,attrs,label));}
export const ink='currentColor',signal='var(--signal)',hot='var(--hot)',rule='var(--rule)',paper='var(--paper)';
export function textAt(s:SVGSVGElement,x:number,y:number,label:string,anchor='middle',size=11){put(s,'text',{x,y,'text-anchor':anchor,'font-size':size,fill:ink},label);}
export type Point={x:number;y:number};
export type Curve={points:Point[];color?:string;dash?:boolean};
export function linePlot(s:SVGSVGElement,curves:Curve[],domain:{x0:number;x1:number;y0:number;y1:number},xLabel:string,yLabel:string,marks:Point[]=[]){
 s.setAttribute('viewBox','0 0 340 215');s.replaceChildren();
 const {x0,x1,y0,y1}=domain,left=45,right=328,top=23,bottom=177;
 const x=(v:number)=>left+(v-x0)/(x1-x0||1)*(right-left),y=(v:number)=>bottom-(v-y0)/(y1-y0||1)*(bottom-top);
 for(let i=0;i<=4;i++){const yy=y0+(y1-y0)*i/4;put(s,'line',{x1:left,y1:y(yy),x2:right,y2:y(yy),stroke:rule});textAt(s,left-5,y(yy)+4,fmt(yy),'end',10);}
 for(let i=0;i<=4;i++){const xx=x0+(x1-x0)*i/4;textAt(s,x(xx),bottom+14,fmt(xx),'middle',10);}
 textAt(s,left,14,yLabel,'start');textAt(s,(left+right)/2,208,xLabel);put(s,'path',{d:'M'+left+' '+top+'V'+bottom+'H'+right,stroke:ink,fill:'none'});
 curves.forEach((c,i)=>{const color=c.color??(i?hot:signal),d=c.points.map((p,j)=>(j?'L':'M')+x(p.x)+' '+y(p.y)).join(' ');if(d)put(s,'path',{d,stroke:color,'stroke-width':2.4,'stroke-dasharray':c.dash?'5 4':'none',fill:'none'});if(c.points.length<33)for(const p of c.points)put(s,'circle',{cx:x(p.x),cy:y(p.y),r:2.8,fill:color});});
 for(const p of marks)put(s,'circle',{cx:x(p.x),cy:y(p.y),r:6,fill:paper,stroke:ink,'stroke-width':2});
}
