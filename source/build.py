import pathlib
src = pathlib.Path(__file__).parent / "src"
order = ["curriculum.js","lessons-a.js","lessons-b.js","questions-a.js","questions-b.js","lessons-c.js","cases.js","cases-b.js","lx-case-fieldstone.js","lessons-d.js","questions-c.js","questions-d.js","lessons-e.js","lessons-f.js","qbank-x.js","qx-pcm.js","qx-pjm.js","qx-pa.js","qx-ppd.js","qx-pdd.js","qx-ce.js","lessons-g.js","lessons-h.js","qy-pcm.js","qy-pjm.js","qy-pa.js","qy-ppd.js","qy-pdd.js","qy-ce.js","lessons-i.js","qz-pcm-pjm.js","qz-pa-ppd.js","qz-pdd-ce.js","qw-pcm-pjm.js","qw-pa-ppd.js","qw-pdd-ce.js","lessons-j.js","qv-ce-pcm.js","qv-rest.js","qu-all.js","reference.js","deep-pcm.js","deep-pjm.js","deep-pa.js","deep-ppd.js","deep-pdd.js","deep-ce.js","deep-extra.js","deep-run.js","drive-refs.js","podcast.js","optmix.js","optfix.js","optfix-pcm.js","optfix-pcm2.js","optfix-ce.js","optfix-ce2.js","optfix-pjm.js","optfix-pjm2.js","optfix-pjm3.js","optfix-pa.js","optfix-ppd.js","optfix-pdd.js","optfix-final.js","optfix-run.js","qfix.js","qfix-data.js","qfix-v20.js","qfix-run.js","qnew-v20.js","lx-pcm-delivery.js","gen.js","store.js","engine.js","readiness.js","qa.js","sims.js","calcs.js","learn.js","ai.js","voice.js","exam-ui.js","tutor.js","views.js","views-plus.js","views-r.js","views-sim.js","assess.js","adapt.js","cx-all.js","xv.js","exam5.js","refs6.js","cycle9.js","data10.js","pwa10.js","p1.js","bank.js","ix.js","lx-pcm-b1.js","lx-pcm-b2.js","lx-pjm-b1.js","lx-pjm-b2.js","lx-contract-lib.js","lx-case-harbourview.js","lx-pa-b1.js","lx-pa-b2.js","lx-pa-learn1.js","lx-pa-q1.js","lx-case-library.js","bank-pa.js","lx-ppd-b1.js","lx-ppd-b2.js","lx-ppd-learn1.js","lx-ppd-q1.js","lx-pdd-b1.js","lx-pdd-learn1.js","lx-pdd-learn2.js","lx-pdd-q1.js","lx-case-rec.js","lx-case-fh.js","lx-case-xb1.js","lx-case-xb2.js","lx-ce-b1.js","lx-pcm-b3.js","lx-ce-learn1.js","lx-pcm-learn1.js","lx-cpj-q1.js","lx-ppd-q2.js","lx-pdd-q2.js","lx-ppd-q3.js","lx-pdd-q3.js","lx-ppd-q4.js","lx-pdd-q4.js","assess-guard.js","journey.js","pathway.js","guide.js","review-ce.js","review-pdd.js","review-pcm.js","review-pjm.js","review-ppd.js","qfix-ppd2.js","review-ppd2.js","qfix-pa2.js","review-pa2.js","qfix-overlap.js","review-src1.js","review-src2.js","qa-pcm7.js","case-format.js","tx-pcm.js","tx-pcm-topics.js","textbook.js","abbr.js","boot.js"]
js = "\n".join((src/f).read_text() for f in order)
css = (src/"style.css").read_text() + "\n" + (src/"design.css").read_text() + "\n" + (src/"identity.css").read_text()
import hashlib as _h
build = _h.sha1(js.encode()).hexdigest()[:10]   # shown on the Backup and data page, to confirm which build is running
html = f'''<title>ARE Academy</title>
<meta name="are-build" content="{build}">
<meta name="claude:viewport-fit-sides" content="cover">
<meta name="description" content="Personal ARE 5.0 study platform">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Unbounded:wght@500;600;700;800&family=Figtree:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400&display=swap">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400;1,700&display=swap">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible+Mono:wght@400;600&display=swap">
<style>
{css}
</style>
<div id="app"><p style="padding:24px">Loading ARE Academy…</p></div>
<noscript><p style="padding:24px">ARE Academy needs JavaScript enabled.</p></noscript>
<script>
{js}
</script>
'''
(pathlib.Path(__file__).parent/"are-academy.html").write_text(html)
(pathlib.Path(__file__).parent/"bundle.js").write_text(js)
print(len(html))

# ---------- installable PWA package ----------
import shutil, hashlib, zipfile
root = pathlib.Path(__file__).parent
pwa = root / "pwa"; srcp = root / "pwa-src"
if pwa.exists(): shutil.rmtree(pwa)
shutil.copytree(srcp, pwa)
ver = hashlib.sha1(html.encode()).hexdigest()[:10]
(pwa / "sw.js").write_text((srcp / "sw.js").read_text().replace("__VERSION__", ver))
head = '''<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#2D5F68">
<meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<meta name="apple-mobile-web-app-title" content="ARE Academy">
<link rel="manifest" href="manifest.webmanifest">
<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">
<link rel="icon" type="image/png" href="icons/icon-192.png">
'''
reg = '''<script>
if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
  window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
}
</script>'''
(pwa / "index.html").write_text(head + html.replace('<div id="app">', '</head><body><div id="app">', 1) + reg + "\n</body></html>\n")
zp = root / "ARE-Academy-app.zip"
with zipfile.ZipFile(zp, "w", zipfile.ZIP_DEFLATED) as z:
    for f in sorted(pwa.rglob("*")):
        if f.is_file(): z.write(f, "ARE-Academy/" + str(f.relative_to(pwa)))
print("pwa", ver, zp.stat().st_size)
