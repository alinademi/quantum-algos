import test from 'node:test';
import assert from 'node:assert/strict';
import { checkLabs,close,matrix } from './gate-lab-checks.ts';
import { fullMatrix } from './gate-lab.ts';
import { range,fourier,qftOps,phaseOdds,orbit,parity } from './algorithm-fourier.ts';
import { iterative } from './iterative-qpe.ts';
import { norm2,probs } from '../quantum.ts';
const {run,last}=await checkLabs(['deutsch','deutsch-jozsa','bernstein-vazirani','simon','hidden-shift','qft','phase-estimation','iterative-qpe','order-finding','shor','discrete-log','abelian-hsp','non-abelian-hsp','kuperberg','pell-number-fields','regev-factoring']);
test('Deutsch and Deutsch-Jozsa satisfy the promise exactly',()=>{
 for(const f of ['00','11','01','10'])close(last('deutsch',{f}).distribution!.p[+(f[0]!==f[1])],1);
 for(const n of ['2','3','4'])for(const f of ['Constant 0','Constant 1','Parity','Threshold half','Only zero marked'])close(last('deutsch-jozsa',{n,f}).distribution!.p[0],f.startsWith('Constant')?1:f==='Only zero marked'?(1-2/2**+n)**2:0);
});
test('hidden strings and XOR constraints are exact',()=>{
 for(let s=0;s<8;s++){
  close(last('bernstein-vazirani',{secret:s.toString(2).padStart(3,'0')}).distribution!.p[s],1);
  if(s)last('simon',{secret:s.toString(2).padStart(3,'0')}).distribution!.p.forEach((p,y)=>close(p,parity(y&s)?0:.25));
 }
 for(let s=0;s<4;s++)close(probs(last('hidden-shift',{shift:s.toString(2).padStart(2,'0')}).state!)[s],1);
});
test('QFT gate decomposition equals the independent Fourier matrix; adaptive feedback equals ordinary QPE',()=>{
 for(let n=1;n<=5;n++){
  for(const inverse of [false,true])matrix(fullMatrix(n,qftOps(n,inverse)),fourier(2**n,inverse));
  for(const phi of [0,.125,.25,.375,.7,.95])iterative(n,phi).at(-1)!.forEach((p,i)=>close(p,phaseOdds(2**n,phi)[i]));
 }
});
test('order and subgroup samples obey known exact limits',()=>{
 assert.deepEqual(orbit(2,15),[1,2,4,8]);
 const p=last('order-finding',{N:'15',a:'2',t:'4'}).distribution!.p;p.forEach((v,i)=>close(v,i%4===0?.25:0));
 for(const r of [3,5,7])for(const s of [0,1,2])last('discrete-log',{r:String(r),s:String(s)}).distribution!.p.forEach((p,i)=>close(p,(s*Math.floor(i/r)+i%r)%r===0?1/r:0));
 for(const d of [1,2,3,4,6,12])last('abelian-hsp',{d:String(d),a:'5'}).distribution!.p.forEach((p,y)=>close(p,y%(12/d)===0?1/d:0));
});
test('Shor handles success and failure, Pell powers preserve the norm',()=>{
 assert.equal(last('shor',{N:'15',a:'2'}).title,'Factors');
 assert.equal(last('shor',{N:'15',a:'4'}).title,'Factors');
 assert.equal(last('shor',{N:'15',a:'3'}).title,'Classical shortcut');
 assert.equal(last('shor',{N:'21',a:'4'}).title,'Retry');
 for(const D of ['2','3','5','6','7','13'])assert.equal(last('pell-number-fields',{D,k:'4'}).rows!.find(r=>r.label==='x² − Dy²')!.value,'1');
});
test('phase-estimation lab agrees with the closed-form Dirichlet kernel at every legal setting',()=>{
 for(const n of [2,3,4,5])for(const phi of [0,.25,.375,.7,.95]){
  const M=2**n,p=probs(last('phase-estimation',{n:String(n),phi:String(phi)}).state!);
  p.forEach((actual,y)=>{const d=phi-y/M,nearestInteger=Math.abs(d-Math.round(d))<1e-12;
   close(actual,nearestInteger?1:(Math.sin(Math.PI*M*d)/(M*Math.sin(Math.PI*d)))**2,1e-10);});
  assert.ok(p[Math.round(M*phi)%M]>=4/Math.PI**2-1e-10);
 }
});
test('Shor lab factors, orders and retry branches match independent integer arithmetic',()=>{
 const gcd=(a:number,b:number)=>{for(let d=Math.min(Math.abs(a),b);d>0;d--)if(a%d===0&&b%d===0)return d;return b;};
 for(const N of [15,21,35,33])for(const a of [2,3,4,5,7,8,11,13]){
  const end=last('shor',{N:String(N),a:String(a)}),read=(k:string)=>Number(end.rows!.find(r=>r.label===k)!.value),g=gcd(a,N);
  if(g>1){assert.equal(end.title,'Classical shortcut');assert.equal(read('Factor'),g);assert.equal(read('Other factor')*g,N);continue;}
  let x=a%N,r=1;while(x!==1){x=x*a%N;r++;}
  if(r%2){assert.equal(end.title,'Retry');assert.equal(read('Order'),r);continue;}
  const half=Number(BigInt(a)**BigInt(r/2)%BigInt(N));
  assert.equal(read('Half-order residue'),half);assert.equal(read('gcd(x−1,N)'),gcd(half-1,N));assert.equal(read('gcd(x+1,N)'),gcd(half+1,N));
  assert.equal(end.title,half===N-1?'Retry':'Factors');
  if(end.title==='Factors'){assert.ok(read('gcd(x−1,N)')>1&&read('gcd(x−1,N)')<N);assert.equal(read('gcd(x−1,N)')*read('gcd(x+1,N)'),N);}
 }
});
test('nonabelian S3 weak sampling and dihedral phase-state branch probabilities',()=>{
 for(const H of ['Identity only','Reflection 0','Reflection 1','Reflection 2']){
  const p=last('non-abelian-hsp',{H}).distribution!.p,expected=H==='Identity only'?[1/6,1/6,2/3]:[1/3,0,2/3];p.forEach((x,i)=>close(x,expected[i]));
 }
 for(const s of [0,1,3,7])for(const k of [1,3,5,7])for(const l of [1,3,5,7]){
  const a=run('kuperberg',{s:String(s),k:String(k),l:String(l)}).slice(-2);
  for(const [i,step] of a.entries()){
   close(step.condition!.p,.5);
   const z=step.state!,relative=2*Math.PI*(k+(i?-l:l))*s/16;
   close(2*(z[0].re*z[1].re+z[0].im*z[1].im),Math.cos(relative));
   close(2*(z[0].re*z[1].im-z[0].im*z[1].re),Math.sin(relative));
  }
 }
});
test('Regev relation counts agree with direct modular integer enumeration',()=>{
 for(const N of [15,21,35])for(const bases of ['2,11','4,13','2,13'])for(const B of [4,8,12]){
  const [a,b]=bases.split(',').map(BigInt);let n=0;
  for(let i=0;i<B;i++)for(let j=0;j<B;j++)if(i||j){const x=(a**BigInt(i)*b**BigInt(j))%BigInt(N);if(x*x%BigInt(N)===1n)n++;}
  const s=run('regev-factoring',{N:String(N),bases,bound:String(B)})[0];assert.equal(Number(s.rows!.find(x=>x.label==='Squared-residue relations')!.value),n);
 }
});
