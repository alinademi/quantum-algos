// Independent check of #395's angle interpretations, finite UI domains and rotational equivalence classes.
import assert from 'node:assert/strict';
import * as d from '../../src/lib/sims/distance-measures.ts';
const rad=Math.PI/180, close=(a,b,tol=2e-12)=>assert.ok(Math.abs(a-b)<=tol,`${a} != ${b}`);
const states=[{angle:0,len:100},{angle:90,len:100}];
// Direct Born calculation from real kets, independent of Bloch helper.
for(const [angle,wanted] of [[0,.5],[315,Math.SQRT1_2],[270,.5],[45,0]]){
  const m=angle*rad/2, a=Math.cos(m)**2, b=(Math.cos(m)+Math.sin(m))**2/2;
  close(Math.abs(a-b),wanted); close(d.stateGap(...states,angle),wanted);
  close(d.stateGuessChance(...states,angle),(1+wanted)/2);
}
assert.equal(d.bestStateAxis(...states),315);
assert.equal(d.guess.choices[d.guess.answer],'About 71%');
// Exhaustive single-state/own-axis domain, including all integer radii and angles.
const cos=Array.from({length:360},(_,i)=>Math.cos(i*rad));
const sin=Array.from({length:360},(_,i)=>Math.sin(i*rad));
let odds=0;
for(let length=0;length<=100;length++)for(let angle=0;angle<360;angle++){
  const s={angle,len:length}, r=length/100;
  for(let axis=0;axis<360;axis++){
    const want=(1+r*(cos[angle]*cos[axis]+sin[angle]*sin[axis]))/2;
    close(d.stateChance(s,axis),want); odds++;
  }
}
// Joint T,F depend only on both radii and relative angle. Exhaust every such class.
// Compute reference T from Cartesian distance and F from determinant/trace identity.
let pairClasses=0;
for(let al=0;al<=100;al++)for(let bl=0;bl<=100;bl++)for(let delta=0;delta<360;delta++){
  const a={angle:0,len:al},b={angle:delta,len:bl},r=al/100,s=bl/100;
  const t=Math.hypot(s*sin[delta],r-s*cos[delta])/2;
  const f=(1+r*s*cos[delta])/2+2*Math.sqrt((1-r*r)*(1-s*s)/16);
  const got=d.stateMetrics(a,b); close(got.t,t);close(got.f,f);
  const mu=d.bestStateAxis(a,b);
  const expectedGap=Math.abs((r-s*cos[delta])*Math.cos(mu*rad)-s*sin[delta]*Math.sin(mu*rad))/2;
  close(expectedGap,t); close(d.stateGap(a,b,mu),t);
  pairClasses++;
}
// Rotated cases check best-axis covariance at every absolute angle, on all presets.
for(const p of d.PRESETS)for(let angle=0;angle<360;angle++){
  const a={...p.a,angle:(p.a.angle+angle)%360},b={...p.b,angle:(p.b.angle+angle)%360};
  const r=d.stateMetrics(a,b), before=d.stateMetrics(p.a,p.b);
  close(r.t,before.t);close(r.f,before.f);close(d.stateGap(a,b,d.bestStateAxis(a,b)),r.t);
}
console.log(`${odds} single-state/axis settings; ${pairClasses} relative-angle/radius pair classes; ${360*d.PRESETS.length} rotated preset pairs; 4 angle readings and Guess passed`);
