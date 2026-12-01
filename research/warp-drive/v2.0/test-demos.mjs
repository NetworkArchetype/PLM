import { chromium, firefox, webkit } from 'playwright';
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
const root=resolve('research/warp-drive/v2.0/demos');
const engines={chromium,firefox,webkit};
const selected=process.argv[2] ? [process.argv[2]] : Object.keys(engines);
const R=Math.PI*(1+Math.sqrt(5))/2/Math.E;
function close(a,b,tol=1e-5){assert.ok(Number.isFinite(a)&&Math.abs(a-b)<=tol*Math.max(1e-15,Math.abs(b)),a+' != '+b)}
for(const name of selected){
 assert.ok(engines[name],'Unknown browser '+name);
 const browser=await engines[name].launch();
 try {
 const page=await browser.newPage({viewport:{width:390,height:844}});
 const errors=[],network=[];page.on('pageerror',e=>errors.push(e.message));
 await page.route('http**/*',r=>{network.push(r.request().url());return r.abort()});
 const apps=['equilibrium','quantum','warp','energy','xga'];
 await page.goto(pathToFileURL(resolve(root,'index.html')).href);
 assert.deepEqual(await page.locator('a').evaluateAll(a=>a.map(x=>x.getAttribute('href'))),apps.map(x=>x+'.html'));
 for(const app of apps){
 await page.goto(pathToFileURL(resolve(root,'index.html')).href);
 await page.locator('a[href="'+app+'.html"]').click();
 await page.waitForURL(pathToFileURL(resolve(root,app+'.html')).href);
 const output=page.locator('#out');
 const initial=await output.innerText();assert.ok(initial.length>10);
 const sliders=page.locator('input[type=range]');
 for(let i=0;i<await sliders.count();i++){
 const slider=sliders.nth(i);
 for(const edge of ['min','max']){
 await slider.evaluate((el,edge)=>{el.value=el[edge];el.dispatchEvent(new Event('input'));},edge);
 assert.ok(!/NaN|Infinity/.test(await output.innerText()));
 assert.equal(await page.locator('svg polyline').count(),1);
 }}
 await page.locator('#reset').click();assert.equal(await output.innerText(),initial);
 const set=async(k,v)=>page.locator('label').filter({hasText:new RegExp('^'+k+'$')}).locator('input').evaluate((el,v)=>{el.value=String(v);el.dispatchEvent(new Event('input'));return Number(el.value)},v);
 const val=async label=>Number((await output.innerText()).split('\n').find(x=>x.startsWith(label+' = ')).slice(label.length+3).split(' ')[0]);
 if(app==='equilibrium'){await set('eta',1);close(await val('W'),0);await set('eta',2);close(await val('W'),R)}
 if(app==='quantum'){await set('eta',1);close(await val('P(1)'),0);const eta=await set('eta',1+.5/R);close(await val('P(1)'),Math.sin(Math.PI*R*(eta-1))**2);close(await val('P(0)')+await val('P(1)'),1)}
 if(app==='warp'){await set('eta',2);const u=await val('Required wall energy density');assert.ok(u<0);await set('delta',2);close((await val('Required wall energy density'))/u,.25);await set('kappa',0);close(await val('Required wall energy density'),0)}
 if(app==='energy'){await set('B',10);const U=await val('Stored energy');await set('B',20);close((await val('Stored energy'))/U,4);await set('volume',2);close((await val('Stored energy'))/U,8)}
 if(app==='xga'){await set('target',-.5);await set('cycles',0);close(await val('Residual'),.5);await set('cycles',30);close(await val('Residual'),.5*.75**30)}
 assert.deepEqual(errors,[]);assert.deepEqual(network,[]);
 console.log(name,app,'PASS');
 }
 } finally {await browser.close();}
}
