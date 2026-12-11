import test from 'node:test';
import assert from 'node:assert/strict';
import { defaults, runMathLab, calculationError, resultAnnouncement, InputError, parseBoundedDecimal, parseComplexParts, type MathLab } from './math-lab.ts';

const lab: MathLab = {
  controls: [
    { key: 'n', label: 'Count', initial: '3' },
    { key: 'operation', label: 'Operation', initial: 'double', options: [
      { value: 'double', label: 'Double' },
      { value: 'triple', label: 'Triple' },
    ] },
  ],
  run: values => {
    if (!/^\d+$/.test(values.n)) throw new InputError('Enter a whole number for Count.');
    return [{ label: 'Answer', value: String(BigInt(values.n) * (values.operation === 'double' ? 2n : 3n)) }];
  },
};

test('complex integers accept the displayed minus sign', () => {
  assert.deepEqual(parseComplexParts('−1', 'Input', 3),[-1n,0n]);
  assert.deepEqual(parseComplexParts('3−2i', 'Input', 3),[3n,-2n]);
  assert.deepEqual(parseComplexParts('−1,−2', 'Input', 3, true),[-1n,-2n]);
});
test('decimal range is checked without losing exact input digits', () => {
  assert.equal(parseBoundedDecimal('−10.0000000000000000001','X',-20,20,30),-10);
  assert.equal(parseBoundedDecimal('.5','X',0,1,24),0.5);
  assert.equal(parseBoundedDecimal('00001.000','X',0,1,24),1);
  for(const s of ['1.000000000000000001','−0.000000000000000001','1 0','1e-3','++1','1'.repeat(25)])
    assert.throws(()=>parseBoundedDecimal(s,'X',0,1,24),InputError);
});
test('math lab runs initial and custom inputs without changing the starting values', () => {
  assert.deepEqual(defaults(lab), { n: '3', operation: 'double' });
  assert.deepEqual(runMathLab(lab, defaults(lab)), [{ label: 'Answer', value: '6' }]);
  assert.deepEqual(runMathLab(lab, { n: '9007199254740993', operation: 'triple' }), [{ label: 'Answer', value: '27021597764222979' }]);
  assert.deepEqual(defaults(lab), { n: '3', operation: 'double' });
});

test('math lab checks the control contract and lets the lesson explain invalid input', () => {
  assert.throws(() => runMathLab(lab, { n: '4', operation: 'square' }), /Choose a listed value for Operation/);
  assert.throws(() => runMathLab(lab, { operation: 'triple' }), /Enter a value for Count/);
  assert.throws(() => runMathLab(lab, { ...defaults(lab), extra: '4' }), /Unknown setting/);
  assert.throws(() => runMathLab(lab, { n: '4.5', operation: 'double' }), /Enter a whole number for Count/);
  assert.throws(() => runMathLab(lab, { n: '4', operation: 'triple', ['__proto__']: 'x' }), /Unknown setting/);
});

test('a lab must define distinct controls, valid defaults and meaningful rows', () => {
  assert.throws(() => defaults({ ...lab, controls: [lab.controls[0], lab.controls[0]] }), /repeated/);
  assert.throws(() => defaults({ ...lab, controls: [{ ...lab.controls[1], initial: 'square' }] }), /starting value/);
  assert.throws(() => runMathLab({ ...lab, run: () => [] }, defaults(lab)), /did not return results/);
  assert.throws(() => runMathLab({ ...lab, run: () => [{ label: ' ', value: '1' }] }, defaults(lab)), /did not return results/);
  assert.match(calculationError(new TypeError('Internal bug details')), /^Could not finish/);
  assert.match(calculationError(new Error('Internal bug details')), /^Could not finish/);
  assert.equal(calculationError(new InputError('Use a real number.')), 'Use a real number.');
  assert.match(calculationError(new RangeError('Internal range error')), /^Could not finish/);
  assert.match(calculationError(undefined), /Check your inputs/);
});

test('every math lab reports only author-written input errors on invalid controls', async () => {
  const { readdirSync, readFileSync } = await import('node:fs');
  const dir = new URL('../../content/stops/', import.meta.url);
  const files = readdirSync(dir).filter(f => f.endsWith('.mdx') && readFileSync(new URL(f, dir), 'utf8').includes('<MathLab '));
  assert.ok(files.length >= 40);
  for (const file of files) {
    const { mathLab } = await import('./' + file.replace(/\.mdx$/, '.ts'));
    const start = defaults(mathLab);
    for (const control of mathLab.controls) {
      assert.throws(() => runMathLab(mathLab, { ...start, [control.key]: 'not-a-number!?' }), InputError, file + ': ' + control.key);
    }
  }
});

test('Given result rows, When announced, Then each label and value is one clear sentence part', () => {
  assert.equal(resultAnnouncement([{ label: 'Acceptance probability', value: '1.000000000' }, { label: 'Promise', value: 'Yes' }]),
    'Result: Acceptance probability, 1.000000000. Promise, Yes.');
});

test('Given an empty value or a trailing period, When announced, Then no blank part or double period is spoken', () => {
  assert.equal(resultAnnouncement([{ label: 'Note', value: '' }, { label: 'Precision', value: 'Nine decimals.' }]),
    'Result: Note. Precision, Nine decimals.');
});

test('Given no rows, When announced, Then there is nothing to say', () => {
  assert.equal(resultAnnouncement([]), '');
});

test('Given extra spaces inside a label or value, When announced, Then they are spoken as single spaces', () => {
  assert.equal(resultAnnouncement([{ label: 'Leading-order estimate 21 p²  (k = 1 only)', value: ' shown\n for k = 1 ' }]),
    'Result: Leading-order estimate 21 p² (k = 1 only), shown for k = 1.');
});

test('Given sparse author configuration, When validating, Then reject every absent row, control and option',()=>{
  const valid=[{label:'Answer',value:'6'}];
  for(const rows of [Array(1),[valid[0], ,],Array(2).fill(undefined)])
    assert.throws(()=>runMathLab({...lab,run:()=>rows},defaults(lab)),/did not return results/);
  const inheritedRows=Array(1);Object.setPrototypeOf(inheritedRows,Object.assign(Object.create(Array.prototype),{0:valid[0]}));
  assert.throws(()=>runMathLab({...lab,run:()=>inheritedRows},defaults(lab)),/did not return results/);
  assert.throws(()=>defaults({...lab,controls:Array(1)}),/control/);
  const option={value:'double',label:'Double'};
  for(const options of [Array(1),[option, ,], [{...option,label:''}], [{...option,label:' \t\n'}], [{...option,value:42}] as unknown as typeof lab.controls[1]['options']])
    assert.throws(()=>defaults({...lab,controls:[{...lab.controls[1],options}]}),/choices/);
  assert.deepEqual(runMathLab({...lab,run:()=>[{label:'Valid empty readout',value:''}]},defaults(lab)),[{label:'Valid empty readout',value:''}]);
});
