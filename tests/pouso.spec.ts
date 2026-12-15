import {test,expect} from '@playwright/test';

test('the landing responds to motion preferences and ends on the unchanged emblem',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.goto('/#contato');
 const mark=page.locator('.pouso img');
 await expect(mark).toHaveAttribute('src','/brand/inscricao/grifo.webp');
 await expect(mark).toHaveCSS('opacity','1');
 await page.emulateMedia({reducedMotion:'no-preference'});
 await page.locator('.pouso').scrollIntoViewIfNeeded();
 await expect(mark).toHaveCSS('opacity','0');
 await expect(mark).toHaveCSS('opacity','1',{timeout:12000});
 await expect(page.locator('#contato .contact-whatsapp')).toHaveAttribute('href',/^https:\/\/wa.me\//);
});

test('the six printed examples and eight book spreads use decodable artwork',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.goto('/#servicos');
 const images=page.locator('#servicos .service-example-art img,#identidades .livro-aberto img');
 await expect(page.locator('#servicos .service-example-art .peca-central')).toHaveCount(6);
 await expect(page.locator('#identidades .livro-aberto')).toHaveCount(8);
 await expect(images).toHaveCount(28);
 await images.evaluateAll(es=>Promise.all(es.map(async el=>{
  const img=el as HTMLImageElement;
  img.loading='eager';
  await img.decode();
 })));
 await expect(page.locator('#servicos .service-standby')).toBeHidden();
});

test('Bestiário softens the cropped plates and stays inside the mobile menu',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.goto('/#glifo');
 for(const selector of ['.impressao-garra','.footer-cut','.tira-figura img','#identidades .document-card-glifo .frente-livro img']){
  await expect(page.locator(selector)).toHaveCSS('mask-image',/gradient/);
 }
 expect(await page.locator('#glifo').evaluate(e=>getComputedStyle(e,'::before').maskImage)).toContain('gradient');
 await page.setViewportSize({width:390,height:844});
 await page.locator('.menu-toggle').click();
 const menu=page.locator('#mobile-menu');
 await expect(menu).toBeVisible();
 expect(await menu.evaluate(e=>e.scrollWidth<=e.clientWidth+1)).toBe(true);
});

test('the landing uses the original engraved plates',async({page})=>{
 const loaded=new Set<string>();
 page.on('response',r=>{if(r.ok())loaded.add(new URL(r.url()).pathname)});
 await page.goto('/#contato');
 await page.locator('.pouso').scrollIntoViewIfNeeded();
 for(const plate of ['perfil-do-vigia','garra-suspensa-800','junta-da-asa']){
  await expect.poll(()=>loaded.has('/brand/oficio/'+plate+'.webp')).toBe(true);
 }
});
