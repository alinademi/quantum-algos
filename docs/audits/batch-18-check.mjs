// Independent reference calculations. Run: node docs/audits/batch-18-check.mjs
import assert from 'node:assert/strict';
import {runMathLab,defaults} from '../../src/lib/sims/math-lab.ts';
const ids=['gate-set-tomography','randomized-benchmarking','certification','crypto-basics','teleportation','superdense','quantum-one-time-pad','blind-qc','grover-symmetric','t1-t2'];
const guessKeys=['No','1%','Yes','1110','0 and 1 equally likely','2 bits','0, 0, 0','315','6','Echo'];
const near=(a,b,t=1e-9)=>assert(Math.abs(a-b)<=t,JSON.stringify({a,b,t}));
const fmt=s=>Number(s.replace('≈ ','').replace(' %',''));
const combos=(controls)=>controls.reduce((acc,c)=>acc.flatMap(v=>c.options.map(o=>({...v,[c.key]:o.value}))),[{}]);
const C=(re,im=0)=>({re,im}), add=(a,b)=>C(a.re+b.re,a.im+b.im), scale=(a,s)=>C(a.re*s,a.im*s), conj=a=>C(a.re,-a.im), mul=(a,b)=>C(a.re*b.re-a.im*b.im,a.re*b.im+a.im*b.re);
const checkC=(a,b,t=1e-10)=>{near(a.re,b.re,t);near(a.im,b.im,t)};
const expectKet=(s,expected)=>{let actual=Array.from({length:expected.length},()=>C(0));for(const m of s.matchAll(/\((-?[\d.]+) ([+−]) ([\d.]+)i\)\|([01]+)⟩/g))actual[parseInt(m[4],2)]=C(+m[1],(m[2]==='−'?-1:1)*+m[3]);actual.forEach((z,i)=>checkC(z,expected[i],5.01e-7))};
const h=1/Math.sqrt(2);
const starts={'0':[C(1),C(0)],'1':[C(0),C(1)],plus:[C(h),C(h)],minus:[C(h),C(-h)],'plus-i':[C(h),C(0,h)],biased:[C(.6),C(0,.8)]};
const bits=(n,w)=>n.toString(2).padStart(w,'0');
const xor=(a,b)=>bits(BigInt('0b'+a)^BigInt('0b'+b),a.length);
const ent=p=>-p.reduce((s,x)=>s+(x===0?0:x*Math.log2(x)),0);
let total=0;
for(const [i,id] of ids.entries()){
 const mod=await import('../../src/lib/sims/'+id+'.ts'),lab=mod.mathLab;
 assert.equal(mod.guess.choices[mod.guess.answer],guessKeys[i]);
 const d=defaults(lab);
 for(const c of lab.controls){assert.throws(()=>runMathLab(lab,{...d,[c.key]:'INVALID'}));const missing={...d};delete missing[c.key];assert.throws(()=>runMathLab(lab,missing))}
 assert.throws(()=>runMathLab(lab,{...d,extra:'0'}));
 let cases=0;
 if(id==='crypto-basics'){
  const check=(a,b,k)=>{const r=runMathLab(lab,{first:a,second:b,key:k}).map(x=>x.value),c=xor(a,k),e=xor(b,k);assert.deepEqual(r,[c,a,(1n<<BigInt(a.length)).toString(),xor(c,b),e,xor(a,b),xor(a,b)]);cases++};
  for(let w=1;w<=4;w++)for(let a=0;a<2**w;a++)for(let b=0;b<2**w;b++)for(let k=0;k<2**w;k++)check(bits(a,w),bits(b,w),bits(k,w));
  for(let w=5;w<=128;w++)check('1'.repeat(w),'01'.repeat(w).slice(0,w),'10'.repeat(w).slice(0,w));
  for(const a of ['','2',' 1','1\n','0'.repeat(129)])assert.throws(()=>runMathLab(lab,{...d,first:a}));
  assert.throws(()=>runMathLab(lab,{...d,first:'0'}));
 }else for(const v of combos(lab.controls)){
  const rows=runMathLab(lab,v),r=Object.fromEntries(rows.map(x=>[x.label,x.value])),a=rows.map(x=>x.value);
  assert.equal(Object.keys(r).length,rows.length);assert(!a.some(s=>/NaN|Infinity|undefined/.test(s)));
  const n=(j,e,t)=>near(fmt(a[j]),e,t);
  const eq=(j,e)=>assert.equal(a[j],e);
  const staticRows={
   'gate-set-tomography':{0:'z preparation 0.8, readout 0.6, per-gate retention 0.9',6:'Rounded to nine decimals.'},
   'randomized-benchmarking':{0:'Nominal |0⟩; preparation/readout visibility v',5:'Rounded to nine decimal places; ratio uses unrounded probabilities.'},
   'certification':{0:'p |Φ+⟩⟨Φ+| + (1−p) I/4',7:'Rounded to nine decimal places.'},
   'teleportation':{15:'Six decimals shown, absolute test tolerance 10⁻¹⁰. All states and probabilities are ideal; no sampled shots.'},
   'superdense':{14:'Ideal probabilities, no shots. Entropies in bits, rounded to nine decimal places.'},
   'grover-symmetric':{9:'Ideal probabilities rounded to 6 decimal places in percent; absolute tolerance 0.000001 percentage points.'},
   't1-t2':{0:'|1⟩',2:'|+⟩ (after preparation pulse)',9:'Numerical values rounded to 10 significant digits; tested to absolute error 1e-9.'}
  };
  for(const [j,e] of Object.entries(staticRows[id]??{}))eq(+j,e);
  switch(id){
   case 'gate-set-tomography':{const k=+v.k,p=(1+.48*Array(+v.n).fill(.9).reduce((x,y)=>x*y,1))/2;n(1,.8*k);n(2,.6/k);n(3,p);n(4,p);n(5,0);assert(.8*k<=1&&.6/k<=1);break;}
   case 'randomized-benchmarking':{const f=+v.f,vis=+v.v,m=+v.m;let z=vis;for(let j=0;j<m;j++)z*=f;n(1,(1+z)/2);n(2,(1+z*f)/2);n(3,f);n(4,(1-f)/2);break;}
   case 'certification':{const p=+v.p,f=p+(1-p)/4;n(1,p);n(2,-p);n(3,p);n(4,f);n(5,.5-f);assert.equal(a[6],f>.5?'Yes':'No');break;}
   case 'teleportation':{const input=starts[v.start];const expectedShared=[scale(input[0],h),C(0),C(0),scale(input[0],h),scale(input[1],h),C(0),C(0),scale(input[1],h)];
    const branches=Array.from({length:4},(_,j)=>{const z=[input[0],scale(input[1],j&2?-1:1)];return j&1?z.reverse():z});
    const before=branches.flatMap(b=>b.map(z=>scale(z,.5))),j=parseInt(v.bits,2),selected=branches[j],joint=Array.from({length:8},(_,k)=>k>>1===j?selected[k%2]:C(0)),corrected=input.map(z=>scale(z,j===3?-1:1));
    expectKet(a[0],input);expectKet(a[1],expectedShared);expectKet(a[2],before);for(let k=3;k<7;k++)n(k,.25);
    assert.equal(a[7],'≈ [0.500000 + 0.000000i, 0.000000 + 0.000000i]; [0.000000 + 0.000000i, 0.500000 + 0.000000i]');
    n(8,.5);n(9,.5);expectKet(a[10],joint);expectKet(a[11],selected);assert.equal(a[12],(j&2?'Z':'I')+' then '+(j&1?'X':'I')+' (I is no change)');expectKet(a[13],corrected);n(14,1);
    const actual=mod.teleport(input);actual.beforeRead.forEach((z,k)=>checkC(z,before[k]));actual.branches.forEach((b,k)=>{near(b.p,.25);b.bob.forEach((z,l)=>checkC(z,branches[k][l]));near(b.fidelity,1)});break;}
   case 'superdense':{const w=+v.w,j=parseInt(v.msg,2);eq(0,w===1?'Bell pair Φ+ = (|00⟩ + |11⟩)/√2':v.w+' Φ+ + '+String(Number((1-w).toFixed(9)))+' I/4 (Alice keeps qubit 0, Bob qubit 1)');const ps=[0,1,2,3].map(k=>(1-w)/4+(k===j?w:0));n(3,0);for(let k=0;k<4;k++)n(4+k,ps[k]);n(8,ps[j]);n(9,2-ent(ps));n(10,2-ent(ps));n(11,0);n(12,1);n(13,.5);assert.equal(a[1],['none (I)','X','Z','X, then Z (ZX)'][j]);assert(a[2].startsWith(['Φ+','Ψ+','Φ−','Ψ−'][j]));break;}
   case 'quantum-one-time-pad':{const x=['x','y','z'].indexOf(v.state),j=parseInt(v.key,2),signs=[[1,1,1],[-1,-1,1],[1,-1,-1],[-1,1,-1]][j],u=[0,0,0];u[x]=1;assert.deepEqual(a,[u.join(', '),u.map((z,k)=>z*signs[k]).join(', '),'0, 0, 0',u.join(', ')]);break;}
   case 'blind-qc':{const phi=+v.phi,theta=+v.theta,bit=+v.r,delta=(phi+theta+180*bit)%360; n(0,delta);const possible=[];for(let t=0;t<360;t+=45)for(let b=0;b<2;b++)if((phi+t+180*b)%360===delta)possible.push(t);assert.deepEqual(a[1].split(', ').map(Number).sort((a,b)=>a-b),possible);assert.equal(a[2],'0, 0, 0');n(3,possible.length/16);break;}
   case 'grover-symmetric':{const N=2**+v.bits,P=+v.workers,L=N/P;let x=1/Math.sqrt(L),y=x,j=0;const next=()=>{const mean=(-x+(L-1)*y)/L;[x,y]=[2*mean+x,2*mean-y];j++};
    if(v.rounds==='peak'){while(L>1){const old=x*x,ox=x,oy=y;next();if(x*x<=old+1e-12){x=ox;y=oy;j--;break;}}}else while(j<+v.rounds)next();
    // The two-point tie for L=2 admits either 0 or 1 query; implementation chooses 0 or 1 via floating angle.
    if(L===2&&v.rounds==='peak'){assert([0,1].includes(+a[2]));j=+a[2];}
    n(0,N);n(1,L);n(2,j);n(3,P*j);n(4,100*x*x,1e-6);n(5,P);n(6,(N+1)/2);n(7,(L+1)/2);n(8,L);break;}
   case 't1-t2':{const t=+v.time,g=+v.rate,s=+v.sigma,coh=Math.exp(-t/2)*Math.exp(-g*t),ram=coh*Math.exp(-s*s*t*t/2);n(1,Math.exp(-t));n(3,ram);n(4,coh);n(5,(1+ram)/2);n(6,(1+coh)/2);const root=fmt(a[7]);near((.5+g)*root+(s*root)**2/2,1,2e-9);n(8,2/(1+2*g));break;}
  }
  cases++;
 }
 total+=cases;console.log(id,cases,'cases; Guess and malformed/missing/extra inputs verified');
}
console.log('TOTAL',total,'cases');
