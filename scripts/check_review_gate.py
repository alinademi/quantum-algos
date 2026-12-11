"""Enforce the issue closure review contract using GitHub-authenticated comments."""
from datetime import datetime
import json
import os
import re
import subprocess
from urllib.parse import quote


class GateRejected(ValueError):
    """A completed issue has not met the review contract."""


AGENT = r"([A-Za-z0-9][A-Za-z0-9 ._-]{0,79})"
SHA = r"([0-9a-f]{40})"
MARKER = re.compile(r"^\s*(?:Lock|Unlock|Review)\s*:", re.IGNORECASE)
UNLOCK = re.compile(rf"Unlock: {AGENT}, commit {SHA}")
PASS = re.compile(rf"Review: {AGENT}, PASS, {SHA}")


def agent_name(name):
    return " ".join(name.split()).casefold()


def approved_sha(event, comments):
    issue = event["issue"]
    labels = {label["name"] for label in issue["labels"]}
    if {name for name in labels if name.startswith("status:")} != {"status:review"}:
        raise GateRejected("The issue must have status:review as its only status.")

    owner = event["repository"]["owner"]["login"].casefold()
    # This personal repository trusts only the authenticated owner account.
    # Names inside the body distinguish the declared agents, not GitHub identities.
    markers = []
    for item in sorted(comments, key=lambda item: item["id"]):
        if ((item.get("user") or {}).get("login", "").casefold() != owner
                or item.get("author_association") != "OWNER"):
            continue
        line = (item.get("body") or "").split("\n", 1)[0].rstrip("\r")
        if MARKER.match(line):
            markers.append((line, item))
    if len(markers) < 2:
        raise GateRejected("No authenticated owner Unlock and Review markers.")
    for _, marker in markers[-2:]:
        closed_at = datetime.fromisoformat(issue["closed_at"])
        if any(datetime.fromisoformat(marker[field]) > closed_at
               for field in ("created_at", "updated_at")):
            raise GateRejected("Review and Unlock must not be added or edited after closure.")
    unlock, review = UNLOCK.fullmatch(markers[-2][0]), PASS.fullmatch(markers[-1][0])
    if not unlock or not review:
        raise GateRejected("The latest owner markers must be an exact Unlock followed by an unqualified PASS.")
    if agent_name(unlock[1]) == agent_name(review[1]):
        raise GateRejected("The named reviewer must differ from the writer.")
    if unlock[2] != review[2]:
        raise GateRejected("Unlock and PASS must name the same full candidate SHA.")
    return review[2]


def branch_prefixes(number):
    # Keep existing legacy issue branches usable; new branches use issue-N-.
    return (f"issue-{number}-", f"audit/{number}-", f"fix/{number}-")


def check_completed(event, api):
    repo = event["repository"]["full_name"]
    number = event["issue"]["number"]
    issue_path = f"repos/{repo}/issues/{number}"
    candidate = approved_sha(event, api.pages(issue_path + "/comments"))
    refs = []
    for prefix in branch_prefixes(number):
        refs.extend(api.get(f"repos/{repo}/git/matching-refs/heads/{prefix}"))
    prefixes = tuple("refs/heads/" + prefix for prefix in branch_prefixes(number))
    matching = [ref for ref in refs if ref["ref"].startswith(prefixes)]
    if (len(matching) != 1 or matching[0]["object"]["type"] != "commit"
            or matching[0]["object"]["sha"] != candidate):
        raise GateRejected("Exactly one issue branch must still point to the reviewed SHA.")

    default = quote(event["repository"]["default_branch"], safe="")
    head = api.get(f"repos/{repo}/git/ref/heads/{default}")["object"]["sha"]
    comparison = api.get(f"repos/{repo}/compare/{candidate}...{head}")
    if (comparison["status"] != "ahead"
            or comparison["merge_base_commit"]["sha"] != candidate):
        raise GateRejected("The reviewed SHA must be integrated into the default branch.")
    tree = api.get(f"repos/{repo}/git/commits/{candidate}")["tree"]["sha"]
    # A reviewed ancestor alone is not enough: the actual no-ff merge must
    # use the candidate as second parent and have exactly its reviewed tree.
    closure = re.compile(rf"\bCloses\s+#{number}\b", re.IGNORECASE)
    commits = {commit["sha"]: commit for commit in comparison["commits"]}
    # Only first-parent history is main. A merge hidden inside a side branch
    # could have the right tree while the actual main merge had other changes.
    while head in commits:
        commit = commits.pop(head)
        parents = [parent["sha"] for parent in commit["parents"]]
        if (len(parents) == 2 and parents[1] == candidate
                and commit["commit"]["tree"]["sha"] == tree
                and closure.search(commit["commit"]["message"])):
            base = api.get(f"repos/{repo}/compare/{parents[0]}...{candidate}")
            if (base["status"] == "ahead"
                    and base["merge_base_commit"]["sha"] == parents[0]):
                return candidate
        if not parents:
            break
        head = parents[0]
    raise GateRejected("No closing merge with the exact reviewed tree and current base was found.")


def enforce(event, api):
    issue = event["issue"]
    if issue.get("state_reason") != "completed":
        return "skipped"
    path = f"repos/{event['repository']['full_name']}/issues/{issue['number']}"
    try:
        # Ignore an old event when the current closure can be distinguished.
        # If verification is unavailable, conservatively attempt to reopen.
        current = api.get(path)
        if (current.get("state") != "closed" or current.get("state_reason") != "completed"
                or current.get("closed_at") != issue.get("closed_at")):
            return "skipped"
        candidate = check_completed(event, api)
    except GateRejected as exc:
        reason = str(exc)
    except Exception:
        # Fail closed on malformed responses, API errors or timeouts.
        # Never put untrusted API data or credentials in the issue comment.
        reason = "Review evidence could not be verified because a check failed."
    else:
        api.mutate("DELETE", path + "/labels/status%3Areview")
        print(f"Accepted reviewed candidate {candidate}.")
        return "accepted"

    api.mutate("PATCH", path, state="open")
    api.mutate("POST", path + "/comments",
               body=f"Reopened by the review gate. {reason} See AGENTS.md.")
    print(reason)
    return "reopened"


class GitHubAPI:
    @staticmethod
    def call(*args):
        response = subprocess.run(["gh", "api", *args], capture_output=True,
                                  check=True, text=True, timeout=60)
        return response.stdout

    def get(self, path):
        return json.loads(self.call(path))

    def pages(self, path):
        items = []
        page = 1
        while True:
            rows = self.get(f"{path}?per_page=100&page={page}")
            if not isinstance(rows, list):
                raise ValueError("Expected a list.")
            items.extend(rows)
            if len(rows) < 100:
                return items
            page += 1

    def mutate(self, method, path, **fields):
        args = ["-X", method, path]
        for key, value in fields.items():
            args.extend(["-f", f"{key}={value}"])
        self.call(*args)


if __name__ == "__main__":
    with open(os.environ["GITHUB_EVENT_PATH"], encoding="utf-8") as event_file:
        enforce(json.load(event_file), GitHubAPI())
