#!/usr/bin/env python3
"""Look up references so citations are never written from memory.

Usage:
  python3 scripts/check-ref.py 10.1103/RevModPhys.87.307 arXiv:quant-ph/9508027 ...
      Prints one line per id: OK or MISSING, then year, authors, title and venue.
  python3 scripts/check-ref.py docs/references.md [--links] [--json results.json]
      Checks registered DOI/arXiv metadata online (titles and DOI publication years).
      A real id that points to the wrong paper fails. This is not an offline check.
      Checks every Learn more pick: known key, a Part, a link that opens at the topic
      (no doi.org or home page; pinned arXiv PDF page allowed), at most 3 per stop.
      Checks every lesson link too (known internal stop or valid external URL).
      Requires the project's Node dependencies (npm ci) to parse MDX.
      --links opens every nonblank Sources URL, reader pick and external lesson link.
      Rejects obvious access/error pages and conflicting explicit identifiers, checks
      anchors and PDF pages, and requests the full PDF for arXiv abstract links.
      Image-only pages require pdftoppm and tesseract for OCR. Progress goes to stderr.
      Metadata lookups run beside the link replay. --json writes every problem (row,
      link, reason) as JSON; with --links the default is check-ref-links.json in the
      system temp folder. These mechanical checks
      do NOT certify free access, source authenticity, relevance or scientific support.
      Actual logged-out body and exact location verification remain required.
      Exits 1 on problems.

DOIs are checked with Crossref, arXiv ids with the arXiv API.
"""
import difflib, gzip, html, http.client, io, ipaddress, json, re, socket, ssl, sys, threading, time, urllib.error, urllib.parse, xml.etree.ElementTree as ET, zlib
from email.utils import parsedate_to_datetime
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from html.parser import HTMLParser
import subprocess

UA = {'User-Agent': 'qce-ref-check/1.1', 'Accept-Encoding': 'identity', 'Connection': 'close'}
SOCKET_TIMEOUT = 15
FETCH_TIMEOUT = 90
MAX_REQUESTS = 10
MAX_REDIRECTS = 5
MAX_TRIES = 5
MAX_RETRY_DELAY = 8
MAX_WIRE_BYTES = 32 * 1024 * 1024
MAX_DECODED_BYTES = 64 * 1024 * 1024
START = time.monotonic()


def progress(message):
    # Flushed to stderr: a long replay shows life; stdout keeps the result list.
    print(f'[{time.monotonic() - START:5.0f}s] {message}', file=sys.stderr, flush=True)


def safe_url(link):
    """Transport policy, independent of the reader-facing source/anchor rules."""
    try:
        if not isinstance(link, str) or len(link) > 8192 or any(not 32 < ord(c) < 127 for c in link):
            raise ValueError
        url = urllib.parse.urlsplit(link)
        host = url.hostname or ''
        if (url.scheme != 'https' or url.username is not None or url.password is not None
                or url.port not in (None, 443) or not host):
            raise ValueError
        # Public DNS names only; reject literals, local names and ambiguous authority syntax.
        name = host.rstrip('.')
        if ('.' not in name or not re.fullmatch(r'[a-z0-9.-]+', name)
                or not any(c.isalpha() for c in name.split('.')[-1])
                or any(not re.fullmatch(r'[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?', label)
                       for label in name.split('.'))
                or name.endswith(('.localhost', '.local', '.internal', '.home.arpa'))
                or not re.fullmatch(r'[a-zA-Z0-9.-]+(?::443)?', url.netloc)):
            raise ValueError
        return url
    except (ValueError, TypeError):
        raise urllib.error.URLError('link must be https with a public DNS host, port 443 and no credentials') from None


