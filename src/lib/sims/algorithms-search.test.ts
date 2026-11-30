import test from 'node:test';
import assert from 'node:assert/strict';
import {checkLabs,close,value} from './gate-lab-checks.ts';
import {range} from './algorithm-fourier.ts';
import {searchSteps,groverChance,estimateOdds} from './algorithm-search.ts';
import {graph,evolve,vertex} from './algorithm-walks.ts';
import {edgeWalk} from './szegedy-walk.ts';
import {norm2,probs,inner,abs2,c} from '../quantum.ts';
const {last}=await checkLabs(['grover','amplitude-amplification','quantum-counting','amplitude-estimation','minimum-finding','collision-finding','backtracking','quantum-walks','ctqw','spatial-search','glued-trees','szegedy-walk','element-distinctness','triangle-finding','nand-tree','graph-queries']);
test('Grover reflection dynamics agree with the independent rotation formula for all marked counts',()=>{
 for(const n of [4,8,16])for(let m=0;m<=n;m++)for(let j=0;j<=5;j++){
  const s=searchSteps(n,range(m),j).at(-1)!.state!,p=probs(s).slice(0,m).reduce((a,b)=>a+b,0);close(p,groverChance(m/n,j));
 }
 for(const p of [0,.1,.25,.5,1])close(estimateOdds(p,32).reduce((a,b)=>a+b,0),1);
});
test('two-node continuous walk and complete-graph marked search match analytic solutions',()=>{
 for(const t of [0,.1,.5,1,2,5]){const p=probs(evolve(graph(2,'Path'),vertex(2,0),t));close(p[0],Math.cos(t)**2);close(p[1],Math.sin(t)**2);}
 for(const n of [4,8,12])for(const t of ['0','1','2','4']){const p=last('spatial-search',{graph:'Complete',n:String(n),gamma:'1',time:t}).distribution!.p[0];close(p,1/n+(1-1/n)*Math.sin(+t/Math.sqrt(n))**2);}
});
test('Szegedy walk preserves norm and inner products; Johnson marks contain the duplicate pair',()=>{
 for(const p of [0,.25,.5,.75,1]){const {a,step}=edgeWalk(p);for(const x of a)close(norm2(step(x)),1);close(abs2(inner(step(a[0]),step(a[1]))),0);}
 for(const r of [2,3,4,5,6])close(value(last('element-distinctness',{r:String(r),pattern:'One pair'}),'Marked fraction'),r*(r-1)/(8*7),1e-6);
 assert.equal(value(last('graph-queries',{graph:'Two components'}),'Connected components'),2);
});
test('amplitude-estimation lab agrees with explicit controlled Grover powers and satisfies BHMT error bound',()=>{
 for(const p of [0,.1,.25,.5,.8,1])for(const t of [3,4,5,6]){
  const M=2**t,theta=Math.asin(Math.sqrt(p)),result=last('amplitude-estimation',{p:String(p),t:String(t)}).distribution!.p;
  // Prepare A=RY(2θ) on |0>, explicitly apply the real Q rotation to
  // each phase branch, and evaluate the inverse Fourier sum independently.
  const qcos=Math.cos(2*theta),qsin=Math.sin(2*theta),targets:number[][]=[];
  let a=Math.cos(theta),b=Math.sin(theta);
  for(let k=0;k<M;k++){targets.push([a,b]);[a,b]=[qcos*a-qsin*b,qsin*a+qcos*b];}
  for(let y=0;y<M;y++){
   let expected=0;
   for(let j=0;j<2;j++){
    let re=0,im=0;
    for(let k=0;k<M;k++){const angle=-2*Math.PI*k*y/M;re+=targets[k][j]*Math.cos(angle)/M;im+=targets[k][j]*Math.sin(angle)/M;}
    expected+=re*re+im*im;
   }
   close(result[y],expected,1e-10);
  }
  const bound=2*Math.PI*Math.sqrt(p*(1-p))/M+Math.PI**2/M**2;
  const good=result.reduce((s,q,y)=>s+(Math.abs(Math.sin(Math.PI*y/M)**2-p)<=bound+1e-12?q:0),0);
  if(good<8/Math.PI**2-1e-10)throw Error('BHMT guarantee violated');
 }
});
test('amplification and counting agree with exact two-sector and phase-grid limits',()=>{
 for(const p of [0,.01,.1,.25,.5,1])for(const rounds of [0,1,2,3,4,5,8])
  close(probs(last('amplitude-amplification',{p:String(p),rounds:String(rounds)}).state!)[1],Math.sin((2*rounds+1)*Math.asin(Math.sqrt(p)))**2);
 for(const M of [0,4,16])for(const t of [3,4,5]){
  const p=last('quantum-counting',{M:String(M),t:String(t)}).distribution!.p,K=2**t;
  if(M===0||M===16)close(p[M===0?0:K/2],1);
  else {const phase=Math.asin(Math.sqrt(M/16))/Math.PI;const d=(phi:number,y:number)=>{const x=phi-y/K;return Math.abs(Math.sin(Math.PI*x))<1e-12?1:(Math.sin(Math.PI*K*x)/(K*Math.sin(Math.PI*x)))**2;};p.forEach((q,y)=>close(q,(d(phase,y)+d(1-phase,y))/2));}
 }
});
test('minimum and collision predicates mark exactly the intended indices',()=>{
 const vals=[9,4,6,1,8,3,1,7];
 for(let i=0;i<8;i++)for(const j of [0,1,2,3,4]){
  const m=vals.filter(x=>x<vals[i]).length,s=probs(last('minimum-finding',{i:String(i),j:String(j)}).state!);
  close(s.reduce((sum,p,k)=>sum+(vals[k]<vals[i]?p:0),0),Math.sin((2*j+1)*Math.asin(Math.sqrt(m/8)))**2);
 }
 for(const k of [1,2,4,8])for(const j of [0,1,2,3,4]){
  const s=probs(last('collision-finding',{k:String(k),j:String(j)}).state!);
  close(s.reduce((sum,p,i)=>sum+((i%2===1&&i<2*k)?p:0),0),Math.sin((2*j+1)*Math.asin(Math.sqrt(k/16)))**2);
 }
});
test('backtracking exact tree count and classical graph/formula benchmarks',()=>{
 const choose=(n:number,k:number)=>{let x=1;for(let i=0;i<k;i++)x=x*(n-i)/(i+1);return x;};
 for(const depth of [4,6,8,10])for(const max of [1,2,3,4]){
  const count=(d:number)=>Array.from({length:Math.min(d,max)+1},(_,i)=>choose(d,i)).reduce((a,b)=>a+b,0);
  const s=last('backtracking',{depth:String(depth),max:String(max)});close(value(s,'Full valid leaves'),count(depth));close(value(s,'Visited vertices T'),1+2*Array.from({length:depth},(_,i)=>count(i)).reduce((a,b)=>a+b,0));
 }
 for(const [graph,m] of [['Complete',10],['Cycle',0],['Path',0],['Cycle plus chord',1]] as const)for(const j of [0,1,2,3,4]){
  const s=last('triangle-finding',{graph,rounds:String(j)});close(value(s,'Marked fraction'),m/10);close(value(s,'Ideal Grover success'),Math.sin((2*j+1)*Math.asin(Math.sqrt(m/10)))**2,1e-6);
 }
 for(const d of [2,3,4,5])for(const pattern of ['All zero','All one','Alternating','First half one']){
  const s=last('nand-tree',{d:String(d),pattern});const rec=(a:number[]):number=>a.length===1?a[0]:+(rec(a.slice(0,a.length/2))===0||rec(a.slice(a.length/2))===0);
  const a=Array.from({length:2**d},(_,i)=>pattern==='All zero'?0:pattern==='All one'?1:pattern==='Alternating'?i%2:+(i<2**(d-1)));close(value(s,'Parent bits'),rec(a));
 }
});
test('coined walk initial and one-step odds and welded column dimensions',()=>{
 const p=last('quantum-walks',{steps:'1',coin:'+'}).distribution!.p;close(p[7],1);close(p[9],0);
 for(const d of [2,3,4,5]){const s=last('glued-trees',{d:String(d),time:'0'});close(s.distribution!.p[0],1);close(value(s,'Total vertices'),2*(2**(d+1)-1));}
});

