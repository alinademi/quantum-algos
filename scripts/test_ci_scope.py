"""Given/When/Then tests for fail-closed CI selection."""
import subprocess
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

import ci_scope as ci


class ScopeTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.root = Path(self.tmp.name)
        self.git('init', '-b', 'main')
        self.git('config', 'user.name', 'Test')
        self.git('config', 'user.email', 'test@example.invalid')
        self.base = self.commit('AGENTS.md', 'base')
        self.git('update-ref', 'refs/remotes/origin/main', self.base)
        self.git('checkout', '-b', 'issue-1-test')
        self.green = {self.base: ('main', 12)}

    def git(self, *args):
        return subprocess.check_output(['git', '-C', str(self.root), *args],
                                       text=True, stderr=subprocess.DEVNULL).strip()

    def commit(self, path, text):
        p = self.root / path
        p.parent.mkdir(parents=True, exist_ok=True)
        p.write_text(text)
        self.git('add', '-A')
        self.git('commit', '-m', path)
        return self.git('rev-parse', 'HEAD')

    def event(self, before=None, branch='issue-1-test'):
        return {'before': before or self.base, 'after': self.git('rev-parse', 'HEAD'),
                'ref': 'refs/heads/' + branch, 'repository': {'default_branch': 'main'}}

    def lookup(self, sha, branch):
        name, run = self.green.get(sha, ('', None))
        return run if branch == name or branch is None and name != 'main' else None

    def plan(self, event=None, kind='push'):
        return ci.plan(kind, event or self.event(), self.git, self.lookup)

    def test_docs_only(self):
        self.commit('docs/audits/repair.md', 'report')
        self.assertEqual(self.plan().mode, 'docs')
        self.assertEqual(self.plan().baseline, self.base)

    def test_previous_push_does_not_hide_code(self):
        first = self.commit('src/lib/sims/test.ts', 'code')
        self.commit('docs/audits/repair.md', 'report')
        self.assertEqual(self.plan(self.event(first)).mode, 'app')

    def test_runtime_inputs(self):
        for path, expected in [('docs/curriculum.md', 'app'), ('src/content/stops/a.mdx', 'app'),
                               ('docs/references.md', 'full'), ('scripts/check-ref.py', 'full'),
                               ('package-lock.json', 'full'), ('.github/workflows/check.yml', 'full'),
                               ('unknown.conf', 'full'), ('docs/unknown.md', 'full'),
                               ('docs/deploy.md', 'docs'), ('docs/repo-settings.md', 'docs'),
                               ('docs/blog-strategy.md', 'docs'),
                               ('docs/audits/check.ts', 'full'), ('docs/audits/source.jsonl', 'docs'),
                               ('LICENSE', 'docs'), ('LICENSE-CONTENT.md', 'docs'),
                               ('LICENSES.md', 'docs'), ('CONTRIBUTING.md', 'docs'),
                               ('.github/ISSUE_TEMPLATE/bug.yml', 'docs'),
                               ('.github/pull_request_template.md', 'docs'),
                               ('scripts/ci_scope.py', 'full'), ('scripts/test_ci_scope.py', 'full'),
                               ('.github/CODEOWNERS', 'full'), ('.github/workflows/other.yml', 'full')]:
            with self.subTest(path=path):
                self.git('reset', '--hard', self.base)
                self.commit(path, 'change')
                self.assertEqual(self.plan().mode, expected)

    def test_deleted_code_and_symlink(self):
        self.commit('src/a.ts', 'a')
        self.git('checkout', 'main')
        self.git('merge', '--ff-only', 'issue-1-test')
        self.base = self.git('rev-parse', 'HEAD')
        self.git('update-ref', 'refs/remotes/origin/main', self.base)
        self.green[self.base] = ('main', 13)
        self.git('checkout', 'issue-1-test')
        self.git('rm', 'src/a.ts')
        self.git('commit', '-m', 'delete')
        self.assertEqual(self.plan().mode, 'app')
        self.git('reset', '--hard', self.base)
        (self.root / 'docs/audits').mkdir(parents=True, exist_ok=True)
        (self.root / 'docs/audits/report.md').symlink_to('../../AGENTS.md')
        self.git('add', '-A')
        self.git('commit', '-m', 'symlink')
        self.assertEqual(self.plan().mode, 'full')

    def test_rename_code_to_docs_is_not_docs_only(self):
        self.commit('src/a.ts', 'content')
        self.git('checkout', 'main')
        self.git('merge', '--ff-only', 'issue-1-test')
        self.base = self.git('rev-parse', 'HEAD')
        self.git('update-ref', 'refs/remotes/origin/main', self.base)
        self.green[self.base] = ('main', 13)
        self.git('checkout', 'issue-1-test')
        (self.root / 'docs/audits').mkdir(parents=True)
        self.git('mv', 'src/a.ts', 'docs/audits/a.md')
        self.git('commit', '-m', 'rename')
        self.assertEqual(self.plan().mode, 'app')

    def test_missing_baseline_and_untrusted_event_run_full(self):
        self.commit('AGENTS.md', 'doc')
        self.green.clear()
        self.assertEqual(self.plan().mode, 'full')
        self.green[self.base] = ('main', 12)
        self.assertEqual(self.plan(kind='schedule').mode, 'full')
        event = self.event()
        event['after'] = self.base
        self.assertEqual(self.plan(event).mode, 'full')
        with patch.object(self, 'lookup', side_effect=RuntimeError('API unavailable')):
            self.assertEqual(self.plan().mode, 'full')

    def test_exact_main_merge_reuse(self):
        candidate = self.commit('docs/audits/repair.md', 'report')
        self.green[candidate] = ('issue-1-test', 15)
        self.git('checkout', 'main')
        self.git('merge', '--no-ff', 'issue-1-test', '-m', 'Closes #1')
        event = self.event(branch='main')
        self.assertEqual(self.plan(event).mode, 'reuse')
        self.assertEqual(self.plan(event).baseline, candidate)
        self.assertEqual(self.plan(event).run_id, 15)
        self.green.pop(candidate)
        self.assertEqual(self.plan(event).mode, 'docs')

    def test_non_first_parent_candidate_is_not_a_main_baseline(self):
        candidate = self.commit('docs/audits/repair.md', 'report')
        self.green[candidate] = ('main', 15)  # Cannot turn a side parent into main history.
        self.git('checkout', 'main')
        self.git('merge', '--no-ff', 'issue-1-test', '-m', 'merge')
        self.git('update-ref', 'refs/remotes/origin/main', 'HEAD')
        self.git('checkout', 'issue-1-test')
        self.commit('docs/audits/extra.md', 'extra')
        self.assertEqual(self.plan().mode, 'full')

    def test_different_tree_does_not_reuse(self):
        candidate = self.commit('docs/audits/repair.md', 'report')
        self.green[candidate] = ('issue-1-test', 15)
        self.git('checkout', 'main')
        self.git('merge', '--no-ff', '--no-commit', 'issue-1-test')
        self.commit('src/a.ts', 'extra')
        self.assertEqual(self.plan(self.event(branch='main')).mode, 'app')

    def test_policy_change_forces_full_even_with_green_candidate(self):
        candidate = self.commit('.github/workflows/check.yml', 'change')
        self.green[candidate] = ('issue-1-test', 15)
        self.git('checkout', 'main')
        self.git('merge', '--no-ff', 'issue-1-test', '-m', 'Closes #1')
        self.assertEqual(self.plan(self.event(branch='main')).mode, 'full')

    def test_repo_docs_merge_to_main_reuses_not_policy(self):
        candidate = self.commit('CONTRIBUTING.md', 'doc')
        self.green[candidate] = ('issue-1-test', 15)
        self.git('checkout', 'main')
        self.git('merge', '--no-ff', 'issue-1-test', '-m', 'Closes #1')
        self.assertEqual(self.plan(self.event(branch='main')).mode, 'reuse')
        self.git('reset', '--hard', self.base)  # main back to base
        self.git('checkout', 'issue-1-test')
        self.git('reset', '--hard', self.base)
        candidate = self.commit('.github/ISSUE_TEMPLATE/bug.yml', 'tpl')
        self.green[candidate] = ('issue-1-test', 16)
        self.git('checkout', 'main')
        self.git('merge', '--no-ff', 'issue-1-test', '-m', 'Closes #1')
        self.assertEqual(self.plan(self.event(branch='main')).mode, 'reuse')

    def test_same_sha_green_on_other_branch_reuses(self):
        head = self.commit('src/a.ts', 'code')  # would be app mode alone
        self.green[head] = ('issue-2-other', 20)
        result = self.plan()
        self.assertEqual((result.mode, result.run_id, result.baseline), ('reuse', 20, head))

    def test_same_sha_without_green_run_uses_normal_scope(self):
        self.commit('docs/audits/repair.md', 'report')
        self.assertEqual(self.plan().mode, 'docs')

    def test_same_sha_lookup_error_uses_normal_scope(self):
        head = self.commit('docs/audits/repair.md', 'report')
        def lookup(sha, branch):
            if sha == head:
                raise RuntimeError('API unavailable')
            return self.lookup(sha, branch)
        self.assertEqual(ci.plan('push', self.event(), self.git, lookup).mode, 'docs')

    def test_pr_uses_actual_merge_commit_not_head(self):
        candidate = self.commit('src/a.ts', 'code')
        self.git('checkout', 'main')
        self.git('merge', '--no-ff', 'issue-1-test', '-m', 'synthetic merge')
        event = {'repository': {'default_branch': 'main'}, 'pull_request': {
            'base': {'ref': 'main', 'sha': self.base}, 'head': {'sha': candidate}}}
        self.assertEqual(self.plan(event, 'pull_request').mode, 'app')
        event['pull_request']['head']['sha'] = self.base
        self.assertEqual(self.plan(event, 'pull_request').mode, 'full')


