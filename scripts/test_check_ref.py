"""Focused offline tests for the reference checker and fetch policy."""
import gzip
import io
import importlib.util
from pathlib import Path
import tempfile
import threading
import time
from subprocess import CompletedProcess
import unittest
from unittest.mock import MagicMock, patch

spec = importlib.util.spec_from_file_location('check_ref', Path(__file__).with_name('check-ref.py'))
refs = importlib.util.module_from_spec(spec)
spec.loader.exec_module(refs)


class FetchPolicy(unittest.TestCase):
    def response(self, status=200, body=b'<h2 id="topic">Topic</h2>', headers=b''):
        # Feed real HTTPResponse parsing with synthetic wire bytes only.
        wire = b'HTTP/1.1 %d Test\r\n' % status + headers + b'\r\n' + body
        sock = MagicMock()
        sock.makefile.return_value = io.BytesIO(wire)
        response = refs.http.client.HTTPResponse(sock)
        response.begin()
        conn = MagicMock()
        conn.getresponse.return_value = response
        return conn

    def test_rejected_picks_never_fetch(self):
        urls = [
            ('file:///synthetic/never-read', 'k', 'Topic'),
            ('https://example.org/unknown', 'unknown', 'Topic'),
            ('https://example.org/empty', 'k', '-'),
            ('https://example.org/excess', 'k', 'Topic'),
        ]
        picks = [dict(stop='s', key=key, part=part, link=url) for url, key, part in urls]
        picks.append(dict(stop='valid', key='k', part='Topic', link='https://example.org/read#topic'))
        with patch.object(refs, 'table', return_value=picks), patch.object(
                refs, 'beginner_reading', return_value=[]), patch.object(
                refs, 'get', return_value=b'<h2 id="topic">Topic</h2>') as get:
            problems = refs.check_picks('', {'k'}, True, None)
        self.assertEqual(len(problems), 4)
        get.assert_called_once_with('https://example.org/read')

    def test_direct_links_reject_before_get(self):
        picks = [{'where': 's', 'part': '', 'link': url} for url in (
            'file:///synthetic/never-read', 'https://@example.org/topic',
            'https://doi.org/10.1/example', 'https://example.org/')]
        with patch.object(refs, 'get') as get:
            self.assertEqual(len(refs.check_links(picks)), 4)
        get.assert_not_called()

    def test_bad_urls_never_open_or_start_worker(self):
        for url in ('file:///synthetic', 'http://example.org/topic', 'https://@example.org/topic',
                    'https://user:secret@example.org/topic', 'https://localhost/topic',
                    'https://x.local/topic', 'https://127.0.0.1/topic', 'https://[::1]/topic',
                    'https://example.org:444/topic', 'https://example.org:bad/topic',
                    'https://example.org\n/topic', 'https://example.org%40evil.example/topic',
                    'https://example.org\\evil.example/topic'):
            with self.subTest(url=url), patch.object(refs, 'open_https') as open_https, patch.object(
                    refs.subprocess, 'run') as run:
                with self.assertRaises(refs.urllib.error.URLError):
                    refs.fetch_url(url)
                with self.assertRaises(refs.urllib.error.URLError):
                    refs.get(url)
                open_https.assert_not_called()
                run.assert_not_called()

    def address(self, ip):
        v6 = ':' in ip
        return (refs.socket.AF_INET6 if v6 else refs.socket.AF_INET, refs.socket.SOCK_STREAM,
                refs.socket.IPPROTO_TCP, '', (ip, 443, 0, 0) if v6 else (ip, 443))

    def test_private_mixed_dns_never_connects(self):
        for ip in ('127.1.2.3', '10.0.0.1', '169.254.169.254', '100.64.0.1', '::1',
                   '::ffff:192.168.0.1', 'fc00::1', '224.0.0.1', '64:ff9b::7f00:1'):
            with self.subTest(ip=ip), patch.object(refs.socket, 'getaddrinfo',
                    return_value=[self.address('8.8.8.8'), self.address(ip)]), patch.object(
                    refs.socket, 'socket') as connect:
                with self.assertRaisesRegex(refs.urllib.error.URLError, 'non-public'):
                    refs.fetch_url('https://example.org/topic')
                connect.assert_not_called()

    def test_connection_pins_dns_and_retains_tls_name(self):
        addr = self.address('8.8.8.8')
        with patch.object(refs.socket, 'getaddrinfo', return_value=[addr]) as dns, patch.object(
                refs.socket, 'socket') as create, patch.object(refs.ssl, 'create_default_context') as context, patch.object(
                refs.http.client, 'HTTPSConnection') as https:
            conn = refs.open_https(refs.safe_url('https://example.org/read?x=y#topic'))
        dns.assert_called_once_with('example.org', 443, type=refs.socket.SOCK_STREAM, proto=refs.socket.IPPROTO_TCP)
        create.return_value.connect.assert_called_once_with(addr[-1])
        context.return_value.wrap_socket.assert_called_once_with(create.return_value, server_hostname='example.org')
        self.assertIs(conn.sock, context.return_value.wrap_socket.return_value)
        https.return_value.request.assert_called_once_with('GET', '/read?x=y', headers=refs.UA)

    def test_redirect_policy_and_limits(self):
        for target in (b'http://example.org/read', b'https://@example.org/read',
                       b'https://localhost/read', b'file:///synthetic'):
            with self.subTest(target=target), patch.object(refs, 'open_https',
                    return_value=self.response(302, b'', b'Location: ' + target + b'\r\n')) as open_https:
                with self.assertRaises(refs.urllib.error.URLError):
                    refs.fetch_url('https://example.org/start')
                self.assertEqual(open_https.call_count, 1)
        with patch.object(refs, 'open_https', side_effect=[
                self.response(302, b'', b'Location: /read\r\n'), self.response()]) as open_https:
            self.assertIn(b'id="topic"', refs.fetch_url('https://example.org/start'))
            self.assertEqual(open_https.call_args.args[0].path, '/read')
        with patch.object(refs, 'open_https', side_effect=lambda url:
                self.response(302, b'', b'Location: /loop\r\n')) as open_https:
            with self.assertRaisesRegex(refs.urllib.error.URLError, 'redirect limit'):
                refs.fetch_url('https://example.org/start')
            self.assertEqual(open_https.call_count, refs.MAX_REDIRECTS + 1)
        # A new public-looking name on a redirect must undergo DNS validation too.
        first = self.response(302, b'', b'Location: https://other.example/read\r\n')
        real_open = refs.open_https
        with patch.object(refs, 'open_https', side_effect=lambda u: first if u.hostname == 'example.org' else real_open(u)), patch.object(
                refs.socket, 'getaddrinfo', return_value=[self.address('127.0.0.1')]) as dns, patch.object(
                refs.socket, 'socket') as connect:
            with self.assertRaisesRegex(refs.urllib.error.URLError, 'non-public'):
                refs.fetch_url('https://example.org/start')
            dns.assert_called_once_with('other.example', 443, type=refs.socket.SOCK_STREAM, proto=refs.socket.IPPROTO_TCP)
            connect.assert_not_called()

    def test_retry_budget_and_normal_retry(self):
        for delay in (b'86400', b'-1', b'not-a-date'):
            with self.subTest(delay=delay), patch.object(refs, 'open_https',
                    return_value=self.response(429, b'', b'Retry-After: ' + delay + b'\r\n')) as open_https, patch.object(
                    refs.time, 'sleep') as sleep:
                with self.assertRaisesRegex(refs.urllib.error.URLError, 'retry budget'):
                    refs.fetch_url('https://example.org/read')
                sleep.assert_not_called()
                self.assertEqual(open_https.call_count, 1)
        with patch.object(refs, 'open_https', side_effect=[
                self.response(429, b'', b'Retry-After: 2\r\n'), self.response()]), patch.object(
                refs.time, 'sleep') as sleep:
            self.assertIn(b'Topic', refs.fetch_url('https://example.org/read'))
            sleep.assert_called_once_with(2)
        with patch.object(refs, 'open_https', side_effect=lambda url:
                self.response(429, b'', b'Retry-After: 0\r\n')) as open_https, patch.object(refs.time, 'sleep'):
            with self.assertRaises(refs.urllib.error.HTTPError) as e:
                refs.fetch_url('https://example.org/read')
            self.assertEqual(e.exception.code, 429)
            self.assertEqual(open_https.call_count, refs.MAX_TRIES)

    def test_response_and_decompression_limits(self):
        with patch.object(refs, 'MAX_WIRE_BYTES', 64), patch.object(refs, 'MAX_DECODED_BYTES', 128):
            for body, headers, expected in (
                    (b'x' * 65, b'', 'response byte limit'),
                    (b'x', b'Content-Length: 65\r\n', 'response byte limit'),
                    (b'x', b'Content-Length: 12\r\n', 'incomplete response'),
                    (gzip.compress(b'x' * 129), b'', 'decoded response byte limit'),
                    (gzip.compress(b'x' * 80) + gzip.compress(b'y' * 80), b'', 'decoded response byte limit')):
                with self.subTest(expected=expected), patch.object(refs, 'open_https', return_value=self.response(200, body, headers)):
                    with self.assertRaisesRegex(refs.urllib.error.URLError, expected):
                        refs.fetch_url('https://example.org/read')
            with patch.object(refs, 'open_https', return_value=self.response(200, gzip.compress(b'Topic'))):
                self.assertEqual(refs.fetch_url('https://example.org/read'), b'Topic')

    def test_unreadable_responses_fail_explicitly(self):
        for status, body, headers in ((204, b'', b''), (206, b'Partial', b'')):
            with patch.object(refs, 'open_https', return_value=self.response(status, body, headers)):
                with self.assertRaises(refs.urllib.error.HTTPError) as e:
                    refs.fetch_url('https://example.org/read')
                self.assertEqual(e.exception.code, status)
        for body, headers, message in (
                (b'', b'', 'empty response'),
                (gzip.compress(b''), b'', 'empty response'),
                (gzip.compress(b'Topic')[:-3], b'', 'invalid gzip'),
                (b'content', b'Content-Encoding: br\r\n', 'unsupported response encoding')):
            with patch.object(refs, 'open_https', return_value=self.response(200, body, headers)):
                with self.assertRaisesRegex(refs.urllib.error.URLError, message):
                    refs.fetch_url('https://example.org/read')

    def test_worker_rejects_unsafe_input_without_network(self):
        result = refs.subprocess.run([refs.sys.executable, str(Path(refs.__file__)), '--fetch-worker'],
                                     input=b'["file:///synthetic/never-read", 5]', capture_output=True,
                                     timeout=5)
        self.assertEqual(result.returncode, 1)
        self.assertEqual(result.stdout, b'')
        self.assertIn(b'no credentials', result.stderr)

    def test_worker_deadline_and_http_status(self):
        with patch.object(refs.subprocess, 'run', side_effect=refs.subprocess.TimeoutExpired('worker', 90)) as run:
            with self.assertRaisesRegex(refs.urllib.error.URLError, 'deadline'):
                refs.get('https://example.org/read')
            self.assertEqual(run.call_args.kwargs['timeout'], refs.FETCH_TIMEOUT)
        with patch.object(refs.subprocess, 'run', return_value=CompletedProcess([], 1, b'', b'{"status":404}')):
            with self.assertRaises(refs.urllib.error.HTTPError) as e:
                refs.get('https://example.org/read')
            self.assertEqual(e.exception.code, 404)
        with patch.object(refs.subprocess, 'run', return_value=CompletedProcess([], 0, b'Topic', b'')):
            self.assertEqual(refs.get('https://example.org/read'), b'Topic')