def public_addresses(host):
    # Resolve once and reject the entire answer if any destination is not public.
    # Connect only to these numeric socket addresses, not to the name a second time.
    addresses = socket.getaddrinfo(host, 443, type=socket.SOCK_STREAM, proto=socket.IPPROTO_TCP)
    if not addresses:
        raise urllib.error.URLError('no public DNS address')
    for family, _, _, _, address in addresses:
        ip = ipaddress.ip_address(address[0])
        if isinstance(ip, ipaddress.IPv6Address):
            ip = ip.ipv4_mapped or ip
        if (family not in (socket.AF_INET, socket.AF_INET6) or not ip.is_global
                or ip.is_multicast or ip.is_reserved
                or isinstance(ip, ipaddress.IPv6Address) and (ip.sixtofour or ip.teredo
                    or ip in ipaddress.ip_network('64:ff9b::/96') or ip in ipaddress.ip_network('64:ff9b:1::/48'))):
            raise urllib.error.URLError('DNS returned a non-public address')
    return addresses


def open_https(url):
    """Direct HTTPS only (no proxy or second DNS lookup); keep TLS hostname verification."""
    addresses = public_addresses(url.hostname)
    conn = http.client.HTTPSConnection(url.hostname, 443, timeout=SOCKET_TIMEOUT)
    context = ssl.create_default_context()
    for family, kind, proto, _, address in addresses:
        sock = socket.socket(family, kind, proto)
        try:
            sock.settimeout(SOCKET_TIMEOUT)
            sock.connect(address)
            conn.sock = context.wrap_socket(sock, server_hostname=url.hostname)
            break
        except OSError:
            sock.close()
    else:
        raise urllib.error.URLError('could not establish verified HTTPS connection')
    try:
        target = urllib.parse.urlunsplit(('', '', url.path or '/', url.query, ''))
        conn.request('GET', target, headers=UA)
        return conn
    except BaseException:
        conn.close()
        raise


def read_body(response):
    if response.length is not None and response.length > MAX_WIRE_BYTES:
        raise urllib.error.URLError('response byte limit exceeded')
    expected = response.length
    body = response.read(MAX_WIRE_BYTES + 1)
    if len(body) > MAX_WIRE_BYTES:
        raise urllib.error.URLError('response byte limit exceeded')
    if expected is not None and len(body) != expected:
        raise urllib.error.URLError('incomplete response')
    # Some servers gzip even when identity was requested. Bound inflation too.
    encoding = response.getheader('Content-Encoding', '').strip().lower()
    if encoding not in ('', 'identity', 'gzip'):
        raise urllib.error.URLError('unsupported response encoding')
    if body[:2] == b'\x1f\x8b' or encoding == 'gzip':
        try:
            with gzip.GzipFile(fileobj=io.BytesIO(body)) as stream:
                body = stream.read(MAX_DECODED_BYTES + 1)
        except (OSError, EOFError, zlib.error):
            raise urllib.error.URLError('invalid gzip response') from None
    if len(body) > MAX_DECODED_BYTES:
        raise urllib.error.URLError('decoded response byte limit exceeded')
    if not body:
        raise urllib.error.URLError('empty response')
    return body


def retry_delay(value, attempt):
    try:
        if value is None:
            delay = 2 ** (attempt - 1)
        elif re.fullmatch(r'[0-9]{1,9}', value):
            delay = int(value)
        else:
            delay = max(0, parsedate_to_datetime(value).timestamp() - time.time())
        if not 0 <= delay <= MAX_RETRY_DELAY:
            raise ValueError
        return delay
    except (ValueError, TypeError, OverflowError):
        raise urllib.error.URLError('Retry-After invalid or exceeds retry budget') from None


