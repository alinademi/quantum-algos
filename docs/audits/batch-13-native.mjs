// Native screen-reader check for the 10 batch 13 stops (#432). The recorded run used Orca 48.9 (ORCA_PREFIX=/opt/orca48).
// Needs a private session from batch-13-native-session.sh (Xvfb, D-Bus, AT-SPI, Orca with a debug log),
// a built site served by `astro preview` on 127.0.0.1:4899, and QCE_BROWSER_EXECUTABLE.
// Evidence is the text Orca's speech generator actually emitted (SPEECH OUTPUT lines in its debug log).
// Other stops (batch 14, #441): STOPS=id,id,... and KEYS={"id":"right Guess label",...}.
import {chromium} from 'playwright';
import fs from 'node:fs';
import {execSync} from 'node:child_process';
const LOG = process.env.ORCA_LOG;
const BASE = process.env.BASE_URL || 'http://127.0.0.1:4899';
const ids = (process.env.STOPS || 'bbbv,polynomial-method,adversary-method,speedup-needs-structure,oracle-separations,forrelation,model-equivalence,bqp-complete,dqc1,qma').split(',');
const keys = process.env.KEYS ? JSON.parse(process.env.KEYS) : {'bbbv':'0.500000000','polynomial-method':'2','adversary-method':'2','speedup-needs-structure':'5','oracle-separations':'7','forrelation':'1','model-equivalence':'1','bqp-complete':'Yes','dqc1':'0.75','qma':'Yes'};
// Orca writes its debug log with buffering, so speech is matched to actions by Orca's own timestamps afterwards.
const msOfDay = d => ((d.getHours() * 60 + d.getMinutes()) * 60 + d.getSeconds()) * 1000 + d.getMilliseconds();
function speechLog() {
  return fs.readFileSync(LOG, 'utf8').split('\n').filter(l => l.includes('SPEECH OUTPUT:')).map(l => {
    const [h, m, sec] = l.slice(0, 15).split(':'); return {t: (+h * 60 + +m) * 60000 + parseFloat(sec) * 1000,
      text: l.replace(/^.*SPEECH OUTPUT: '/, '').replace(/' \{.*$/, '').replace(/'$/, '')}; });
}
let marks = [];
const mark = () => { const t = msOfDay(new Date()); marks.push(t); return marks.length - 1; };
async function settle() { await wait(2500); const log = speechLog(); marks.push(msOfDay(new Date()));
  return i => log.filter(x => x.t >= marks[i] && x.t < marks[i + 1]).map(x => x.text); }
const norm = s => s.toLowerCase().replace(/[\s.,:;!?'"’“”()\-–]/g, '');
const wait = ms => new Promise(r => setTimeout(r, ms));
// A fresh browser per stop: Orca keeps a stale focus object across page loads in one window.
const launch = () => chromium.launch({headless: false, executablePath: process.env.QCE_BROWSER_EXECUTABLE,
  args: ['--no-sandbox', '--force-renderer-accessibility', '--disable-dev-shm-usage', '--window-size=1280,1000', '--window-position=0,0']});
let browser = await launch(), page;
console.log(JSON.stringify({chromium: browser.version(), orca: execSync(`PYTHONPATH=${process.env.ORCA_PREFIX || '/usr'}/lib/python3/dist-packages /usr/bin/python3.12 ${process.env.ORCA_PREFIX || '/usr'}/bin/orca --version 2>/dev/null`).toString().trim()}));
await browser.close();
async function act(fn, ms = 900) { const i = mark(); await fn(); await wait(ms); return i; }
async function contentFocus() {
  // A real X click on the page heading gives keyboard focus back to the web content (not the browser bar).
  await page.locator('main h1').first().scrollIntoViewIfNeeded(); await wait(200);
  const b = await page.locator('main h1').first().boundingBox();
  const o = await page.evaluate(() => ({x: window.screenX + (window.outerWidth - window.innerWidth) / 2, y: window.screenY + window.outerHeight - window.innerHeight}));
  execSync(`w=$(xdotool search --onlyvisible --class chromium | head -1); xdotool windowfocus --sync $w mousemove ${Math.round(o.x + b.x + 4)} ${Math.round(o.y + b.y + b.height / 2)} click 1`);
  await wait(400);
}
for (const id of ids) {
  browser = await launch(); page = await browser.newPage({viewport: {width: 1280, height: 900}}); await wait(1500);
  marks = [];
  const out = {id, load: [], tabs: [], depth: [], guess: {}, lab: [], reading: {}, problems: []};
  const ev = {};
  ev.load = await act(() => page.goto(BASE + '/learn/' + id + '/'), 2500);
  await contentFocus();
  // 1. Keyboard focus walk over the page's own focus order (stops at the last page control).
  // Count the page's own Tab stops; focus the first one, then Tab through the rest; stop when focus leaves the page.
  const total = await page.evaluate(() => { const t = [...document.querySelectorAll('a[href], button, input, select, textarea, summary, [tabindex]')]
    .filter(e => e.tabIndex >= 0 && !e.disabled && e.getClientRects().length && getComputedStyle(e).visibility !== 'hidden'
      && !(e.type === 'radio' && !e.checked && document.querySelector(`input[type=radio][name="${e.name}"]:checked`)));
    t[0].setAttribute('data-first-stop', ''); return t.length; });
  const tabs = [];
  out.tabStops = total;
  for (let n = 0; n < total; n++) {
    const i = await act(() => n === 0 ? page.locator('[data-first-stop]').focus() : page.keyboard.press('Tab'), 550);
    if (!(await page.evaluate(() => document.hasFocus() && document.activeElement !== document.body))) { out.leftPageAfter = n; break; }   // left the page
    let snap = ''; try { snap = await page.locator(':focus').ariaSnapshot({timeout: 1000}); } catch { }
    const m = snap.match(/^- (\w+)(?: "([^"]*)")?/); tabs.push({i, role: m?.[1] || '', name: m?.[2] || ''});
  }
  await contentFocus();
  // 2. Depth choices by keyboard.
  await page.locator('input[name=depth]:checked').focus(); await wait(300);
  const depth = [];
  for (let k = 0; k < 2; k++) { const i = await act(() => page.keyboard.press('ArrowRight'));
    depth.push({i, checked: await page.locator('input[name=depth]:checked').evaluate(e => e.closest('label').innerText.trim())}); }
  // 3. Guess: one wrong and one right choice, keyboard only.
  const guess = page.locator('qce-guess');
  let wrong; for (const r of await guess.getByRole('radio').all()) { if ((await r.evaluate(e => e.closest('label').innerText.trim())) !== keys[id]) { wrong = r; break; } }
  const g = {};
  for (const [label, r] of [['wrong', wrong], ['right', guess.getByRole('radio', {name: keys[id], exact: true})]]) {
    const pick = await act(async () => { await r.focus(); await page.keyboard.press('Space'); }, 700);
    const verdict = await act(async () => { await guess.getByRole('button', {name: 'Check my guess'}).focus(); await page.keyboard.press('Enter'); }, 2000);
    g[label] = {pick, verdict, shown: await guess.getByRole('status').innerText()};
  }
  // 4. Lab controls: change each select by keyboard, calculate, reset.
  const lab = page.locator('qce-math-lab'), labEv = [];
  for (const c of await lab.getByRole('combobox').all()) {
    // Focus first (its own announcement), then change the value by keyboard; ArrowUp if ArrowDown is at the end.
    await c.focus(); await wait(700);
    const before = await c.inputValue();
    let i = await act(() => page.keyboard.press('ArrowDown'), 900);
    if ((await c.inputValue()) === before) i = await act(() => page.keyboard.press('ArrowUp'), 900);
    labEv.push({i, changed: (await c.inputValue()) !== before, control: await c.evaluate(e => e.labels?.[0]?.innerText.trim() || e.getAttribute('aria-label') || ''), value: await c.evaluate(e => e.options[e.selectedIndex].text.trim())});
  }
  const calc = await act(async () => { await lab.getByRole('button', {name: 'Calculate'}).focus(); await page.keyboard.press('Enter'); }, 2000);
  const result = (await lab.locator('[data-result]').innerText()).split('\n').map(x => x.trim()).filter(Boolean);
  out.resultLabels = await lab.locator('[data-result] dt').allInnerTexts();
  const reset = await act(async () => { await lab.getByRole('button', {name: 'Reset'}).focus(); await page.keyboard.press('Enter'); }, 1200);
  // 5. Reading in Orca browse mode at the engineer level: jump to the next heading, then read line by line.
  await page.locator('input[name=depth][value=engineer]').focus(); await page.keyboard.press('Space'); await wait(600);
  // Each formula's identifiers and numbers (mi, mn), without the LaTeX annotation.
  // Identifiers, numbers and words in math text (mtext, such as "mod") must be spoken; operators are not checked.
  const maths = await page.locator('[data-depth=engineer] math').evaluateAll(ms => ms.map(m => ({text: [...m.querySelectorAll('mi, mn, mo, mtext')].map(t => t.textContent).join(''),
    tokens: [...m.querySelectorAll('mi, mn, mtext')].map(t => ({t: t.textContent.trim(), word: t.localName === 'mtext'})).filter(x => /[\p{L}\p{N}]/u.test(x.t))})));
  const panelText = await page.locator('[data-depth=engineer]').innerText();
  await contentFocus();
  const readStart = await act(() => execSync('xdotool key h'), 1200);
  for (let k = 0; k < 70; k++) { await act(() => execSync('xdotool key Down'), 600); }
  const readEnd = mark();
  const said = await settle();
  // Checks, using what Orca actually said in each action's time window.
  const has = (i, text) => norm(said(i).join(' ')).includes(norm(text).slice(0, 40));
  out.load = said(ev.load);
  if (!out.load.some(x => /landmarks|headings/.test(x))) out.problems.push('no page summary on load');
  const loadText = norm(out.load.join(' '));
  // A page title can equal a result label, so flag only the announcement itself or two or more result labels.
  const title = norm(await page.title());
  if (out.load.some(x => /^Result:/.test(x)) || (out.resultLabels || []).some(l => !title.includes(norm(l)) && loadText.includes(norm(l)))) out.problems.push('lab result announced on page load');
  for (const t of tabs) { const ok = !t.name || has(t.i, t.name); out.tabs.push({role: t.role, name: t.name, said: said(t.i), ok});
    if (!ok) out.problems.push('focus name not spoken: ' + t.role + ' "' + t.name + '" said ' + JSON.stringify(said(t.i))); }
  for (const d of depth) { out.depth.push({checked: d.checked, said: said(d.i)}); if (!has(d.i, d.checked)) out.problems.push('depth change not spoken: ' + d.checked); }
  for (const k of ['wrong', 'right']) { out.guess[k] = {pick: said(g[k].pick), verdict: said(g[k].verdict), shown: g[k].shown};
    if (!has(g[k].verdict, g[k].shown)) out.problems.push('guess ' + k + ' verdict not spoken: ' + g[k].shown); }
  for (const l of labEv) { out.lab.push({control: l.control, value: l.value, changed: l.changed, said: said(l.i)});
    if (!l.changed) out.problems.push('select value did not change: ' + l.control);
    else if (!has(l.i, l.value)) out.problems.push('select value not spoken: ' + l.control + ' = ' + l.value); }
  out.lab.push({control: 'Calculate', said: said(calc), shown: result.slice(0, 12)});
  const notSpoken = result.filter(t => !has(calc, t));
  if (notSpoken.length) out.problems.push('calculated result rows not spoken: ' + JSON.stringify(notSpoken.slice(0, 6)));
  out.lab.push({control: 'Reset', said: said(reset)});
  if (!said(reset).some(x => x.startsWith('Result: '))) out.problems.push('reset result not spoken');
  const heardLines = []; for (let i = readStart; i < readEnd; i++) heardLines.push(said(i).join(' '));
  const heard = norm(heardLines.join(' ').normalize('NFKC'));
  const words = panelText.normalize('NFKC').split(/\s+/).filter(w => w.length > 3 && /^[\p{L}\p{N}(),.;:'’–-]+$/u.test(w));
  const missing = words.filter(w => !heard.includes(norm(w)));
  // Tokens are matched only against lines that carry math speech (structure words from Orca's math generator).
  const mathLines = heardLines.filter(l => /subscript|superscript|fraction|square root|root end|italic|underscript|overscript/.test(l));
  const heardWords = new Set(mathLines.join(' ').normalize('NFKC').toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean));
  // A math word (mtext) must be heard whole; identifiers may be read letter by letter.
  const tokenHeard = ({t, word}) => { const w = t.normalize('NFKC').toLowerCase(); return w.split(/[^\p{L}\p{N}]+/u).filter(Boolean).every(x => heardWords.has(x) || (!word && [...x].every(ch => heardWords.has(ch)))); };
  out.reading = {lines: heardLines.filter(Boolean).length, panelWords: words.length, missingCount: missing.length, missingWords: missing.slice(0, 20),
    math: maths.map(m => ({text: m.text, tokens: m.tokens.length, missing: m.tokens.filter(t => !tokenHeard(t)).map(x => x.t), heard: m.tokens.every(tokenHeard)})),
    mathSpeech: heardLines.filter(l => /subscript|superscript|fraction|square root|italic/.test(l)).slice(0, 12), sample: heardLines.filter(Boolean).slice(0, 8)};
  if (missing.length > words.length * 0.05) out.problems.push('engineer text not read: ' + missing.length + ' of ' + words.length + ' words missing');
  for (const x of out.reading.math) if (!x.heard) out.problems.push('math tokens not spoken: ' + x.text.slice(0, 60) + ' missing ' + JSON.stringify(x.missing));
  console.log(JSON.stringify(out));
  await browser.close(); await wait(1500);
}
