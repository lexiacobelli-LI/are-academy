const { chromium } = require('playwright');
const assert = require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({headless:true});
 try {
  for(const viewport of [{width:1440,height:900},{width:390,height:844}]){
   const page=await browser.newPage({viewport});
   const errors=[];
   page.on('pageerror',e=>errors.push(e.message));
   await page.goto('http://127.0.0.1:8765/#dashboard');
   await page.waitForFunction(()=>document.querySelector('#app') && !document.querySelector('#app').innerText.includes('Loading ARE Academy'));
   assert.match(await page.locator('#app').innerText(),/ARE|study|dashboard/i);
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+4),false,'Page must not overflow viewport');
   const links=await page.locator('a[data-nav]').evaluateAll(xs=>xs.map(x=>x.getAttribute('href')).filter(x=>x&&x.startsWith('#')));
   assert.ok(links.length>0,'Navigation must exist');
   for(const href of [...new Set(links)].filter(x=>/dashboard|reference|progress|flashcard|lesson|today/i.test(x)).slice(0,8)){
    await page.evaluate(h=>location.hash=h,href);
    await page.waitForTimeout(250);
    assert.ok((await page.locator('#app').innerText()).length>100,'Route renders: '+href);
   }
   assert.deepEqual(errors,[],'Uncaught browser errors');
   await page.close();
  }
 } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
