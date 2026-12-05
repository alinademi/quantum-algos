#!/usr/bin/env python3
"""Look up references so citations are never written from memory.

Usage:
  python3 scripts/check-ref.py 10.1103/RevModPhys.87.307 arXiv:quant-ph/9508027 ...
      Prints one line per id: OK or MISSING, then year, authors, title and venue.
  python3 scripts/check-ref.py docs/references.md [--links]
      Checks every Sources row: each DOI and arXiv id must exist, and its title and year
      must match the row. A real id that points to the wrong paper fails.
      Checks every Learn more pick: known key, a Part, a link that opens at the topic
      (no doi.org, no arXiv PDF, no home page), at most 3 per stop.
      Checks every lesson link too (known internal stop or valid external URL).
      Requires the project's Node dependencies (npm ci) to parse MDX.
      --links also opens external links: the #anchor must exist, and a PDF #page=N must
      exist (and must show the Part for a Learn more pick). Image-only pages require
      pdftoppm and tesseract for OCR. Free access, relevance and
      reading level still need human review; a successful request alone cannot prove them.
      Exits 1 on problems.

DOIs are checked with Crossref, arXiv ids with the arXiv API.
"""
import difflib, gzip, html, json, re, sys, time, urllib.request, urllib.parse, xml.etree.ElementTree as ET
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from html.parser import HTMLParser
import subprocess

UA = {'User-Agent': 'qce-ref-check/1.1'}

def get(url, tries=5):
    for i in range(tries):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=30) as r:
                body = r.read()
                return gzip.decompress(body) if body[:2] == b'\x1f\x8b' else body  # some sites gzip even unasked
        except urllib.error.HTTPError as e:
            if e.code != 429 or i == tries - 1: raise
            time.sleep(int(e.headers.get('Retry-After') or 2 ** i))  # rate limited: wait, then retry

def names(people):
    people = [p for p in people if p]
    return people[0] + ' et al.' if len(people) > 3 else ' and '.join([', '.join(people[:-1]), people[-1]] if len(people) > 1 else people)

def surname(full):
    # Keep particles: "Ronald de Wolf" -> "de Wolf"
    w = full.split(); i = len(w) - 1
    while i > 0 and w[i - 1].lower() in ('de', 'da', 'das', 'di', 'del', 'della', 'van', 'von', 'der', 'den', 'le', 'la', 'du', 'dos', 'ter'): i -= 1
    return ' '.join(w[i:])

last_crossref = [0.0]

def doi(d):
    # Crossref public pool: 5 requests/s, 1 at a time (x-rate-limit-*, x-concurrency-limit headers); callers go one by one
    time.sleep(max(0, last_crossref[0] + 0.2 - time.monotonic())); last_crossref[0] = time.monotonic()
    try:
        m = json.loads(get('https://api.crossref.org/works/' + urllib.parse.quote(d)))['message']
    except urllib.error.HTTPError as exc:
        if exc.code != 404:
            raise
        # Not all DOI registrations are in Crossref (for example, LIPIcs).
        m = json.loads(get('https://api.datacite.org/dois/' + urllib.parse.quote(d.lower(), safe='/')))['data']['attributes']
        if m.get('doi', '').lower() != d.lower():
            raise LookupError('DataCite returned a different DOI')
        title = (m.get('titles') or [{}])[0].get('title', '').strip()
        year = str(m.get('publicationYear', ''))
        if not title or not re.fullmatch(r'\d{4}', year):
            raise LookupError('DataCite returned incomplete DOI metadata')
        return {'year': year, 'authors': names([c.get('familyName') or c.get('name', '') for c in m.get('creators', [])]),
                'title': title, 'venue': (m.get('container') or {}).get('title') or m.get('publisher', '')}
    clean = lambda t: ' '.join(html.unescape(re.sub(r'<[^>]+>', '', t or '')).split())
    return {'year': str((m.get('issued', {}).get('date-parts') or [[None]])[0][0]),
            'authors': names([a.get('family') or a.get('name', '') for a in m.get('author') or m.get('editor') or []]),
            'title': clean((m.get('title') or [''])[0]),
            'venue': clean((m.get('container-title') or [m.get('publisher', '')])[0])}

