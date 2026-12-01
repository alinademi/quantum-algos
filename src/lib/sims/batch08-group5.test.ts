import test from 'node:test';
import assert from 'node:assert/strict';
import {lab as kuperberg,guess as kg} from './kuperberg.ts';
import {lab as pell,fundamental,guess as pg} from './pell-number-fields.ts';
import {lab as regev,relationGrid,guess as rg} from './regev-factoring.ts';
import {lab as grover,guess as gg} from './grover.ts';
import {searchSteps} from './algorithm-search.ts';
import {abs2} from '../quantum.ts';
const close=(a:number,b:number,tol=1e-10)=>assert.ok(Math.abs(a-b)<=tol,`${a} != ${b}`);
test('Kuperberg exact branch labels, global amplitudes, probabilities and intermediate permutation',()=>{
 for(const s of [0,1,3,7])for(const k of [1,3,5,7])for(const l of [1,3,5,7]){
  const out=kuperberg.run({s:String(s),k:String(k),l:String(l)}),phase=(j:number)=>[Math.cos(Math.PI*j*s/8),Math.sin(Math.PI*j*s/8)];
  for(const [step,labels,den] of [[0,[0,l,k,k+l],2],[1,[0,l,k+l,k],2],[3,[0,k+l],Math.SQRT2],[4,[l,k],Math.SQRT2]] as const){
   labels.forEach((j,i)=>{const z=out[step].state![i],p=phase(j);close(z.re,p[0]/den);close(z.im,p[1]/den);});
  }
  out[2].distribution!.p.forEach(p=>close(p,.5));for(let i=0;i<2;i++){
   close(out[3+i].condition!.p,.5);assert.equal(out[3+i].rows![0].value,String((k+(i?-l:l)+16)%16));
  }
 }
 assert.equal(kg.answer,2);
});
test('Pell all possible powers compare with independently certified fundamental units and binomial expansion',()=>{
 for(const [D,x0,y0] of [[2,3,2],[3,2,1],[5,9,4],[6,5,2],[7,8,3],[13,649,180]]){
  assert.deepEqual(fundamental(D),[BigInt(x0),BigInt(y0)]);
  for(let y=1;y<y0;y++)for(let x=1;x<=Math.ceil(Math.sqrt(1+D*y*y));x++)assert.notEqual(x*x-D*y*y,1);
  for(const k of [1,2,3,4]){
   const out=pell.run({D:String(D),k:String(k)});
   for(let p=1;p<=k;p++){
    let x=0n,y=0n;let bin=1n;
    for(let j=0;j<=p;j++){const term=bin*BigInt(x0)**BigInt(p-j)*BigInt(y0)**BigInt(j)*BigInt(D)**BigInt(j>>1);if(j%2)y+=term;else x+=term;bin=bin*BigInt(p-j)/BigInt(j+1);}
    const r=Object.fromEntries(out[p-1].rows!.map(r=>[r.label,r.value]));
    assert.equal(r.x,String(x));assert.equal(r.y,String(y));assert.equal(r['x² − Dy²'],'1');
    close(Number(r['ln(x+y√D)']),Math.log(Number(x)+Number(y)*Math.sqrt(D)),5e-5);
   }
  }
 }
 for(const d of [0,1,4,9,-1,NaN,Infinity])assert.throws(()=>fundamental(d));
 assert.equal(pg.answer,1);
});
test('Regev every grid coordinate and gcd against independent exact arithmetic',()=>{
 for(const N of [15,21,35])for(const bases of ['2,11','4,13','2,13'])for(const B of [4,8,12]){
  const [a,b]=bases.split(',').map(Number),grid=relationGrid(N,a,b,B),expected=[];
  const gcd=(x:number,n:number)=>{let g=1;for(let i=1;i<=n;i++)if(x%i===0&&n%i===0)g=i;return g;};
  for(let i=0;i<B;i++)for(let j=0;j<B;j++){
   const x=Number(BigInt(a)**BigInt(i)*BigInt(b)**BigInt(j)%BigInt(N)),relation=(i!==0||j!==0)&&x*x%N===1,useful=relation&&x!==1&&x!==N-1;
   const factors=useful?[gcd(x-1,N),gcd(x+1,N)]:[];
   if(useful)assert.equal(factors[0]*factors[1],N);
   expected.push({i,j,x,relation,useful,factors});
  }
  assert.deepEqual(grid,expected);
  const steps=regev.run({N:String(N),bases,bound:String(B)});
  assert.equal(Number(steps[0].rows![2].value),expected.filter(x=>x.relation).length);
  assert.equal(steps[1].rows!.length,expected.filter(x=>x.useful).length);
 }
 assert.equal(rg.answer,2);
});
test('Grover all legal settings, every signed amplitude and analytic exact support',()=>{
 for(const N of [8,16,32])for(const M of [0,1,2,4,N])for(let J=0;J<=5;J++){
  const steps=searchSteps(N,Array.from({length:M},(_,i)=>i),J),theta=Math.asin(Math.sqrt(M/N));
  for(let j=0;j<=J;j++){
   const done=steps[2*j].state!,angle=(2*j+1)*theta;
   for(let i=0;i<N;i++){
    const expected=i<M?Math.sin(angle)/Math.sqrt(M):Math.cos(angle)/Math.sqrt(N-M);
    close(done[i].re,expected);assert.equal(done[i].im,0);
    const certifiedZero=i>=M&&M*4===N&&j%3===1;
    if(certifiedZero)assert.equal(abs2(done[i]),0);
    if(j<J){const marked=steps[2*j+1].state![i];close(marked.re,(i<M?-1:1)*expected);assert.equal(marked.im,0);if(certifiedZero)assert.equal(abs2(marked),0);}
   }
  }
  if(M!==N){assert.deepEqual(grover.run({n:String(Math.log2(N)),marked:String(M),rounds:String(J)}).at(-1)!.state,steps.at(-1)!.state);}
 }
 assert.equal(gg.answer,2);
});
