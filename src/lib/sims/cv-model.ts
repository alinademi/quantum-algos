import { makeGuess } from '../guess.ts';
import { expi } from '../quantum.ts';
import { choice,details,row,deg,type Lab } from './gate-lab.ts';
export function gaussian(r:number,theta:number,d:number){
 if(![r,theta,d].every(Number.isFinite))throw Error('Expected finite Gaussian parameters');
 const a=Math.exp(-2*r)/2,b=Math.exp(2*r)/2,{re:co,im:si}=expi(theta);
 if(!(a>0&&b>0&&Number.isFinite(a)&&Number.isFinite(b)))throw Error('Squeezing outside finite numerical range');
 return {x:d*co,p:d*si,vx:a*co*co+b*si*si,vp:a*si*si+b*co*co,cov:(a-b)*co*si};
}
export const lab:Lab={
 controls:[choice('r','Squeezing r',['0','0.3','0.7','1']),choice('theta','Phase-space angle (degrees)',['0','45','90','135']),choice('d','Displacement along x before rotation',['0','1','2','−1'].map(x=>x.replace('−','-')))],
 run:v=>{const r=+v.r,a=deg(v.theta),d=+v.d;const stages=[['Vacuum',gaussian(0,0,0)],['Squeeze',gaussian(r,0,0)],['Displace',gaussian(r,0,d)],['Rotate',gaussian(r,a,d)]] as const;return stages.map(([title,g])=>details(title,'Gaussian single-mode model; [x,p]=i, with vacuum variances 1/2. These are computed quadrature statistics.',[row('Mean x',g.x),row('Mean p',g.p),row('Variance x',g.vx),row('Variance p',g.vp),row('Symmetric covariance',g.cov),row('Determinant of covariance',g.vx*g.vp-g.cov*g.cov),row('Δx Δp',Math.sqrt(g.vx*g.vp))]))}
};

export function quadratureShots(mean:number,variance:number,n:number,rand:()=>number){
 if(!Number.isFinite(mean)||!Number.isFinite(variance)||variance<=0||!Number.isSafeInteger(n)||n<0)throw Error('Invalid quadrature parameters');
 const unit=()=>{const u=rand();if(!Number.isFinite(u)||u<0||u>=1)throw Error('RNG must return a value in [0,1)');return u;};
 return Array.from({length:n},()=>mean+Math.sqrt(variance)*Math.sqrt(-2*Math.log1p(-unit()))*Math.cos(2*Math.PI*unit()));
}
const squeezed=gaussian(.7,0,0);
export const guess=makeGuess({question:'With squeezing r = 0.7 and zero rotation, which quadrature has the smaller variance?',choices:['x','p','Equal'],answer:squeezed.vx<squeezed.vp?0:squeezed.vp<squeezed.vx?1:2,why:'Select r = 0.7 and rotation 0°. Squeezing narrows the x distribution and broadens p.'});
