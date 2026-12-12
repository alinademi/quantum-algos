"""Choose CI gates from an authenticated green baseline, never the last branch push."""
import json
import os
import re
import subprocess
from dataclasses import dataclass
from pathlib import PurePosixPath

SHA = re.compile(r'[0-9a-f]{40}')
WORKFLOW = '.github/workflows/check.yml'
DOCS = {'AGENTS.md', 'CLAUDE.md', 'PRODUCT.md', 'docs/brain-dump.md',
        'docs/browser-checks.md', 'docs/independent-proof-audit.md',
        'docs/deploy.md', 'docs/repo-settings.md', 'docs/blog-strategy.md',
        'docs/adversarial-science-audit-2026-11-30.md',
        'LICENSE', 'LICENSE-CONTENT.md', 'LICENSES.md', 'CONTRIBUTING.md',
        '.github/pull_request_template.md'}
DOCS_PREFIXES = ('.github/ISSUE_TEMPLATE/',)
# Only these change how CI itself runs.
POLICY = ('scripts/ci_scope.py', 'scripts/test_ci_scope.py')


@dataclass(frozen=True)
class Plan:
    mode: str
    reason: str
    baseline: str = ''
    run_id: int | None = None


def git(*args):
    return subprocess.check_output(['git', *args], text=True, timeout=60).strip()


def successful_run(payload, repo, sha, branch, skip_run=None):
    """Only exact, same-repository Check push runs; do not hide a newer failure."""
    if not isinstance(payload, dict) or not isinstance(payload.get('workflow_runs'), list):
        return None
    runs = payload['workflow_runs']
    if payload.get('total_count') != len(runs):
        return None
    candidates = []
    for run in runs:
        if skip_run is not None and isinstance(run, dict) and run.get('id') == skip_run:
            continue  # The running job itself is never its own proof.
        if (not isinstance(run, dict) or run.get('head_sha') != sha
                or run.get('event') != 'push'
                or not isinstance(run.get('head_repository'), dict)
                or run['head_repository'].get('full_name') != repo
                or type(run.get('id')) is not int or run['id'] <= 0):
            return None
        name = run.get('head_branch')
        # GitHub returns either the workflow path or the path qualified by
        # its branch. Never accept a different workflow or unrelated ref.
        if not isinstance(name, str) or run.get('path') not in (
                WORKFLOW, f'{WORKFLOW}@{name}', f'{WORKFLOW}@refs/heads/{name}'):
            return None
        if (name == branch if branch is not None else name.startswith(('issue-', 'audit/', 'fix/'))):
            candidates.append(run)
    if not candidates:
        return None
    latest = max(candidates, key=lambda run: run['id'])
    if latest.get('status') == 'completed' and latest.get('conclusion') == 'success':
        return latest['id']
    return None


def lookup(sha, branch):
    repo = os.environ['GITHUB_REPOSITORY']
    query = f'repos/{repo}/actions/workflows/check.yml/runs?head_sha={sha}&event=push&per_page=100'
    payload = json.loads(subprocess.check_output(['gh', 'api', query], text=True, timeout=30))
    skip = os.environ.get('GITHUB_RUN_ID', '')
    return successful_run(payload, repo, sha, branch, int(skip) if skip.isdigit() else None)


def changes(git, base, head):
    # Raw NUL records preserve arbitrary paths, deletion and type/mode changes.
    records = git('diff', '--raw', '-z', '--no-renames', base, head).split('\0')
    if records[-1] != '' or len(records) % 2 != 1:
        raise ValueError('unexpected diff')
    result = []
    for header, path in zip(records[0:-1:2], records[1::2]):
        old, new, _, _, status = header.removeprefix(':').split()
        if not header.startswith(':') or not path:
            raise ValueError('invalid diff record')
        regular = status in ('A', 'M', 'D') and {old, new} <= {'000000', '100644'}
        result.append((path, regular))
    return result


