// Manual WCAG 2.2 AA checks for the 10 batch 13 stops (#432), at 320/390/768/1280 px in light and dark.
// Run after `npx astro build`, with `astro preview` on 127.0.0.1:4899 and QCE_BROWSER_EXECUTABLE set.
// 1.4.3 text contrast: computed colors where the background is a known solid stack, else rendered pixels
//   (screenshot with the text made transparent, worst background pixel under the text box).
// 1.4.11 non-text contrast: select boundaries, the selected depth segment and native Guess radio rings.
//   Focus indicators are checked for presence only (2.4.7), not for their contrast.
// 2.5.8 target size: 24x24 CSS px, or the spacing exception (24px circles do not meet other targets or their circles),
//   or the inline exception (a link inside a sentence). These are scripted checks, not a person's review.
// Reduced motion (AGENTS.md; WCAG 2.3.3 is AAA): no running CSS animations or nonzero transitions under prefers-reduced-motion.
// 2.1.1 keyboard: every overflowing display equation scrolls with ArrowRight once focused.
// Pixel method: closed <details> opened, all page text transparent, only pixels under the element's own text sampled.
// 2.4.7 / 2.4.11: every Tab stop shows a visible focus change and is not fully hidden by fixed or sticky content.
import {chromium} from 'playwright';
const ids = (process.env.STOPS || 'bbbv,polynomial-method,adversary-method,speedup-needs-structure,oracle-separations,forrelation,model-equivalence,bqp-complete,dqc1,qma').split(',');
const browser = await chromium.launch({executablePath: process.env.QCE_BROWSER_EXECUTABLE, args: ['--no-sandbox', '--disable-dev-shm-usage']});
console.log(JSON.stringify({chromium: browser.version()}));
const lum = ([r, g, b]) => { const f = c => { c /= 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
let total = 0;
for (const id of ids) for (const width of [320, 390, 768, 1280]) for (const scheme of ['light', 'dark']) {
  const out = {id, width, scheme, text: 0, pixelChecked: 0, controls: 0, targets: 0, focusStops: 0, problems: []};
  const page = await browser.newPage({viewport: {width, height: 900}, colorScheme: scheme, reducedMotion: 'reduce'});
  await page.goto('http://127.0.0.1:4899/learn/' + id + '/'); await page.evaluate(() => document.fonts.ready);
  for (const level of ['kid', 'student', 'engineer']) {
    await page.locator('input[name=depth][value=' + level + ']').evaluate(e => { e.checked = true; e.dispatchEvent(new Event('change', {bubbles: true})); }); await page.waitForTimeout(150);
    // Text contrast by computed style; collect the elements whose background is not a known solid color.
    const res = await page.evaluate(() => {
      const parse = c => { const m = c.match(/rgba?\(([^)]+)\)/); if (!m) return null; const v = m[1].split(/[ ,/]+/).filter(Boolean).map(Number); return [v[0], v[1], v[2], v.length > 3 ? v[3] : 1]; };
      const blend = (top, bot) => { const a = top[3]; return [top[0] * a + bot[0] * (1 - a), top[1] * a + bot[1] * (1 - a), top[2] * a + bot[2] * (1 - a), 1]; };
      const items = [], unsure = [];
      let n = 0;
      for (const el of document.querySelectorAll('body *')) {
        if (!el.getClientRects().length || el.closest('[hidden],[aria-hidden=true],svg,math')) continue;
        if (![...el.childNodes].some(c => c.nodeType === 3 && c.textContent.trim())) continue;
        const cs = getComputedStyle(el); if (cs.visibility === 'hidden' || +cs.opacity === 0) continue;
        let fg = parse(cs.color), bg = null, image = false, opacity = 1;
        const stack = [];
        for (let a = el; a; a = a.parentElement) { const s = getComputedStyle(a); opacity *= +s.opacity;
          if (s.backgroundImage !== 'none') image = true; const c = parse(s.backgroundColor); if (c && c[3] > 0) stack.push(c);
          if (c && c[3] === 1) break; }
        bg = [255, 255, 255, 1]; if (stack.length && stack[stack.length - 1][3] === 1) bg = stack.pop(); else image = true;
        for (const c of stack.reverse()) bg = blend(c, bg);
        fg = blend([fg[0], fg[1], fg[2], fg[3] * opacity], bg);
        const size = parseFloat(cs.fontSize), bold = +cs.fontWeight >= 700;
        const large = size >= 24 || (bold && size >= 18.66);
        const id = 'c' + (n++); el.setAttribute('data-cc', id);
        const rec = {id, text: el.textContent.trim().slice(0, 50), fg: fg.slice(0, 3), bg: bg.slice(0, 3), need: large ? 3 : 4.5};
        if (image || +cs.opacity < 1 || cs.position === 'fixed' || cs.position === 'sticky') unsure.push(rec); else items.push(rec);
      }
      return {items, unsure};
    });
    for (const r of res.items) { out.text++; const c = ratio(r.fg, r.bg); if (c < r.need) out.problems.push(`${level} text contrast ${c.toFixed(2)} < ${r.need}: "${r.text}"`); }
    // Text inside a closed <details> is not painted; open them for the pixel pass, then close them again.
    // All text on the page is made transparent during the pass, so neighbouring or nested text is never read as background.
    await page.evaluate(() => { document.querySelectorAll('details:not([open])').forEach(d => { d.open = true; d.dataset.ccOpened = '1'; });
      const st = document.createElement('style'); st.id = 'cc-hide'; st.textContent = '*, *::before, *::after { color: transparent !important; -webkit-text-fill-color: transparent !important; text-shadow: none !important }'; document.head.append(st); });
    for (const r of res.unsure) {
      // Pixel method: screenshot the element with all text transparent; take the worst common pixel under the element's own text.
      const loc = page.locator(`[data-cc="${r.id}"]`); await loc.scrollIntoViewIfNeeded().catch(() => {}); const box = await loc.boundingBox(); if (!box || box.width < 1 || box.height < 1 || box.y < 0 || box.y + box.height > 900) { out.pixelSkipped = (out.pixelSkipped || 0) + 1; continue; }
      // Element screenshot waits until the box is stable; retry if late layout (lazy content above) moved it.
      let png; for (let t = 0; t < 3; t++) { const a = await loc.boundingBox(); png = await loc.screenshot({animations: 'disabled', timeout: 5000}).catch(() => null); if (!png) break; const b = await loc.boundingBox(); if (a && b && Math.abs(a.y - b.y) < 0.5 && Math.abs(a.x - b.x) < 0.5) break; if (t === 2) out.pixelMoved = (out.pixelMoved || 0) + 1; }
      if (!png) { out.pixelSkipped = (out.pixelSkipped || 0) + 1; (out.skippedText ||= []).push(level + ': ' + r.text); continue; }
      // The boxes of the element's own text, relative to its box (a wrapped link has one per line).
      const rects = await loc.evaluate(e => { const b = e.getBoundingClientRect(), q = [];
        for (const n of e.childNodes) if (n.nodeType === 3 && n.textContent.trim()) { const g = document.createRange(); g.selectNodeContents(n); for (const c of g.getClientRects()) if (c.width > 0 && c.height > 0) q.push([c.left - b.left, c.top - b.top, c.width, c.height]); }
        return {w: b.width, q}; });
      const px = await page.evaluate(async ([b64, rects]) => { const img = new Image(); img.src = 'data:image/png;base64,' + b64; await img.decode();
        const c = document.createElement('canvas'); c.width = img.width; c.height = img.height; const x = c.getContext('2d'); x.drawImage(img, 0, 0);
        const d = x.getImageData(0, 0, c.width, c.height).data, seen = new Map(), k0 = img.width / rects.w;
        for (const [rx, ry, rw, rh] of rects.q) for (let y = Math.max(0, Math.floor(ry * k0)); y < Math.min(c.height, Math.ceil((ry + rh) * k0)); y++) for (let xx = Math.max(0, Math.floor(rx * k0)); xx < Math.min(c.width, Math.ceil((rx + rw) * k0)); xx++) {
          const i = (y * c.width + xx) * 4, k = d[i] + ',' + d[i + 1] + ',' + d[i + 2]; seen.set(k, (seen.get(k) || 0) + 1); }
        const common = [...seen.entries()].filter(([, v]) => v >= 4); return (common.length ? common : [...seen.entries()]).map(([k]) => k.split(',').map(Number)); }, [png.toString('base64'), rects]);
      if (!px.length) { out.pixelSkipped = (out.pixelSkipped || 0) + 1; (out.skippedText ||= []).push(level + ': ' + r.text); continue; }
      out.pixelChecked++;
      const worst = Math.min(...px.map(p => ratio(r.fg, p)));
      if (worst < r.need) out.problems.push(`${level} pixel contrast ${worst.toFixed(2)} < ${r.need}: "${r.text}"`);
    }
    await page.evaluate(() => document.getElementById('cc-hide')?.remove());
    await page.evaluate(() => document.querySelectorAll('details[data-cc-opened]').forEach(d => { d.open = false; delete d.dataset.ccOpened; }));
    // Keyboard scroll: every overflowing display equation (a "Scrollable equation" stop) moves with ArrowRight.
    for (const eq of await page.locator(`[data-depth="${level}"] .katex[tabindex="0"]`).all()) {
      await eq.scrollIntoViewIfNeeded().catch(() => {}); await eq.focus().catch(() => {}); const before = await eq.evaluate(e => e.scrollLeft);
      for (let k = 0; k < 5; k++) await page.keyboard.press('ArrowRight');
      await page.waitForTimeout(400); // keyboard scrolling is animated
      const after = await eq.evaluate(e => e.scrollLeft); out.eqScroll = (out.eqScroll || 0) + 1;
      if (!(after > before)) out.problems.push(`${level} scrollable equation did not move with ArrowRight`);
    }
  }
  // Non-text contrast and target size, at the engineer level with the lab visible.
  const ui = await page.evaluate(() => {
    const parse = c => { const m = c.match(/rgba?\(([^)]+)\)/); if (!m) return null; const v = m[1].split(/[ ,/]+/).filter(Boolean).map(Number); return [v[0], v[1], v[2], v.length > 3 ? v[3] : 1]; };
    const behind = el => { for (let a = el.parentElement; a; a = a.parentElement) { const c = parse(getComputedStyle(a).backgroundColor); if (c && c[3] === 1) return c.slice(0, 3); } return [255, 255, 255]; };
    const targets = [...document.querySelectorAll('a[href], button, input, select, textarea, summary, [role=button]')].filter(e => e.getClientRects().length && getComputedStyle(e).visibility !== 'hidden');
    const boxOf = e => { const l = e.closest('label'); const r = (e.type === 'radio' || e.type === 'checkbox') && l ? l.getBoundingClientRect() : e.getBoundingClientRect(); return {x: r.x + scrollX, y: r.y + scrollY, w: r.width, h: r.height}; };
    const boxes = targets.map(boxOf);
    const t = targets.map((e, i) => { const b = boxes[i];
      const block = e.closest('p,li,td,figcaption,dd'); const inline = e.tagName === 'A' && block && getComputedStyle(e).display === 'inline' && block.textContent.trim().length > e.textContent.trim().length + 3;
      let spaced = true; if (b.w < 24 || b.h < 24) { const cx = b.x + b.w / 2, cy = b.y + b.h / 2;
        for (let j = 0; j < boxes.length; j++) { if (j === i) continue; const o = boxes[j];
          const small = o.w < 24 || o.h < 24;
          if (small) { if (Math.hypot(o.x + o.w / 2 - cx, o.y + o.h / 2 - cy) < 24) { spaced = false; break; } continue; }
          const dx = Math.max(o.x - cx, 0, cx - (o.x + o.w)), dy = Math.max(o.y - cy, 0, cy - (o.y + o.h)); if (Math.hypot(dx, dy) < 12) { spaced = false; break; } } }
      return {name: (e.getAttribute('aria-label') || e.innerText || e.value || e.type || '').trim().slice(0, 40), tag: e.tagName.toLowerCase(), w: Math.round(b.w), h: Math.round(b.h), inline, spaced}; });
    const controls = [...document.querySelectorAll('input, select, textarea, button')].filter(e => e.getClientRects().length).map(e => { const s = getComputedStyle(e);
      return {name: (e.getAttribute('aria-label') || e.labels?.[0]?.innerText || e.innerText || e.type).trim().slice(0, 40), type: e.type, border: parse(s.borderTopColor)?.slice(0, 3), bw: parseFloat(s.borderTopWidth), bg: parse(s.backgroundColor), accent: e.type === 'radio' || e.type === 'checkbox', behind: behind(e)}; });
    return {t, controls};
  });
  for (const x of ui.t) { out.targets++; if ((x.w < 24 || x.h < 24) && !x.inline && !x.spaced) out.problems.push(`target ${x.w}x${x.h} < 24 without spacing: ${x.tag} "${x.name}"`); }
  for (const c of ui.controls) {
    if (c.accent) continue;   // radios: checked below by what is actually drawn
    if (['submit', 'reset', 'button'].includes(c.type)) continue;   // a text button is identified by its text (1.4.3 covers it)
    out.controls++;
    const edge = c.bw >= 1 && c.border ? ratio(c.border, c.behind) : 0, fill = c.bg && c.bg[3] === 1 ? ratio(c.bg.slice(0, 3), c.behind) : 0;
    if (Math.max(edge, fill) < 3) out.problems.push(`control boundary contrast ${Math.max(edge, fill).toFixed(2)} < 3: ${c.type} "${c.name}"`); }
  // Hidden radios drawn as segmented labels: the selected segment against the track behind it.
  const seg = await page.evaluate(() => { const parse = c => { const m = c.match(/rgba?\(([^)]+)\)/); const v = m[1].split(/[ ,/]+/).filter(Boolean).map(Number); return v.slice(0, 3); };
    return [...document.querySelectorAll('input[type=radio]')].filter(e => +getComputedStyle(e).opacity === 0).map(e => { const l = e.closest('label');
      return {name: l.innerText.trim(), checked: e.checked, label: parse(getComputedStyle(l).backgroundColor), labelAlpha: getComputedStyle(l).backgroundColor, track: parse(getComputedStyle(l.parentElement).backgroundColor)}; }); });
  for (const x of seg.filter(x => x.checked)) { const c = ratio(x.label, x.track); out.controls++; if (c < 3) out.problems.push(`selected segment contrast ${c.toFixed(2)} < 3: "${x.name}"`); }
  // Visible native radio buttons: worst rendered ring pixel against the background behind them.
  for (const r of await page.locator('input[type=radio]').all()) { if (+(await r.evaluate(e => getComputedStyle(e).opacity)) === 0) continue;
    await r.scrollIntoViewIfNeeded().catch(() => {}); let b = await r.boundingBox(); if (!b || b.y < 2) continue;
    // Retry if late layout moved the radio between measuring its box and the screenshot.
    let png, ok = true; for (let t = 0; t < 3; t++) { png = await page.screenshot({clip: {x: b.x - 2, y: b.y - 2, width: b.width + 4, height: b.height + 4}});
      const a = await r.boundingBox(); if (a && Math.abs(a.y - b.y) < 0.5 && Math.abs(a.x - b.x) < 0.5) break;
      if (t === 2) { out.pixelMoved = (out.pixelMoved || 0) + 1; ok = false; break; }
      await r.scrollIntoViewIfNeeded().catch(() => {}); b = await r.boundingBox();
      if (!b || b.y < 2 || b.y + b.height + 2 > 900) { ok = false; break; } }
    if (!ok) { out.ringsSkipped = (out.ringsSkipped || 0) + 1; continue; }
    const best = await page.evaluate(async b64 => { const img = new Image(); img.src = 'data:image/png;base64,' + b64; await img.decode();
      const c = document.createElement('canvas'); c.width = img.width; c.height = img.height; const x = c.getContext('2d'); x.drawImage(img, 0, 0);
      const d = x.getImageData(0, 0, c.width, c.height).data; const corner = [d[0], d[1], d[2]];
      const L = ([r, g, b]) => { const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
      let m = 1; for (let i = 0; i < d.length; i += 4) { const p = [d[i], d[i + 1], d[i + 2]]; const a = L(p), q = L(corner); m = Math.max(m, (Math.max(a, q) + 0.05) / (Math.min(a, q) + 0.05)); } return m; }, png.toString('base64'));
    out.rings = (out.rings || 0) + 1; if (best < 3) out.problems.push(`radio ring contrast ${best.toFixed(2)} < 3`); }
  // Focus visible and not obscured, for every Tab stop.
  await page.evaluate(() => { document.activeElement?.blur(); window.scrollTo(0, 0); });
  let first = null;
  for (let n = 0; n < 120; n++) {
    await page.keyboard.press('Tab');
    const f = await page.evaluate(() => { const e = document.activeElement; if (!e || e === document.body) return null;
      const hidden = +getComputedStyle(e).opacity === 0 || e.getBoundingClientRect().width <= 2;
      const shown = hidden && e.closest('label') ? e.closest('label') : e;   // a hidden radio shows focus on its label
      const s = getComputedStyle(shown), r = shown.getBoundingClientRect();
      const ring = (s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) > 0) || s.boxShadow !== 'none';
      let covered = false; for (const o of document.querySelectorAll('body *')) { const p = getComputedStyle(o).position; if ((p === 'fixed' || p === 'sticky') && !o.contains(e) && o.getClientRects().length) {
        const q = o.getBoundingClientRect(); if (q.left <= r.left && q.right >= r.right && q.top <= r.top && q.bottom >= r.bottom) covered = true; } }
      return {key: e.tagName + (e.id || '') + (e.getAttribute('href') || '') + Math.round(r.x) + ',' + Math.round(r.y + scrollY), name: (e.innerText || e.getAttribute('aria-label') || e.type || '').trim().slice(0, 40), ring, covered}; });
    if (!f) break; if (f.key === first) break; if (!first) first = f.key;
    out.focusStops++;
    if (!f.ring) out.problems.push('no visible focus indicator: ' + f.name);
    if (f.covered) out.problems.push('focused element hidden by fixed/sticky content: ' + f.name);
  }
  // Reduced motion: interact, then look for running animations and nonzero transitions.
  await page.locator('input[name=depth][value=kid]').evaluate(e => { e.checked = true; e.dispatchEvent(new Event('change', {bubbles: true})); });
  await page.locator('qce-guess').getByRole('radio').first().evaluate(e => { e.checked = true; e.dispatchEvent(new Event('change', {bubbles: true})); }); await page.locator('qce-guess').getByRole('button', {name: 'Check my guess'}).click();
  await page.locator('qce-math-lab').getByRole('button', {name: 'Calculate'}).click(); await page.waitForTimeout(400);
  const motion = await page.evaluate(() => { const running = document.getAnimations().filter(a => a.playState === 'running').map(a => (a.effect?.target?.tagName || '') + ' ' + (a.animationName || a.transitionProperty || ''));
    const moving = [...document.querySelectorAll('body *')].filter(e => { const s = getComputedStyle(e); const d = x => Math.max(...x.split(',').map(v => parseFloat(v) * (v.includes('ms') ? 1 : 1000)));
      return (s.animationName !== 'none' && d(s.animationDuration) > 10) || d(s.transitionDuration) > 10; }).map(e => e.tagName.toLowerCase() + (e.className ? '.' + String(e.className).split(' ')[0] : ''));
    return {running, moving: [...new Set(moving)].slice(0, 10)}; });
  if (motion.running.length) out.problems.push('animations running under reduced motion: ' + motion.running.join('; '));
  if (motion.moving.length) out.problems.push('nonzero transition or animation under reduced motion: ' + motion.moving.join(', '));
  total += out.problems.length;
  console.log(JSON.stringify(out));
  await page.close();
}
console.log('TOTAL problems', total);
await browser.close();
