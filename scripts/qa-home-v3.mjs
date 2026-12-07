import {chromium,expect} from '@playwright/test';
import fs from 'node:fs/promises';
const b=await chromium.launch({channel:'chrome',headless:true});const report=[];const errors=[];
await fs.mkdir('docs/screenshots/home-v3',{recursive:true});
for(const [width,height] of [[1920,1080],[1440,900],[1280,800],[390,844]]){
 const p=await b.newPage({viewport:{width,height}});p.on('pageerror',e=>errors.push(e.message));await p.goto('http://127.0.0.1:4173/');await p.evaluate(async()=>{for(const im of document.images)im.loading='eager';await Promise.all([...document.images].map(im=>im.decode().catch(()=>{})))});
 await expect(p.locator('.home-header .logo img')).toHaveAttribute('src',/logo-dark.svg$/);await expect(p.locator('#tab-printing')).toHaveAttribute('aria-selected','true');await expect(p.locator('.home-process')).toHaveCount(0);await expect(p.locator('.home-product-grid>a')).toHaveCount(6);
 const sections=await p.locator('.home-page>.section').evaluateAll(es=>es.map(e=>({section:e.className,height:Math.round(e.getBoundingClientRect().height),viewportRatio:+(e.getBoundingClientRect().height/innerHeight).toFixed(2)})));
 for(const section of await p.locator('.home-page>.section').all()){await section.scrollIntoViewIfNeeded();await section.locator('img').evaluateAll(async imgs=>{await Promise.all(imgs.map(im=>im.decode()))});}
 await p.evaluate(()=>scrollTo(0,0));await expect(p.locator('.home-header')).not.toHaveClass(/is-solid/);
 const overflow=await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth);if(overflow)throw Error('overflow '+width);
 await p.screenshot({path:`docs/screenshots/home-v3/hero-${width}.png`,animations:'disabled'});await p.screenshot({path:`docs/screenshots/home-v3/home-${width}.png`,fullPage:true,animations:'disabled'});
 await p.locator('.home-products').scrollIntoViewIfNeeded();await expect(p.locator('.home-header .logo img')).toHaveAttribute('src',/logo.webp$/);const header=(await p.locator('.header-inner').boundingBox()).height;const expected=width===1920?90:width===390?60:82.5;if(Math.abs(header-expected)>1)throw Error('header '+width+' '+header);
 await p.screenshot({path:`docs/screenshots/home-v3/scrolled-${width}.png`,animations:'disabled'});
 for(const name of ['Резка материалов','Обработка и сборка','Печать']){await p.getByRole('tab',{name,exact:true}).click();await expect(p.getByRole('tabpanel')).toHaveAttribute('aria-labelledby',name==='Печать'?'tab-printing':name==='Резка материалов'?'tab-cutting':'tab-assembly');}
 await p.getByRole('button',{name:'Следующий проект',exact:true}).click();await expect(p.locator('.project-counter b')).toHaveText('02');await expect(p.getByRole('button',{name:'Предыдущий проект',exact:true})).toBeEnabled();await p.getByRole('button',{name:'Предыдущий проект',exact:true}).click();await expect(p.locator('.project-counter b')).toHaveText('01');
 report.push({width,height,header,sections});await p.close();
}
if(errors.length)throw Error(errors.join('\n'));await fs.writeFile('docs/qa-home-v3.json',JSON.stringify({report,errors},null,2));console.log(JSON.stringify(report));await b.close();
