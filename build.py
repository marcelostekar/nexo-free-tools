"""Arma cada app en un único HTML (dist/<slug>.html), la prueba en Chrome sin cabeza y escribe el resultado.
Uso: python -I build.py            (arma y prueba todo)
"""
import json, pathlib, subprocess, re, sys
R = pathlib.Path(__file__).parent
import os
import shutil
CHROME = os.environ.get("CHROME_PATH") or shutil.which("google-chrome") or shutil.which("chromium") or shutil.which("chrome") or "chrome"
core = (R/"src/core.js").read_text(encoding="utf-8")
shell = (R/"src/shell.html").read_text(encoding="utf-8")
apps = json.loads((R/"apps.json").read_text(encoding="utf-8"))
(R/"dist").mkdir(exist_ok=True)
fails = 0
for a in apps:
    js = (R/"src/apps"/f"{a['slug']}.js").read_text(encoding="utf-8")
    html = shell.replace("__TITLE__", a["es"]).replace("__CORE__", core).replace("__APP__", js)
    out = R/"dist"/f"{a['slug']}.html"
    out.write_text(html, encoding="utf-8")
    r = subprocess.run([CHROME, "--headless=new", "--disable-gpu", "--virtual-time-budget=3000", "--dump-dom", out.resolve().as_uri() + "?test=1"], capture_output=True, text=True, timeout=120)
    m = re.search(r"<title>(.*?)</title>", r.stdout, re.S)
    res = m.group(1) if m else "SIN RESULTADO"
    ok = res.startswith("TEST:PASS")
    fails += 0 if ok else 1
    print(("OK   " if ok else "FALLA"), a["slug"], "" if ok else res)
print("fallas:", fails)
sys.exit(1 if fails else 0)