def fetch_url(link, tries=MAX_TRIES):
    """Run inside a deadline-bound child. Every hop passes the same network policy."""
    if not isinstance(tries, int) or not 1 <= tries <= MAX_TRIES:
        raise urllib.error.URLError('invalid retry budget')
    redirects = attempts = 0
    for _ in range(MAX_REQUESTS):
        url = safe_url(link)
        conn = open_https(url)
        try:
            with conn.getresponse() as response:
                code = response.status
                if code in (301, 302, 303, 307, 308):
                    redirects += 1
                    location = response.getheader('Location')
                    if redirects > MAX_REDIRECTS or not location:
                        raise urllib.error.URLError('redirect limit exceeded or missing Location')
                    if any(ord(c) <= 32 or ord(c) == 127 for c in location):
                        raise urllib.error.URLError('invalid redirect Location')
                    link = urllib.parse.urljoin(link, location)
                    continue
                if code == 200:
                    return read_body(response)
                attempts += 1
                if code != 429 or attempts >= tries:
                    raise urllib.error.HTTPError(link, code, 'HTTP status failure', {}, None)
                delay = retry_delay(response.getheader('Retry-After'), attempts)
        finally:
            conn.close()
        time.sleep(delay)
    raise urllib.error.URLError('request budget exceeded')


def get(url, tries=MAX_TRIES):
    safe_url(url)  # Reject before starting even a worker.
    # A per-fetch process deadline also bounds slow headers, DNS, TLS and trickle
    # responses that could otherwise defeat a socket inactivity timeout.
    try:
        result = subprocess.run([sys.executable, str(Path(__file__).resolve()), '--fetch-worker'],
                                input=json.dumps([url, tries]).encode(), capture_output=True,
                                timeout=FETCH_TIMEOUT)
    except subprocess.TimeoutExpired:
        raise urllib.error.URLError('fetch deadline exceeded') from None
    if result.returncode:
        try:
            error = json.loads(result.stderr)
        except (ValueError, UnicodeError):
            raise urllib.error.URLError('fetch worker failed') from None
        if error.get('status'):
            raise urllib.error.HTTPError(url, error['status'], 'HTTP status failure', {}, None)
        raise urllib.error.URLError(error['reason'])
    return result.stdout


def fetch_worker():
    try:
        link, tries = json.load(sys.stdin)
        sys.stdout.buffer.write(fetch_url(link, tries))
    except urllib.error.HTTPError as exc:
        print(json.dumps({'status': exc.code}), file=sys.stderr)
        return 1
    except urllib.error.URLError as exc:
        print(json.dumps({'reason': str(exc.reason)}), file=sys.stderr)
        return 1
    except (OSError, ValueError, EOFError, http.client.HTTPException) as exc:
        # Do not echo destinations or remote response text into diagnostics.
        print(json.dumps({'reason': f'fetch failed ({type(exc).__name__})'}), file=sys.stderr)
        return 1
    return 0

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
    while (remaining := last_crossref[0] + 0.2 - time.monotonic()) > 0:
        time.sleep(remaining)
    try:
        try:
            m = json.loads(get('https://api.crossref.org/works/' + urllib.parse.quote(d)))['message']
        finally:
            # Pace from completion, not before the request actually starts.
            last_crossref[0] = time.monotonic()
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
    if m.get('DOI', '').casefold() != d.casefold():
        raise LookupError('Crossref returned missing or different DOI')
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
        name = (fields.get('name') or '').lower()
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

def doi_title_matches(identifier, actual, expected):
    # Crossref's record for Shen's 1992 paper drops P and the subtitle.
    # The author-hosted publisher scan p. 1 and DBLP Shen92 establish the
    # correct printed title and DOI. Accept only this exact known discrepancy.
    return same_title(actual, expected) or (
        identifier.casefold() == '10.1145/146585.146613'
        and norm(actual) == 'ip space'
        and norm(expected) == 'ip pspace simplified proof'
    )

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

