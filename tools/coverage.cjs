// Coverage audit for QA-COVERAGE.md. Usage: BASE=http://127.0.0.1:8765/ node tools/coverage.cjs
const { chromium } = require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();await p.goto(process.env.BASE || 'http://127.0.0.1:8765/');await p.waitForTimeout(1500);
const r=await p.evaluate(()=>{
 const E=ARE.E, divs=['pcm','pjm','pa','ppd','pdd','ce']; const seen=new Set(), items=[];
 E.questions.forEach(q=>{ if(seen.has(q.id)||E.generated(q)) return; seen.add(q.id); items.push({q,case:null}); });
 ARE.CASES.forEach(c=>c.questions.forEach(q=>{ if(seen.has(q.id)) return; seen.add(q.id); items.push({q,case:c.id}); }));
 const CG_REREVIEW=['q-ppd-x04','q-ppd-x11','q-ppd-x15','q-ppd-x22','q-ppd-x24','q-ppd-x25','q-ppd-x26','q-ppd-x28','q-ppd-x34'];
 const corrRe=/correct|revis|repair|rewrit|fix|replaced|reworded|defect/i;
 const out={}, hn=new Set();
 divs.forEach(d=>out[d]={total:0,standalone:0,caseItems:0,claude:0,chatgpt:0,source:0,issuer:0,calc:0,internal:0,corrected:0,keyRev:0,rereview:0,quarantined:0,unreviewed:0,examEligible:0,cases:0,changedToday:0});
 items.forEach(({q,case:c})=>{ const d=(q.div||String(q.obj||'').split('-')[0]); const o=out[d]; if(!o) return; o.total++; c?o.caseItems++:o.standalone++;
   const v=q.verify||{}; if(!q.verify) o.unreviewed++;
   if(/Claude/.test(v.by||'')|| (q.hist||[]).some(h=>/Claude|review/i.test(h.n||''))) o.claude++;
   if(/ChatGPT/.test(v.by||'')) o.chatgpt++;
   ({source:'source','issuer-pub':'issuer',"calc-checked":'calc',internal:'internal'})[v.s] && o[({source:'source','issuer-pub':'issuer',"calc-checked":'calc',internal:'internal'})[v.s]]++;
   const hist=q.hist||[]; hist.forEach(h=>hn.add(h.n));
   if(hist.some(h=>corrRe.test(h.n||''))||/Defect found|KEY CHANGED|Corrected/.test(v.note||'')) o.corrected++;
   if(ARE.KEYREV_T[q.id]) o.keyRev++;
   if(CG_REREVIEW.includes(q.id)) o.rereview++;
   if(E.quarantined(q.id)) o.quarantined++;
   if(E.examEligible(q)) o.examEligible++;
   if(hist.some(h=>h.d==='2026-12-13')) o.changedToday++;
 });
 ARE.CASES.forEach(c=>(c.divs||[]).forEach(d=>out[d]&&out[d].cases++));
 return {out, quar:Object.keys(ARE.QUARANTINE||{}), keyrev:ARE.KEYREV.map(k=>k.id+' '+k.d), nItems:items.length, hn:[...hn].filter(n=>corrRe.test(n)).slice(0,40), ncases:ARE.CASES.length};
});
console.log(JSON.stringify(r,null,1));await b.close()})()
