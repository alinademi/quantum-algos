import { choice,deg,distribution,row,type Lab } from './gate-lab.ts';
export const lab:Lab={controls:[choice('theta','Splitter angle (degrees)',['45','0','15','30','60','90']),choice('kind','Input photons',['indistinguishable','distinguishable'])],run:v=>{
 const t=deg(v.theta),T=Math.cos(t)**2,R=Math.sin(t)**2,b=v.kind==='indistinguishable'?2*T*R:T*R;return [distribution('Photon-number counts','One input photon per mode; ideal lossless splitter.',['2,0','1,1','0,2'],[b,1-2*b,b],[row('Transmission',T),row('Bunching probability',2*b)])];
}};