def external_link_problem(link, catalogue=False):
    """Mechanical rules from docs/references.md, shared by picks and lesson links."""
    try:
        url = safe_url(link)
    except urllib.error.URLError as exc:
        return str(exc.reason)
    host = url.hostname.rstrip('.').removeprefix('www.')
    # A version-pinned arXiv PDF with a valid page anchor is a precise
    # destination for textbook/lecture material; bare PDFs remain disallowed.
    anchored_pdf = (host == 'arxiv.org' and
                    re.fullmatch(r'/pdf/(?:[a-z-]+/)?[0-9.]+v[1-9]\d*(?:\.pdf)?', url.path) and
                    re.fullmatch(r'page=[1-9]\d*', url.fragment))
    if host == 'arxiv.org' and url.path.startswith('/abs/') and not arxiv_link_id(link):
        return 'invalid arXiv abstract identifier'
    if host in ('doi.org', 'dx.doi.org') or host == 'arxiv.org' and url.path.startswith(('/pdf/', '/html/')) and not anchored_pdf:
        return f'use the arXiv abstract page or the exact page, not {link}'
    # Block publisher sites that commonly require a subscription. A known
    # open-access journal is allowed; other links need a verified free copy.
    # This guard is not a proof that an arbitrary URL is free to read.
    if host == 'nature.com' or host.endswith('.nature.com'):
        if not (re.match(r'^/articles/(?:s41467-|s41598-|s41534-)', url.path) or
                url.path == '/articles/s41586-023-06096-3.pdf'):
            # Kim et al. 2023: this exact version-of-record PDF is CC BY 4.0.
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
    if not catalogue and url.path in ('', '/') and not url.fragment:
        return 'a home page is not the topic'
    if url.fragment.startswith('page=') and not re.fullmatch(r'page=[1-9]\d*', url.fragment):
        return 'PDF page anchor must be a positive integer'
    return None


def lesson_link_rows(root):
    script = Path(__file__).resolve().with_name('lesson-links.mjs')
    process = subprocess.run(['node', str(script), str(root / 'src/content/stops')],
                             capture_output=True, text=True, check=True)
    return json.loads(process.stdout)


def check_lesson_links(root, rows, open_links=False, collected=None):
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
    if collected is not None:
        collected.extend(external)
    elif open_links:
        problems += check_links(external)
    return problems


def arxiv_full_id(link):
    if not isinstance(link, str): return None
    try: url = urllib.parse.urlsplit(link)
    except ValueError: return None
    if (url.hostname or '').lower().removeprefix('www.') != 'arxiv.org': return None
    match = re.fullmatch(r'/(?:abs|pdf|html)/((?:[a-z-]+/)?[0-9.]+(?:v[0-9]+)?)(?:\.pdf)?/?', url.path)
    return match[1] if match else None


def arxiv_link_id(link):
    identifier = arxiv_full_id(link)
    return bare(identifier) if identifier else None


def arxiv_id_conflict(left, right):
    if bare(left) != bare(right):
        return True
    versions = [re.search(r'v[0-9]+$', value) for value in (left, right)]
    return all(versions) and versions[0][0] != versions[1][0]


def source_id_problem(link, source):
    """Compare identifiers when the URL explicitly identifies a registered work."""
    try:
        url = urllib.parse.urlsplit(link)
    except ValueError:
        return 'malformed source URL'
    identifier = arxiv_full_id(link)
    declared = source.get('arxiv', '-')
    if identifier and declared != '-' and arxiv_id_conflict(identifier, declared):
        return 'URL arXiv identifier does not match source'
    doi_id = re.search(r'10\.\d{4,9}/[^?#]+', urllib.parse.unquote(url.path), re.I)
    declared_doi = source.get('doi', '-')
    if doi_id and declared_doi != '-' and doi_id[0].rstrip('/').casefold() != declared_doi.casefold():
        return 'URL DOI does not match source'
    return None


def registry_links(sources):
    """Catalogue URL coverage includes rows that have no Learn more picks."""
    rows, blanks = [], 0
    for source in sources:
        if source.get('url', '-') == '-':
            blanks += 1
        else:
            rows.append({'link': source['url'], 'where': f"Sources > {source['key']}",
                         'part': '', 'source': source, 'catalogue': True})
    return rows, blanks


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


