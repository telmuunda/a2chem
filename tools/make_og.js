// Renders the #og card from docs/brand.html to src/pwa/og.png (1200x630). Run build.py first, then this, then build.py again.
const pw=require('playwright'),path=require('path');
(async()=>{const b=await pw.chromium.launch();const p=await b.newPage({viewport:{width:1300,height:800},colorScheme:'light'});
await p.goto('file://'+path.join(__dirname,'../docs/brand.html'));await p.waitForTimeout(600);
await p.evaluate(()=>{const g=document.querySelector('#og');g.style.cssText+=';transform:none;--h:630px;position:fixed;inset:0 auto auto 0;z-index:99';document.body.appendChild(g);});
await (await p.$('#og')).screenshot({path:path.join(__dirname,'../src/pwa/og.png')});await b.close();})();
