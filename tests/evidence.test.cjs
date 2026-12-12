// Run: node --test tests/evidence.test.cjs
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const src=n=>fs.readFileSync(path.join(__dirname,'../source/src',n),'utf8');
test('all source modules parse',()=>{
 for(const f of fs.readdirSync(path.join(__dirname,'../source/src')).filter(f=>f.endsWith('.js'))) new vm.Script(src(f),{filename:f});
});
test('sync round trip retains evidence and accepts legacy records',()=>{
 const s=src('engine.js');
 const c=vm.createContext({});
 vm.runInContext(s.slice(s.indexOf('function compactAttempts'),s.indexOf('const DOCS ='))+';this.round=a=>expandAttempts(JSON.parse(JSON.stringify(compactAttempts(a))));this.expand=expandAttempts;',c);
 const a={q:'q1',ok:true,d:2,t:123,m:'practice',as:'tutor',dup:1,n:2,seen:true,lv:2,cn:['fee']};
 assert.deepEqual(JSON.parse(JSON.stringify(c.round([a]))),[a]);
 assert.equal(c.expand([['q1',1,2,123,'q',0,-1,0,0]])[0].ok,true);
});
test('retrieval prioritizes matching lesson and bounds context',()=>{
 const s=src('ai.js');
 const c=vm.createContext({AI:{},E:{QMAP:{},lessons:[{id:'a',title:'Fee proposals',summary:'Billing',body:'x'.repeat(5000),obj:['pcm-1'],refs:[{t:'Handbook'}]},{id:'b',title:'Roof',summary:'Roof',body:'Roof'}]},strip:s=>String(s)});
 c.ARE={LESSONS:c.E.lessons.slice()};
 vm.runInContext(s.slice(s.indexOf('AI.retrieve ='),s.indexOf('AI.RULES =')),c);
 const r=c.AI.retrieve('fee proposals',{});
 assert.equal(r[0].id,'a');assert.ok(r[0].excerpt.length<=3500);
 assert.equal(c.AI.retrieve('unmatchedxyz',{}).length,0);
 assert.equal(c.AI.checkSources('[L1] [L9]',r),'[L1] [unverified lesson reference]');
 assert.ok(c.AI.sourceContext(r).startsWith('[L1] Fee proposals'));
 c.E.lessons.push({id:'private',title:'secretxyz',body:'secretxyz'});
 assert.equal(c.AI.retrieve('secretxyz',{}).length,0);
});

test('flashcard drafts are bounded and only explicit saves persist unique cards',()=>{
 const s=src('ai.js');
 let saves=0;
 const c=vm.createContext({AI:{},ARE:{OBJ:{o:{}}},E:{S:{cards:[]},save:()=>saves++}});
 vm.runInContext(s.slice(s.indexOf('AI.cleanCards ='),s.indexOf('AI.enrichNote =')),c);
 const drafts=c.AI.cleanCards([{front:' Fee? ',back:' Answer '},{front:'',back:'x'},{front:42,back:'x'}]);
 assert.equal(drafts.length,1);
 assert.equal(c.E.S.cards.length,0);
 assert.equal(c.AI.saveDraftCards('o',drafts),1);
 assert.equal(c.AI.saveDraftCards('o',drafts),0);
 assert.equal(c.AI.saveDraftCards('unknown',drafts),0);
 assert.equal(saves,1);
 assert.equal(c.E.S.cards[0].ai,true);
});

test('private excerpts require authorization and source location',()=>{
 const s=src('ai.js'), c=vm.createContext({AI:{}, ARE:{R6:{docs:[{id:'d1',fp:'f1'}]}}});
 vm.runInContext(s.slice(s.indexOf('AI.privateRefs ='),s.indexOf('AI.retrieve =')),c);
 const m={title:'Reference',location:'p. 12',authorized:true};
 assert.equal(c.AI.addPrivateRef({...m,authorized:false},'text'),false);
 assert.equal(c.AI.addPrivateRef({...m,location:''},'text'),false);
 assert.equal(c.AI.addPrivateRef(m,'x'.repeat(12001)),false);
 const ref=c.AI.addPrivateRef(m,'Authorized text');
 assert.ok(ref && /^r/.test(ref.rid) && ref.origin.paste, 'returns the excerpt with an id and pasted provenance');
 assert.equal(c.AI.privateRefs.length,1);
 assert.equal(c.AI.privateRefs[0].location,'p. 12');
 // document provenance: valid only while that exact document (id and fingerprint) is loaded
 const d=c.AI.addPrivateRef({...m,origin:{doc:'d1',fp:'f1',passage:0}},'From a document');
 const wrong=c.AI.addPrivateRef({...m,origin:{doc:'d1',fp:'other',passage:0}},'Changed file');
 assert.equal(c.AI.refValid(ref),true); assert.equal(c.AI.refValid(d),true); assert.equal(c.AI.refValid(wrong),false);
 assert.equal(c.AI.refById(d.rid),d);
 c.ARE.R6.docs=[]; assert.equal(c.AI.refValid(d),false,'removed document invalidates its excerpt');
 const gone=c.AI.dropRefs('d1'); assert.equal(gone.length,2); assert.equal(JSON.stringify(c.AI.privateRefs.map(r=>r.rid)),JSON.stringify([ref.rid]),'pasted excerpt kept');
});
