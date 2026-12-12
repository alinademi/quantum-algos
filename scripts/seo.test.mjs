// SEO gate for the built site (#566). Reads dist/, so run `npm run build` first.
// Given a built page, when its head is read, then the tags search and share previews need are present and consistent.
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { test } from 'node:test';

const dist = join(process.cwd(), 'dist');
const html = (dir) => readdirSync(dir).flatMap((n) => {
  const p = join(dir, n);
  return statSync(p).isDirectory() ? html(p) : n.endsWith('.html') ? [p] : [];
});
const unescape = (s) => s.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const attr = (tag, name) => { const m = tag.match(new RegExp(`\\s${name}="([^"]*)"`)); return m ? unescape(m[1]) : undefined; };
const metas = (head) => head.match(/<meta\s[^>]*>/g) ?? [];
const meta = (head, key, value) => { const t = metas(head).find((m) => attr(m, key) === value); return t && attr(t, 'content'); };
const titleOf = (p) => p.head.match(/<title>([\s\S]*?)<\/title>/)?.[1];

// Independent read of the curriculum: id -> Level, from every table that has id and level columns.
const split = (row) => row.trim().replace(/^\|/, '').replace(/\|$/, '').split(/(?<!\\)\|/).map((c) => c.trim());
const levels = new Map();
{
  let head;
  for (const row of readFileSync('docs/curriculum.md', 'utf8').split('\n')) {
    if (!row.startsWith('|')) { head = undefined; continue; }
    if (row.startsWith('|---')) continue;
    const cells = split(row);
    if (!head) { head = cells.map((c) => c.toLowerCase()); continue; }
    const i = head.indexOf('id'), l = head.indexOf('level');
    if (i >= 0 && l >= 0) levels.set(cells[i], cells[l]);
  }
}

