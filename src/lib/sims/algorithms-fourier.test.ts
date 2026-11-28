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