def check_picks(md, keys, open_links, path_of_md, source_by_key=None, collected=None):
    problems, per, permitted = [], {}, []
    for p in table(md, 'Learn more'):
        s, link, where = p['stop'], p['link'], f"{p['stop']} > {p['key']}"
        per[s] = per.get(s, 0) + 1
        before = len(problems)
        if p['key'] not in keys: problems.append(f'{where}: unknown source key')
        if p['part'] in ('', '-'): problems.append(f'{where}: no Part (say where to look)')
        problem = external_link_problem(link)
        if problem: problems.append(f'{where}: {problem}')
        source = (source_by_key or {}).get(p['key'], {})
        if mismatch := source_id_problem(link, source): problems.append(f'{where}: {mismatch}')
        if len(problems) == before and per[s] <= 3:
            permitted.append({**p, 'source': source})
    problems += [f'{s}: {n} picks, keep at most 3' for s, n in per.items() if n > 3]
    problems += beginner_reading(md, path_of_md)
    if collected is not None: collected.extend(permitted)
    elif open_links: problems += check_links(permitted)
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


class ReadingPage(ArxivMetadata):
    """Visible text and explicit citation metadata, not a full access detector."""
    def __init__(self):
        super().__init__()
        self.title_heading = []
        self.text = []
        self.anchors = set()
        self.form_text = []
        self.heading = None
        self.heading_text = []
        self.hidden = []
        self.navigation = []
        self.in_form = False

    def handle_starttag(self, tag, attrs):
        if tag in ('script', 'style', 'template'):
            self.hidden.append(tag)
            return
        if self.hidden:
            return
        super().handle_starttag(tag, attrs)
        fields = dict(attrs)
        for attr in ('id', 'name') if tag == 'a' else ('id',):
            if fields.get(attr):
                self.anchors.add(fields[attr])
        if tag in ('title', 'h1'):
            self.heading = tag
            self.heading_text = []
        if tag in ('nav', 'header', 'footer'):
            self.navigation.append(tag)
        if tag == 'form':
            self.in_form = True

    def handle_endtag(self, tag):
        if self.hidden:
            if tag == self.hidden[-1]:
                self.hidden.pop()
            return
        if tag == self.heading:
            self.title_heading.append(' '.join(self.heading_text))
            self.heading = None
        if self.navigation and tag == self.navigation[-1]:
            self.navigation.pop()
        if tag == 'form':
            self.in_form = False

    def handle_data(self, data):
        if not self.hidden and data.strip():
            if self.heading:
                self.heading_text.append(data)
            if self.heading != 'title' and not self.navigation:
                self.text.append(data)
            if self.in_form and not self.navigation:
                self.form_text.append(data)


def reading_page_problem(p, body):
    page = ReadingPage()
    try:
        page.feed(body.decode('utf-8', errors='replace'))
    except (ValueError, AssertionError):
        return 'unreadable HTML; inspect actual body'
    # A login link in the navigation is not a wall. Recognize positive
    # evidence in the page title or primary heading, not arbitrary keywords.
    barrier = re.compile(r'^(?:sign[ -]?in|log[ -]?in|login|purchase access|subscribe to read|'
                         r'access denied|forbidden|unauthorized|authentication required|buy this article|access this article|'
                         r'subscription required|payment required|only subscribers|service unavailable|'
                         r'just a moment|verify (?:that )?you are human|captcha|'
                         r'(?:error )?(?:403|404|429|500|503)\b|page not found|not found)\b', re.I)
    if any(barrier.match(text.strip()) for text in page.title_heading):
        return 'possible access wall or error page (HTTP 200)'
    if re.search(r'\b(?:purchase access|buy this article|subscribe to read|sign in to read|log in to read)\b',
                 ' '.join(page.form_text), re.I):
        return 'possible article access wall (HTTP 200)'
    if not page.text:
        return 'no readable page text'
    source = p.get('source', {})
    identifier = arxiv_full_id(p['link'])
    metadata = page.meta
    if identifier:
        if arxiv_id_conflict(identifier, metadata.get('citation_arxiv_id', [''])[0]):
            return 'arXiv abstract missing or different citation identifier'
    elif source.get('doi', '-') != '-' and metadata.get('citation_doi'):
        if any(d.casefold() != source['doi'].casefold() for d in metadata['citation_doi']):
            return 'page citation DOI does not match source'
    # The exact arXiv title can differ from a journal title; translations
    # catalogued as historical publications may not have a registered arXiv ID.
    if metadata.get('citation_title') and source.get('title') and (not identifier or source.get('arxiv', '-') != '-'):
        alternate = re.search(r'arXiv title: "([^"]+)"', source.get('note', ''))
        title = alternate[1] if identifier and alternate else source['title'].replace('\\|', '|')
        if not same_title(metadata['citation_title'][0], title):
            return 'page citation title does not match source (inspect actual body)'
    # Heading presence alone does not establish that the stated Part appears.
    part = p.get('part', '')
    fragment = urllib.parse.unquote(urllib.parse.urlsplit(p['link']).fragment)
    if fragment and fragment not in page.anchors:
        return f'no #{fragment} on the page'
    if fragment and part:
        words = norm(part.split(',', 1)[-1]).split()
        visible = norm(' '.join(page.text))
        if words and sum(w in visible for w in words) < 0.6 * len(words):
            return f'page text does not show "{part}" (inspect exact location)'
    return None