const pages = html(dist).map((file) => {
  const src = readFileSync(file, 'utf8');
  const head = src.match(/<head[\s\S]*?<\/head>/)?.[0] ?? '';
  const route = '/' + relative(dist, file).replace(/index\.html$/, '');
  const ld = [...head.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  return { file, route, head, ld };
});

test('the build has pages and the curriculum is read', () => {
  assert.ok(pages.length > 20, `only ${pages.length} pages in dist/`);
  assert.ok(levels.size > 20);
});

for (const p of pages) {
  test(`${p.route} has the search and share tags`, () => {
    assert.ok(titleOf(p), 'title');
    assert.ok(meta(p.head, 'name', 'description'), 'meta description');
    const canonical = attr(p.head.match(/<link\s[^>]*rel="canonical"[^>]*>/)?.[0] ?? '', 'href');
    assert.ok(canonical?.startsWith('https://'), 'absolute canonical');
    for (const k of ['og:title', 'og:description', 'og:url', 'og:image', 'og:image:width', 'og:image:height', 'og:image:alt']) assert.ok(meta(p.head, 'property', k), k);
    assert.equal(meta(p.head, 'property', 'og:url'), canonical, 'og:url equals canonical');
    assert.ok(meta(p.head, 'property', 'og:image').startsWith('https://'), 'absolute og:image');
    assert.equal(meta(p.head, 'name', 'twitter:card'), 'summary_large_image');
    for (const k of ['twitter:title', 'twitter:description', 'twitter:image']) assert.ok(meta(p.head, 'name', k), k);
    assert.equal(meta(p.head, 'name', 'twitter:title'), meta(p.head, 'property', 'og:title'));
    assert.equal(meta(p.head, 'name', 'twitter:description'), meta(p.head, 'name', 'description'));
  });

  test(`${p.route} JSON-LD parses`, () => {
    const blocks = p.ld.map((raw) => JSON.parse(raw));
    const org = blocks.find((b) => b['@type'] === 'Organization');
    assert.ok(org?.logo?.startsWith('https://') && org['@id'], 'Organization has @id and an absolute logo');
    if (p.route === '/') {
      const site = blocks.find((b) => b['@type'] === 'WebSite');
      assert.ok(site?.name && site.url === org.url, 'home has WebSite name and url');
    }
  });
}

test('lesson pages carry LearningResource and BreadcrumbList from the curriculum', () => {
  const lessons = pages.filter((p) => p.route.startsWith('/learn/') && p.route !== '/learn/');
  assert.ok(lessons.length > 20);
  for (const p of lessons) {
    const id = p.route.split('/')[2];
    const blocks = p.ld.map((raw) => JSON.parse(raw));
    const org = blocks.find((b) => b['@type'] === 'Organization');
    const lr = blocks.find((b) => b['@type'] === 'LearningResource');
    assert.ok(lr, `${id}: LearningResource`);
    assert.ok(levels.has(id), `${id}: in curriculum`);
    assert.equal(lr.educationalLevel, levels.get(id), `${id}: educationalLevel`);
    assert.equal(lr.url, new URL(p.route, org.url).href);
    assert.equal(lr.inLanguage, 'en');
    assert.equal(lr.isAccessibleForFree, true);
    assert.ok(lr.name && lr.description);
    assert.deepEqual(lr.publisher, { '@id': org['@id'] });
    const bc = blocks.find((b) => b['@type'] === 'BreadcrumbList');
    assert.ok(bc, `${id}: BreadcrumbList`);
    assert.equal(bc.itemListElement.length, 3);
    bc.itemListElement.forEach((it, i) => { assert.equal(it['@type'], 'ListItem'); assert.equal(it.position, i + 1); assert.ok(it.name); assert.ok(it.item.startsWith('https://')); });
    assert.deepEqual(bc.itemListElement.map((it) => it.item), [org.url, new URL('/map/', org.url).href, lr.url]);
    assert.equal(bc.itemListElement[2].name, lr.name);
  }
});

test('no two pages share a title or a description', () => {
  for (const [name, get] of [['title', titleOf], ['description', (p) => meta(p.head, 'name', 'description')]]) {
    const seen = new Map();
    for (const p of pages) { const v = get(p); if (v) seen.set(v, [...(seen.get(v) ?? []), p.route]); }
    const dups = [...seen].filter(([, r]) => r.length > 1);
    assert.deepEqual(dups, [], `duplicate ${name}s: ${JSON.stringify(dups)}`);
  }
});

// FAQ (#567). The lesson source is read here on its own, never from the JSON-LD under test.
const strip = (s) => unescape(s.replace(/<[^>]*>/g, '')).replace(/\s+/g, ' ').trim();
const faqPairs = (html, tag) => [...html.matchAll(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>\\s*<p[^>]*>([\\s\\S]*?)</p>`, 'g'))].map((m) => [strip(m[1]), strip(m[2])]);
const faqLd = (p) => {
  const found = p.ld.map((raw) => JSON.parse(raw)).filter((b) => b['@type'] === 'FAQPage');
  assert.equal(found.length, 1, `${p.route}: one FAQPage`);
  return found[0].mainEntity.map((q) => { assert.equal(q['@type'], 'Question'); assert.equal(q.acceptedAnswer['@type'], 'Answer'); return [q.name, q.acceptedAnswer.text]; });
};
const quoted = (fm, key) => { const m = fm.match(new RegExp(`^\\s*${key}: ("(?:[^"\\\\]|\\\\.)*")\\s*$`, 'm')); assert.ok(m, `frontmatter ${key}`); return JSON.parse(m[1]); };

test('every lesson ends with two questions: its answer and its myth truth, as visible text and as FAQPage', () => {
  const lessons = pages.filter((p) => p.route.startsWith('/learn/') && p.route !== '/learn/');
  assert.ok(lessons.length > 300);
  for (const p of lessons) {
    const id = p.route.split('/')[2];
    const fm = readFileSync(`src/content/stops/${id}.mdx`, 'utf8').split('---')[1];
    const answer = quoted(fm, 'answer'), truth = quoted(fm, 'truth'), claim = quoted(fm, 'claim');
    assert.ok(claim.endsWith('.'), `${id}: claim ends with a period (else the fallback wording is used)`);
    const body = readFileSync(p.file, 'utf8');
    const title = strip(body.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)[1]);
    const expected = [[`What is ${title}?`, answer], [`Is it true that ${claim.slice(0, -1)}?`, truth]];
    const section = body.split('id="faq-title"')[1]?.split('</section>')[0];
    assert.ok(section, `${id}: Questions section`);
    assert.equal(strip(body.match(/<h2 id="faq-title"[^>]*>([\s\S]*?)<\/h2>/)[1]), 'Questions');
    assert.deepEqual(faqPairs(section, 'h3'), expected, `${id}: visible questions`);
    assert.deepEqual(faqLd(p), expected, `${id}: FAQPage`);
    assert.ok(body.lastIndexOf('id="faq-title"') > body.lastIndexOf('id="refs-title"'), `${id}: after Learn more`);
  }
});

test('/faq/ has five questions, and its FAQPage equals the visible text', () => {
  const p = pages.find((x) => x.route === '/faq/');
  assert.ok(p, '/faq/ is built');
  const main = readFileSync(p.file, 'utf8').match(/<main[\s\S]*<\/main>/)[0];
  const visible = faqPairs(main, 'h2');
  assert.equal(visible.length, 5);
  assert.deepEqual(faqLd(p), visible);
  for (const [q, a] of visible) assert.ok(q.endsWith('?') && a.length > 20 && !a.includes(String.fromCharCode(0x2014)), q);
});

test('every page links /faq/ in the footer', () => {
  for (const p of pages) assert.match(readFileSync(p.file, 'utf8').match(/<footer[\s\S]*<\/footer>/)?.[0] ?? '', /<a href="\/faq\/"[^>]*>FAQ<\/a>/, p.route);
});