class RunTests(unittest.TestCase):
    repo = 'owner/repo'
    sha = 'a' * 40
    def run_record(self, **changes):
        return dict({'id': 7, 'event': 'push', 'head_sha': self.sha,
                     'head_repository': {'full_name': self.repo}, 'head_branch': 'main',
                     'path': '.github/workflows/check.yml', 'status': 'completed',
                     'conclusion': 'success'}, **changes)

    def choose(self, *records, branch='main'):
        return ci.successful_run({'total_count': len(records), 'workflow_runs': list(records)},
                                 self.repo, self.sha, branch)

    def test_actual_green_push(self):
        self.assertEqual(self.choose(self.run_record()), 7)

    def test_documented_workflow_ref_paths(self):
        self.assertEqual(self.choose(self.run_record(path=ci.WORKFLOW + '@main')), 7)
        self.assertEqual(self.choose(self.run_record(path=ci.WORKFLOW + '@refs/heads/issue-1-test',
                                                    head_branch='issue-1-test'), branch=None), 7)
        self.assertIsNone(self.choose(self.run_record(path=ci.WORKFLOW + '@other')))

    def test_wrong_event_repo_branch_or_workflow(self):
        for changes in [{'event': 'pull_request'}, {'head_sha': 'b' * 40},
                        {'head_repository': {'full_name': 'fork/repo'}},
                        {'head_branch': 'other'}, {'path': 'fake.yml'}, {'status': 'in_progress'},
                        {'conclusion': 'failure'}]:
            with self.subTest(changes=changes):
                self.assertIsNone(self.choose(self.run_record(**changes)))

    def test_current_run_is_skipped(self):
        current = self.run_record(id=9, status='in_progress', conclusion=None,
                                  head_branch='issue-1-a')
        older = self.run_record(id=5, head_branch='issue-2-b')
        payload = {'total_count': 2, 'workflow_runs': [current, older]}
        self.assertIsNone(ci.successful_run(payload, self.repo, self.sha, None))
        self.assertEqual(ci.successful_run(payload, self.repo, self.sha, None, skip_run=9), 5)

    def test_latest_failed_or_pending_run_not_masked_by_older_success(self):
        for changes in [{'status': 'in_progress', 'conclusion': None}, {'conclusion': 'failure'}]:
            self.assertIsNone(self.choose(self.run_record(), self.run_record(id=8, **changes)))

    def test_issue_candidate_and_incomplete_response(self):
        self.assertEqual(self.choose(self.run_record(head_branch='issue-1-test'), branch=None), 7)
        self.assertIsNone(self.choose(self.run_record(), branch=None))
        self.assertIsNone(self.choose(self.run_record(head_repository='malformed')))
        self.assertIsNone(ci.successful_run({'total_count': 2, 'workflow_runs': [self.run_record()]},
                                            self.repo, self.sha, 'main'))


if __name__ == '__main__':
    unittest.main()
