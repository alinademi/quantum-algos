import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { bareMathCommands } from '../../scripts/lesson-links.mjs';

test('bare math commands are caught, not prose, code or escaped commands', () => {
  assert.deepEqual(bareMathCommands('A fraction and sqrt.\n\n`$frac$`\n\n$x,qquad y$\n\n$$\nfrac{1}{2}+sqrt{x}+mathbb C\n$$').map(x => x.command),
    ['qquad', 'frac', 'sqrt', 'mathbb']);
  assert.deepEqual(bareMathCommands(String.raw`$x,\qquad \frac{1}{2}+\sqrt{x}+\mathbb C$`), []);
});

test('more bare typesetting commands are detected', () => {
  const commands = ['operatorname', 'begin', 'end', 'overline', 'dagger', 'text', 'theta', 'phi', 'preceq'];
  assert.deepEqual(bareMathCommands('$' + commands.map(x => ['begin', 'end'].includes(x) ? x + '{matrix}' : x).join(' ') + '$').map(x => x.command), commands);
  assert.deepEqual(bareMathCommands(String.raw`$\text{end at } 1$`), []);
  assert.deepEqual(bareMathCommands('$' + commands.map(x => '\\' + x).join(' ') + '$'), []);
});

test('text groups are prose but an unescaped theta following i is caught',()=>{
  assert.deepEqual(bareMathCommands(String.raw`$\text{plain text with sqrt {nested} and theta}$`),[]);
  assert.deepEqual(bareMathCommands(String.raw`$\text{a \{word\} with text} + e^{itheta}$`).map(x=>x.command),['theta']);
  assert.deepEqual(bareMathCommands(String.raw`$e^{i\theta}+\text{plain text}$`),[]);
});

test('formatted text groups do not create false positives; bare phi is caught',()=>{
  for (const command of ['mathrm','textbf','operatorname','textrm','textit']) {
    assert.deepEqual(bareMathCommands('$\\'+command+'{plain text {nested} theta} + e^{i\\phi}$'),[]);
    assert.deepEqual(bareMathCommands('$\\'+command+'{text} + e^{iphi}$').map(x=>x.command),['phi']);
  }
  assert.deepEqual(bareMathCommands(String.raw`$e^{i\phi}+\mathrm{text}+\textbf{text}+\operatorname{text}$`),[]);
});

test('lesson equations do not contain bare typesetting commands', () => {
  const dir = new URL('../content/stops/', import.meta.url);
  const problems = readdirSync(dir).filter(f => f.endsWith('.mdx')).flatMap(file =>
    bareMathCommands(readFileSync(new URL(file, dir), 'utf8')).map(x => file + ':' + x.line + ': ' + x.command));
  assert.deepEqual(problems, []);
});