class ArxivFallback(unittest.TestCase):
    def test_api_denied_uses_official_metadata(self):
        denied = refs.urllib.error.HTTPError('https://export.arxiv.org', 403, 'Forbidden', {}, None)
        page = b'<meta name="citation_title" content="A &amp; B"><meta name="citation_arxiv_id" content="2001.00550"><meta name="citation_date" content="2020/01/02"><meta name="citation_author" content="Doe, Jane">'
        with patch.object(refs, 'get', side_effect=[denied, page]) as get:
            self.assertEqual(refs.arxiv(['2001.00550'])['2001.00550'],
                             {'title': 'A & B', 'year': '2020', 'venue': 'arXiv', 'authors': 'Doe'})
            self.assertEqual(get.call_args.args[0], 'https://arxiv.org/abs/2001.00550')

    def test_datacite_fallback(self):
        denied = refs.urllib.error.HTTPError('https://api.crossref.org', 404, 'Not Found', {}, None)
        record = b'{"data":{"attributes":{"doi":"10.4230/lipics.icalp.2019.99","titles":[{"title":"Example"}],"publicationYear":2019,"creators":[{"familyName":"Doe"}],"publisher":"Dagstuhl"}}}'
        with patch.object(refs, 'get', side_effect=[denied, record]):
            self.assertEqual(refs.doi('10.4230/LIPIcs.ICALP.2019.99'),
                             {'title':'Example','year':'2019','authors':'Doe','venue':'Dagstuhl'})

    def test_wrong_identifier_fails_closed(self):
        page = b'<meta name="citation_title" content="Wrong"><meta name="citation_arxiv_id" content="2001.00551"><meta name="citation_date" content="2020/01/02">'
        with patch.object(refs, 'get', return_value=page):
            with self.assertRaisesRegex(LookupError, 'different identifier'):
                refs.arxiv_abstract('2001.00550')