class ArxivMetadata(HTMLParser):
    """Official arXiv abstract-page citation metadata (no guessed titles)."""
    def __init__(self):
        super().__init__()
        self.meta = {}

    def handle_starttag(self, tag, attrs):
        if tag != 'meta':
            return
        fields = dict(attrs)
        name = fields.get('name', '').lower()
        if name.startswith('citation_') and fields.get('content'):
            self.meta.setdefault(name, []).append(fields['content'])


def arxiv_abstract(identifier):
    parser = ArxivMetadata()
    parser.feed(get('https://arxiv.org/abs/' + urllib.parse.quote(identifier, safe='/')).decode('utf-8'))
    meta = parser.meta
    if bare(meta.get('citation_arxiv_id', [''])[0]) != identifier:
        raise LookupError('arXiv abstract returned missing or different identifier')
    title = meta.get('citation_title', [''])[0].strip()
    year = meta.get('citation_date', [''])[0][:4]
    if not title or not re.fullmatch(r'\d{4}', year):
        raise LookupError('arXiv abstract returned incomplete metadata')
    authors = names([a.split(',')[0].strip() if ',' in a else surname(a)
                     for a in meta.get('citation_author', [])])
    return {'year': year, 'title': title, 'venue': 'arXiv', 'authors': authors}


def arxiv(ids):
    """Look up many arXiv ids at once. Returns {id: record}; missing ids are left out."""
    out, ns = {}, {'a': 'http://www.w3.org/2005/Atom'}
    for i in range(0, len(ids), 50):
        if i: time.sleep(3)  # the arXiv API asks for a pause between calls
        batch = ids[i:i + 50]
        try:
            x = ET.fromstring(get('https://export.arxiv.org/api/query?max_results=50&id_list=' + ','.join(map(urllib.parse.quote, batch))))
        except (urllib.error.HTTPError, urllib.error.URLError, ET.ParseError, TimeoutError):
            # Some networks deny the API but allow official abstract pages.
            # Preserve fail-closed behavior: missing/invalid metadata never passes.
            def lookup(identifier):
                try:
                    return identifier, arxiv_abstract(identifier)
                except Exception as exc:
                    return identifier, exc
            with ThreadPoolExecutor(4) as pool:
                out.update(pool.map(lookup, dict.fromkeys(batch)))
            continue
        for e in x.findall('a:entry', ns):
            title = ' '.join(e.findtext('a:title', '', ns).split())
            got = re.sub(r'v\d+$', '', e.findtext('a:id', '', ns).split('/abs/')[-1])
            if title and title != 'Error':
                out[got] = {'year': e.findtext('a:published', '', ns)[:4], 'title': title, 'venue': 'arXiv',
                            'authors': names([surname(a.text) for a in e.findall('a:author/a:name', ns)])}
    return out

bare = lambda a: re.sub(r'v\d+$', '', re.sub('(?i)^arxiv:', '', a))
# Compare titles loosely: case, punctuation, LaTeX, a leading "A" or "The" and spelling slips do not count.
norm = lambda t: re.sub(r'^(a|an|the) ', '', ' '.join(re.sub(r'[^a-z0-9]+', ' ', re.sub(r'\\[a-z]+', ' ', html.unescape(t).lower())).split()))

def same_title(a, b):
    a, b = norm(a), norm(b)
    return bool(a and b) and (a in b or b in a or difflib.SequenceMatcher(None, a, b).ratio() >= 0.9)

def table(md, name):
    """Rows of the table under '## <name>' as dicts keyed by lowercase header."""
    body = md.split('\n## ' + name, 1)[1].split('\n## ', 1)[0]
    rows = [r for r in body.splitlines() if r.startswith('|') and not r.startswith('|---')]
    cells = lambda r: [c.strip() for c in re.split(r'(?<!\\)\|', r.strip())[1:-1]]
    head = [c.lower() for c in cells(rows[0])]
    return [dict(zip(head, cells(r))) for r in rows[1:]]

def beginner_reading(md, path):
    # A Beginner stop needs at least one pick a beginner can read: level Intro or University.
    import os
    cur = open(os.path.join(os.path.dirname(path), 'curriculum.md')).read()
    beginner = set(re.findall(r'^\| ([a-z0-9-]+) \|(?:[^|\n]*\|){3} Beginner \|', cur, re.M))
    level = {r['key']: r['level'] for r in table(md, 'Sources')}
    by = {}
    for p in table(md, 'Learn more'): by.setdefault(p['stop'], []).append(level.get(p['key']))
    return [f'{s}: Beginner stop with no Intro or University reading' for s in sorted(beginner) if s in by and not set(by[s]) & {'Intro', 'University'}]

