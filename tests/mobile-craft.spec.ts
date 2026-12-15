import {test,expect} from '@playwright/test';

test('phone shelves reveal the next card, track position, and keep direct document access',async({page})=>{
 await page.setViewportSize({width:390,height:844});await page.emulateMedia({reducedMotion:'reduce'});await page.goto('/');
 for(const id of ['document-shelf']){
  const track=page.locator('#'+id),navigation=page.locator(`[data-shelf-navigation="${id}"]`);
  await expect(navigation).toBeVisible();await expect(navigation.locator('[data-shelf-prev]')).toBeDisabled();
  await navigation.locator('[data-shelf-next]').click();
  await expect(navigation.locator('[data-shelf-count]')).toContainText('02 /');
  await expect(navigation.locator('[data-shelf-prev]')).toBeEnabled();
  expect(await track.evaluate(e=>e.scrollLeft)).toBeGreaterThan(100);
 }
 await page.locator('#document-shelf a').nth(1).click();
 const document=page.locator('[data-identity-document]');await expect(document).toBeVisible();
 await expect(document.locator('iframe')).toHaveAttribute('src',/christiano-tadeu.*documento/);
 await page.getByRole('button',{name:'Fechar documento da marca'}).click();
 await expect(page.locator('#document-shelf a').nth(1)).toBeFocused();
});

test('phone project selection keeps its tab visible and swipes do not follow the cover link',async({page})=>{
 await page.setViewportSize({width:390,height:844});await page.emulateMedia({reducedMotion:'reduce'});await page.goto('/');
 const tabs=page.locator('[data-project-tab]');
 await tabs.last().click();
 expect(await tabs.last().evaluate(el=>{const r=el.getBoundingClientRect(),p=el.parentElement!.getBoundingClientRect();return r.left>=p.left-1&&r.right<=p.right+1;})).toBe(true);
 const panel=page.locator('.collection-panel:not([hidden])>a');await panel.scrollIntoViewIfNeeded();
 const url=page.url();
 await panel.dispatchEvent('pointerdown',{pointerType:'touch',pointerId:7,clientX:300,clientY:400});
 await panel.dispatchEvent('pointerup',{pointerType:'touch',pointerId:7,clientX:120,clientY:405});
 await page.locator('.collection-panel:not([hidden])>a').dispatchEvent('click');
 await expect(tabs.first()).toHaveAttribute('aria-selected','true');expect(page.url()).toBe(url);
});

test('phone layouts fit 320px and short-screen menu actions remain reachable',async({page})=>{
 await page.setViewportSize({width:320,height:568});await page.emulateMedia({reducedMotion:'reduce'});
 for(const route of ['/','/trabalhos/','/identidades/acolher/','/identidades/christiano-tadeu/','/links/']){
  await page.goto(route);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
 }
 await page.goto('/');await page.getByRole('button',{name:'Menu',exact:true}).click();
 const menu=page.getByRole('dialog',{name:'Explorar a Glifo'});const contact=menu.locator('.navigation-contact');await contact.scrollIntoViewIfNeeded();
 await expect(contact).toBeInViewport();await expect(menu.getByRole('button',{name:'Fechar menu'})).toBeInViewport();
 await menu.getByRole('button',{name:'Fechar menu'}).click();await expect(menu).not.toBeVisible();
});

test('desktop retains complete grids and hides phone shelf controls',async({page})=>{
 await page.setViewportSize({width:1440,height:900});await page.goto('/');
 await expect(page.locator('.mobile-shelf-navigation').first()).not.toBeVisible();
 for(const id of ['document-shelf'])expect(await page.locator('#'+id).evaluate(e=>getComputedStyle(e).display)).toBe('grid');
});

test('phone project changes keep the cover, caption and next section in place',async({page})=>{
 await page.setViewportSize({width:393,height:852});
 await page.emulateMedia({reducedMotion:'no-preference'});
 await page.goto('/#trabalhos');
 await page.evaluate(()=>document.fonts.ready);
 const samples=await page.evaluate(()=>{
  const measure=()=>{
   const panel=document.querySelector('.collection-panel:not([hidden])')!;
   const cover=panel.querySelector('.selected-print')!.getBoundingClientRect();
   const previous=panel.querySelector('.anterior')?.getBoundingClientRect();
   return [
    panel.querySelector('.collection-caption')!.getBoundingClientRect().top-cover.bottom,
    (previous?.top??cover.top)-cover.top,
    document.querySelector('#glifo')!.getBoundingClientRect().top-cover.top
   ].map(Math.round);
  };
  const results=[measure()];
  for(const tab of document.querySelectorAll<HTMLButtonElement>('[data-project-tab]')){
   tab.click();results.push(measure());
  }
  return results;
 });
 for(const [gap,offset,height] of samples){
  expect(gap).toBe(0);expect(offset).toBe(0);expect(height).toBe(samples[0][2]);
 }
 await expect(page.locator('.collection-panels .anterior')).toHaveCount(0);
 await expect(page.locator('.collection-panel:visible')).toHaveCount(1);
});

test('phone opening fits short screens and reduced motion follows each chosen print',async({page})=>{
 await page.setViewportSize({width:320,height:568});
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.goto('/');
 await page.evaluate(()=>document.fonts.ready);
 for(const name of await page.locator('#processo .process-step-name').all()){
  const fits=await name.evaluate(el=>{
   const range=document.createRange();range.selectNodeContents(el);
   const label=range.getBoundingClientRect(),button=el.closest('button')!.getBoundingClientRect();
   return label.left>=button.left&&label.right<=button.right;
  });
  expect(fits).toBe(true);
 }
 const headings=['O sentido de um traço.','A força de um sinal.','A forma de uma ideia.','A marca de um gesto.'];
 for(const [i,name] of headings.entries()){
  await page.locator('[data-vista]').nth(i).click();
  await expect(page.locator('#hero-title')).toHaveAccessibleName(name);
  await expect(page.locator('.impressao-rodape a')).toBeInViewport({ratio:1});
 }
});

test('switching mobile services leaves the chosen heading below the fixed header',async({page})=>{
 await page.setViewportSize({width:393,height:852});
 await page.emulateMedia({reducedMotion:'no-preference'});
 await page.goto('/#servicos');
 const summary=page.locator('#servicos summary').nth(1);
 await summary.evaluate(e=>e.scrollIntoView({behavior:'instant',block:'center'}));
 await summary.click();
 await expect(page.locator('#servicos details[open]')).toHaveCount(1);
 await expect(summary).toHaveAttribute('aria-expanded','true');
 await expect.poll(()=>summary.evaluate(e=>{
  const r=e.getBoundingClientRect();
  return r.top>=document.querySelector('.site-header')!.getBoundingClientRect().bottom-1&&r.bottom<innerHeight/2;
 })).toBe(true);
});
