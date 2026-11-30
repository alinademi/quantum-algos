import { makeGuess } from '../guess.ts';
// Axis-angle SU(2) matrices and the corresponding 3D rotations.
import { defaults, runMathLab, InputError, type MathLab } from './math-lab.ts';
import { c, mul, sub, expi, abs, matMul, dagger, matVec, fromBloch, bloch, type Matrix, type C } from '../quantum.ts';
import type { Point3 } from './spherical-coordinates.ts';

export function normalizeAxis(axis: Point3): Point3 {
  if (!axis.every(Number.isFinite)) throw new InputError('Axis coordinates must be finite numbers.');
  const length = Math.hypot(...axis);
  if (length <= 0 || !Number.isFinite(length)) throw new InputError('The rotation axis needs a finite, nonzero length.');
  return axis.map(x => x / length) as Point3;
}

export function su2Matrix(axis: Point3, alpha: number): Matrix {
  if (!Number.isFinite(alpha)) throw new InputError('The rotation angle must be finite.');
  const [x, y, z] = normalizeAxis(axis), p = Math.cos(alpha / 2), s = Math.sin(alpha / 2);
  return [[c(p, -s*z), c(-s*y, -s*x)], [c(s*y, -s*x), c(p, s*z)]];
}

export function rotateVector(axis: Point3, alpha: number, r: Point3): Point3 {
  if (!Number.isFinite(alpha) || !r.every(Number.isFinite)) throw new InputError('Angle and vector coordinates must be finite.');
  const n = normalizeAxis(axis), [x, y, z] = n, [a, b, d] = r;
  const dot = x*a + y*b + z*d;
  const cross: Point3 = [y*d-z*b, z*a-x*d, x*b-y*a];
  const s = Math.sin(alpha), p = Math.cos(alpha);
  return r.map((v, j) => p*v+s*cross[j]+(1-p)*dot*n[j]) as Point3;
}

export const det2 = (u: Matrix): C => sub(mul(u[0][0], u[1][1]), mul(u[0][1], u[1][0]));
export const withPhase = (u: Matrix, gamma: number): Matrix => u.map(row => row.map(z => mul(expi(gamma), z)));

export function rotationStudy(axis: Point3, alpha: number, theta: number, phi: number, gamma: number) {
  if (!Number.isFinite(theta) || theta < 0 || theta > Math.PI || !Number.isFinite(phi) || !Number.isFinite(gamma))
    throw new InputError('The initial polar angle must be from 0 to pi; azimuth and phase must be finite.');
  const n = normalizeAxis(axis), v = su2Matrix(axis, alpha), u = withPhase(v, gamma);
  const start = fromBloch(theta, phi), r = bloch(start), transformedV = matVec(v, start), transformedU = matVec(u, start);
  const rV = bloch(transformedV), rU = bloch(transformedU), rRot = rotateVector(axis, alpha, r);
  const uu = matMul(dagger(u), u);
  const unitaryError = Math.max(...uu.flatMap((row,j) => row.map((z,k) => abs(sub(z,c(j===k ? 1 : 0))))));
  const rotationError = Math.hypot(...rU.map((x, j) => x - rRot[j]));
  return { n, v, u, start, r, transformedV, transformedU, rV, rU, rRot, unitaryError, rotationError };
}

const fmt = (x:number) => Number(x.toFixed(10)).toString();
const ztext = (z:C) => fmt(z.re) + (z.im<0&&fmt(z.im)!=='0'?' − ':' + ') + fmt(Math.abs(z.im))+'i';
const matrixText = (u:Matrix) => '≈ '+u.map(row=>'['+row.map(ztext).join(', ')+']').join(' ; ');
const ketText = (s:C[]) => '≈ ['+s.map(ztext).join(', ')+']ᵀ';
const pointText = (r:Point3) => '≈ ('+r.map(fmt).join(', ')+')';
const radians = (d:number) => d/180*Math.PI;

function number(text:string, label:string, low:number, high:number) {
  if (!/^[+-]?(?:\d{1,4}(?:\.\d{0,6})?|\.\d{1,6})$/.test(text.trim()))
    throw new InputError(label+' must be a decimal number with at most six decimal places.');
  const n=Number(text);
  if (!Number.isFinite(n)||n<low||n>high) throw new InputError(label+' must be between '+low+' and '+high+'.');
  return n;
}

export const mathLab:MathLab={
  controls:[
    {key:'axis',label:'Rotation axis',initial:'0, 0, 1',hint:'Three comma-separated coordinates from −100 to 100, not all zero. The axis is normalized automatically.'},
    {key:'alpha',label:'Rotation angle α (degrees)',initial:'360',hint:'From −720° to 720°.'},
    {key:'theta',label:'Initial polar angle θ (degrees)',initial:'90',hint:'From 0° to 180°.'},
    {key:'phi',label:'Initial azimuth φ (degrees)',initial:'0',hint:'From −720° to 720°.'},
    {key:'gamma',label:'Extra global phase γ (degrees)',initial:'0',hint:'From −720° to 720°. Multiplies the SU(2) matrix by exp(iγ).'},
  ],
  run: values=>{
    const coords=values.axis.split(',');
    if (coords.length!==3) throw new InputError('Enter exactly three axis coordinates separated by commas.');
    const axis=coords.map((x,j)=>number(x,'Axis coordinate '+(j+1),-100,100)) as Point3;
    const a=radians(number(values.alpha,'Rotation angle',-720,720)), t=radians(number(values.theta,'Polar angle',0,180)),
      p=radians(number(values.phi,'Azimuth',-720,720)), g=radians(number(values.gamma,'Global phase',-720,720));
    const s=rotationStudy(axis,a,t,p,g);
    return [
      {label:'Unit rotation axis',value:pointText(s.n)},
      {label:'SU(2) rotation matrix V',value:matrixText(s.v)},
      {label:'Determinant of V',value:'≈ '+ztext(det2(s.v))},
      {label:'Matrix U including extra global phase',value:matrixText(s.u)},
      {label:'Determinant of U',value:'≈ '+ztext(det2(s.u))},
      {label:'Initial ket',value:ketText(s.start)},
      {label:'Ket after V',value:ketText(s.transformedV)},
      {label:'Ket after U',value:ketText(s.transformedU)},
      {label:'Initial Bloch vector',value:pointText(s.r)},
      {label:'Bloch vector after V',value:pointText(s.rV)},
      {label:'Bloch vector after U',value:pointText(s.rU)},
      {label:'Bloch vector from 3D rotation formula',value:pointText(s.rRot)},
      {label:'3D rotation error (vector distance)',value:'≈ '+fmt(s.rotationError)},
      {label:'Unitarity error (largest entry of U†U − I)',value:'≈ '+fmt(s.unitaryError)},
      {label:'Numerical precision',value:'Rounded to 10 decimal places; absolute tolerance 0.000000001.'},
    ];
  },
};

const guessValue = runMathLab(mathLab, defaults(mathLab)).find(row => row.label === "Bloch vector after V")?.value;
const guessChoices = ["≈ (0, 0, 1)", "≈ (1, 0, 0)", "≈ (-1, 0, 0)"] as const;
export const guess = makeGuess({
  question: "Rotate the starting Bloch vector around z by 360°. Where does the Bloch vector end up?",
  choices: guessChoices,
  answer: guessChoices.findIndex(choice => choice === guessValue),
  why: "At α = 360° the SU(2) matrix is −I, changing the ket by a global sign but leaving the Bloch vector unchanged.",
});
