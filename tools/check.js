// Usage (from the a2chem folder): python3 build.py && node tools/check.js  (checks docs/index.html)
// 1) loads every data file, 2) checks ids are unique and mark totals match mark-scheme [n] tags,
// 3) renders every route headless (desktop + 390px phone) and reports page errors / horizontal overflow.
const fs=require('fs'),path=require('path');
global.A2={chapters:[],reactions:[],exams:{},synoptic:[],wording:[],defs:[]};
for(const f of fs.readdirSync(path.join(__dirname,'../data'))) eval(fs.readFileSync(path.join(__dirname,'../data',f),'utf8'));
const ids=new Set();let bad=0;
const mk=s=>[...s.matchAll(/class="mk">\[(\d+)\]/g)].reduce((a,x)=>a+ +x[1],0);
A2.chapters.forEach(c=>c.problems.forEach(p=>{if(ids.has(p.id)){bad++;console.log('DUP',p.id);}ids.add(p.id);if(mk(p.sol)!==p.marks){bad++;console.log('MARKS drill',p.id,p.marks,mk(p.sol));}}));
const ex=q=>{if(ids.has(q.id)){bad++;console.log('DUP',q.id);}ids.add(q.id);q.parts.forEach(x=>{if(mk(x.a)!==x.m){bad++;console.log('MARKS exam',q.id,x.l,x.m,mk(x.a));}});};
Object.values(A2.exams).forEach(a=>a.forEach(ex));A2.synoptic.forEach(ex);
console.log(`chapters ${A2.chapters.length}, drills ${A2.chapters.reduce((a,c)=>a+c.problems.length,0)}, exam qs ${Object.values(A2.exams).flat().length}+${A2.synoptic.length} synoptic, wording ${A2.wording.length}, defs ${A2.defs.length}, reactions ${A2.reactions.length}; data problems: ${bad}`);
let pw;try{pw=require('playwright');}catch(e){console.log('playwright not available; skipped render check');process.exit(bad?1:0);}
(async()=>{const b=await pw.chromium.launch();const errs=[];
 const html=fs.readFileSync(path.join(__dirname,'../docs/index.html'),'utf8');
 const routes=['home','map','synoptic','mixed','review','wording','definitions'];A2.chapters.forEach(c=>routes.push(c.id,c.id+'-practice',c.id+'-drills'));
 for(const w of [1280,390]){const p=await b.newPage({viewport:{width:w,height:900}});p.on('pageerror',e=>errs.push(e.message));
  await p.setContent(html);
  for(const r of routes){await p.evaluate(h=>location.hash=h,r);await p.waitForTimeout(60);const sw=await p.evaluate(()=>document.documentElement.scrollWidth);if(sw>w+1)console.log('OVERFLOW',w,r,sw);}
  await p.close();}
 console.log('page errors:',errs.length?errs:'none');await b.close();process.exit(bad||errs.length?1:0);})();
