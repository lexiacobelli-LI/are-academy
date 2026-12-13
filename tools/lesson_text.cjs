// Dumps plain lesson text to LESSON-TEXT.json for tools/docs_needed.py. Usage: BASE=http://127.0.0.1:8765/ node tools/lesson_text.cjs
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
(async () => { const b = await chromium.launch(); const p = await b.newPage(); await p.goto(process.env.BASE || 'http://127.0.0.1:8765/'); await p.waitForFunction(() => window.ARE && ARE.LESSONS);
  const r = await p.evaluate(() => ARE.LESSONS.map(l => { const d = document.createElement('div'); d.innerHTML = (l.body || '') + (l.deep || ''); return { id: l.id, div: l.div, title: l.title, t: d.textContent }; }));
  fs.writeFileSync(path.join(__dirname, '..', 'LESSON-TEXT.json'), JSON.stringify(r)); console.log(r.length + ' lessons'); await b.close(); })();
