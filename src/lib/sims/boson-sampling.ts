import { makeGuess } from '../guess.ts';
import { defaults } from './gate-lab.ts';
import { choice,deg,distribution,row,type Lab } from './gate-lab.ts';
export const lab:Lab={controls:[choice('theta','Splitter angle (degrees)',['45','0','15','30','60','90']),choice('kind','Input photons',['indistinguishable','distinguishable'])],run:v=>{
 const degrees=Number(v.theta),t=deg(degrees),T=degrees===0?1:degrees===90?0:degrees===45?.5:Math.cos(t)**2,R=1-T,b=v.kind==='indistinguishable'?2*T*R:T*R;return [distribution('Photon-number counts','One input photon per mode; ideal lossless splitter.',['2,0','1,1','0,2'],[b,1-2*b,b],[row('Transmission',T),row('Bunching probability',2*b)])];
}};

const split = lab.run(defaults(lab))[0].distribution!.p[1];
const answer = [0.5,0,1].findIndex(p => Math.abs(split-p)<1e-10);
export const guess = makeGuess({
  question: "At 45° with indistinguishable photons, what is the ideal chance of one photon in each output?",
  choices: ["1/2", "0", "1"],
  answer,
  why: "At the starting balanced splitter, the two indistinguishable alternatives for split output cancel, so both photons always bunch.",
});