def arxiv_pdf_url(link):
    url = urllib.parse.urlsplit(link)
    if arxiv_link_id(link) and url.path.startswith('/abs/'):
        # Derive the official full-text URL only from an already validated ID.
        return 'https://arxiv.org/pdf/' + url.path.removeprefix('/abs/').removesuffix('/')
    return None


def check_link_body(p, body):
    import tempfile
    _, _, frag = p['link'].partition('#')
    where = p.get('where') or f"{p['stop']} > {p['key']}"
    if isinstance(body, Exception):
        return f'{where}: link does not open ({body})'
    if p.get('fulltext') and body[:4] != b'%PDF':
        return f'{where}: arXiv full-text URL did not return a PDF'
    if arxiv_pdf_url(p['link']) and body[:4] == b'%PDF':
        return f'{where}: arXiv abstract URL returned a PDF instead of identifiable metadata'
    page = re.fullmatch(r'page=(\d+)', frag)
    if page or body[:4] == b'%PDF':
        if body[:4] != b'%PDF':
            return f'{where}: page fragment points to a non-PDF'
        page_number = page[1] if page else '1'
        words = norm(p['part'].split(',', 1)[-1]).split() if page else []
        shown = lambda text: sum(w in norm(text) for w in words) >= 0.6 * len(words)
        with tempfile.NamedTemporaryFile(suffix='.pdf') as f:
            f.write(body); f.flush()
            try:
                page_text = pdf_page_text(f.name, page_number)
                if words and not shown(page_text):
                    page_text = pdf_page_text(f.name, page_number, ocr=True)
                if identifier := arxiv_full_id(p['link']):
                    first_page = page_text if page_number == '1' else pdf_page_text(f.name, '1')
                    # An explicit arXiv first-page stamp is useful contradiction
                    # evidence; its absence does not authenticate a PDF.
                    stamps = re.findall(r'arXiv:\s*((?:[a-z-]+/)?[0-9.]+v[0-9]+)\s*\[[a-zA-Z0-9.-]+\]',
                                        first_page)
                    if stamps and not any(not arxiv_id_conflict(identifier, stamp) for stamp in stamps):
                        return f'{where}: PDF arXiv stamp conflicts with requested identifier/version'
            except (OSError, ValueError, subprocess.SubprocessError) as e:
                return f'{where}: could not verify PDF page {page_number} ({e})'
        if words and not shown(page_text):
            return f'{where}: page {page_number} does not show "{p["part"]}"'
    else:
        if problem := reading_page_problem(p, body):
            return f'{where}: {problem}'
    if frag and not page and body[:4] == b'%PDF':
        return f'{where}: cannot verify non-page PDF fragment #{frag}'
    return None


