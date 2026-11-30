import test from 'node:test';
import assert from 'node:assert/strict';
import { guess, toCartesian, toSpherical, mathLab, type Point3 } from './spherical-coordinates.ts';
import { defaults, runMathLab } from './math-lab.ts';
import { fromBloch, bloch, rng, norm2 } from '../quantum.ts';

const close = (actual: number, expected: number, tol = 1e-8) =>
  assert.ok(Math.abs(actual-expected)<=tol, `${actual} != ${expected}`);
const point = (a:Point3,b:Point3) => a.forEach((v,j)=>close(v,b[j]));
const angleClose = (a:number,b:number) => close(Math.atan2(Math.sin(a-b),Math.cos(a-b)),0);

test('Text examples and myth: unit equator, standard angles, poles and origin', () => {
  point(toCartesian(1,Math.PI/2,Math.PI/2),[0,1,0]);
  const p=toCartesian(1,Math.PI/3,Math.PI/4);
  point(p,[Math.sqrt(6)/4,Math.sqrt(6)/4,.5]);
  close(p.reduce((s,x)=>s+x*x,0),1);
  for(const phi of [0,Math.PI/2,Math.PI,2*Math.PI]) {
    assert.deepEqual(toCartesian(1,0,phi),[0,0,1]);
    assert.deepEqual(toCartesian(1,Math.PI,phi),[0,0,-1]);
    assert.deepEqual(toCartesian(0,Math.PI/2,phi),[0,0,0]);
  }
  assert.deepEqual(toSpherical([0,0,1]),{r:1,theta:0,phi:null});
  assert.deepEqual(toSpherical([0,0,-1]),{r:1,theta:Math.PI,phi:null});
  assert.deepEqual(toSpherical([0,0,0]),{r:0,theta:null,phi:null});
  // arctan(y/x) confuses opposite quadrants and cannot use x=0.
  close(Math.atan(1/1),Math.atan(-1/-1));
  close(toSpherical([1,1,0]).phi!,Math.PI/4);
  close(toSpherical([-1,-1,0]).phi!,5*Math.PI/4);
  close(toSpherical([0,1,0]).phi!,Math.PI/2);
  assert.equal(toSpherical([1,-1e-16,0]).phi,0);
  assert.equal(toSpherical([1,-0,0]).phi,0);
});

test('Forward and inverse coordinate maps, length invariant, wrapping and random Cartesian points',()=>{
  const random=rng(774);
  for(let j=0;j<300;j++){
    const r=random()*100, theta=random()*Math.PI,phi=(random()-.5)*8*Math.PI,p=toCartesian(r,theta,phi);
    close(p.reduce((s,x)=>s+x*x,0),r*r);
    const s=toSpherical(p);
    close(s.r,r);close(s.theta!,theta);angleClose(s.phi!,phi);
    assert.ok(s.phi!>=0&&s.phi!<2*Math.PI);
    point(toCartesian(r,theta,phi+2*Math.PI),p);
    const q=Array.from({length:3},()=>200*random()-100) as Point3, u=toSpherical(q);
    point(toCartesian(u.r,u.theta!,u.phi!),q);
  }
  // Close to the poles, atan2 retains the small angles and distinguishes their azimuths.
  for (const theta of [1e-8, Math.PI-1e-8]){
    const s=toSpherical(toCartesian(1,theta,Math.PI/6));
    close(s.theta!,theta,1e-12); angleClose(s.phi!,Math.PI/6);
  }
});

test('Unit sphere forward map equals the independently constructed pure-qubit Bloch vector',()=>{
  const random=rng(23);
  for(const [theta,phi] of [[0,1],[Math.PI,2],[Math.PI/2,Math.PI/2],
    ...Array.from({length:200},()=>[random()*Math.PI,random()*2*Math.PI])]){
    const state=fromBloch(theta,phi);
    close(norm2(state),1);
    point(bloch(state),toCartesian(1,theta,phi));
  }
  point(bloch(fromBloch(0,0)),bloch(fromBloch(0,Math.PI/2)));
  point(bloch(fromBloch(Math.PI,0)),bloch(fromBloch(Math.PI,Math.PI/2)));
});

test('Lab validation, approximate outputs, signed azimuth wrapping and degenerate directions',()=>{
  const rows=runMathLab(mathLab,defaults(mathLab));
  assert.equal(rows[0].value,'≈ (0, 1, 0)');
  assert.equal(rows[2].value,'≈ 90°');assert.equal(rows[3].value,'≈ 90°');
  const south=runMathLab(mathLab,{r:'2',theta:'180',phi:'45'});
  assert.equal(south[0].value,'≈ (0, 0, -2)');assert.equal(south[2].value,'≈ 180°');assert.equal(south[3].value,'Undefined');
  const origin=runMathLab(mathLab,{r:'0',theta:'45',phi:'90'});
  assert.equal(origin[2].value,'Undefined');assert.equal(origin[3].value,'Undefined');
  assert.equal(runMathLab(mathLab,{r:'1',theta:'90',phi:'-90'})[3].value,'≈ 270°');
  for (const phi of ['360','-360','720','-720'])
    assert.equal(runMathLab(mathLab,{r:'1',theta:'90',phi})[3].value,'≈ 0°');
  for(const [key,value] of [['r','-1'],['r','101'],['theta','181'],['theta','-1'],['phi','721'],['phi','-721'],['r',''],['theta','NaN'],['phi','1e2']]){
    assert.throws(()=>runMathLab(mathLab,{...defaults(mathLab),[key]:value}),RangeError);
  }
});

test('subnormal inverse coordinates retain their angular direction',()=>{
  const m=Number.MIN_VALUE;
  const s=toSpherical([m,m,m]);
  close(s.theta!,Math.atan(Math.SQRT2));close(s.phi!,Math.PI/4);
  close(toSpherical([m,m,1]).phi!,Math.PI/4);
  close(toSpherical([m,m,Number.MAX_VALUE]).phi!,Math.PI/4);
});
test('guess agrees with the independently calculated starting example', () => {
  assert.equal(guess.choices[guess.answer], "≈ (0, 1, 0)");
});
