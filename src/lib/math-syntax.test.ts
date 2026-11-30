import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { bareMathCommands } from '../../scripts/lesson-links.mjs';

test('bare math commands are caught, not prose, code or escaped commands', () => {
  assert.deepEqual(bareMathCommands('A fraction and sqrt.\n\n`$frac$`\n\n$x,qquad y$\n\n$$\nfrac{1}{2}+sqrt{x}+mathbb C\n$$').map(x => x.command),
    ['qquad', 'frac', 'sqrt', 'mathbb']);
  assert.deepEqual(bareMathCommands(String.raw`$x,\qquad \frac{1}{2}+\sqrt{x}+\mathbb C$`), []);
});

test('lesson equations do not contain bare typesetting commands', () => {
  const dir = new URL('../content/stops/', import.meta.url);
  const problems = readdirSync(dir).filter(f => f.endsWith('.mdx')).flatMap(file =>
    bareMathCommands(readFileSync(new URL(file, dir), 'utf8')).map(x => file + ':' + x.line + ': ' + x.command));
  assert.deepEqual(problems, []);
});
