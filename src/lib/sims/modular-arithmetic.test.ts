import test from 'node:test';
import assert from 'node:assert/strict';
import {guess, mod, gcd, euclid, orderOrbit, parseInteger, mathLab} from './modular-arithmetic.ts';
import {defaults, runMathLab} from './math-lab.ts';
const refMod=(a:bigint,N:bigint)=>((a%N)+N)%N;

test('worked examples and all boundary conventions',()=>{
  assert.equal(mod(7n,5n),2n);
  assert.equal(mod(-2n,5n),3n);
  assert.equal(gcd(48n,18n),6n);
  const steps=euclid(48n,18n).steps;
  assert.deepEqual(steps.map(s=>[s.dividend,s.divisor,s.quotient,s.remainder]),[[48n,18n,2n,12n],[18n,12n,1n,6n],[12n,6n,2n,0n]]);
  assert.deepEqual(orderOrbit(2n,21n),[1n,2n,4n,8n,16n,11n,1n]);
  assert.deepEqual([0n,1n,2n,3n,4n].map(x=>mod(2n**x,4n)),[1n,2n,0n,0n,0n]);
  assert.throws(()=>orderOrbit(2n,4n),/gcd/);
  assert.equal(gcd(0n,0n),0n);
  assert.equal(gcd(-21n,0n),21n);
  assert.equal(gcd(0n,-8n),8n);
  assert.deepEqual(orderOrbit(0n,1n),[0n,0n]);
  assert.throws(()=>mod(1n,0n),/positive/);
  assert.throws(()=>mod(1n,-2n),/positive/);
});

test('signed residues and gcd agree with independent small integer enumeration',()=>{
  for(let x=-24;x<=24;x++)for(let y=-24;y<=24;y++){
    let d=0;
    for(let j=1;j<=Math.max(Math.abs(x),Math.abs(y));j++)if(x%j===0&&y%j===0)d=j;
    const a=BigInt(x), b=BigInt(y);
    const data=euclid(a,b);
    assert.equal(data.gcd,BigInt(d));
    data.steps.forEach(({dividend,divisor,quotient,remainder})=>{
      assert.equal(dividend,quotient*divisor+remainder);
      assert.ok(remainder>=0n&&remainder<divisor);
    });
    for(let n=1;n<=16;n++){
      const N=BigInt(n), r=BigInt(x-n*Math.floor(x/n)), s=BigInt(y-n*Math.floor(y/n));
      assert.equal(mod(a,N),r);
      assert.equal(mod(a+b,N),refMod(r+s,N));
      assert.equal(mod(a*b,N),refMod(r*s,N));
    }
  }
});

test('first return exists exactly for units, checked by independently computing integer powers',()=>{
  for(let N=1n;N<=32n;N++)for(let a=-N;a<=N;a++){
    const isUnit=Array.from({length:Number(N)},(_,j)=>BigInt(j)).some(j=>refMod(a*j,N)===refMod(1n,N));
    assert.equal(gcd(a,N)===1n,isUnit);
    const powers=Array.from({length:Number(N)+1},(_,j)=>refMod(a**BigInt(j),N));
    const r=powers.findIndex((x,j)=>j>0&&x===powers[0]);
    assert.equal(r>0,isUnit);
    if(isUnit){
      const orbit=orderOrbit(a,N);
      assert.deepEqual(orbit,powers.slice(0,r+1));
      assert.equal(new Set(orbit.slice(0,-1)).size,r);
      for(let j=0n;j<3n;j++)assert.equal(mod(a**(j+BigInt(r)),N),refMod(a**j,N));
    }else assert.throws(()=>orderOrbit(a,N),/gcd/);
  }
});

test('integer values beyond Number safe range stay exact, and invalid inputs are rejected',()=>{
  const x=1234567890123456789012345678901234567890n;
  assert.equal(parseInteger(String(x),'x'),x);
  assert.equal(gcd(x*3n,x*7n),x);
  assert.equal(mod(-x,10n),0n);
  assert.equal(mod(-x-2n,10n),8n);
  assert.equal(mod(-x-2n,97n),refMod(-x-2n,97n));
  assert.throws(()=>parseInteger('1e9','x'),/integer/);
  assert.throws(()=>parseInteger('9'.repeat(41),'x'),/40/);
  const d=defaults(mathLab);
  assert.equal(runMathLab(mathLab,d)[7].value,'6');
  assert.equal(runMathLab(mathLab,{a:'-2',b:'0',N:'5'})[0].value,'3');
  assert.equal(runMathLab(mathLab,{a:'2',b:'0',N:'4'})[7].value,'Undefined: a and N are not coprime.');
  assert.throws(()=>runMathLab(mathLab,{...d,N:'0'}),/1 to 256/);
  assert.throws(()=>runMathLab(mathLab,{...d,N:'257'}),/1 to 256/);
});

test('guess agrees with the independently calculated starting example', () => {
  assert.equal(guess.choices[guess.answer], "6");
});
