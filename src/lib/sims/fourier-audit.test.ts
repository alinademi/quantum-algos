import test from 'node:test';
import assert from 'node:assert/strict';
import {lab as qft,guess as qftGuess} from './qft.ts';
import {lab as phase,guess as phaseGuess} from './phase-estimation.ts';
import {lab as iterativeLab,iterative,guess as iterativeGuess} from './iterative-qpe.ts';
import {lab as order,guess as orderGuess} from './order-finding.ts';
import {phaseOdds,periodOdds,orbit,powMod,gcd,convergents,qftOps} from './algorithm-fourier.ts';
import {probs,sample} from '../quantum.ts';
const close=(x:number,y:number)=>assert.ok(Math.abs(x-y)<1e-11,`${x} != ${y}`);
const values=(n:number)=>Array.from({length:n},(_,i)=>i);

// Independent path-enumeration oracle. Each path carries an integer root exponent;
// CRT separates its 2-power and 5-power factors, unlike the simulator's polynomial division.
function pathReference(n:number,den:number,start:(number|null)[],inverse:boolean){
 const M=2**n,L=[...values(M*den+1)].find(x=>x>0&&x%M===0&&x%den===0)!;
 const K=L%5===0?L/5:L,inv5=L%5===0?values(K).find(x=>(5*x)%K===1)!:1,invK=L%5===0?values(5).find(x=>(K*x)%5===1)!:0;
 const gates:{type:string;i:number;j?:number;shift?:number}[]=[];
 for(let i=0;i<n;i++){gates.push({type:'H',i});for(let j=i+1;j<n;j++)gates.push({type:'P',i,j,shift:L/2**(j-i+1)});}
 for(let i=0;i<Math.floor(n/2);i++)gates.push({type:'S',i,j:n-1-i});
 if(inverse)gates.reverse();
 type Path={wire:number,e:number};
 let paths:Path[]=start.flatMap((e,x)=>e===null?[]:[{wire:x,e:e*L/den}]),norm=Math.sqrt(paths.length);
 const results:{support:boolean[];p:number[];re:number[];im:number[]}[]=[];
 const mod=(x:number,m:number)=>(x%m+m)%m;
 function store(){
  const zero=values(M).map(()=>Array(K/2*(L%5===0?4:1)).fill(0)),re=Array(M).fill(0),im=Array(M).fill(0);
  for(const {wire,e} of paths){
   const a=mod(e*inv5,K),s=a<K/2?1:-1,base=a%(K/2),v=mod(e*invK,5);
   if(L%5===0&&v===4){for(let j=0;j<4;j++)zero[wire][base*4+j]-=s;}
   else zero[wire][base*(L%5===0?4:1)+(L%5===0?v:0)]+=s;
   re[wire]+=Math.cos(2*Math.PI*e/L)/norm;im[wire]+=Math.sin(2*Math.PI*e/L)/norm;
  }
  results.push({support:zero.map(a=>a.some(x=>x!==0)),p:re.map((x,j)=>x*x+im[j]*im[j]),re,im});
 }
 store();
 for(const g of gates){
  const a=2**(n-g.i-1),b=g.j===undefined?0:2**(n-g.j-1);
  if(g.type==='H'){
   paths=paths.flatMap(({wire,e})=>{const input=wire&a;return [{wire:wire&~a,e},{wire:wire|a,e:e+(input?L/2:0)}];});norm*=Math.SQRT2;
  }else if(g.type==='P')paths=paths.map(({wire,e})=>({wire,e:e+((wire&a)&&(wire&b)?(inverse?-1:1)*g.shift!:0)}));
  else paths=paths.map(({wire,e})=>({wire:(!!(wire&a)!==!!(wire&b)?wire^a^b:wire),e}));
  store();
 }
 return results;
}
test('all QFT and phase-estimation menu prefixes agree in exact support and amplitude with CRT path oracle',()=>{
 for(const n of [2,3,4])for(const input of ['Basis 1','Even positions','Every fourth position','Uniform'])for(const reverse of [false,true]){
  const start=values(2**n).map(i=>input==='Basis 1'?(i===1?0:null):i%(input==='Even positions'?2:input==='Every fourth position'?4:1)===0?0:null);
  const refs=pathReference(n,1,start,reverse),steps=qft.run({n:String(n),input,inverse:reverse?'Inverse QFT':'QFT'});
  assert.equal(steps.length,refs.length);
  steps.forEach((s,k)=>s.state!.forEach((z,i)=>{assert.equal(z.re!==0||z.im!==0,refs[k].support[i]);close(z.re,refs[k].re[i]);close(z.im,refs[k].im[i]);}));
 }
 for(const n of [2,3,4,5])for(const [phi,num,den] of [['0',0,1],['0.25',1,4],['0.375',3,8],['0.7',7,10],['0.95',19,20]] as const){
  const refs=pathReference(n,den,values(2**n).map(k=>k*num),true),steps=phase.run({n:String(n),phi});
  assert.equal(steps.length,refs.length);
  steps.forEach((s,k)=>s.state!.forEach((z,i)=>{assert.equal(z.re!==0||z.im!==0,refs[k].support[i]);close(z.re,refs[k].re[i]);close(z.im,refs[k].im[i]);}));
  const out=steps.at(-1)!.state!,expected=refs.at(-1)!;
  assert.equal(sample(probs(out),1,()=>0).findIndex(x=>x===1),expected.support.findIndex(Boolean));
  const it=iterativeLab.run({n:String(n),phi});
  it.forEach((s,r)=>{const width=2**(r+1),p=s.distribution!.p;for(let j=0;j<width;j++){
   const support=expected.support.some((v,y)=>v&&y%width===j),prob=expected.p.reduce((a,v,y)=>a+(y%width===j?v:0),0);
   assert.equal(p[j]>0,support);close(p[j],prob);
  }});
 }
});
test('all 36 order-finding menus agree with independent direct modular-lane DFT and exact support',()=>{
 for(const N of [15,21,35])for(const a of [2,4,11,13])for(const t of [4,6,8]){
  const M=2**t,Nb=BigInt(N),A=BigInt(a);
  const residue=values(M).map(k=>Number(A**BigInt(k)%Nb));
  const r=values(N).find(k=>k>0&&A**BigInt(k)%Nb===1n)!;
  const s=order.run({N:String(N),a:String(a),t:String(t)}),p=s.at(-1)!.distribution!.p;
  assert.equal(Number(s[0].rows![1].value),r);
  p.forEach((v,y)=>{
   const re=Array(N).fill(0),im=Array(N).fill(0),coeff=values(N).map(()=>Array(M/2).fill(0));
   residue.forEach((x,k)=>{const e=(y*k)%M;coeff[x][e%(M/2)]+=e<M/2?1:-1;re[x]+=Math.cos(2*Math.PI*e/M)/M;im[x]+=Math.sin(2*Math.PI*e/M)/M;});
   const support=coeff.some(z=>z.some(c=>c!==0));
   assert.equal(v>0,support);close(v,re.reduce((sum,z,j)=>sum+z*z+im[j]*im[j],0));
  });
  const possible=p.findIndex(v=>v>0);assert.equal(sample(p,1,()=>0).findIndex(v=>v===1),possible);
  // Independently enumerate rational candidates by nested fractions, not recurrence.
  function cf(y:number){let x=y,b=M,qs:number[]=[];while(b){qs.push(Math.floor(x/b));[x,b]=[b,x%b];}return qs.map((_,i)=>{let a=BigInt(qs[i]),b=1n;for(let j=i-1;j>=0;j--)[a,b]=[BigInt(qs[j])*a+b,a];return [Number(a),Number(b)];});}
  const ref=p.reduce((z,v,y)=>z+(cf(y).some(([,d])=>d===r)?v:0),0);
  assert.ok(Math.abs(Number(s.at(-1)!.rows![0].value)-ref)<1e-6); // formatted row precision separate below
 }
});
test('shared helper boundaries and near-grid positive weights',()=>{
 assert.deepEqual(orbit(-2,15),[1,13,4,7]);
 assert.equal(powMod(-2,3,15),7);
 assert.equal(powMod(2,0,1),0);
 assert.equal(powMod(Number.MAX_SAFE_INTEGER-2,123,Number.MAX_SAFE_INTEGER),Number(BigInt(Number.MAX_SAFE_INTEGER-2)**123n%BigInt(Number.MAX_SAFE_INTEGER)));
 assert.throws(()=>powMod(2,-1,15));assert.throws(()=>orbit(1,1));assert.throws(()=>orbit(3,15));assert.throws(()=>gcd(NaN,1));assert.throws(()=>qftOps(-1));assert.throws(()=>convergents(1,0));assert.throws(()=>iterative(0,.5));assert.throws(()=>periodOdds(0,2));
 assert.deepEqual(phaseOdds(8,.375),[0,0,0,1,0,0,0,0]);
 assert.ok(phaseOdds(8,.375+Number.EPSILON).every(p=>p>0));
 assert.ok(iterative(3,.375+Number.EPSILON).at(-1)!.every(p=>p>0));
 assert.deepEqual(periodOdds(8,4),[.25,0,.25,0,.25,0,.25,0]);
 assert.deepEqual(periodOdds(2,7),[.5,.5]);
 assert.equal(qftGuess.answer,1);assert.equal(phaseGuess.answer,1);assert.equal(iterativeGuess.answer,1);assert.equal(orderGuess.answer,1);
});
test('very small off-grid residuals remain positive even far from the nearest bin',()=>{
 const phi=2**-100,M=8,p=phaseOdds(M,phi),q=iterative(3,phi).at(-1)!;
 for(let y=1;y<M;y++){
  const leading=(Math.PI*phi/Math.sin(Math.PI*y/M))**2;
  assert.ok(p[y]>0&&q[y]>0);
  assert.ok(Math.abs(p[y]/leading-1)<1e-12);
  assert.ok(Math.abs(q[y]/leading-1)<1e-12);
 }
});
