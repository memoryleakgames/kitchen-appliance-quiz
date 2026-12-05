"""Make the quiz's per-result pages and pictures. Run from anywhere:  python tools/make_pages.py

Each result gets its own folder (toaster/index.html ...) so a shared link shows THAT appliance in
link previews; GitHub Pages can only serve one set of preview tags per page. Each page is a copy of
index.html with a <base href="../"> (so it uses the quiz's own files), its own preview tags, and
data-result on <body>, which main.js reads to open on that result.

Pictures are rendered with headless Edge (Windows) from social/card.html and tools/icon.html:
  images/share/<id>.png, images/social-card.png, images/home-card.png (1200x675, for the home page),
  icons/icon-512|192|180|32.png.
  --pages-only skips the pictures. Run it again whenever index.html or a result's name or line changes.
"""
import html
import json
import re
import subprocess
import sys
import tempfile
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SITE = "https://memoryleakgames.com/kitchen-appliance-quiz/"
EDGE = Path(r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe")


def results():
    """Read id, name and line for each result out of js/data.js."""
    src = (ROOT / "js" / "data.js").read_text(encoding="utf-8")
    out = []
    for m in re.finditer(r'\{ id: "([a-z-]+)", name: "([^"]+)", accent: "[^"]+",\s*line: "((?:[^"\\]|\\.)*)"', src):
        out.append({"id": m.group(1), "name": m.group(2), "line": json.loads('"' + m.group(3) + '"')})
    if len(out) != 12:
        sys.exit(f"Expected 12 results in js/data.js, found {len(out)}")
    return out


def set_meta(page, attr, key, value):
    pat = re.compile(r'(<meta %s="%s" content=")[^"]*(")' % (attr, re.escape(key)))
    page, n = pat.subn(lambda m: m.group(1) + html.escape(value, quote=True) + m.group(2), page)
    if n != 1:
        sys.exit(f"index.html: expected one {attr}={key} tag")
    return page


def make_page(template, r):
    url = SITE + r["id"] + "/"
    title = f"I'm the {r['name']}. Which kitchen appliance are you?"
    p = template
    p = p.replace('<meta charset="utf-8">', '<meta charset="utf-8">\n  <base href="../">', 1)
    p = re.sub(r"<title>.*?</title>", f"<title>The {html.escape(r['name'])} · Which Kitchen Appliance Are You?</title>", p, count=1)
    p = p.replace(f'<link rel="canonical" href="{SITE}">', f'<link rel="canonical" href="{url}">', 1)
    p = set_meta(p, "property", "og:url", url)
    p = set_meta(p, "property", "og:title", title)
    p = set_meta(p, "property", "og:description", r["line"])
    p = set_meta(p, "property", "og:image", SITE + f"images/share/{r['id']}.png")
    p = set_meta(p, "property", "og:image:alt", f"Result card: the {r['name']}, a pixel-art {r['name'].lower()} with a little face. {r['line']}")
    p = set_meta(p, "name", "twitter:title", title)
    p = set_meta(p, "name", "twitter:description", r["line"])
    p = set_meta(p, "name", "twitter:image", SITE + f"images/share/{r['id']}.png")
    p = p.replace("<body>", f'<body data-result="{r["id"]}">', 1)
    p = p.replace("tools/make_pages.py copies this file into each result's folder and swaps these tags.",
                  f"Made by tools/make_pages.py from index.html: edit that, then run the script again.", 1)
    if 'data-result' not in p or '<base href="../">' not in p:
        sys.exit("index.html changed shape; update make_page()")
    d = ROOT / r["id"]
    d.mkdir(exist_ok=True)
    (d / "index.html").write_text(p, encoding="utf-8", newline="\n")


def shot(page, query, out, w, h, transparent=False):
    out.parent.mkdir(parents=True, exist_ok=True)
    if out.exists():
        out.unlink()
    url = (ROOT / page).as_uri() + (("?" + query) if query else "")
    # Edge can hold files in its profile for a moment after it exits, so cleanup errors are ignored.
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as prof:
        args = [str(EDGE), "--headless", "--disable-gpu", "--hide-scrollbars", f"--user-data-dir={prof}",
                f"--window-size={w},{h}", "--virtual-time-budget=4000", f"--screenshot={out}", url]
        if transparent:
            args.insert(4, "--default-background-color=00000000")
        subprocess.run(args, check=True, capture_output=True, timeout=60)
        for _ in range(40):  # Edge may write the file a moment after it returns.
            if out.exists() and out.stat().st_size > 0:
                break
            time.sleep(0.25)
    print("  wrote", out.relative_to(ROOT))


def main():
    template = (ROOT / "index.html").read_text(encoding="utf-8")
    rs = results()
    for r in rs:
        make_page(template, r)
    print(f"Wrote {len(rs)} result pages.")
    if "--pages-only" in sys.argv:
        return
    if not EDGE.exists():
        sys.exit("Edge not found; pictures not rendered.")
    for r in rs:
        shot("social/card.html", "r=" + r["id"], ROOT / "images" / "share" / f"{r['id']}.png", 1200, 630)
    shot("social/card.html", "", ROOT / "images" / "social-card.png", 1200, 630)
    shot("social/card.html", "shot", ROOT / "images" / "home-card.png", 1200, 675)
    for s in (512, 192, 180):
        shot("tools/icon.html", f"s={s}", ROOT / "icons" / f"icon-{s}.png", s, s)
    shot("tools/icon.html", "s=32&bg=0", ROOT / "icons" / "icon-32.png", 32, 32, transparent=True)


if __name__ == "__main__":
    main()
