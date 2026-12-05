"""Inventory generated link/resource schemes on a static build; no URL opens."""
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit

class Scan(HTMLParser):
    def __init__(self):
        super().__init__()
        self.counts = Counter()
        self.unusual = []
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "a" and a.get("href"):
            self.counts["links"] += 1
            dest = urlsplit(a["href"])
            if dest.scheme == "https" and dest.hostname and not (dest.username or dest.password):
                self.counts["external_https_links"] += 1
            elif a["href"].startswith(("/", "#")) and not a["href"].startswith("//"):
                self.counts["local_links"] += 1
            else:
                self.unusual.append((tag, "href", a["href"][:120]))
        if tag in ("iframe", "object", "embed"):
            self.unusual.append((tag, "embedded", ""))
        for key, value in attrs:
            if key.startswith("on") and value is not None:
                self.unusual.append((tag, "inline event", key))
            if value and (key in ("src", "srcset", "poster", "xlink:href")
                          or key == "href" and tag != "a"):
                resources = ([entry.strip().split()[0] for entry in value.split(",") if entry.strip()]
                             if key == "srcset" else [value])
                for resource in resources:
                    parsed = urlsplit(resource)
                    if parsed.scheme or parsed.netloc or resource.startswith("//"):
                        self.unusual.append((tag, key, resource[:120]))
        if tag == "script":
            self.counts["script_tags"] += 1
            if a.get("src") and not a["src"].startswith("/"):
                self.unusual.append((tag, "script src", a["src"][:120]))

pages = list(Path("dist").rglob("*.html"))
assert pages
scan = Scan()
for file in pages:
    scan.feed(file.read_text())
print(len(pages), "static pages", dict(scan.counts))
print("Nonmatching schemes/resources/events:", len(scan.unusual), scan.unusual[:12])
assert not scan.unusual