def external_link_problem(link):
    """Mechanical rules from docs/references.md, shared by picks and lesson links."""
    try:
        url = urllib.parse.urlsplit(link)
        host = (url.hostname or '').lower().removeprefix('www.')
    except (ValueError, TypeError):
        return 'invalid URL'
    if url.scheme != 'https' or not host or url.username or url.password:
        return 'link must be https with a host and no credentials'
    # A version-pinned arXiv PDF with a valid page anchor is a precise
    # destination for textbook/lecture material; bare PDFs remain disallowed.
    anchored_pdf = (host == 'arxiv.org' and
                    re.fullmatch(r'/pdf/(?:[a-z-]+/)?[0-9.]+v[1-9]\d*(?:\.pdf)?', url.path) and
                    re.fullmatch(r'page=[1-9]\d*', url.fragment))
    if host in ('doi.org', 'dx.doi.org') or host == 'arxiv.org' and url.path.startswith(('/pdf/', '/html/')) and not anchored_pdf:
        return f'use the arXiv abstract page or the exact page, not {link}'
    # Block publisher sites that commonly require a subscription. A known
    # open-access journal is allowed; other links need a verified free copy.
    # This guard is not a proof that an arbitrary URL is free to read.
    if host == 'nature.com' or host.endswith('.nature.com'):
        if not re.match(r'^/articles/(?:s41467-|s41598-|s41534-)', url.path):
            return 'use a free copy rather than a potential paywall'
    elif host == 'science.org' or host.endswith('.science.org'):
        if not re.match(r'^/doi/(?:full/|abs/|pdf/)?10\.1126/sciadv\.', url.path):
            return 'use a free copy rather than a potential paywall'
    elif host == 'journals.aps.org' or host.endswith('.journals.aps.org'):
        if not re.match(r'^/(?:prx|prxquantum|prresearch|prper)/', url.path):
            return 'use a free copy rather than a potential paywall'
    elif host == 'link.aps.org':
        if not re.match(r'^/doi/10\.1103/(?:PhysRevX|PRXQuantum|PhysRevResearch|PhysRevPhysEducRes)\.', url.path):
            return 'use a free copy rather than a potential paywall'
    elif any(host == publisher or host.endswith('.' + publisher) for publisher in (
        'harvest.aps.org', 'springer.com', 'sciencedirect.com', 'wiley.com', 'ieeexplore.ieee.org',
        'epubs.siam.org', 'pubs.acs.org', 'dl.acm.org', 'tandfonline.com', 'academic.oup.com', 'cambridge.org'
    )):
        return 'use a free copy rather than a potential paywall'
    if url.path in ('', '/') and not url.fragment:
        return 'a home page is not the topic'
    if url.fragment.startswith('page=') and not re.fullmatch(r'page=[1-9]\d*', url.fragment):
        return 'PDF page anchor must be a positive integer'
    return None


def lesson_link_rows(root):
    script = Path(__file__).resolve().with_name('lesson-links.mjs')
    process = subprocess.run(['node', str(script), str(root / 'src/content/stops')],
                             capture_output=True, text=True, check=True)
    return json.loads(process.stdout)


def check_lesson_links(root, rows, open_links=False):
    curriculum = (root / 'docs/curriculum.md').read_text()
    # Only the region tables contain stops. Lines and glossary are not stops.
    ids = set()
    for region in re.split(r'\n## ', curriculum)[1:]:
        if re.match(r'[^\n]+ \(`[\w-]+`\)', region):
            ids.update(re.findall(r'^\| ([a-z0-9-]+) \|', region, re.M))
    ids.discard('id')
    problems, external = [], []
    for row in rows:
        where, link = row['where'], row['link']
        if not isinstance(link, str) or not link:
            problems.append(f'{where}: link destination must be a nonempty literal')
            continue
        if link.startswith('/') and not link.startswith('//'):
            url = urllib.parse.urlsplit(link)
            learn = re.fullmatch(r'/learn/([a-z0-9-]+)/?', url.path)
            if learn:
                stop = learn[1]
                if stop not in ids:
                    problems.append(f'{where}: unknown stop {stop}')
                elif row['kind'] != 'markdown' and not (root / 'src/content/stops' / f'{stop}.mdx').is_file():
                    problems.append(f'{where}: planned stop in JSX/reference link; use /map/#{stop}')
            elif url.path.rstrip('/') == '/map' and url.fragment:
                if url.fragment not in ids:
                    problems.append(f'{where}: unknown map stop {url.fragment}')
            # Ordinary site pages are not scholarly references. Validate their route.
            elif url.path.rstrip('/') not in ('', '/map', '/words', '/blog') and not (
                url.path.startswith('/blog/') and any((root / 'src/content/posts').glob(url.path.rstrip('/').split('/')[-1] + '.*'))
            ):
                problems.append(f'{where}: unknown site link {link}')
            continue
        if link.startswith('#'):
            continue  # same-page anchor, resolved in the built page
        problem = external_link_problem(link)
        if problem:
            problems.append(f'{where}: {problem}')
        else:
            external.append({'link': link, 'where': where, 'part': ''})
    if open_links:
        problems += check_links(external)
    return problems