class DoiTitleDiscrepancy(unittest.TestCase):
    def test_shen_metadata_typo_is_narrow(self):
        doi = '10.1145/146585.146613'
        printed = 'IP = PSPACE: Simplified Proof'
        self.assertFalse(refs.same_title('IP = SPACE', printed))
        self.assertTrue(refs.doi_title_matches(doi, 'IP = SPACE', printed))
        self.assertTrue(refs.doi_title_matches(doi, printed, printed))
        self.assertFalse(refs.doi_title_matches('10.1145/146585.146609', 'IP = SPACE', printed))
        self.assertFalse(refs.doi_title_matches(doi, 'Unrelated paper', printed))
        self.assertFalse(refs.doi_title_matches(doi, 'IP = SPACE', 'A different result'))


class CrossrefLimits(unittest.TestCase):
    def test_doi_lookups_one_at_a_time_and_paced(self):
        # Given several DOIs and Crossref's public pool: 5 requests/s, 1 at a time
        md = '\n## Sources\n\n| key | year | title | doi | arxiv |\n|---|---|---|---|---|\n' + ''.join(
            f'| k{i} | 2020 | T{i} | 10.1/{i} | - |\n' for i in range(4))
        lock, active, peak, starts = threading.Lock(), [0], [0], []
        def get(url):
            with lock:
                active[0] += 1; peak[0] = max(peak[0], active[0]); starts.append(time.monotonic())
            time.sleep(0.02)
            with lock: active[0] -= 1
            return b'{"message":{"DOI":"10.1/%s","title":["T%s"],"issued":{"date-parts":[[2020]]}}}' % (url[-1:].encode(), url[-1:].encode())
        with tempfile.TemporaryDirectory() as d, patch.object(refs, 'get', side_effect=get), \
                patch.object(refs, 'check_picks', return_value=[]), patch.object(refs, 'lesson_link_rows', return_value=[]), \
                patch.object(refs, 'check_lesson_links', return_value=[]), patch.object(refs, 'check_inline_arxiv_sources', return_value=[]):
            path = Path(d, 'references.md'); path.write_text(md)
            # When the file is checked
            ok = refs.check_file(str(path))
        # Then every DOI passes, requests never overlap and start at least 0.2 s apart
        self.assertTrue(ok)
        self.assertEqual(peak[0], 1)
        self.assertGreaterEqual(min(b - a for a, b in zip(starts, starts[1:])), 0.199)


