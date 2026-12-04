import test from 'node:test';
import assert from 'node:assert/strict';
import {lab as spatial,guess as spatialGuess} from './spatial-search.ts';
import {lab as welded,guess as weldedGuess} from './glued-trees.ts';
import {lab as szegedy,edgeWalk,guess as szegedyGuess} from './szegedy-walk.ts';
import {lab as ed,subsetData,guess as edGuess} from './element-distinctness.ts';
import {c,inner,abs2,norm2} from '../quantum.ts';
import {close,value} from './gate-lab-checks.ts';

// Independent full-graph fourth-order Runge-Kutta, not simulator Taylor or shell/column basis.
type Edge=[number,number];
function trajectory(adj:Edge[][],initial:number[],times:number[]){
 const n=adj.length, state=new Float64Array(2*n);state.set(initial);
 const stages=Array.from({length:4},()=>new Float64Array(2*n)),buffer=new Float64Array(2*n);
 const derive=(invec:Float64Array,out:Float64Array)=>{for(let i=0;i<n;i++){let re=0,im=0;for(const [j,w] of adj[i]){re+=w*invec[j+n];im-=w*invec[j];}out[i]=re;out[i+n]=im;}};
 const shift=(k:Float64Array,dt:number)=>{for(let i=0;i<2*n;i++)buffer[i]=state[i]+dt*k[i];};
 const out=new Map<number,number[]>();let t=0;
 for(const target of [...new Set(times)].sort((a,b)=>a-b)){
  const count=Math.ceil((target-t)/.004),dt=count?(target-t)/count:0;
  for(let i=0;i<count;i++){derive(state,stages[0]);shift(stages[0],dt/2);derive(buffer,stages[1]);shift(stages[1],dt/2);derive(buffer,stages[2]);shift(stages[2],dt);derive(buffer,stages[3]);for(let j=0;j<2*n;j++)state[j]+=dt*(stages[0][j]+2*stages[1][j]+2*stages[2][j]+stages[3][j])/6;}
  t=target;out.set(t,Array.from({length:n},(_,i)=>state[i]**2+state[i+n]**2));
 }
 return out;
}
const popcount=(x:number)=>{let n=0;for(;x>0;x=x>>>1)n+=x&1;return n;};
test('all 216 spatial menu choices vs independent full graph RK4',()=>{
 for(const graph of ['Complete','Cycle','Hypercube'])for(const n of graph==='Hypercube'?[8,16,32]:[4,8,12])for(const m of [.5,1,2]){
  const ref=graph==='Complete'?Math.PI*Math.sqrt(n)/2:graph==='Cycle'?25.5:2*Math.sqrt(n);
  const rate=graph==='Complete'?1/n:graph==='Cycle'?1:Array.from({length:n-1},(_,i)=>1/(2*popcount(i+1))).reduce((a,b)=>a+b,0)/n;
  const gamma=m*rate,adj=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>j).flatMap(j=>i===j?(i===0?[[j,-1] as Edge]:[]):(graph==='Complete'||(graph==='Cycle'&&(Math.abs(i-j)===1||Math.abs(i-j)===n-1))||(graph==='Hypercube'&&popcount(i^j)===1))?[[j,-gamma] as Edge]:[]));
  const times=['Reference time','0','1','2','4','8','12','25.5'];
  const expected=trajectory(adj,Array(n).fill(1/Math.sqrt(n)),times.map(t=>t==='Reference time'?ref:+t));
  for(const time of times){const d=spatial.run({graph,n:String(n),cubeN:String(n),gamma:String(m),time})[0],p=d.distribution!.p,want=expected.get(time==='Reference time'?ref:+time)!;p.forEach((x,i)=>close(x,want[i],2e-6));close(p.reduce((a,b)=>a+b,0),1,1e-10);if(graph==='Complete'&&m===1&&time==='Reference time')assert.deepEqual(p,Array.from({length:n},(_,i)=>+(i===0)));}
 }
 assert.equal(spatialGuess.answer,2);
});
test('all 28 welded settings vs full alternating cycle and shuffled tree graph',()=>{
 for(const depth of [2,3,4,5]){
  const m=2**(depth+1)-1,n=2*m,leaf=2**depth-1,adj=Array.from({length:n},()=>[] as Edge[]);
  const add=(i:number,j:number)=>{adj[i].push([j,1]);adj[j].push([i,1]);};
  for(const off of [0,m])for(let i=1;i<m;i++)add(off+i,off+Math.floor((i-1)/2));
  // A nontrivial alternating cycle: affine permutation on right leaves, reverse on left.
  const L=2**depth;
  for(let i=0;i<L;i++){const a=leaf+L-1-i,b=m+leaf+(3*i+1)%L;add(a,b);add(b,leaf+L-1-(i+1)%L);}
  const times=[0,1,2,3,4,6,8],expected=trajectory(adj,Array.from({length:n},(_,i)=>+(i===0)),times);
  for(const t of times){const d=welded.run({d:String(depth),time:String(t)})[0],p=d.distribution!.p,ep=Array(2*depth+2).fill(0) as number[];
   expected.get(t)!.forEach((x,i)=>{const level=Math.floor(Math.log2(i%m+1));ep[i<m?level:2*depth+1-level]+=x;});p.forEach((x,i)=>close(x,ep[i],1e-7));close(p.reduce((a,b)=>a+b,0),1,1e-10);assert.equal(value(d,'Total vertices'),n);assert.equal(value(d,'Reduced dimension'),ep.length);}
 }
 assert.equal(weldedGuess.answer,0);
});
test('all 25 Szegedy settings and prefixes exact support via integer edge-reflection recurrence',()=>{
 for(const stay of [0,.25,.5,.75,1]){
  const P8=Array.from({length:4},(_,x)=>Array.from({length:4},(_,y)=>x===y?stay*8:(x+y)%2===1?(1-stay)*4:0));
  let s: number[]=Array.from({length:16},(_,k)=>Math.floor(k/4)===0?1:0),den=1;
  const direct=edgeWalk(stay),cols=Array.from({length:16},(_,i)=>direct.step(Array.from({length:16},(_,j)=>c(+(i===j)))));
  cols.forEach((x,i)=>cols.forEach((y,j)=>{close(inner(x,y).re,+(i===j));close(inner(x,y).im,0);}));
  const expected=[] as number[][];
  for(let j=0;j<=4;j++){
   expected.push(s.map((v,k)=>v/den*Math.sqrt(P8[Math.floor(k/4)][k%4]/8)));
   const x=s.map((v,k)=>P8[Math.floor(k/4)].reduce((a,w,y)=>a+w*s[4*Math.floor(k/4)+y],0)-4*v);
   s=x.map((v,k)=>P8.reduce((a,row,i)=>a+row[k%4]*x[4*i+k%4],0)-4*v);den*=16;
  }
  for(let pairs=0;pairs<=4;pairs++)szegedy.run({stay:String(stay),j:String(pairs)}).forEach((step,j)=>{
   close(norm2(step.state!),1,1e-12);
   step.state!.forEach((a,k)=>{close(a.re,expected[j][k],1e-12);assert.equal(a.im,0);if(expected[j][k]===0)assert.equal(abs2(a),0);});
  });
 }
 assert.equal(szegedyGuess.answer,0);
});
const choose=(n:number,k:number)=>{if(k<0||k>n)return 0;let x=1;for(let i=1;i<=k;i++)x=x*(n-i+1)/i;return x;};
test('all 15 ED settings via combinatorics and independent bitmask adjacency',()=>{
 for(let r=2;r<=6;r++)for(const pattern of ['One pair','Two pairs','All distinct']){
  const d=ed.run({r:String(r),pattern})[0],M=choose(8,r),m=pattern==='One pair'?choose(6,r-2):pattern==='Two pairs'?2*choose(6,r-2)-choose(4,r-4):0;
  assert.equal(value(d,'Vertices'),M);assert.equal(value(d,'Marked vertices'),m);close(value(d,'Marked fraction'),m/M,1e-6);assert.equal(value(d,'Neighbors per vertex'),r*(8-r));close(value(d,'Nonlazy spectral gap'),8/(r*(8-r)),1e-6);
  const masks=Array.from({length:256},(_,x)=>x).filter(x=>popcount(x)===r);
  for(const x of masks){const neighbors=masks.filter(y=>popcount(x^y)===2),f=(z:number)=>Number((z&1)!==0)-r/8;assert.equal(neighbors.length,r*(8-r));close(neighbors.reduce((a,y)=>a+f(y),0)/(r*(8-r)),(1-8/(r*(8-r)))*f(x));}
  const {all,marks}=subsetData(r,pattern);all.forEach((a,i)=>{const mask=a.reduce((s,x)=>s|(1<<x),0);assert.equal(marks[i],pattern!=='All distinct'&&((mask&3)===3||(pattern==='Two pairs'&&(mask&12)===12)));});
  if(m)close(value(d,'MNRS query scale (setup + updates)'),r+1/Math.sqrt((m/M)*8/(r*(8-r))),1e-4);
  else assert.equal(d.rows!.find(x=>x.label==='MNRS query scale (setup + updates)')!.value,'no marked vertices');
 }
 assert.equal(edGuess.answer,0);
});
test('invalid finite menu inputs rejected',()=>{
 assert.throws(()=>spatial.run({graph:'Bogus',n:'8',gamma:'1',time:'0'}),RangeError);
 assert.throws(()=>spatial.run({graph:'Complete',n:'8',gamma:'1',time:'NaN'}),RangeError);
 assert.throws(()=>welded.run({d:'2.5',time:'0'}),RangeError);
 assert.throws(()=>szegedy.run({stay:'0.1',j:'1'}),RangeError);
 assert.throws(()=>ed.run({r:'3',pattern:'Unknown'}),RangeError);
});