def arxiv_link_id(link):
    if not isinstance(link, str): return None
    try: url = urllib.parse.urlsplit(link)
    except ValueError: return None
    if (url.hostname or '').lower().removeprefix('www.') != 'arxiv.org': return None
    match = re.fullmatch(r'/(?:abs|pdf|html)/((?:[a-z-]+/)?[0-9.]+(?:v[0-9]+)?)(?:\.pdf)?/?', url.path)
    return bare(match[1]) if match else None


def check_inline_arxiv_sources(rows, sources):
    """All arXiv papers linked by a lesson must have a source record."""
    registered = {bare(r['arxiv']) for r in sources if r['arxiv'] != '-'}
    registered.update(arxiv_link_id(r.get('url')) for r in sources)
    problems = []
    for row in rows:
        id = arxiv_link_id(row.get('link'))
        if id and id not in registered:
            problems.append(f"{row['where']}: arXiv:{id} missing from Sources")
    return problems


def check_picks(md, keys, open_links, path_of_md):
    problems, per = [], {}
    for p in table(md, 'Learn more'):
        s, link, where = p['stop'], p['link'], f"{p['stop']} > {p['key']}"
        per[s] = per.get(s, 0) + 1
        if p['key'] not in keys: problems.append(f'{where}: unknown source key')
        if p['part'] in ('', '-'): problems.append(f'{where}: no Part (say where to look)')
        problem = external_link_problem(link)
        if problem: problems.append(f'{where}: {problem}')
    problems += [f'{s}: {n} picks, keep at most 3' for s, n in per.items() if n > 3]
    problems += beginner_reading(md, path_of_md)
    if open_links: problems += check_links(table(md, 'Learn more'))
    return problems

def pdf_page_text(filename, page, ocr=False):
    """Extract a PDF page, using OCR when its text layer is empty or when asked.

    A scanned reprint can carry a text layer with only its running header, so
    with ocr=True the OCR text is added to the text layer."""
    import tempfile
    result = subprocess.run(['pdftotext', '-f', page, '-l', page, filename, '-'],
                            capture_output=True, text=True, timeout=60)
    if result.returncode:
        raise ValueError(f'PDF has no readable page {page}')
    layer = result.stdout
    if norm(layer).strip() and not ocr:
        return layer
    with tempfile.TemporaryDirectory() as tmp:
        image = str(Path(tmp) / 'page')
        subprocess.run(['pdftoppm', '-f', page, '-l', page, '-r', '200', '-png',
                        '-singlefile', filename, image], check=True,
                       capture_output=True, timeout=60)
        result = subprocess.run(['tesseract', image + '.png', 'stdout'],
                                check=True, capture_output=True, text=True, timeout=60)
    if not norm(result.stdout).strip():
        raise ValueError(f'PDF page {page} contains no readable OCR text')
    return (layer.strip() + '\n' if norm(layer).strip() else '') + result.stdout