class FullReplayFinishes(unittest.TestCase):
    """#548: the full --links replay must not wait for all metadata before opening links."""
    MD = """# References

## Sources
| key | title | year | doi | arxiv | url | level |
|---|---|---|---|---|---|---|
""" + ''.join(f'| k{i} | T{i} | 2020 | 10.1/{i} | - | https://example.org/good{i} | Research |\n' for i in range(3)) + \
        '| bad | Bad | 2020 | - | - | https://example.org/bad | Research |\n\n## Learn more\n| stop | key | part | link |\n|---|---|---|---|\n'

    def run_replay(self, results=None):
        lock, events = threading.Lock(), []
        def get(url):
            with lock: events.append(('start', url, time.monotonic()))
            time.sleep(0.15 if 'crossref' in url else 0.01)
            with lock: events.append(('end', url, time.monotonic()))
            if 'crossref' in url:
                n = url[-1:].encode()
                return b'{"message":{"DOI":"10.1/%s","title":["T%s"],"issued":{"date-parts":[[2020]]}}}' % (n, n)
            return b'<title>Access denied</title>' if url.endswith('/bad') else b'<h1>Topic</h1><p>Text</p>'
        with tempfile.TemporaryDirectory() as d:
            (Path(d) / 'docs').mkdir()
            (Path(d) / 'docs/curriculum.md').write_text('# Curriculum\n')
            path = Path(d) / 'docs/references.md'
            path.write_text(self.MD)
            out, err = io.StringIO(), io.StringIO()
            with patch.object(refs, 'get', side_effect=get), patch.object(refs, 'lesson_link_rows', return_value=[]), \
                    patch('sys.stdout', out), patch('sys.stderr', err):
                ok = refs.check_file(str(path), True, **({'results': results} if results else {}))
        return ok, events, out.getvalue(), err.getvalue()

    def test_links_open_while_doi_lookups_run(self):
        # Given three slow Crossref lookups and four registry links
        ok, events, out, _ = self.run_replay()
        # Then a link body is fetched before the last DOI lookup ends,
        # Crossref still sees one request at a time, and the same failure is reported
        last_doi_end = max(t for kind, url, t in events if kind == 'end' and 'crossref' in url)
        first_link_start = min(t for kind, url, t in events if kind == 'start' and 'example.org' in url)
        self.assertLess(first_link_start, last_doi_end)
        active = peak = 0
        for kind, url, _ in sorted((e for e in events if 'crossref' in e[1]), key=lambda e: e[2]):
            active += 1 if kind == 'start' else -1
            peak = max(peak, active)
        self.assertEqual(peak, 1)
        self.assertFalse(ok)
        self.assertIn('Sources > bad: possible access wall or error page (HTTP 200)', out)
        self.assertIn('1 problems', out)

    def test_progress_and_machine_readable_results(self):
        with tempfile.TemporaryDirectory() as d:
            results = Path(d, 'results.json')
            ok, _, _, err = self.run_replay(str(results))
            data = refs.json.loads(results.read_text())
        self.assertIn('DOI lookups 3/3', err)
        self.assertIn('link URLs 4/4', err)
        self.assertEqual((data['sources'], data['problems'], data['ok']), (4, 1, False))
        self.assertEqual(data['results'], [{'row': 'Sources > bad', 'link': 'https://example.org/bad',
                                            'phase': 'links', 'reason': 'possible access wall or error page (HTTP 200)'}])