def check_links(picks, records=None):
    groups, problems = {}, []
    def failure(i, p, problem):
        where = p.get('where') or f"{p['stop']} > {p['key']}"
        return i, f'{where}: {problem}', {'row': where, 'link': p['link'], 'phase': 'links', 'reason': problem}
    for i, p in enumerate(picks):
        problem = external_link_problem(p['link'], catalogue=p.get('catalogue', False))
        if not problem:
            problem = source_id_problem(p['link'], p.get('source', {}))
        if problem:
            problems.append(failure(i, p, problem))
        else:
            groups.setdefault(p['link'].split('#')[0], []).append((i, p))
            if fulltext := arxiv_pdf_url(p['link']):
                groups.setdefault(fulltext, []).append((i, {'link': fulltext, 'part': '', 'fulltext': True,
                    'where': (p.get('where') or f"{p['stop']} > {p['key']}") + ' (full text)'}))

    done, failed, lock = [0], [len(problems)], threading.Lock()
    def check_group(base):
        try:
            body = get(base)
        except Exception as e:
            body = e
        # Return only diagnostics, not bodies. At most four bodies are retained.
        errors = []
        for i, p in groups[base]:
            if problem := check_link_body(p, body):
                where = p.get('where') or f"{p['stop']} > {p['key']}"
                errors.append(failure(i, p, problem.removeprefix(where + ': ')))
        with lock:
            done[0] += 1
            failed[0] += len(errors)
            if done[0] % 100 == 0 or done[0] == len(groups):
                progress(f'link URLs {done[0]}/{len(groups)}, {failed[0]} link problems so far')
        return errors

    with ThreadPoolExecutor(4) as pool:
        for errors in pool.map(check_group, groups):
            problems.extend(errors)
    problems.sort(key=lambda x: x[:2])
    if records is not None:
        records.extend(record for _, _, record in problems)
    return [problem for _, problem, _ in problems]


