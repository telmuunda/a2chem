// Renders the share-card specimen #og from docs/brand.html to src/pwa/og.png (1200x630). Needs playwright + a static server on :8766 serving docs/.
const pw=require('playwright');
(async()=>{const b=await pw.chromium.launch();const p=await b.newPage({viewport:{width:1300,height:800},colorScheme:'light'});
await p.goto(process.argv[2]||'http://localhost:8766/brand.html');await p.waitForTimeout(600);
await p.evaluate(()=>{const f=document.querySelector('.fit.wide');f.style.setProperty('--s','1');f.querySelector('.sc').style.transform='none';f.querySelector('.box').style.boxShadow='none';f.querySelector('.box').style.borderRadius='0';f.querySelector('.sc').style.border='0'});
await (await p.$('#og')).screenshot({path:'src/pwa/og.png'});await b.close();})();
