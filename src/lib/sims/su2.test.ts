import test from 'node:test';
import assert from 'node:assert/strict';
import { c, add, sub, mul, scale, abs, I, X, Y, Z, H, S, T, RX, RY, RZ, P, expi, matMul, dagger, matVec, fromBloch, bloch, norm2, rng, type Matrix, type C } from '../quantum.ts';
import { guess, su2Matrix, normalizeAxis, rotateVector, det2, withPhase, rotationStudy, mathLab } from './su2.ts';
import type { Point3 } from './spherical-coordinates.ts';
import { runMathLab, defaults } from './math-lab.ts';

const close=(a:number,b:number,tol=1e-9)=>assert.ok(Math.abs(a-b)<=tol,`${a} != ${b}`);
const zclose=(a:C,b:C)=>close(abs(sub(a,b)),0);
const mclose=(a:Matrix,b:Matrix)=>a.forEach((row,j)=>row.forEach((z,k)=>zclose(z,b[j][k])));
const pclose=(a:Point3,b:Point3)=>a.forEach((v,j)=>close(v,b[j]));
const vclose=(a:C[],b:C[])=>a.forEach((z,j)=>zclose(z,b[j]));
const smul=(s:C,m:Matrix)=>m.map(row=>row.map(z=>mul(s,z)));
const madd=(a:Matrix,b:Matrix)=>a.map((row,j)=>row.map((z,k)=>add(z,b[j][k])));
const pauli=(v:Point3)=>v.map((x,j)=>smul(c(x),[X,Y,Z][j])).reduce(madd);
const dot=(a:Point3,b:Point3)=>a.reduce((s,x,j)=>s+x*b[j],0);
const cross=([a,b,d]:Point3,[x,y,z]:Point3):Point3=>[b*z-d*y,d*x-a*z,a*y-b*x];
const identityMinus=smul(c(-1),I);
const rho=(r:Point3)=>smul(c(.5),madd(I,pauli(r)));

// Generic matrix exponential, independent of the cosine-sine simplification.
function exponential(m:Matrix): Matrix {
  let term=I, result=I;
  for(let k=1;k<=70;k++){
    term=smul(c(1/k),matMul(term,m));
    result=madd(result,term);
  }
  return result;
}

test('Text examples, myth and hypotheses: z quarter turn, full and double turn, global phase, non-unit axis',()=>{
  const z:Point3=[0,0,1], start=[c(Math.SQRT1_2),c(Math.SQRT1_2)];
  const v=su2Matrix(z,Math.PI/2), s=matVec(v,start);
  mclose(v,RZ(Math.PI/2));
  const phase=expi(-Math.PI/4);
  vclose(s,[scale(phase,Math.SQRT1_2),mul(c(0,Math.SQRT1_2),phase)]);
  pclose(bloch(start),[1,0,0]); pclose(bloch(s),[0,1,0]);
  pclose(rotateVector(z,Math.PI/2,[1,0,0]),[0,1,0]);
  mclose(su2Matrix(z,2*Math.PI),identityMinus);
  mclose(su2Matrix(z,4*Math.PI),I);
  vclose(matVec(su2Matrix(z,2*Math.PI),start),start.map(x=>scale(x,-1)));
  pclose(bloch(matVec(su2Matrix(z,2*Math.PI),start)),bloch(start));
  mclose(withPhase(su2Matrix(z,2*Math.PI),Math.PI),I);
  for(const angle of [0,Math.PI/2,Math.PI,2*Math.PI,4*Math.PI])
    mclose(withPhase(su2Matrix(z,angle),angle/2),P(angle));
  const notUnit=smul(c(0,-2),X);
  mclose(matMul(dagger(notUnit),notUnit),smul(c(4),I));
  assert.notDeepEqual(notUnit,I);
});

test('Pauli product, SU(2) and matrix exponential, 3D rotation and density conjugation, random axes and angles',()=>{
  const random=rng(709);
  const sample=()=>Array.from({length:3},()=>2*random()-1) as Point3;
  const bases:Point3[]=[[1,0,0],[0,1,0],[0,0,1]];
  for(let j=0;j<110;j++){
    const a=sample(), b=sample(), n=normalizeAxis(a), angle=(random()-.5)*8*Math.PI;
    mclose(matMul(pauli(a),pauli(b)),madd(smul(c(dot(a,b)),I),smul(c(0,1),pauli(cross(a,b)))));
    mclose(matMul(pauli(n),pauli(n)),I);
    const v=su2Matrix(a,angle), vm=exponential(smul(c(0,-angle/2),pauli(n)));
    mclose(v,vm);mclose(matMul(dagger(v),v),I);zclose(det2(v),c(1));
    mclose(su2Matrix(a,2*Math.PI),identityMinus);mclose(su2Matrix(a,4*Math.PI),I);
    pclose(rotateVector(a,angle,n),n);
    const basisRot=bases.map(r=>rotateVector(a,angle,r));
    for(let k=0;k<3;k++)for(let l=0;l<3;l++)close(dot(basisRot[k],basisRot[l]),k===l?1:0);
    close(dot(basisRot[0],cross(basisRot[1],basisRot[2])),1);
    // Any Bloch radius up to one, not only pure states, has the stated conjugation.
    const r=normalizeAxis(b).map(x=>x*0.7) as Point3, rRot=rotateVector(a,angle,r);
    mclose(matMul(matMul(v,rho(r)),dagger(v)),rho(rRot));
    mclose(matMul(matMul(identityMinus,rho(r)),dagger(identityMinus)),rho(r));
    close(Math.hypot(...rRot),Math.hypot(...r));
    const gamma=(random()-.5)*8*Math.PI, theta=random()*Math.PI, phi=random()*2*Math.PI;
    const study=rotationStudy(a,angle,theta,phi,gamma);
    close(norm2(study.transformedV),1);close(norm2(study.transformedU),1);
    close(study.unitaryError,0);close(study.rotationError,0);
    pclose(study.rV,study.rRot);pclose(study.rU,study.rRot);
    zclose(det2(study.u),expi(2*gamma));
    // Composition respects the order of the matrices; negation leaves conjugation unchanged.
    const w=su2Matrix(b,-angle/3), product=matMul(w,v), state=fromBloch(theta,phi);
    pclose(bloch(matVec(product,state)),rotateVector(b,-angle/3,rotateVector(a,angle,bloch(state))));
    pclose(bloch(matVec(smul(c(-1),v),state)),bloch(matVec(v,state)));
  }
  for(const angle of [0,Math.PI/2,-Math.PI/3,2*Math.PI]){
    mclose(su2Matrix(bases[0],angle),RX(angle));mclose(su2Matrix(bases[1],angle),RY(angle));mclose(su2Matrix(bases[2],angle),RZ(angle));
  }
});

