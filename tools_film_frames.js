// Capture the last frame of every scene of a film: IDS=capacitor node tools_film_frames.js (needs a local server on :8765)
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1100,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
for(const id of (process.env.IDS||'resistor,reflector').split(',')){await p.goto('http://localhost:8765/#'+id);await p.reload();await p.waitForSelector('.vid');await p.waitForTimeout(900);
 const starts=await p.evaluate(()=>{const bs=[...document.querySelectorAll('.vch button')];let a=0;return bs.map(b=>{const s=a;a+=parseFloat(b.style.flex);return [s,parseFloat(b.style.flex)]})});
 for(let i=0;i<starts.length;i++){const [s,d]=starts[i];await p.evaluate(t=>document.getElementById('vbox')._seek(t),s+d-0.3);await p.waitForTimeout(150);await p.locator('.stage').screenshot({path:`fr-${id}-${i}.png`})}}
console.log('errors',errs);await b.close()})();
