import test from 'node:test';
import assert from 'node:assert/strict';
import {guess, GRID,binomialTails,confidenceInterval,equalTailPValue,estimate,samplingVariance,rejectNull,parseProbability,mathLab} from './statistics.ts';
import type {Rational} from './probability.ts';
import {defaults,runMathLab} from './math-lab.ts';

const R=(num:bigint,den=1n):Rational=>({num,den});
const alpha=R(1n,20n);
const equalRatio=(a:Rational,b:Rational)=>assert.equal(a.num*b.den,b.num*a.den);

// Independent enumeration of the 2^n individual ordered bit strings,
// not the binomial coefficient recurrence.
function countWeights(n:number,p:Rational):bigint[]{
  const sums=Array<bigint>(n+1).fill(0n);
  for(let x=0;x<2**n;x++){
    let w=1n,k=0;
    for(let j=0;j<n;j++){
      if((x>>j)&1){w*=p.num;k++;}
      else w*=p.den-p.num;
    }
    sums[k]+=w;
  }
  return sums;
}

test('worked ten-one example, zero and one chance cases, correlated copy counterexample',()=>{
  assert.deepEqual(estimate(10,10),R(1n));
  assert.deepEqual(samplingVariance(10,R(1n)),R(0n));
  assert.deepEqual(samplingVariance(10,R(1n,2n)),R(1n,40n));
  for(const k of [0,1])assert.deepEqual(samplingVariance(1,estimate(1,k)),R(0n));
  assert.deepEqual(samplingVariance(1,R(1n,2n)),R(1n,4n));
  const weights=countWeights(10,R(1n,2n));
  assert.equal(weights[10],1n);
  assert.equal(weights.reduce((x,y)=>x+y,0n),1024n);
  assert.deepEqual(equalTailPValue(10,10,R(1n,2n)),R(1n,512n));
  assert.ok(rejectNull(R(1n,512n),alpha));
  assert.deepEqual(confidenceInterval(10,10,alpha),{lower:691502n,upper:GRID,den:GRID});
  const L=Math.pow(1/40,1/10);
  assert.equal(L.toFixed(4),'0.6915');
  assert.ok(691502/1e6<=L&&L-691502/1e6<1e-6);
  assert.deepEqual(equalTailPValue(10,1,R(0n)),R(0n));
  assert.deepEqual(equalTailPValue(10,0,R(0n)),R(1n));
  assert.deepEqual(equalTailPValue(10,9,R(1n)),R(0n));
  assert.deepEqual(equalTailPValue(10,10,R(1n)),R(1n));
  // Correlated count is either 0 or 10 with equal probability.
  const phats=[estimate(10,0),estimate(10,10)].map(p=>Number(p.num)/Number(p.den));
  const mean=(phats[0]+phats[1])/2, variance=(phats[0]**2+phats[1]**2)/2-mean**2;
  assert.equal(mean,1/2);
  assert.equal(variance,1/4);
  assert.ok(variance>Number(samplingVariance(10,R(1n,2n)).num)/Number(samplingVariance(10,R(1n,2n)).den));
  assert.ok(confidenceInterval(10,0,alpha).upper<GRID/2n);
  assert.ok(confidenceInterval(10,10,alpha).lower>GRID/2n);
});

test('exact tails, sample mean expectation and variance agree with enumerating ordered outcomes',()=>{
  for(let n=1;n<=8;n++)for(let den=1n;den<=6n;den++)for(let a=0n;a<=den;a++){
    const p=R(a,den),weights=countWeights(n,p),total=den**BigInt(n);
    assert.equal(weights.reduce((x,y)=>x+y,0n),total);
    const first=weights.reduce((s,w,k)=>s+BigInt(k)*w,0n);
    const second=weights.reduce((s,w,k)=>s+BigInt(k*k)*w,0n);
    equalRatio(R(first,total*BigInt(n)),p);
    equalRatio(R(second*total-first*first,total*total*BigInt(n*n)),samplingVariance(n,p));
    for(let k=0;k<=n;k++){
      const lo=weights.slice(0,k+1).reduce((x,y)=>x+y,0n);
      const hi=weights.slice(k).reduce((x,y)=>x+y,0n);
      const t=binomialTails(n,k,p);
      assert.deepEqual(t,{lower:lo,upper:hi,den:total});
      const small=2n*(lo<hi?lo:hi);
      equalRatio(equalTailPValue(n,k,p),R(small>total?total:small,total));
    }
  }
});

