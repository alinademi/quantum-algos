import { makeGuess } from '../guess.ts';
import { choice,distribution,row,type Lab } from './gate-lab.ts';
export const lab:Lab={controls:[choice('a','Orbital energy splitting coefficient',['1','-1','0','2']),choice('b','Hopping',['1','0.5','2']),choice('input','Prepared orbital',['0','1'])],run:v=>{
 const a=+v.a,b=+v.b,r=Math.hypot(a,b),g=(1-a/r*(v.input==='0'?1:-1))/2;
 return [distribution('Exact spectral measurement','Resolved ideal energy levels; not finite-register phase estimation.', ['Ground (−'+r.toFixed(4)+')','Excited (+'+r.toFixed(4)+')'],[g,1-g],[row('Ground energy',-r),row('Excited energy',r),row('Ground overlap squared',g)])].map(step=>({...step,start:'orbital |'+v.input+'⟩'}));}};

export const guess=makeGuess({question:'With splitting 1, hopping 1 and prepared orbital 0, which energy has greater ideal probability?',choices:['Ground','Excited','Equal'],answer:(()=>{const p=lab.run({a:'1',b:'1',input:'0'})[0].distribution!.p;return p[0]>p[1]?0:p[1]>p[0]?1:2;})(),why:'For a = b = 1, orbital 0 overlaps more strongly with the positive-energy eigenstate.'});
