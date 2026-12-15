# Stamp index.html with a content version for the site's own CSS and JS, so a
# browser never pairs a new page with an old cached script or stylesheet.
# Run after editing assets/css/nikhil.css or assets/js/nikhil.js:  python3 tests/stamp-assets.py
import hashlib, pathlib, re

root = pathlib.Path(__file__).resolve().parent.parent
page = root / "index.html"
html = page.read_text(encoding="utf-8")
for path in ("assets/css/nikhil.css", "assets/js/nikhil.js"):
    v = hashlib.sha1((root / path).read_bytes()).hexdigest()[:8]
    html, n = re.subn(re.escape(path) + r'(\?v=[0-9a-f]+)?"', f'{path}?v={v}"', html)
    if n != 1:
        raise SystemExit(f"{path}: expected one reference in index.html, found {n}")
    print(path, "->", v)
page.write_text(html, encoding="utf-8")