test('full randomly welded binary trees agree with reduced column evolution away from time zero',()=>{
 // Two complete binary trees, independent vertex labels and a shuffled alternating leaf cycle.
 // Use sparse real/imaginary RK4 directly on the full graph, not the column Hamiltonian or evolve().
 for(const depth of [2,3,4]){
  const m=2**(depth+1)-1,n=2*m,leaf=2**depth-1,adj=Array.from({length:n},()=>[] as number[]);
  const edge=(i:number,j:number)=>{adj[i].push(j);adj[j].push(i);};
  for(const off of [0,m])for(let i=1;i<m;i++)edge(off+i,off+Math.floor((i-1)/2));
  let seed=depth+39;
  const shuffled=(off:number)=>{const a=Array.from({length:2**depth},(_,i)=>off+leaf+i);for(let i=a.length-1;i>0;i--){seed=(Math.imul(seed,1664525)+1013904223)>>>0;const j=seed%(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;};
  const left=shuffled(0),right=shuffled(m);left.forEach((x,i)=>{edge(x,right[i]);edge(right[i],left[(i+1)%left.length]);});
  const deriv=(s:number[])=>Array.from({length:2*n},(_,i)=>i<n?adj[i].reduce((v,j)=>v+s[j+n],0):-adj[i-n].reduce((v,j)=>v+s[j],0));
  const shift=(s:number[],k:number[],a:number)=>s.map((x,i)=>x+a*k[i]);
  const dt=1/400;let s=Array(2*n).fill(0) as number[];s[0]=1;
  for(let k=1;k<=6*400;k++){
   const a=deriv(s),b=deriv(shift(s,a,dt/2)),c=deriv(shift(s,b,dt/2)),d=deriv(shift(s,c,dt));
   s=s.map((x,i)=>x+dt*(a[i]+2*b[i]+2*c[i]+d[i])/6);
   if(k%400!==0||![1,2,3,4,6].includes(k/400))continue;
   const expected=Array(2*depth+2).fill(0) as number[];
   for(let i=0;i<n;i++){const l=Math.floor(Math.log2(i%m+1)),column=i<m?l:2*depth+1-l;expected[column]+=s[i]**2+s[i+n]**2;}
   const actual=last('glued-trees',{d:String(depth),time:String(k/400)}).distribution!.p;
   actual.forEach((p,i)=>close(p,expected[i],1e-7));
  }
 }
});

test('two-vertex Szegedy walk combines coincident cycle neighbors and remains unitary',()=>{
 for(const p of [0,.25,.5,.75,1]){
  const {a,b,step}=edgeWalk(p,2);
  close(abs2(a[0][0]),p);close(abs2(a[0][1]),1-p);
  close(abs2(a[1][2]),1-p);close(abs2(a[1][3]),p);
  for(const v of [...a,...b])close(norm2(v),1);
  const columns=range(4).map(i=>step(range(4).map(j=>c(+(i===j)))));
  for(let i=0;i<4;i++)for(let j=0;j<4;j++){
   const z=inner(columns[i],columns[j]);close(z.re,+(i===j));close(z.im,0);
  }
 }
 for(const p of [-.1,1.1,NaN,Infinity])assert.throws(()=>edgeWalk(p),RangeError);
 for(const n of [0,1,2.5,NaN,Infinity])assert.throws(()=>edgeWalk(.25,n),RangeError);
});
