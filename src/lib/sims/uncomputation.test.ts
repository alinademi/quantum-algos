import test from 'node:test';
import assert from 'node:assert/strict';
import {sample,rng} from '../quantum.ts';

import { checkLabs,close } from './gate-lab-checks.ts';
import {interference} from './uncomputation.ts';
const {last}=await checkLabs(['uncomputation']);
test('junk record spoils interference: 5/8 instead of 1, with residual outcomes equally likely',()=>{interference(true).forEach((x,i)=>close(x,i===0?1:0));interference(false).forEach((x,i)=>close(x,i===0?5/8:1/8));close(last('uncomputation',{clear:'Yes'}).distribution!.p[0],1);close(last('uncomputation',{clear:'No'}).distribution!.p[0],5/8);});

test('both direct tool distributions can be sampled by the validated core',()=>{for(const clear of [true,false]){const got=sample(interference(clear),400,rng(42));assert.equal(got.reduce((a,b)=>a+b,0),400);if(clear)assert.deepEqual(got,[400,0,0,0]);}});

test('both guesses and rounded percentage labels match the independent scratch-branch calculation',async()=>{
 const {guess,circuitGuess,idealPercent}=await import('./uncomputation.ts');
 assert.equal(guess.choices[guess.answer],'62.5%');
 assert.equal(circuitGuess.choices[circuitGuess.answer],'100%');
 assert.equal(idealPercent(interference(true)[0]),'100%');
 assert.equal(idealPercent(interference(false)[0]),'62.5%');
});
