import test from 'node:test';
import assert from 'node:assert/strict';
import {lab as triangles,guess as tg} from './triangle-finding.ts';
import {lab as graphs,guess as gg} from './graph-queries.ts';
import {lab as nand,guess as ng,treeTransmission} from './nand-tree.ts';
import {lab as sim,guess as sg} from './simulation.ts';
import {abs2} from '../quantum.ts';
import type {Step} from './gate-lab.ts';
const row=(s:Step,k:string)=>s.rows!.find(x=>x.label===k)!.value;
const value=(s:Step,k:string)=>Number(row(s,k));
const close=(a:number,b:number,t=5e-6)=>assert.ok(Math.abs(a-b)<=t*Math.max(1,Math.abs(b)),a+' vs '+b);
// Integer phase-flip/diffusion matrix, normalized only after all rounds.
function grover(m:number,n:number,j:number){
 let x=Array<bigint>(n).fill(1n),den=BigInt(n);
 for(let k=0;k<j;k++){x=x.map((a,i)=>i<m?-a:a);const sum=x.reduce((a,b)=>a+b);x=x.map(a=>2n*sum-BigInt(n)*a);den*=BigInt(n*n);}
 return Number(x.slice(0,m).reduce((a,b)=>a+b*b,0n))/Number(den);
}
test('triangle cartesian menu: independent integer orbits, edge counts and identities',()=>{
 for(const g of ['Complete','Cycle','Path','Cycle plus chord'])for(const rounds of [0,1,2,3,4])for(const n of [10,100,1000,10000]){
  const s=triangles.run({graph:g,rounds:String(rounds),scaleN:String(n)})[0];
  const edges=(i:number,j:number)=>g==='Complete'||j-i===1||((g==='Cycle'||g==='Cycle plus chord')&&i===0&&j===4)||(g==='Cycle plus chord'&&i===0&&j===2);
  const hits:string[]=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)for(let k=j+1;k<5;k++)if(edges(i,j)&&edges(i,k)&&edges(j,k))hits.push([i,j,k].join(','));
  assert.equal(row(s,'Triangles'),hits.join('; ')||'none');assert.equal(value(s,'Triples'),10);close(value(s,'Marked fraction'),hits.length/10);
  const p=value(s,'Ideal Grover success'),expected=grover(hits.length,10,rounds);close(p,expected);
  if(expected===0||expected===1)assert.equal(p,expected);
  assert.equal(value(s,'Toy edge reads without caching'),30);assert.equal(value(s,'Toy oracle reads with caching'),10);
  assert.equal(value(s,'Scaling example vertices'),n);
 }
 assert.equal(tg.choices[tg.answer],'10');
 assert.throws(()=>triangles.run({graph:'unknown',rounds:'1',scaleN:'100'}));
});
test('all breadth-first menus: independently counted queries, forest connectivity and exact Grover support',()=>{
 for(const n of [4,6,8])for(const g of ['Path','Complete','Cycle','Two components'])for(const j of [0,1,2,3]){
  const s=graphs.run({n:String(n),graph:g,rounds:String(j)})[0],c=g==='Two components'?2:1;
  const adjacency=(x:number,y:number)=>x!==y&&(g==='Complete'||(Math.abs(x-y)===1&&!(g==='Two components'&&Math.min(x,y)===n/2-1))||(g==='Cycle'&&Math.abs(x-y)===n-1));
  const seen=Array(n).fill(false),forest:string[]=[],roots:number[]=[];let checks=0;
  for(let i=0;i<n;i++)if(!seen[i]){roots.push(i);seen[i]=true;let layer=[i];while(layer.length){const next:number[]=[];for(const x of layer)for(let y=0;y<n;y++)if(!seen[y]){checks++;if(adjacency(x,y)){seen[y]=true;forest.push(x+'–'+y);next.push(y);}}layer=next;}}
  assert.equal(value(s,'Connected components'),c);assert.equal(value(s,'Classical adjacency queries'),checks);assert.equal(row(s,'Forest edges'),forest.join(', '));assert.equal(row(s,'Forest roots'),roots.join(', '));assert.equal(forest.length,n-c);
  const m=Array.from({length:n-1},(_,i)=>i+1).filter(y=>adjacency(0,y));assert.equal(row(s,'Marked neighbors'),m.join(', '));close(value(s,'Neighbor marked fraction'),m.length/(n-1));
  const p=value(s,'Ideal Grover neighbor success'),expected=grover(m.length,n-1,j);close(p,expected);if(expected===0||expected===1)assert.equal(p,expected);
 }
 assert.equal(gg.choices[gg.answer],'No');
 assert.throws(()=>graphs.run({n:'3',graph:'Path',rounds:'1'}));
});
test('NAND finite menu: independent full resolvent solve, truth values and finite energy endpoints',()=>{
 const root=(a:number[]):number=>a.length===1?a[0]:Number(!(root(a.slice(0,a.length/2))&&root(a.slice(a.length/2))));
 for(const d of [2,3,4,5])for(const pattern of ['Alternating','All zero','All one','First half one'])for(const energy of [.005,.01,.03,.05]){
  const bits=Array.from({length:2**d},(_,i)=>pattern==='Alternating'?i%2:pattern==='All zero'?0:pattern==='All one'?1:+(i<2**(d-1)));
  const out=nand.run({d:String(d),pattern,energy:String(energy)}),s=out.at(-1)!;
  assert.equal(value(s,'Parent bits'),root(bits));assert.equal(treeTransmission(bits,0),root(bits));
  const m=2*bits.length-1,L=m+bits.filter(Boolean).length;
  const H=Array.from({length:L},(_,i)=>Array.from({length:L+1},(_,j)=>j===L?+(i===0):i===j?energy:0));
  const edge=(i:number,j:number)=>{H[i][j]=H[j][i]=-1;};
  for(let i=1;i<m;i++)edge(i,Math.floor((i-1)/2));let j=m;bits.forEach((b,i)=>{if(b)edge(bits.length-1+i,j++);});
  for(let i=0;i<L;i++){
   let p=i;for(let k=i+1;k<L;k++)if(Math.abs(H[k][i])>Math.abs(H[p][i]))p=k;[H[p],H[i]]=[H[i],H[p]];
   const diag=H[i][i];assert.ok(Math.abs(diag)>1e-12);for(let k=i;k<=L;k++)H[i][k]/=diag;
   for(let r=0;r<L;r++)if(r!==i){const z=H[r][i];for(let k=i;k<=L;k++)H[r][k]-=z*H[i][k];}
  }
  const r=H[0][L],p=1/(1+r*r/(4-energy*energy));close(treeTransmission(bits,energy),p,1e-10);close(value(s,'Ideal line transmission probability'),p);close(value(s,'Ideal reflection probability'),1-p);
 }
 assert.equal(ng.choices[ng.answer],'1');
 assert.throws(()=>treeTransmission([],0));assert.throws(()=>treeTransmission([0,2],.01));assert.throws(()=>treeTransmission([0,1],2));assert.throws(()=>nand.run({d:'2',pattern:'fake',energy:'0.01'}));
});
test('simulation all menu energies: independent time-series evolution and zero transfer boundaries',()=>{
 for(const a of [0,.5,1,2])for(const b of [0,.5,1,2])for(const t of [0,.5,1,2,3]){
  // Multiply vector by real matrix each term, with (-i dt)^j/j!, using short steps.
  let x=[1,0],y=[0,0];const dt=t/32;
  for(let k=0;k<32;k++){
   let u=[...x],v=[...y];
   for(let j=1;j<=16;j++){
    const X=[dt*(b*v[0]+a*v[1])/j,dt*(a*v[0]-b*v[1])/j],Y=[-dt*(b*u[0]+a*u[1])/j,-dt*(a*u[0]-b*u[1])/j];u=X;v=Y;x=x.map((r,i)=>r+u[i]);y=y.map((r,i)=>r+v[i]);
   }
  }
  const s=sim.run({a:String(a),b:String(b),t:String(t)}).at(-1)!;
  s.state!.forEach((z,i)=>{close(z.re,x[i],1e-12);close(z.im,y[i],1e-12);});close(s.state!.reduce((q,z)=>q+abs2(z),0),1,1e-12);
  close(value(s,'Transition probability'),x[1]**2+y[1]**2);if(a===0||t===0)assert.equal(abs2(s.state![1]),0);
 }
 assert.equal(sg.choices[sg.answer],'No');assert.throws(()=>sim.run({a:'Infinity',b:'1',t:'1'}));
});
