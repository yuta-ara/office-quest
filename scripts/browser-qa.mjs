import { chromium, webkit } from 'playwright';
import { engine as E } from '../src/engine.mjs';
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { resolve, extname, sep } from 'node:path';
import assert from 'node:assert/strict';
const root=resolve(new URL('..',import.meta.url).pathname),mime={'.html':'text/html; charset=utf-8','.mjs':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8'};
const server=createServer(async(req,res)=>{try{const path=resolve(root,'.'+new URL(req.url,'http://localhost').pathname);if(path!==root&&!path.startsWith(root+sep)){res.writeHead(403);return res.end();}const file=path===root?resolve(root,'index.html'):path;res.setHeader('Content-Type',mime[extname(file)]||'application/octet-stream');res.end(await readFile(file));}catch{res.writeHead(404);res.end();}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const url='http://127.0.0.1:'+server.address().port+'/';
const out=resolve(root,'browser-results');await mkdir(out,{recursive:true});
const A=i=>String.fromCharCode(65+i),rows=[],errors=[];
async function run(name,launcher,viewport,levels){
 const browser=await launcher.launch({headless:true});
 const context=await browser.newContext({viewport,hasTouch:true,isMobile:true,reducedMotion:'reduce'});
 const page=await context.newPage();const faults=[];page.on('pageerror',err=>faults.push(String(err)));
 await page.goto(url);await page.locator('#quickPlay').waitFor();await page.waitForFunction(()=>!document.querySelector('#quickPlay').disabled);
 await page.screenshot({path:out+'/'+name+'-home.png'});
 const click=async (selector)=>page.locator(selector).first().tap();
 const tile=async label=>click('#controls button.tile[aria-label^="'+label+'"]');
 for(let m=1;m<=16;m++)for(let l of levels){
  const start=Date.now();try{
   await click('#homeBtn');await page.locator('#modeCards button').nth(m-1).tap();await page.locator('#levelCards button').nth(l-1).tap();await page.locator('#stageCards button').first().tap();
   const [gl,seed]=(await page.locator('#stage').inputValue()).split(':').map(Number),p=E.generate(m,gl,seed),s=E.solve(p,250000),a=s.answer;assert.equal(s.status,'optimal');
   assert.ok(await page.locator('#playScreen').isVisible());assert.equal(await page.locator('#controls .guide-target').count(),1);
   if(m===13||m===16){const drawn=await page.locator('.game-graph [data-edge]').count();assert.equal(drawn,p.d.edges.length);const curves=await page.locator('.game-graph path[data-edge]').count();assert.equal(curves,p.d.edges.filter(([u,v])=>Math.abs(v-u)>1).length);}const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2);assert.equal(overflow,false,'document horizontal overflow');const layout=await page.evaluate(()=>{const sc=document.querySelector('#playScroll').getBoundingClientRect(),dock=document.querySelector('.action-dock').getBoundingClientRect();return {overlap:sc.bottom-dock.top,bottom:dock.bottom,viewport:innerHeight};});assert.ok(layout.overlap<=1,'dock overlaps board');assert.ok(layout.bottom<=layout.viewport+2,'dock below viewport');
   if(l===levels[0]){await page.screenshot({path:out+'/'+name+'-mode-'+m+'.png'});await page.locator('#playScroll').evaluate(el=>{el.style.flex='none';el.style.overflow='visible';el.style.height='auto';document.querySelector('.app').style.height='auto';document.querySelector('main').style.overflow='visible';});await page.screenshot({path:out+'/'+name+'-full-'+m+'.png',fullPage:true});await page.locator('#playScroll').evaluate(el=>{el.style.flex='';el.style.overflow='';el.style.height='';document.querySelector('.app').style.height='';document.querySelector('main').style.overflow='';});}
   if([2,9,10,12].includes(m)){for(let i=0;i<a.length;i++){await click('#controls [data-item="'+i+'"]');let dest=page.locator('#controls [data-destination="'+a[i]+'"]');assert.equal(await dest.getAttribute('aria-disabled'),'false');await dest.tap();}}
   else if(m===3){for(let i=0;i<a.length;i++){await click('#controls [data-employee="'+a[i]+'"]');const slot=page.locator('#controls [data-slot="'+i+'"]');assert.equal(await slot.getAttribute('aria-disabled'),'false');await slot.tap();}}else if(m===8){for(let i=0;i<p.d.n;i++){await click('#controls [data-source="'+i+'"]');for(let j=0;j<p.d.k;j++)for(let q=0;q<a[i*p.d.k+j];q++)await click('#controls [data-ship-dest="'+j+'"]');}}else if(m===16){await page.locator('.board-extra summary').filter({hasText:'流量を個別調整'}).tap();for(let i=0;i<a.length;i++){await page.locator('#controls input.flow-slider').nth(i).evaluate((el,v)=>{el.value=String(v);el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}));},a[i]);}}
   else if(m===4){for(let i of a)await tile('備品 '+A(i)+' ');}
   else if(m===7||m===11){if(m===7){const clue=page.locator('.testimony').first();await clue.tap();assert.equal(await clue.getAttribute('data-mark'),'1');await clue.tap();assert.equal(await clue.getAttribute('data-mark'),'2');}for(let i of a)await tile('社員 '+A(i));}
   else if(m===14){for(let i of a)await tile('案件 '+A(i));}
   else if(m===15){for(let i of a)await page.locator('#controls .board-group').filter({has:page.locator('h3',{hasText:'接続する回線'})}).locator('button').nth(i).click();}
   else if(m===5){for(let i of a)await tile('製品 '+A(i));}
   else if(m===6){for(let i of a)await tile('訪問先 '+A(i));}
   else if(m===1){for(let i of a)await tile(i===-1?'待機':A(i)+'へ');}
   else if(m===13){for(let i of a.slice(1))await tile(A(i)+' ');}
   await click('#submit');await page.locator('#resultOverlay').waitFor({state:'visible'});assert.match(await page.locator('#feedback').textContent(),/^最適解達成！/);assert.ok(await page.locator('#resultRecord').isVisible());assert.equal(await page.locator('#controls .guide-target').count(),0);
   await click('#resultClose');assert.equal(await page.locator('#resultOverlay').isVisible(),false);assert.ok(await page.locator('#missionGoal').textContent());assert.equal(await page.locator('#missionArt svg').count(),1);await click('#submit');await page.locator('#resultOverlay').waitFor({state:'visible'});await click('#retryResult');assert.equal(await page.locator('#resultOverlay').isVisible(),false);assert.ok(await page.locator('#undo').isDisabled());if(m===16){let path=[0];while(path.at(-1)!==p.d.n-1){let next=p.d.edges.find(([u,v])=>u===path.at(-1)&&!path.includes(v));assert.ok(next);path.push(next[1]);await page.locator('.flow-actions button').filter({hasText:A(next[1])+'へ'}).click();}await page.locator('.flow-actions button').filter({hasText:'流す'}).click();assert.ok(!(await page.locator('#undo').isDisabled()));await click('#undo');assert.ok(await page.locator('#undo').isDisabled());}
   rows.push({browser:name,mode:m,rank:l,ms:Date.now()-start});
  }catch(e){errors.push({browser:name,mode:m,rank:l,error:String(e)});await page.screenshot({path:out+'/'+name+'-error-'+m+'-'+l+'.png',fullPage:true}).catch(()=>{});}
 }
 await click('#homeBtn');await page.locator('#modeCards button').nth(3).tap();await click('#modePlay');assert.ok(await page.locator('#playScreen').isVisible());const [testLevel,testSeed]=(await page.locator('#stage').inputValue()).split(':').map(Number),testP=E.generate(4,testLevel,testSeed),testAnswer=E.solve(testP).answer;await click('#submit');assert.equal(await page.locator('#resultOverlay').isVisible(),false);assert.equal(await page.locator('#feedback').getAttribute('class'),'near');await click('#hint');for(const i of testAnswer)await tile('備品 '+A(i)+' ');await click('#submit');assert.match(await page.locator('#resultRecord').textContent(),/ヒント利用/);await click('#resultClose');await click('#homeBtn');await click('#quickPlay');assert.ok(await page.locator('#playScreen').isVisible());await click('#soundBtn');await page.waitForTimeout(500);await click('#soundBtn');await click('#homeBtn');assert.ok(Number(await page.locator('#clearCount').textContent())>0);await page.reload();await page.waitForFunction(()=>!document.querySelector('#quickPlay').disabled);assert.ok(Number(await page.locator('#clearCount').textContent())>0);
 errors.push(...faults.map(error=>({browser:name,error})));await browser.close();
}
try{await run('chromium',chromium,{width:390,height:844},[1,5,10]);await run('webkit',webkit,{width:375,height:812},[1]);await run('narrow',chromium,{width:320,height:568},[1]);}catch(e){errors.push({error:String(e)});}finally{server.close();await writeFile(out+'/report.json',JSON.stringify({passed:rows.length,rows,errors,scope:'Real headless browser layout and click flows, not human play or physical audio listening.'},null,2));}
console.log(JSON.stringify({passed:rows.length,errors},null,2));if(errors.length||rows.length!==80)process.exitCode=1;
