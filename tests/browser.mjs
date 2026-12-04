import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
const browser=await chromium.launch({headless:true});
await fs.mkdir('proof',{recursive:true});
try {
for (const [width,height] of [[320,780],[390,844],[640,800],[768,1024],[1024,768],[1440,900],[844,390]]) {
 const page=await browser.newPage({viewport:{width,height},reducedMotion:'reduce'});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://127.0.0.1:8000/',{waitUntil:'domcontentloaded'});
 await page.locator('#profile-heading').waitFor();
 await page.locator('#hero-heading').waitFor();
 assert.equal(await page.locator('#feedback article').count(),3);
 assert(await page.locator('#feedback').getByText('not statements from real collaborators or clients.',{exact:false}).isVisible());
 assert.equal(await page.locator('.profile-portrait img').count(),1);
 await page.evaluate(()=>document.fonts.ready);
 for(const [state,title] of [['hold','One observation is missing.'],['reject','A constraint is breached.'],['act','Required checks agree.']]){
  await page.locator('[data-verdict="'+state+'"]').click();
  assert.equal(await page.locator('#decision-title').textContent(),title);
  assert.equal(await page.locator('[data-verdict="'+state+'"]').getAttribute('aria-pressed'),'true');
 }
 if(width<=900){await page.locator('#menu-toggle').click();assert.equal(await page.locator('#menu-toggle').getAttribute('aria-expanded'),'true');await page.keyboard.press('Escape');assert.equal(await page.locator('#menu-toggle').getAttribute('aria-expanded'),'false');}
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true,'page overflow '+width);
 assert.deepEqual(errors,[],'JS errors '+width);
 await page.screenshot({path:'proof/full-'+width+'x'+height+'.png',fullPage:true});
 if(width===320||width===390){for(const id of ['profile','hero','problem','solution','pipeline','payload','feedback','contact'])await page.locator('#'+id).screenshot({path:'proof/'+id+'-'+width+'.png'});}
 await page.close();
}
const nojs=await browser.newPage({javaScriptEnabled:false,viewport:{width:390,height:844}});
await nojs.goto('http://127.0.0.1:8000/');
assert(await nojs.locator('#hero-heading').isVisible());
assert(await nojs.locator('#site-nav a').first().isVisible());
await nojs.close();
}finally{await browser.close();}
