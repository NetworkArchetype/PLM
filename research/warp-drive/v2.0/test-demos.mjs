import { chromium, firefox, webkit } from 'playwright';
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
const root=resolve('research/warp-drive/v2.0/demos');
for(const engine of [chromium,firefox,webkit]){
 const browser=await engine.launch();
 try {
 const page=await browser.newPage({viewport:{width:390,height:844}});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.route('http**/*',r=>r.abort());
 await page.goto(pathToFileURL(resolve(root,'index.html')).href);
 assert.equal(await page.locator('a').count(),5);
 for(const name of ['equilibrium','quantum','warp','energy','xga']){
 await page.goto(pathToFileURL(resolve(root,name+'.html')).href);
 const output=page.locator('#out');
 const initial=await output.innerText();assert.ok(initial.length>10);
 const sliders=page.locator('input[type=range]');
 for(let i=0;i<await sliders.count();i++){
 const slider=sliders.nth(i);
 for(const edge of ['min','max']){
 await slider.evaluate((el,edge)=>{el.value=el[edge];el.dispatchEvent(new Event('input'));},edge);
 assert.ok(!/NaN|Infinity/.test(await output.innerText()));
 assert.ok(await page.locator('svg polyline').count());
 }}
 await page.locator('#reset').click();assert.equal(await output.innerText(),initial);
 assert.deepEqual(errors,[]);
 console.log(engine.name(),name,'PASS');
 }
 } finally {await browser.close();}
}