class OfflineReferenceChecks(unittest.TestCase):
    def test_offline_never_fetches_metadata_or_bodies_but_checks_link_rules(self):
        with tempfile.TemporaryDirectory() as d:
            root = Path(d)
            docs = root / 'docs'
            docs.mkdir()
            (docs / 'curriculum.md').write_text('')
            path = docs / 'references.md'
            path.write_text("""# References

## Sources
| key | title | year | doi | arxiv | url | level |
|---|---|---|---|---|---|---|
| paper | Article | 2020 | 10.1234/paper | arXiv:2001.00550 | https://arxiv.org/abs/2001.00550 | Research |

## Learn more
| stop | key | part | link |
|---|---|---|---|
| s | paper | Topic | https://arxiv.org/abs/2001.00550 |
""")
            links = [{'where': 's.mdx:1', 'file': 's.mdx', 'link': 'https://example.org/topic', 'kind': 'markdown'}]
            with patch.object(refs, 'doi') as doi, patch.object(refs, 'arxiv') as arxiv, patch.object(
                    refs, 'get') as get, patch.object(refs, 'lesson_link_rows', return_value=links):
                self.assertTrue(refs.check_file(str(path), offline=True))
                links[0]['link'] = 'https://doi.org/10.1234/paper'
                self.assertFalse(refs.check_file(str(path), offline=True))
                doi.assert_not_called()
                arxiv.assert_not_called()
                get.assert_not_called()

    def test_offline_cannot_claim_live_replay(self):
        with self.assertRaises(ValueError):
            refs.check_file('unused.md', open_links=True, offline=True)


class PdfReading(unittest.TestCase):
    def test_text_layer_does_not_need_ocr(self):
        with patch.object(refs.subprocess, 'run', return_value=CompletedProcess([], 0, 'Theorem 1', '')) as run:
            self.assertEqual(refs.pdf_page_text('sample.pdf', '4'), 'Theorem 1')
            self.assertEqual(run.call_count, 1)
            self.assertEqual(run.call_args.args[0][:5], ['pdftotext', '-f', '4', '-l', '4'])

    def test_scanned_page_uses_ocr(self):
        result = [CompletedProcess([], 0, '\f', ''),
                  CompletedProcess([], 0, b'', b''),
                  CompletedProcess([], 0, 'TABLE I', '')]
        with patch.object(refs.subprocess, 'run', side_effect=result) as run:
            self.assertEqual(refs.pdf_page_text('sample.pdf', '4'), 'TABLE I')
            self.assertEqual(run.call_args_list[1].args[0][:5], ['pdftoppm', '-f', '4', '-l', '4'])
            self.assertEqual(run.call_args_list[2].args[0][0], 'tesseract')

    def test_bad_page_fails_and_missing_ocr_is_reported(self):
        with patch.object(refs.subprocess, 'run', return_value=CompletedProcess([], 1, '', 'bad page')):
            with self.assertRaisesRegex(ValueError, 'no readable page'):
                refs.pdf_page_text('sample.pdf', '999')
        pick = {'link': 'https://example.org/paper.pdf#page=4', 'stop': 'zeno',
                'key': 'paper', 'part': 'Theorem 1'}
        with patch.object(refs, 'get', return_value=b'%PDF'), patch.object(
            refs, 'pdf_page_text', side_effect=FileNotFoundError('tesseract')):
            self.assertIn('could not verify PDF page 4', refs.check_links([pick])[0])
        with patch.object(refs, 'get', return_value=b'%PDF'), patch.object(
            refs, 'pdf_page_text', return_value='Unrelated'):
            self.assertIn('does not show "Theorem 1"', refs.check_links([pick])[0])


    def test_header_only_text_layer_falls_back_to_ocr(self):
        # Given a scanned reprint whose text layer holds only its running header,
        # when the Part is missing from that layer but shown by OCR, then the link passes.
        pick = {'link': 'https://example.org/scan.pdf#page=5', 'stop': 'reversible',
                'key': 'scan', 'part': 'Section 4, logical irreversibility and entropy generation'}
        text = lambda f, page, ocr=False: 'IBM J. RES. DEVELOP.' + (' 4. Logical irreversibility and entropy generation' if ocr else '')
        with patch.object(refs, 'get', return_value=b'%PDF'), patch.object(refs, 'pdf_page_text', side_effect=text):
            self.assertEqual(refs.check_links([pick]), [])
        # Given OCR does not show the Part either, then the mismatch is still reported.
        with patch.object(refs, 'get', return_value=b'%PDF'), patch.object(
                refs, 'pdf_page_text', side_effect=lambda f, page, ocr=False: 'IBM J. RES. DEVELOP.'):
            self.assertIn('does not show', refs.check_links([pick])[0])

    def test_forced_ocr_keeps_the_text_layer(self):
        result = [CompletedProcess([], 0, 'HEADER', ''),
                  CompletedProcess([], 0, b'', b''),
                  CompletedProcess([], 0, 'Body text', '')]
        with patch.object(refs.subprocess, 'run', side_effect=result):
            self.assertEqual(refs.pdf_page_text('sample.pdf', '5', ocr=True), 'HEADER\nBody text')

