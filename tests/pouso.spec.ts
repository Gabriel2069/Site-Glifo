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

test('the five printed examples and six book spreads use decodable artwork',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.goto('/#servicos');
 const images=page.locator('#servicos .service-example-art img,#identidades .livro-aberto img');
 await expect(images).toHaveCount(27);
 await images.evaluateAll(es=>Promise.all(es.map(async el=>{
  const img=el as HTMLImageElement;
  img.loading='eager';
  await img.decode();
 })));
 await expect(page.locator('#servicos .service-standby')).toBeHidden();
});
