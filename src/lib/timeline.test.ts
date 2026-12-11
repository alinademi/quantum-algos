import test from 'node:test';
import assert from 'node:assert/strict';
import { events, registry, type TimelineEvent } from './timeline.ts';
import { stops } from './curriculum.ts';

// Each rule is one function, so a bad fixture can prove the rule fails.
const problems = (list: TimelineEvent[], keys: Set<string>, ids: Set<string>) => {
  const p: string[] = [];
  list.forEach((e, i) => {
    const at = `#${i} ${e.title || '(no title)'}`;
    if (!Number.isInteger(e.year)) p.push(`${at}: no year`);
    if (e.month !== undefined && !(Number.isInteger(e.month) && e.month >= 1 && e.month <= 12)) p.push(`${at}: bad month`);
    if (!e.title?.trim()) p.push(`${at}: no title`);
    if (!e.line?.trim()) p.push(`${at}: no line`);
    if (!e.sources?.length) p.push(`${at}: no source`);
    for (const s of e.sources ?? []) if (!keys.has(s)) p.push(`${at}: source ${s} not in docs/references.md`);
    for (const l of e.lessons ?? []) if (!ids.has(l)) p.push(`${at}: lesson ${l} not in docs/curriculum.md`);
    const prev = list[i - 1];
    if (prev && prev.year * 100 + (prev.month ?? 0) > e.year * 100 + (e.month ?? 0)) p.push(`${at}: out of date order`);
  });
  return p;
};
const reg = registry();
const keys = new Set(reg.keys());
const ids = new Set(stops.keys());
const good: TimelineEvent = { year: 2000, title: 'T', line: 'L.', kind: 'theory', sources: ['grover-1996-search'], lessons: ['grover'] };

test('Given the real events, when checked, then there are no problems', () => {
  assert.deepEqual(problems(events, keys, ids), []);
  assert(events.length >= 20);
});

test('Given a bad event, when checked, then each rule fails', () => {
  const bad = (e: Partial<TimelineEvent>) => problems([{ ...good, ...e }], keys, ids).length;
  assert.equal(bad({}), 0);
  assert.equal(bad({ year: undefined as unknown as number }), 1);
  assert.equal(bad({ title: ' ' }), 1);
  assert.equal(bad({ line: '' }), 1);
  assert.equal(bad({ sources: [] }), 1);
  assert.equal(bad({ sources: ['nobody-1900-nothing'] }), 1);
  assert.equal(bad({ lessons: ['no-such-lesson'] }), 1);
  assert.equal(bad({ month: 13 }), 1);
});

test('Given events out of order, when checked, then the order rule fails', () => {
  assert.equal(problems([good, { ...good, year: 1999 }], keys, ids).length, 1);
  assert.equal(problems([{ ...good, month: 5 }, { ...good, month: 3 }], keys, ids).length, 1);
  assert.equal(problems([{ ...good, month: 3 }, { ...good, month: 5 }], keys, ids).length, 0);
});

test('Given each event, when its sources are read, then a source row has the event year, or the line names its journal-version year', () => {
  for (const e of events) {
    const years = e.sources.map((s) => reg.get(s)!.year);
    assert(years.some((y) => Number(y) === e.year || (Number(y) > e.year && (e.line.includes(`journal version ${y}`) || e.line.includes(`Journal version ${y}`)))), `${e.title}: no source with year ${e.year}`);
  }
});
