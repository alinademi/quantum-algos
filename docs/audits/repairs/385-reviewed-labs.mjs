// Dump every lab setting, Guess, Lab model check and invalid-input message of the given stops.
// Usage: node docs/audits/repairs/385-reviewed-labs.mjs <repo root> <comma-separated stop ids>
import { readFileSync } from 'node:fs';
const root = process.argv[2];
const ids = process.argv[3].split(',');
const { defaults, runMathLab, calculationError, resultAnnouncement } = await import(`${root}/src/lib/sims/math-lab.ts`);
const { makeGuess } = await import(`${root}/src/lib/guess.ts`);
const { validLabModels, labModels } = await import(`${root}/src/lib/lab-model.ts`);
const attempt = (f) => { try { return { ok: f() }; } catch (e) { return { error: `${e?.constructor?.name}: ${e?.message}`, shown: calculationError(e) }; } };
const out = { labModels };
for (const id of ids) {
  const m = await import(`${root}/src/lib/sims/${id}.ts`);
  const lab = m.mathLab;
  const mdx = readFileSync(`${root}/src/content/stops/${id}.mdx`, 'utf8');
  const model = /<Lab\b[^>]*\bmodel="([^"]*)"/.exec(mdx)?.[1];
  const combos = [{}];
  for (const c of lab.controls) {
    const vals = c.options ? c.options.map((o) => o.value) : [c.initial];
    combos.splice(0, combos.length, ...combos.flatMap(v => vals.map((x) => ({ ...v, [c.key]: x }))));
  }
  const d = attempt(() => defaults(lab));
  const settings = combos.map(v => ({ values: v, result: attempt(() => runMathLab(lab, v)), announce: attempt(() => resultAnnouncement(runMathLab(lab, v))) }));
  const base = d.ok ?? {};
  const invalid = [
    { case: 'extra key', values: { ...base, zz: '1' } },
    ...lab.controls.map((c) => ({ case: `missing ${c.key}`, values: Object.fromEntries(Object.entries(base).filter(([k]) => k !== c.key)) })),
    ...lab.controls.map((c) => ({ case: `unlisted ${c.key}`, values: { ...base, [c.key]: 'zzz' } })),
  ].map(x => ({ ...x, result: attempt(() => runMathLab(lab, x.values)) }));
  out[id] = {
    guess: m.guess, guessValid: attempt(() => makeGuess(m.guess)),
    model, modelValid: validLabModels(model),
    controls: lab.controls, defaults: d, settings, invalid,
  };
}
console.log(JSON.stringify(out, null, 1));
