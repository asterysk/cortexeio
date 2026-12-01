#!/usr/bin/env python3
"""Bundle site/ into worker/worker.js (gzip + base64 inlined) for the cortexe-home Worker."""
import base64, gzip, json, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
site = root / "site"
types = {".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8",
         ".css": "text/css; charset=utf-8", ".json": "application/json", ".svg": "image/svg+xml"}
F = {}
for p in sorted(site.rglob("*")):
    if p.is_file() and p.suffix in types:
        F["/" + p.relative_to(site).as_posix()] = [
            base64.b64encode(gzip.compress(p.read_bytes(), 9, mtime=0)).decode(), types[p.suffix]]
tpl = (root / "worker" / "template.js").read_text()
(root / "worker" / "worker.js").write_text("const F=" + json.dumps(F) + ";\n" + tpl)
print("bundled", len(F), "files")
