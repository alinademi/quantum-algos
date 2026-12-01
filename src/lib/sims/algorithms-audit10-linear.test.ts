import test from 'node:test';
import assert from 'node:assert/strict';
import {lab as ramsey,guess as ramseyGuess} from './hamiltonian-learning.ts';
import {lab as hhl,guess as hhlGuess} from './hhl.ts';
import {lab as inverse,guess as inverseGuess,inversePolynomial,chebyshevCoefficients,chebyshevInverse} from './linear-solvers.ts';
import {lab as ode,guess as odeGuess,historyCondition,eulerHistory} from './differential-equations.ts';
import {type Step} from './gate-lab.ts';
const close=(x:number,y:number,tol=1e-11)=>assert.ok(Math.abs(x-y)<=tol*Math.max(1,Math.abs(y)),x+' != '+y);
const relative=(x:number,y:number,tol=2e-7)=>y===0?assert.equal(x,0):assert.ok(Math.abs(x/y-1)<=tol,x+' != '+y);
const get=(s:Step,key:string)=>Number(s.rows!.find(r=>r.label===key)!.value);
const rowText=(s:Step,key:string)=>s.rows!.find(r=>r.label===key)!.value;
const input=(name:string)=>name==='0'?[[1,0],[0,0]]:name==='1'?[[0,0],[1,0]]:name==='+'?[[Math.SQRT1_2,0],[Math.SQRT1_2,0]]:[[Math.SQRT1_2,0],[0,Math.SQRT1_2]];
const norm=(s:{re:number,im:number}[])=>s.reduce((p,z)=>p+z.re*z.re+z.im*z.im,0);
test('Ramsey all 48 settings: independent overlap of evolved ket with eigenstates and alias interval',()=>{
 for(const omega of [1,2,3,5])for(const t of [.5,1,2,3,4,8])for(const axis of ['X','Y']){
  const step=ramsey.run({omega:String(omega),t:String(t),axis})[0],p=Math.cos(omega*t/2-(axis==='Y'?Math.PI/4:0))**2;
  close(step.distribution!.p[0],p);close(step.distribution!.p[1],1-p);close(step.distribution!.p.reduce((a,b)=>a+b),1);
  const phase=omega*t-2*Math.PI*Math.floor((omega*t+Math.PI)/(2*Math.PI));
  close(get(step,'Principal frequency (from ideal means)'),phase/t,5e-6);
  close(get(step,'Unwrapped frequency (from ideal means)'),omega);
  const durations=rowText(step,'Multi-time probe durations').split(', ').map(Number);
  const expected=[.5];while(expected.at(-1)!*2<t)expected.push(expected.at(-1)!*2);if(t!==expected.at(-1))expected.push(t);
  assert.deepEqual(durations,expected);
  close(get(step,'Total wait for one X and one Y probe per duration'),2*expected.reduce((a,b)=>a+b,0));
 }
 assert.equal(ramseyGuess.answer,1);
 assert.throws(()=>ramsey.run({omega:'5',t:'1',axis:'Z'}));
});
test('HHL all 12 settings: direct reciprocal weighting, full pre-flag amplitudes, exact forbidden support',()=>{
 for(const a of [.25,.5,1])for(const name of ['+','0','1','+i']){
  const steps=hhl.run({a:String(a),input:name}),[x,y]=input(name),last=steps.at(-1)!;
  const expected=[0,1,2,3].map(i=>i===0?[0,0]:i===1?x:i===2?y.map(v=>v*Math.sqrt(1-a*a)):y.map(v=>v*a));
  for(const step of steps)close(norm(step.state!),1);
  steps[2].state!.forEach((z,i)=>{const [r,m]=expected[i];if(r===0)assert.equal(Math.abs(z.re),0);else close(z.re,r);if(m===0)assert.equal(Math.abs(z.im),0);else close(z.im,m);});
  const sx=x[0]**2+x[1]**2,sy=y[0]**2+y[1]**2,p=(sx+a*a*sy)/(sx+sy);
  close(last.condition!.p,p);if(p===1)assert.equal(last.condition!.p,1);
  for(const [i,v] of [x,y.map(z=>a*z)].entries()){close(last.state![i].re,v[0]/Math.sqrt(sx+a*a*sy));close(last.state![i].im,v[1]/Math.sqrt(sx+a*a*sy));}
 }
 assert.equal(hhlGuess.answer,0);assert.throws(()=>hhl.run({a:'0',input:'+'}));
});
// Exact rational oracle independent of floating-point cosine and binomial recurrence.
type Rat=[bigint,bigint];
const add=(x:Rat,y:Rat):Rat=>[x[0]*y[1]+y[0]*x[1],x[1]*y[1]];
const mul=(x:Rat,y:Rat):Rat=>[x[0]*y[0],x[1]*y[1]];
const neg=(x:Rat):Rat=>[-x[0],x[1]];
const sub=(x:Rat,y:Rat)=>add(x,neg(y));
const num=(x:Rat)=>{if(x[0]===0n)return 0;const s=x[0]<0n?-1:1,top=(x[0]<0n?-x[0]:x[0]).toString(),bot=x[1].toString();return s*Number(top.slice(0,16))/Number(bot.slice(0,16))*10**(Math.max(0,top.length-16)-Math.max(0,bot.length-16));};
const choose=(n:number,k:number)=>{let z=1n;for(let i=1;i<=k;i++)z=z*BigInt(n-i+1)/BigInt(i);return z;};
function exactPoly(x:Rat,b:number,d:number):Rat{
 // T_j(p/q)=N_j/q^j, recurrence N_j=2pN_{j-1}−q²N_{j-2}.
 const [p,q]=x,N=[1n,p];for(let j=2;j<2*d;j++)N.push(2n*p*N[j-1]-q*q*N[j-2]);
 const den=2n**BigInt(2*b)*q**BigInt(2*d-1);let total=0n;
 for(let j=0;j<Math.min(b,d);j++){
  let tail=0n;for(let k=b+j+1;k<=2*b;k++)tail+=choose(2*b,k);
  total+=(j%2?-4n:4n)*tail*N[2*j+1]*q**BigInt(2*d-2*j-2);
 }
 return [total,den];
}
test('Inverse all 112 settings: exact rational Chebyshev and geometric errors, state and fidelity',()=>{
 for(const [a,b,p,q] of [[.25,96,1n,4n],[.5,22,1n,2n],[.75,9,3n,4n],[1,5,1n,1n]] as const)
 for(const d of [1,2,4,8,16,32,64]){
  const x:Rat=[p,q],one:Rat=[1n,1n],k=BigInt(d),error:Rat=[(q*q-p*p)**k,q**(2n*k)],v=exactPoly(x,b,d),w=exactPoly(one,b,d);
  const errors=[num(error),Math.abs(num(sub(one,mul(x,v)))),Math.abs(num(sub(one,w)))];
  for(const name of ['+','0','1','+i']){
   const [exact,g,c]=inverse.run({a:String(a),d:String(d),input:name});
   relative(get(g,'Relative inverse error at a'),errors[0]);relative(get(c,'Chebyshev relative error at a'),errors[1]);relative(get(c,'Chebyshev relative error at 1'),errors[2]);
   const [u,z]=input(name);
   for(const [i,[pa,p1]] of [[1/a,1],[(1-errors[0])/a,1],[num(v),num(w)]].entries()){
    const state=[exact,g,c][i].state!,n=Math.hypot(...u.map(t=>t*pa),...z.map(t=>t*p1));
    close(norm(state),1);close(state[0].re,u[0]*pa/n);close(state[0].im,u[1]*pa/n);close(state[1].re,z[0]*p1/n);close(state[1].im,z[1]*p1/n);
   }
   const [pa,p1]=[num(v)*a,num(w)];
   const delta=num(sub(w,mul(x,v))),expected=name==='0'||name==='1'||a===1?0:(a*delta)**2/((1+a*a)*(pa*pa+(a*p1)**2));
   relative(get(c,'Chebyshev solution infidelity'),expected);
  }
 }
 assert.equal(inverseGuess.answer,1);assert.equal(inversePolynomial(0,3),0);assert.equal(chebyshevInverse(0,[1,2]),0);
 close(inversePolynomial(1e-12,3)/1e-12,3);
 assert.ok(chebyshevCoefficients(600,1)[0]>1);assert.throws(()=>inverse.run({a:'0',d:'1',input:'+'}));
});
function eigSym(matrix:number[][]){
 // Jacobi rotations, independent of Sturm bisection.
 const n=matrix.length;
 for(let k=0;k<100*n*n;k++){
  let r=0,s=1;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(Math.abs(matrix[i][j])>Math.abs(matrix[r][s])){r=i;s=j;}
  if(Math.abs(matrix[r][s])<1e-13)break;
  const t=.5*Math.atan2(2*matrix[r][s],matrix[s][s]-matrix[r][r]),c=Math.cos(t),z=Math.sin(t),rr=matrix[r][r],ss=matrix[s][s],rs=matrix[r][s];
  for(let j=0;j<n;j++)if(j!==r&&j!==s){const u=matrix[r][j],v=matrix[s][j];matrix[r][j]=matrix[j][r]=c*u-z*v;matrix[s][j]=matrix[j][s]=z*u+c*v;}
  matrix[r][r]=c*c*rr-2*c*z*rs+z*z*ss;matrix[s][s]=z*z*rr+2*c*z*rs+c*c*ss;matrix[r][s]=matrix[s][r]=0;
 }
 const e=matrix.map((r,i)=>r[i]);return Math.sqrt(Math.max(...e)/Math.min(...e));
}
test('ODE all 15 settings: independent exact forward substitution and Jacobi eigensolver',()=>{
 for(const a of [.5,1,2])for(const n of [2,4,8,16,32]){
  const steps=ode.run({a:String(a),n:String(n)}),q=1-a/n,y=[1];
  for(let j=0;j<n;j++)y.push(y[j]-a/n*y[j]);
  const mass=y.reduce((s,v)=>s+v*v,0);
  steps.forEach((s,j)=>{close(get(s,'Euler value'),y[j],5e-6);close(get(s,'Exact value'),Math.exp(-a*j/n),5e-6);close(get(s,'History-state probability'),y[j]**2/mass,5e-6);if(q===0&&j>0)assert.equal(get(s,'History-state probability'),0);});
  const M=Array.from({length:n+1},(_,i)=>Array.from({length:n+1},(_,j)=>i===j?1:i===j+1?-q:0));
  const MtM=M.map((_,i)=>M.map((_,j)=>M.reduce((s,r)=>s+r[i]*r[j],0)));
  const cond=eigSym(MtM);close(historyCondition(q,n),cond,1e-10);close(historyCondition(-q,n),cond,1e-10);
  close(get(steps.at(-1)!,'Matrix condition number (2-norm)'),cond,5e-6);
 }
 assert.equal(historyCondition(.8,0),1);assert.throws(()=>eulerHistory(Number.MAX_VALUE,2));assert.equal(odeGuess.answer,0);assert.throws(()=>ode.run({a:'2',n:'0'}));
});
