"""Add new YouTube shorts to assets/shorts.js and refresh their view counts.

Reads the channel's public RSS feed (official, no key needed; it lists the 15
latest videos). Run by .github/workflows/update-videos.yml every night; can be
run by hand too: python scripts/update_videos.py
"""
import json
import re
import urllib.request
import xml.etree.ElementTree as ET
from pathlib import Path

CHANNEL_ID = "UC8BTNF4bX4z_w-m_Y44V53g"  # Serious Not Serious
FEED = f"https://www.youtube.com/feeds/videos.xml?channel_id={CHANNEL_ID}"
FILE = Path(__file__).resolve().parent.parent / "assets" / "shorts.js"
NS = {"a": "http://www.w3.org/2005/Atom", "yt": "http://www.youtube.com/xml/schemas/2015",
      "m": "http://search.yahoo.com/mrss/"}

# Hashtag / word -> filter category. Default: science.
CATEGORIES = {
    "cine": ["cinema", "cinéma", "film", "movie", "serie", "série", "horreur", "horror",
             "telerealite", "téléréalité", "netflix", "anime", "manga"],
    "jeux": ["jeuxvideo", "jeuvideo", "gaming", "gamer", "videogame", "pokemon",
             "pokémon", "minecraft", "zelda", "nintendo", "playstation", "xbox", "steam"],
}

ROW = re.compile(r'^  \["([^"]+)", (".*"), (\d+), "(\w+)"\],$')


def guess_category(text: str) -> str:
    words = {w.lower() for w in re.findall(r"[\wÀ-ÿ]+", text)}
    for cat, keys in CATEGORIES.items():
        if words & set(keys):
            return cat
    return "science"


def clean_title(title: str) -> str:
    title = re.sub(r"#\S+", "", title)  # hashtags
    title = re.sub(r"[\U00010000-\U0010FFFF☀-➿️‍]", "", title)  # emoji
    return re.sub(r"\s+", " ", title).strip(" -|·")


def main() -> None:
    req = urllib.request.Request(FEED, headers={"User-Agent": "sns-site"})
    with urllib.request.urlopen(req, timeout=30) as r:
        root = ET.fromstring(r.read())

    text = FILE.read_text(encoding="utf-8")
    nl = "\r\n" if "\r\n" in text else "\n"
    lines = text.split(nl)
    start = lines.index("const SHORTS = [") + 1
    end = lines.index("];", start)
    rows = [ROW.match(l) for l in lines[start:end]]
    if not all(rows):
        raise SystemExit("assets/shorts.js: unexpected line in SHORTS, nothing changed")
    known = {m.group(1): [m.group(1), json.loads(m.group(2)), int(m.group(3)), m.group(4)] for m in rows}
    order = [m.group(1) for m in rows]

    new = []
    for e in root.findall("a:entry", NS):
        vid = e.findtext("yt:videoId", namespaces=NS)
        link = e.find("a:link", NS).get("href", "")
        stats = e.find("m:group/m:community/m:statistics", NS)
        views = int(stats.get("views")) if stats is not None else 0
        if vid in known:
            known[vid][2] = max(known[vid][2], views)
        elif "/shorts/" in link:  # long videos are listed by hand in productions.html
            raw = e.findtext("a:title", namespaces=NS) or ""
            new.append([vid, clean_title(raw) or raw, views, guess_category(raw)])
            print(f"new short: {vid} {new[-1][1]!r} ({new[-1][3]})")

    body = [f"  [{json.dumps(i)}, {json.dumps(t, ensure_ascii=False)}, {v}, {json.dumps(c)}],"
            for i, t, v, c in new + [known[i] for i in order]]
    out = nl.join(lines[:start] + body + lines[end:])
    if out != text:
        FILE.write_text(out, encoding="utf-8", newline="")
        print(f"updated: {len(new)} new short(s)")
    else:
        print("nothing to change")


if __name__ == "__main__":
    main()