test('Every generated U(2) admits phase removal and SU(2) axis-angle reconstruction, including either square root',()=>{
  const random=rng(555);
  const cases:Matrix[]=[I,H,S,T,X,Y,Z,identityMinus];
  for(let j=0;j<100;j++){
    const [a,b,d,g]=Array.from({length:4},()=>8*Math.PI*(random()-.5));
    cases.push(smul(expi(g),matMul(RX(a),matMul(RY(b),RZ(d)))));
  }
  for(const u of cases){
    const det=det2(u);close(abs(det),1);
    const half=Math.atan2(det.im,det.re)/2;
    for(const gamma of [half,half+Math.PI]){
      const v=smul(expi(-gamma),u);
      zclose(det2(v),c(1));
      zclose(v[1][0],c(-v[0][1].re,v[0][1].im));
      zclose(v[1][1],c(v[0][0].re,-v[0][0].im));
      const q:Point3=[-v[0][1].im,-v[0][1].re,-v[0][0].im];
      close(v[0][0].re**2+dot(q,q),1);
      const angle=2*Math.atan2(Math.hypot(...q),v[0][0].re);
      const n:Point3=Math.hypot(...q)<1e-12?[1,0,0]:q;
      mclose(su2Matrix(n,angle),v);mclose(withPhase(su2Matrix(n,angle),gamma),u);
      const input=fromBloch(.4,1.3);
      pclose(bloch(matVec(u,input)),rotateVector(n,angle,bloch(input)));
    }
  }
});

test('Lab display and input validation at both full turn endpoints and phase-equivalent variants',()=>{
  const rows=runMathLab(mathLab,defaults(mathLab));
  const read=(label:string)=>rows.find(row=>row.label===label)?.value;
  assert.equal(read('SU(2) rotation matrix V'),'≈ [-1 + 0i, 0 + 0i] ; [0 + 0i, -1 + 0i]');
  assert.equal(read('Bloch vector after V'),read('Initial Bloch vector'));
  assert.equal(read('Bloch vector after U'),read('Initial Bloch vector'));
  assert.equal(runMathLab(mathLab,{...defaults(mathLab),alpha:'720'})[1].value,'≈ [1 + 0i, 0 + 0i] ; [0 + 0i, 1 + 0i]');
  assert.equal(runMathLab(mathLab,{...defaults(mathLab),gamma:'180'})[3].value,'≈ [1 + 0i, 0 + 0i] ; [0 + 0i, 1 + 0i]');
  for(const [key,value] of [['axis','0,0,0'],['axis','1,2'],['axis','1,2,101'],['axis','1,2,NaN'],
    ['alpha','721'],['theta','-1'],['theta','181'],['phi','-721'],['gamma','721'],['gamma',''],['alpha','1e2']])
    assert.throws(()=>runMathLab(mathLab,{...defaults(mathLab),[key]:value}),RangeError);
});

test('normalization retains direction for finite extreme axes',()=>{
  for(const m of [Number.MIN_VALUE,Number.MAX_VALUE]){
    const axis:Point3=[m,m,0], n=normalizeAxis(axis);
    close(n[0],Math.SQRT1_2);close(n[1],Math.SQRT1_2);close(n[2],0);
    const d=det2(su2Matrix(axis,Math.PI));
    close(d.re,1);close(d.im,0);
  }
});
test('Unicode minus parses the same axis and angles as ASCII minus',()=>{
  const a={...defaults(mathLab),axis:'−1, 2, −3',alpha:'−90',phi:'−45',gamma:'−180'};
  const b=Object.fromEntries(Object.entries(a).map(([k,v])=>[k,v.replaceAll('−','-')]));
  assert.deepEqual(runMathLab(mathLab,a),runMathLab(mathLab,b));
});
test('negative angle range errors use the same Unicode minus as the hints',()=>{
  for(const key of ['alpha','phi','gamma'])
    assert.throws(()=>runMathLab(mathLab,{...defaults(mathLab),[key]:'-721'}),/between −720 and 720/);
});
test('guess agrees with the independently calculated starting example', () => {
  assert.equal(guess.choices[guess.answer], "≈ (1, 0, 0)");
});