def mode_for_changes(files):
    mode = 'docs'
    for path, regular in files:
        if not regular:
            return 'full'
        if path in DOCS or path.startswith(DOCS_PREFIXES) or (path.startswith(('docs/audits/', 'docs/research/'))
                            and PurePosixPath(path).suffix in ('.md', '.json', '.jsonl', '.txt', '.pdf', '.log')):
            continue
        if path == 'docs/curriculum.md' or path.startswith(('src/', 'public/')):
            mode = 'app'
        else:
            # Registry, dependencies, configuration, tool changes, and unknown paths.
            return 'full'
    return mode


def plan(kind, event, git=git, lookup=lookup):
    try:
        if kind not in ('push', 'pull_request'):
            return Plan('full', 'scheduled or other event')
        head = git('rev-parse', 'HEAD')
        main = event['repository']['default_branch']
        remote = 'refs/remotes/origin/' + main
        parents = git('rev-list', '--parents', '-n', '1', head).split()[1:]
        if kind == 'push':
            if (event.get('after') != head or event.get('forced') or event.get('deleted')
                    or not event['ref'].startswith('refs/heads/')):
                return Plan('full', 'unverified push')
            if event['ref'] == 'refs/heads/' + main:
                base = event['before']
                ref = head
                if not SHA.fullmatch(base) or base not in git('rev-list', '--first-parent', ref).splitlines():
                    return Plan('full', 'unverified main ancestry')
                files = changes(git, base, head)
                policy_changed = any(path.startswith('.github/workflows/') or path in POLICY
                                     for path, _ in files)
                if (len(parents) == 2 and parents[0] == base and all(regular for _, regular in files)
                        and not policy_changed
                        and git('merge-base', base, parents[1]) == base
                        and git('rev-parse', head + '^{tree}') == git('rev-parse', parents[1] + '^{tree}')):
                    if run := lookup(parents[1], None):
                        return Plan('reuse', 'identical tree to green issue branch', parents[1], run)
            else:
                try:
                    # Same SHA already green on another issue branch: reuse it.
                    # An API error or no green run falls through to normal scope.
                    run = lookup(head, None)
                except Exception:
                    run = None
                if run:
                    return Plan('reuse', 'green Check on the same commit', head, run)
                ref = remote
                base = git('merge-base', head, ref)
                files = changes(git, base, head)
        else:
            pr = event['pull_request']
            base = pr['base']['sha']
            ref = remote
            if pr['base']['ref'] != main or parents != [base, pr['head']['sha']]:
                return Plan('full', 'unverified PR merge tree')
            files = changes(git, base, head)
        if not SHA.fullmatch(base) or base not in git('rev-list', '--first-parent', ref).splitlines():
            return Plan('full', 'no verified first-parent main baseline')
        if not (run := lookup(base, main)):
            return Plan('full', 'no successful baseline Check')
        return Plan(mode_for_changes(files), 'whole candidate diff against green main', base, run)
    except Exception:
        # Missing refs, malformed API replies, permission errors and timeouts must
        # increase work, not silently suppress gates.
        return Plan('full', 'could not verify baseline or diff')


if __name__ == '__main__':
    with open(os.environ['GITHUB_EVENT_PATH'], encoding='utf-8') as stream:
        result = plan(os.environ['GITHUB_EVENT_NAME'], json.load(stream))
    scopes = {
        'full': 'Application, reference, evidence and review checks; weekly also replays live links.',
        'app': 'Application, local reference, evidence and review checks; reuse unchanged metadata.',
        'docs': 'Evidence and review checks; reuse unchanged application and reference inputs.',
        'reuse': 'Reuse exact-tree branch checks; run CI scope regressions.',
    }
    summary = (f'CI scope: {result.mode}; {result.reason}\n'
               f'{scopes[result.mode]}\n'
               f'Candidate: {git("rev-parse", "HEAD")} tree {git("rev-parse", "HEAD^{tree}")}\n'
               f'Baseline: {result.baseline or "none"}; Check run: {result.run_id or "none"}\n')
    print(summary)
    with open(os.environ['GITHUB_STEP_SUMMARY'], 'a', encoding='utf-8') as stream:
        stream.write(summary)
    with open(os.environ['GITHUB_OUTPUT'], 'a', encoding='utf-8') as stream:
        stream.write(f'mode={result.mode}\n')