class LessonLinks(unittest.TestCase):
    def test_mdx_syntax(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            directory = root / 'src/content/stops'
            directory.mkdir(parents=True)
            (directory / 'example.mdx').write_text(
                '---\nanswer: text\n---\n\n'
                'import Lab from "example";\n\n'
                '[nested](https://example.org/path_(part) "title")\n\n'
                '[reference][ref]\n\n[ref]: https://example.org/topic\n\n'
                'https://example.org/autolink\n\n'
                '<a href={"https://example.org/jsx"}>text</a>\n\n'
                '<Lab source="https://example.org/lab" />\n\n'
                '<a href={variable}>dynamic</a>\n\n'
                '`[not a link](https://example.org/ignored)`\n')
            rows = refs.lesson_link_rows(root)
            self.assertEqual([(r['link'], r['kind']) for r in rows], [
                ('https://example.org/path_(part)', 'markdown'),
                ('https://example.org/topic', 'reference'),
                ('https://example.org/autolink', 'markdown'),
                ('https://example.org/jsx', 'jsx'),
                ('https://example.org/lab', 'jsx'),
                (None, 'jsx')])
            self.assertEqual(rows[0]['where'], 'example.mdx:7')

    def test_rules(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            (root / 'docs').mkdir()
            (root / 'docs/curriculum.md').write_text(
                '# Curriculum\n\n## Math (`math`)\n| id | Stop |\n| binary | Binary |\n'
                '\n## Lines\n| unknown | binary |\n')
            urls = [
                ('/learn/binary/', 'markdown'), ('/map/#binary', 'markdown'),
                ('https://arxiv.org/abs/1234.5678', 'markdown'),
                ('https://example.org/topic#part', 'markdown'),
                ('/learn/unknown/', 'markdown'), ('/map/#unknown', 'markdown'),
                ('/learn/binary/', 'jsx'), ('https://doi.org/10.1/2', 'markdown'),
                ('https://arxiv.org/pdf/1234.5678', 'markdown'), ('https://example.org/', 'markdown'),
                ('http://example.org/topic', 'markdown'), ('https://example.org/file.pdf#page=0', 'markdown'),
                (None, 'jsx')]
            rows = [{'where': str(i), 'link': url, 'kind': kind} for i, (url, kind) in enumerate(urls)]
            errors = refs.check_lesson_links(root, rows)
            self.assertEqual([int(e.split(':')[0]) for e in errors], list(range(4, len(rows))))

    def test_paywalled_publishers(self):
        for url in [
            'https://www.science.org/doi/10.1126/science.123',
            'https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.1.1',
            'https://link.aps.org/doi/10.1103/PhysRevLett.1.1',
            'https://harvest.aps.org/v2/journals/articles/10.1103/PhysRevA.52.R2493/fulltext',
            'https://epubs.siam.org/doi/10.1137/example',
            'https://pubs.acs.org/doi/10.1021/example',
            'https://www.nature.com/articles/s41586-026-12345-1',
            'https://link.springer.com/article/10.1007/example',
            'https://www.sciencedirect.com/science/article/pii/example',
        ]:
            self.assertIn('paywall', refs.external_link_problem(url))
        for url in [
            'https://www.nature.com/articles/s41467-026-12345-1',
            'https://www.nature.com/articles/s41586-023-06096-3.pdf',
            'https://www.nature.com/articles/s41534-026-12345-1',
            'https://link.aps.org/doi/10.1103/PhysRevResearch.1.1',
            'https://www.nature.com/articles/s41598-026-12345-1',
            'https://journals.aps.org/prxquantum/abstract/10.1103/PRXQuantum.1.1',
            'https://www.science.org/doi/10.1126/sciadv.example',
            'https://arxiv.org/abs/1234.5678',
        ]:
            self.assertIsNone(refs.external_link_problem(url))

    def test_pinned_pdf_page_links(self):
        for page in (83, 250, 254):
            self.assertIsNone(refs.external_link_problem(f'https://arxiv.org/pdf/1106.1445v8#page={page}'))
        for url in ('https://arxiv.org/pdf/1106.1445v8',
                    'https://arxiv.org/pdf/1106.1445#page=83',
                    'https://arxiv.org/pdf/1106.1445v8#page=0',
                    'https://arxiv.org/html/1106.1445v8#page=83'):
            self.assertIsNotNone(refs.external_link_problem(url))

    def test_inline_arxiv_registration(self):
        rows = [{'where': 'a.mdx:1', 'link': 'https://arxiv.org/pdf/1234.5678v3#page=2'},
                {'where': 'b.mdx:2', 'link': 'https://arxiv.org/abs/quant-ph/9511026v1'},
                {'where': 'c.mdx:3', 'link': 'https://arxiv.org/abs/9876.5432'},
                {'where': 'd.mdx:4', 'link': 'https://example.org/topic'}]
        sources = [{'arxiv': 'arXiv:1234.5678', 'url': '-'},
                   {'arxiv': '-', 'url': 'https://arxiv.org/abs/quant-ph/9511026'}]
        self.assertEqual(refs.check_inline_arxiv_sources(rows, sources),
                         ['c.mdx:3: arXiv:9876.5432 missing from Sources'])

    def test_live_fragment(self):
        rows = [{'where': 'example.mdx:1', 'link': 'https://example.org/topic#present', 'part': ''},
                {'where': 'example.mdx:2', 'link': 'https://example.org/topic#absent', 'part': ''},
                {'where': 'example.mdx:3', 'link': 'https://example.org/topic#page=2', 'part': ''}]
        with patch.object(refs, 'get', return_value=b"<h2 id='present'>Title</h2>"):
            errors = refs.check_links(rows)
        self.assertEqual(len(errors), 2)
        self.assertIn('no #absent', errors[0])
        self.assertIn('non-PDF', errors[1])



class SourceCoverage(unittest.TestCase):
    def test_http_200_block_pages_do_not_pass(self):
        row = {'link': 'https://example.org/article', 'where': 'test', 'part': ''}
        for body in (b'<html><title>Sign in to read</title><p>Purchase access</p></html>',
                     b'<html><h1>Access denied</h1><p>Please log in</p></html>',
                     b'<html><title>Just a moment...</title></html>',
                     b'<html><title>404 Not Found</title></html>'):
            with self.subTest(body=body):
                self.assertIsNotNone(refs.check_link_body(row, body))
        # A normal public article can have a login button in navigation.
        self.assertIsNone(refs.check_link_body(row, b'<html><title>Quantum theorem</title><nav>Sign in</nav><article><h1>Quantum theorem</h1>Proof.</article></html>'))

    def test_same_anchor_does_not_prove_relevance(self):
        pick = {'link': 'https://example.org/article#theorem', 'where': 'test', 'part': 'Quantum theorem'}
        self.assertIsNotNone(refs.check_link_body(pick, b'<html><h1>Different paper</h1><div id="theorem">Unrelated theorem</div></html>'))
        self.assertIsNone(refs.check_link_body(pick, b'<html><h1>Quantum theorem</h1><div id="theorem">Quantum theorem</div></html>'))

    def test_inactive_anchor_and_paywall_form_do_not_pass(self):
        pick = {'link': 'https://example.org/article#theorem', 'where': 'test', 'part': 'Quantum theorem'}
        for fake in (b'<!-- <h2 id="theorem">Not rendered</h2> -->',
                     b"""<script>var html = '<h2 id="theorem">Not rendered</h2>';</script>""",
                     b'<template><h2 id="theorem">Not rendered</h2></template>',
                     b'<meta name="theorem" content="Not an anchor">'):
            with self.subTest(fake=fake):
                self.assertIsNotNone(refs.check_link_body(pick, b'<h1>Quantum theorem</h1>' + fake))
        article = {'link': 'https://example.org/article', 'where': 'test', 'part': ''}
        self.assertIsNotNone(refs.check_link_body(article, b'<h1>Quantum theorem</h1><p>Abstract.</p><form action="/checkout"><button>Purchase access to read full article</button></form>'))
        self.assertIsNone(refs.check_link_body(article, b'<h1>Quantum theorem</h1><article>Proof.</article><nav><form><button>Sign in</button></form></nav>'))
        self.assertIsNotNone(refs.check_link_body(article, b'<title>Quantum theorem</title><nav>Home</nav><div id="app"></div><script>render()</script>'))

    def test_explicit_arxiv_versions_cannot_disagree(self):
        row = {'link': 'https://arxiv.org/abs/2001.00550v2', 'where': 'test', 'part': ''}
        for version, problem in (('v1', True), ('v2', False), ('', False)):
            body = f'<meta name="citation_arxiv_id" content="2001.00550{version}"><h1>Quantum theorem</h1>'.encode()
            self.assertEqual(refs.check_link_body(row, body) is not None, problem)

    def test_explicit_arxiv_pdf_stamp_cannot_disagree(self):
        row = {'link': 'https://arxiv.org/pdf/2001.00550v2#page=4', 'where': 'test', 'part': 'Quantum theorem'}
        for version, problem in (('v1', True), ('v2', False)):
            def page_text(filename, page, ocr=False):
                return 'Quantum theorem' if page == '4' else f'arXiv:2001.00550{version} [quant-ph] 1 Jan 2020'
            with patch.object(refs, 'pdf_page_text', side_effect=page_text):
                self.assertEqual(refs.check_link_body(row, b'%PDF sample') is not None, problem)

    def test_declared_identifiers_are_bound_to_reader_url_and_body(self):
        source = {'key': 'paper', 'arxiv': 'arXiv:2001.00550', 'doi': '10.1234/paper', 'title': 'Quantum theorem'}
        self.assertIsNotNone(refs.source_id_problem('https://arxiv.org/abs/2001.00551', source))
        self.assertIsNotNone(refs.source_id_problem('https://example.org/doi/10.1234/other', source))
        row = {'link': 'https://example.org/article', 'where': 'test', 'part': '', 'source': source}
        wrong = b'<meta name="citation_doi" content="10.1234/other"><h1>Quantum theorem</h1>'
        self.assertIsNotNone(refs.check_link_body(row, wrong))
        correct = b'<meta name="citation_doi" content="10.1234/paper"><h1>Quantum theorem</h1>'
        self.assertIsNone(refs.check_link_body(row, correct))
        arxiv = {**row, 'link': 'https://arxiv.org/abs/2001.00550'}
        self.assertIsNotNone(refs.check_link_body(arxiv, b'<meta name="citation_arxiv_id" content="2001.00551"><h1>Quantum theorem</h1>'))

    def test_source_registry_urls_are_covered_deduplicated_and_blank_counted(self):
        sources = [
            {'key': 'a', 'url': 'https://example.org/topic', 'arxiv': '-', 'doi': '-'},
            {'key': 'b', 'url': 'https://example.org/other', 'arxiv': '-', 'doi': '-'},
            {'key': 'c', 'url': '-', 'arxiv': '-', 'doi': '10.1234/historical'},
        ]
        rows, blanks = refs.registry_links(sources)
        self.assertEqual(blanks, 1)
        self.assertEqual(len(rows), 2)
        pick = {'link': 'https://example.org/topic#heading', 'where': 'pick', 'part': ''}
        with patch.object(refs, 'get', return_value=b'<h2 id="heading">Topic</h2>') as get:
            self.assertEqual(refs.check_links(rows + [pick]), [])
        self.assertCountEqual([x.args[0] for x in get.call_args_list], ['https://example.org/topic', 'https://example.org/other'])

    def test_global_replay_includes_registry_only_link(self):
        with tempfile.TemporaryDirectory() as d:
            root = Path(d)
            (root / 'docs').mkdir()
            (root / 'docs/curriculum.md').write_text('# Curriculum\n')
            path = root / 'docs/references.md'
            path.write_text("""# References

## Sources
| key | title | year | doi | arxiv | url | level |
|---|---|---|---|---|---|---|
| source-only | Article | 2020 | - | - | https://example.org/source | Research |
| article | Article | 2020 | - | - | https://example.org/pick | Research |
| historical | Old article | 1920 | 10.1234/old | - | - | Research |

## Learn more
| stop | key | part | link |
|---|---|---|---|
| s | article | Topic | https://example.org/pick#topic |
""")
            def get(url):
                return b'<title>Access denied</title>' if url.endswith('/source') else b'<h2 id="topic">Topic</h2>'
            with patch.object(refs, 'doi', return_value={'title': 'Old article', 'year': '1920'}), patch.object(
                refs, 'lesson_link_rows', return_value=[{'where': 's.mdx:1', 'link': 'https://example.org/pick', 'kind': 'markdown'}]), patch.object(
                refs, 'get', side_effect=get) as fetch:
                self.assertFalse(refs.check_file(str(path), True))
            self.assertCountEqual([x.args[0] for x in fetch.call_args_list], ['https://example.org/source', 'https://example.org/pick'])

    def test_wrong_pick_identifier_never_fetched(self):
        pick = dict(stop='s', key='paper', part='Topic', link='https://arxiv.org/abs/2001.00551')
        source = {'arxiv': 'arXiv:2001.00550', 'doi': '-'}
        with patch.object(refs, 'table', return_value=[pick]), patch.object(refs, 'beginner_reading', return_value=[]), patch.object(refs, 'get') as get:
            self.assertTrue(refs.check_picks('', {'paper'}, True, None, {'paper': source}))
        get.assert_not_called()

    def test_catalogue_homepage_not_a_reader_pick(self):
        self.assertIsNone(refs.external_link_problem('https://example.org/', catalogue=True))
        self.assertIsNotNone(refs.external_link_problem('https://example.org/'))
        self.assertIsNotNone(refs.external_link_problem('http://example.org/', catalogue=True))

    def test_crossref_response_must_identify_requested_doi(self):
        body = b'{"message":{"DOI":"10.1234/other","title":["Wrong paper"]}}'
        with patch.object(refs, 'get', return_value=body):
            with self.assertRaisesRegex(LookupError, 'different DOI'):
                refs.doi('10.1234/paper')

    def test_arxiv_abstract_requires_actual_pdf(self):
        row = {'link': 'https://arxiv.org/abs/2001.00550v2', 'where': 'test', 'part': ''}
        abstract = b'<meta name="citation_arxiv_id" content="2001.00550v2"><h1>Quantum theorem</h1>'
        def fetch(url):
            return abstract if '/abs/' in url else b'<title>Sign in</title>'
        with patch.object(refs, 'get', side_effect=fetch) as get:
            self.assertTrue(refs.check_links([row]))
        self.assertIn('https://arxiv.org/pdf/2001.00550v2', [x.args[0] for x in get.call_args_list])
        with patch.object(refs, 'get', side_effect=lambda url: abstract if '/abs/' in url else b'%PDF sample') as get, patch.object(
            refs, 'pdf_page_text', return_value='Quantum theorem'):
            self.assertEqual(refs.check_links([row, {**row, 'where': 'second use'}]), [])
        self.assertCountEqual([x.args[0] for x in get.call_args_list], ['https://arxiv.org/abs/2001.00550v2', 'https://arxiv.org/pdf/2001.00550v2'])

if __name__ == '__main__':
    unittest.main()