def check_file(path, open_links=False, offline=False, results=None):
    if offline and open_links:
        raise ValueError('--offline cannot be combined with --links')
    md = Path(path).read_text(encoding="utf-8")
    rows = table(md, 'Sources')
    dois = [r['doi'] for r in rows if r['doi'] != '-']
    ids = [bare(r['arxiv']) for r in rows if r['arxiv'] != '-']
    def safe(d):
        try: return d, doi(d)
        except Exception as e: return d, e
    def lookup_dois():
        found = {}
        for n, d in enumerate(dois, 1):
            found.update([safe(d)])  # doi() keeps Crossref to one paced request at a time
            if n % 100 == 0 or n == len(dois):
                progress(f'DOI lookups {n}/{len(dois)}')
        return found
    def lookup_arxiv():
        found = arxiv(ids)
        progress(f'arXiv lookups done: {len(ids)} ids, {len(found)} found')
        return found
    source_by_key = {r['key']: r for r in rows}
    external, blanks = registry_links(rows)
    structure = check_picks(md, set(source_by_key), False, path, source_by_key, external)
    root = Path(path).resolve().parent.parent
    try:
        links = lesson_link_rows(root)
        structure += check_lesson_links(root, links, False, external)
        structure += check_inline_arxiv_sources(links, rows)
    except (OSError, subprocess.CalledProcessError, ValueError) as e:
        structure.append(f'lesson links could not be checked: {getattr(e, "stderr", None) or e}')
        links = []
    # Metadata APIs and link bodies are different hosts: run the paced
    # metadata lookups beside the link replay, not before it (#548).
    link_records, link_problems = [], []
    with ThreadPoolExecutor(2) as pool:
        found = pool.submit(lookup_dois) if not offline else None
        ax = pool.submit(lookup_arxiv) if not offline else None
        if open_links:
            progress(f'{len(external)} external URL uses to open; metadata lookups run alongside')
            link_problems = check_links(external, link_records)
        found = found.result() if found else {}
        ax = ax.result() if ax else {}
    problems = []
    for r in rows:
        k, title = r['key'], r['title'].replace('\\|', '|')
        # A preprint can have another title than the journal version; the Note then says so: arXiv title: "..."
        ax_title = re.search(r'arXiv title: "([^"]+)"', r.get('note', ''))
        for kind, rec in [('DOI', found.get(r['doi'])), ('arXiv', ax.get(bare(r['arxiv']), LookupError('no such arXiv id')) if not offline and r['arxiv'] != '-' else None)]:
            if rec is None: continue
            if isinstance(rec, Exception): problems.append(f'{k}: {kind} not found ({rec})'); continue
            want = ax_title[1] if kind == 'arXiv' and ax_title else title
            matches = doi_title_matches(r['doi'], rec['title'], want) if kind == 'DOI' else same_title(rec['title'], want)
            if rec['title'] and not matches: problems.append(f'{k}: {kind} title is "{rec["title"]}"')
            if kind == 'DOI' and rec['year'] not in ('None', r['year']): problems.append(f'{k}: DOI year is {rec["year"]}, row says {r["year"]}')
        if '\ufffd' in ''.join(r.values()): problems.append(f'{k}: broken character (\ufffd), fix the text by hand')
        if r['doi'] == '-' and r['arxiv'] == '-' and r.get('url', '-') == '-': problems.append(f'{k}: no DOI, arXiv id or URL')
    metadata = problems
    problems = metadata + structure + link_problems
    if open_links:
        print(f'{len(rows) - blanks} Sources URL rows, {blanks} Sources rows without a catalogue URL; '
              f'{len(external)} external URL uses submitted for mechanical checking.')
        print('Manual logged-out body, provenance, exact location and claim verification still required.')
    if offline:
        print('Offline structure only; online metadata and source bodies not checked.')
    print(*problems, f'{len(rows)} sources, {len(links)} lesson links, {len(problems)} problems', sep='\n')
    if results:
        split = lambda phase, text: dict(zip(('row', 'reason'), text.partition(': ')[::2]), link=None, phase=phase)
        Path(results).write_text(json.dumps({
            'ok': not problems, 'sources': len(rows), 'lesson_links': len(links),
            'external_uses': len(external), 'problems': len(problems),
            'elapsed_seconds': round(time.monotonic() - START, 1),
            'results': [split('metadata', p) for p in metadata] + [split('structure', p) for p in structure] + link_records,
        }, indent=1) + '\n')
        progress(f'results written to {results}')
    return not problems

if __name__ == '__main__':
    if sys.argv[1:] == ['--fetch-worker']:
        sys.exit(fetch_worker())
    if len(sys.argv) > 1 and sys.argv[1].endswith('.md'):
        if '--offline' in sys.argv and '--links' in sys.argv:
            sys.exit('--offline cannot be combined with --links')
        results = None
        if '--json' in sys.argv:
            at = sys.argv.index('--json') + 1
            if at >= len(sys.argv) or sys.argv[at].startswith('--'):
                sys.exit('--json needs a file path')
            results = sys.argv[at]
        elif '--links' in sys.argv:
            import tempfile
            results = str(Path(tempfile.gettempdir()) / 'check-ref-links.json')
        sys.exit(0 if check_file(sys.argv[1], '--links' in sys.argv, '--offline' in sys.argv, results) else 1)

    for ref in sys.argv[1:]:
        try:
            is_arxiv = ref.lower().startswith('arxiv:') or re.fullmatch(r'\d{4}\.\d{4,5}(v\d+)?|[a-z-]+/\d{7}', ref)
            rec = arxiv([bare(ref)]).get(bare(ref)) if is_arxiv else doi(ref)
            if not rec: raise LookupError('no such arXiv id')
            if isinstance(rec, Exception): raise rec
            print(f'OK      {ref} | {rec["year"]} | {rec["authors"]} | {rec["title"]} | {rec["venue"]}')
        except Exception as e:
            print(f'MISSING {ref} | {type(e).__name__}: {e}')