def check_links(picks):
    import tempfile
    pages, problems = {}, []
    def fetch(url):
        try: return url, get(url)
        except Exception as e: return url, e
    with ThreadPoolExecutor(4) as pool:
        pages = dict(pool.map(fetch, sorted({p['link'].split('#')[0] for p in picks})))
    for p in picks:
        base, _, frag = p['link'].partition('#')
        body, where = pages[base], p.get('where') or f"{p['stop']} > {p['key']}"
        if isinstance(body, Exception): problems.append(f'{where}: link does not open ({body})'); continue
        page = re.fullmatch(r'page=(\d+)', frag)
        if page:
            if body[:4] != b'%PDF':
                problems.append(f'{where}: page fragment points to a non-PDF'); continue
            words = norm(p['part'].split(',', 1)[-1]).split()
            shown = lambda text: sum(w in norm(text) for w in words) >= 0.6 * len(words)
            with tempfile.NamedTemporaryFile(suffix='.pdf') as f:
                f.write(body); f.flush()
                try:
                    page_text = pdf_page_text(f.name, page[1])
                    if words and not shown(page_text):
                        page_text = pdf_page_text(f.name, page[1], ocr=True)
                except (OSError, ValueError, subprocess.SubprocessError) as e:
                    problems.append(f'{where}: could not verify PDF page {page[1]} ({e})'); continue
            if words and not shown(page_text): problems.append(f'{where}: page {page[1]} does not show "{p["part"]}"')
        elif frag:
            anchor = re.escape(urllib.parse.unquote(frag)).encode()
            if not re.search(rb'\b(?:id|name)\s*=\s*(["\'])' + anchor + rb'\1', body):
                problems.append(f'{where}: no #{frag} on the page')
    return problems

def check_file(path, open_links=False):
    md = open(path).read()
    rows = table(md, 'Sources')
    dois = [r['doi'] for r in rows if r['doi'] != '-']
    def safe(d):
        try: return d, doi(d)
        except Exception as e: return d, e
    found = dict(map(safe, dois))
    ax = arxiv([bare(r['arxiv']) for r in rows if r['arxiv'] != '-'])
    problems = []
    for r in rows:
        k, title = r['key'], r['title'].replace('\\|', '|')
        # A preprint can have another title than the journal version; the Note then says so: arXiv title: "..."
        ax_title = re.search(r'arXiv title: "([^"]+)"', r.get('note', ''))
        for kind, rec in [('DOI', found.get(r['doi'])), ('arXiv', ax.get(bare(r['arxiv']), LookupError('no such arXiv id')) if r['arxiv'] != '-' else None)]:
            if rec is None: continue
            if isinstance(rec, Exception): problems.append(f'{k}: {kind} not found ({rec})'); continue
            want = ax_title[1] if kind == 'arXiv' and ax_title else title
            if rec['title'] and not same_title(rec['title'], want): problems.append(f'{k}: {kind} title is "{rec["title"]}"')
            if kind == 'DOI' and rec['year'] not in ('None', r['year']): problems.append(f'{k}: DOI year is {rec["year"]}, row says {r["year"]}')
        if '\ufffd' in ''.join(r.values()): problems.append(f'{k}: broken character (\ufffd), fix the text by hand')
        if r['doi'] == '-' and r['arxiv'] == '-' and r.get('url', '-') == '-': problems.append(f'{k}: no DOI, arXiv id or URL')
    problems += check_picks(md, {r['key'] for r in rows}, open_links, path)
    root = Path(path).resolve().parent.parent
    try:
        links = lesson_link_rows(root)
        problems += check_lesson_links(root, links, open_links)
        problems += check_inline_arxiv_sources(links, rows)
    except (OSError, subprocess.CalledProcessError, ValueError) as e:
        problems.append(f'lesson links could not be checked: {getattr(e, "stderr", None) or e}')
        links = []
    print(*problems, f'{len(rows)} sources, {len(links)} lesson links, {len(problems)} problems', sep='\n')
    return not problems

if __name__ == '__main__':
    if len(sys.argv) > 1 and sys.argv[1].endswith('.md'):
        sys.exit(0 if check_file(sys.argv[1], '--links' in sys.argv) else 1)

    for ref in sys.argv[1:]:
        try:
            is_arxiv = ref.lower().startswith('arxiv:') or re.fullmatch(r'\d{4}\.\d{4,5}(v\d+)?|[a-z-]+/\d{7}', ref)
            rec = arxiv([bare(ref)]).get(bare(ref)) if is_arxiv else doi(ref)
            if not rec: raise LookupError('no such arXiv id')
            if isinstance(rec, Exception): raise rec
            print(f'OK      {ref} | {rec["year"]} | {rec["authors"]} | {rec["title"]} | {rec["venue"]}')
        except Exception as e:
            print(f'MISSING {ref} | {type(e).__name__}: {e}')
