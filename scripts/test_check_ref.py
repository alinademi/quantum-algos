"""Focused offline tests for the reference checker's lesson-link rules."""
import importlib.util
from pathlib import Path
import tempfile
import threading
import time
from subprocess import CompletedProcess
import unittest
from unittest.mock import patch

spec = importlib.util.spec_from_file_location('check_ref', Path(__file__).with_name('check-ref.py'))
refs = importlib.util.module_from_spec(spec)
spec.loader.exec_module(refs)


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
            return b'{"message":{"title":["T%s"],"issued":{"date-parts":[[2020]]}}}' % url[-1:].encode()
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


if __name__ == '__main__':
    unittest.main()