test('exact interval endpoints bracket independently computed beta quantile fixtures; each tail bracket is tight',()=>{
  // Independent scipy.stats.beta.ppf reference endpoints rounded outward to 6 places.
  const data=[
    [10,0,R(1n,20n),0n,308498n],
    [10,10,R(1n,20n),691502n,GRID],
    [100,60,R(1n,20n),497209n,696706n],
    [20,12,R(1n,10n),393584n,782932n],
    [3,1,R(1n,100n),1669n,958600n],
    [1,0,R(1n,20n),0n,975000n],
    [1,1,R(1n,20n),25000n,GRID],
    [500,1,R(1n,20n),50n,11093n],
  ] as const;
  for(const [n,k,a,lower,upper] of data){
    const ci=confidenceInterval(n,k,a);
    assert.deepEqual(ci,{lower,upper,den:GRID});
    const below=(num:bigint,den:bigint)=>num*2n*a.den<=a.num*den;
    if(k>0){
      const here=binomialTails(n,k,R(lower,GRID)),next=binomialTails(n,k,R(lower+1n,GRID));
      assert.ok(below(here.upper,here.den));assert.ok(!below(next.upper,next.den));
    }
    if(k<n){
      const here=binomialTails(n,k,R(upper,GRID)),prev=binomialTails(n,k,R(upper-1n,GRID));
      assert.ok(below(here.lower,here.den));assert.ok(!below(prev.lower,prev.den));
    }
  }
});

test('exact null rejection and rounded interval noncoverage are bounded by alpha for all grid probabilities in small experiments',()=>{
  for(let n=1;n<=8;n++)for(const a of [R(1n,10n),alpha,R(1n,100n)]){
    const ci=Array.from({length:n+1},(_,k)=>confidenceInterval(n,k,a));
    for(let j=0n;j<=40n;j++){
      const p=R(j,40n),weights=countWeights(n,p);
      let rejected=0n,missed=0n;
      for(let k=0;k<=n;k++){
        const v=equalTailPValue(n,k,p);
        if(rejectNull(v,a))rejected+=weights[k];
        if(p.num*GRID<ci[k].lower*p.den||p.num*GRID>ci[k].upper*p.den){
          missed+=weights[k];
          assert.ok(rejectNull(v,a));
        }
      }
      const total=p.den**BigInt(n);
      assert.ok(rejected*a.den<=a.num*total);
      assert.ok(missed<=rejected);
    }
  }
  assert.equal(rejectNull(R(1n,20n),alpha),false);
  // n=1: p0 = α/2 at k=1 is exactly the accepted lower confidence endpoint.
  assert.deepEqual(equalTailPValue(1,1,R(1n,40n)),alpha);
});

test('calculator precision, valid and invalid inputs',()=>{
  const d=defaults(mathLab),rows=runMathLab(mathLab,d);
  assert.equal(rows[0].value,'1');
  assert.equal(rows[1].value,'1/2');
  assert.equal(rows[2].value,'√(1/40)');
  assert.equal(rows[3].value,'0');
  assert.equal(rows[4].value,'[0.691502, 1.000000] (outward rounded)');
  assert.equal(rows[5].value,'1/512 (exact)');
  assert.match(rows[7].value,/^Reject/);
  assert.deepEqual(parseProbability('.5'),R(1n,2n));
  assert.deepEqual(parseProbability('0.125'),R(1n,8n));
  assert.deepEqual(parseProbability('100/100'),R(1n));
  assert.deepEqual(parseProbability('0'),R(0n));
  assert.match(runMathLab(mathLab,{...d,p0:'1'})[7].value,/^Do not reject/);
  assert.match(runMathLab(mathLab,{...d,n:'500',k:'500'})[5].value,/0 < p-value < 0.000001/);
  for(const p0 of ['','1/0','2','1.1','-0.3','1e-2','0.123456789'])assert.throws(()=>runMathLab(mathLab,{...d,p0}));
  for(const n of ['0','501','1.2','-2'])assert.throws(()=>runMathLab(mathLab,{...d,n}));
  for(const k of ['-1','11','2.5'])assert.throws(()=>runMathLab(mathLab,{...d,k}));
});

test('guess agrees with the independently calculated starting example', () => {
  assert.equal(guess.choices[guess.answer], "1/512 (exact)");
});
