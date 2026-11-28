import { c,normalize,RY,matVec,ket0,tensor,basis } from '../quantum.ts';
import { choice,stateStep,row,type Lab } from './gate-lab.ts';
export const lab:Lab={controls:[choice('pair','Data pair',['1,0','0,1','1,1','0.5,1','1,0.5','0.25,0.25'])],run:v=>{
 const [a,b]=v.pair.split(',').map(Number);return [stateStep('Rounded basis bits','Threshold each value by rounding to 0 or 1.',basis(2,2*Math.round(a)+Math.round(b))),stateStep('Angle encoding','Each coordinate is an angle in radians.',tensor(matVec(RY(a),ket0()),matVec(RY(b),ket0()))),stateStep('Amplitude encoding','Normalize the nonzero vector; overall scale is lost.',normalize([c(a),c(b)]),[row('Original Euclidean norm',Math.hypot(a,b))])].map(step=>({...step,start:'classical data ('+a+', '+b+')'}));
}};
