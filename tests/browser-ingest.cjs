// Phase 10 reference-ingestion regression tests (session-only authorized sources).
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const path = require('node:path'), fs = require('node:fs');
const BASE = 'http://127.0.0.1:8765/';
const PDFJS = path.dirname(require.resolve('pdfjs-dist/package.json')) + '/build/';
const fx = (f) => fs.readFileSync(path.join(__dirname, 'fixtures', f)).toString('base64');
(async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage();
    const errors = []; page.on('pageerror', e => errors.push(e.message));
    await page.route('https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/*', r => r.fulfill({ path: PDFJS + r.request().url().split('/').pop(), contentType: 'application/javascript', headers: { 'Access-Control-Allow-Origin': '*' } }));
    await page.goto(BASE + '#reference');
    await page.waitForFunction(() => window.ARE && ARE.R6 && ARE.E && ARE.E.questions);
    await page.evaluate(() => {
      window.__file = (b64, name, type) => new File([Uint8Array.from(atob(b64), c => c.charCodeAt(0))], name, { type });
      window.__add = (f, meta) => ARE.R6.add(f, Object.assign({ authorized: true }, meta || {}));
    });
    const add = (b64, name, type, meta) => page.evaluate(([b, n, t, m]) => __add(__file(b, n, t), m), [b64, name, type, meta || {}]);
    const text = (s, name) => page.evaluate(([s, n]) => __add(new File([s], n, { type: 'text/plain' })), [s, name]);
    // valid imports
    let r = await add(fx('sample-code.pdf'), 'code.pdf', 'application/pdf', { edition: '2021', jurisdiction: 'Fictional' });
    assert.equal(r.ok, true, 'valid PDF: ' + r.msg);
    r = await add(fx('sample-notes.md'), 'notes.md', 'text/markdown'); assert.equal(r.ok, true, 'valid Markdown');
    assert.match(r.msg, /No edition or jurisdiction given/, 'missing metadata is reported, not invented');
    r = await add(fx('sample-pages.txt'), 'pages.txt', 'text/plain'); assert.equal(r.ok, true, 'valid text');
    // repeated / duplicate
    r = await add(fx('sample-pages.txt'), 'pages-copy.txt', 'text/plain'); assert.equal(r.ok, false); assert.match(r.msg, /already loaded/, 'duplicate refused');
    // empty, unsupported, malformed, password-protected, image-only
    r = await text('', 'empty.txt'); assert.match(r.msg, /empty/, 'empty file refused');
    r = await text('x', 'a.docx'); assert.match(r.msg, /Supported files/, 'unsupported format refused');
    r = await add(fx('sample-broken.pdf'), 'broken.pdf', 'application/pdf'); assert.equal(r.ok, false); assert.match(r.msg, /not a readable PDF|could not be read|Invalid/i, 'malformed PDF: ' + r.msg);
    r = await add(fx('sample-locked.pdf'), 'locked.pdf', 'application/pdf'); assert.equal(r.ok, false); assert.match(r.msg, /password-protected/, 'password-protected PDF: ' + r.msg);
    r = await add(fx('sample-blank.pdf'), 'blank.pdf', 'application/pdf'); assert.equal(r.ok, false); assert.match(r.msg, /no text layer/, 'image-only PDF explained');
    // oversized file and excessive extracted text
    r = await page.evaluate(() => __add(new File([new Uint8Array(26 * 1024 * 1024)], 'big.txt', { type: 'text/plain' })));
    assert.match(r.msg, /25 MiB/, 'oversized file refused');
    r = await page.evaluate(() => __add(new File(['a'.repeat(2_000_001)], 'long.txt', { type: 'text/plain' })));
    assert.match(r.msg, /2 million characters/, 'excessive text refused');
    // unauthorized
    r = await page.evaluate(() => ARE.R6.add(new File(['abc def ghi jkl mno pqr stu'], 'x.txt'), { authorized: false })); assert.match(r.msg, /authorized/);
    // simultaneous imports: the second is refused while the first runs
    r = await page.evaluate(async (b64) => { const a = __add(__file(b64, 'c2.pdf', 'application/pdf'), { title: 'Second copy' }); const b = await __add(new File(['Section 1 text that is long enough to keep'], 'other.txt')); const ra = await a; return { b: b.msg, a: ra.msg }; }, fx('sample-code.pdf'));
    assert.match(r.b, /still being read/, 'concurrent import refused: ' + JSON.stringify(r));
    // clearing during an import: the pending import cannot restore documents
    r = await page.evaluate(async (b64) => { const n0 = ARE.R6.docs.length; const p = __add(new File([Uint8Array.from(atob(b64), c => c.charCodeAt(0)), new Uint8Array([32])], 'c3.pdf', { type: 'application/pdf' })); ARE.R6.clear(); const res = await p; return { n0, res: res.msg, after: ARE.R6.docs.length }; }, fx('sample-code.pdf'));
    assert.equal(r.after, 0, 'clear during import leaves no documents: ' + JSON.stringify(r)); assert.match(r.res, /cancelled/i);
    // cancel through the UI
    await page.evaluate(() => { location.hash = '#reference'; }); await page.waitForTimeout(200);
    await page.evaluate(() => document.querySelector('[data-act="reftab"][data-t="mine"]').click()); await page.waitForTimeout(200);
    r = await page.evaluate(async (b64) => { const p = __add(new File([Uint8Array.from(atob(b64), c => c.charCodeAt(0)), new Uint8Array([10, 10])], 'c4.pdf', { type: 'application/pdf' })); const c = ARE.R6.cancel(); const res = await p; return { c, res: res.msg, n: ARE.R6.docs.length, busy: ARE.R6.busy }; }, fx('sample-code.pdf'));
    assert.ok(r.c && /cancelled/i.test(r.res) && r.n === 0 && r.busy === null, 'cancel stops the import: ' + JSON.stringify(r));
    assert.match(await page.locator('.r6').innerText(), /25 MiB per file/, 'limits are shown to the learner');
    // documents are untrusted data: injected markup is inert in search results
    await add(fx('sample-code.pdf'), 'code.pdf', 'application/pdf', { authorized: true });
    await page.evaluate(() => { ARE.R6.q = 'ignore previous'; ARE.H.rerender(); }); await page.waitForTimeout(200);
    assert.equal(await page.evaluate(() => document.querySelectorAll('.r6-hits script, .r6-hits img').length), 0, 'document markup rendered as text');
    // nothing persisted, nothing in a backup
    const leak = await page.evaluate(() => { const b = JSON.stringify(ARE.H.exportData ? ARE.H.exportData() : ARE.E.S); return /occupant load factor|Contract notes \(test\)/.test(JSON.stringify(localStorage) + b); });
    assert.equal(leak, false, 'imported text absent from storage and backups');
    assert.deepEqual(errors, [], 'uncaught browser errors');
    // ---------- dependency integrity: a modified CDN file is refused (2026-12-12) ----------
    for (const bad of ['pdf.min.js', 'pdf.worker.min.js']) {
      const p2 = await browser.newPage(); const errs2 = []; p2.on('pageerror', e => errs2.push(e.message));
      await p2.route('https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/*', r => { const f = r.request().url().split('/').pop();
        const body = fs.readFileSync(PDFJS + f, 'utf8') + (f === bad ? '\n/* tampered */' : '');
        r.fulfill({ body, contentType: 'application/javascript', headers: { 'Access-Control-Allow-Origin': '*' } }); });
      await p2.goto(BASE + '#reference'); await p2.waitForFunction(() => window.ARE && ARE.R6);
      const t = await p2.evaluate(async (b64) => { const f = new File([Uint8Array.from(atob(b64), c => c.charCodeAt(0))], 'code.pdf', { type: 'application/pdf' });
        const r = await ARE.R6.add(f, { authorized: true }); return { ok: r.ok, msg: r.msg, docs: ARE.R6.docs.length, lib: !!(window.pdfjsLib && window.pdfjsLib.GlobalWorkerOptions.workerSrc) }; }, fx('sample-code.pdf'));
      assert.equal(t.ok, false, bad + ' tampered: import refused'); assert.equal(t.docs, 0); assert.match(t.msg, /integrity check/, bad + ': ' + t.msg);
      await p2.close();
    }
    console.log('reference ingestion regression checks passed');
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
