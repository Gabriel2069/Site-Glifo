import {expect,test} from '@playwright/test';

test('previews follow the keyboard without taking focus from a destination',async({page})=>{
 await page.goto('/');
 await page.locator('.menu-toggle').click();
 const route=page.locator('[data-vista-menu="3"]');
 await route.focus();
 await expect(route).toBeFocused();
 await expect(page.locator('.menu-vista.atual img')).toHaveAttribute('src','/brand/ensaio/tipos.webp');
 await page.keyboard.press('Escape');
 await expect(page.locator('.menu-toggle')).toBeFocused();
});

test('the author folios turn in both directions and keep one front sheet',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.goto('/#autor');
 const stack=page.locator('.provas-autor');
 const front=stack.locator('.maço [tabindex="0"]');
 await expect(front).toHaveCount(1);
 await front.focus();
 await page.keyboard.press('ArrowLeft');
 await expect(front).toHaveAccessibleName(/Christiano/);
 await expect(front).toBeFocused();
 await stack.getByRole('button',{name:'Próxima página do estúdio'}).click();
 await expect(front).toHaveAccessibleName(/Gabriel/);
});

test('each identity has its own chapter navigation',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.goto('/identidades/acolher/');
 for(const prefix of ['acolher','comissao']){
  const board=page.locator('.identity-'+prefix);
  const link=board.locator('.identity-local-nav a[href="#'+prefix+'-paleta"]');
  await link.click();
  await expect(link).toHaveAttribute('aria-current','location');
  await expect(board.locator('.identity-color').first()).toBeInViewport();
  await expect(link).toBeInViewport();
 }
});

test('the chapter artwork loads for all eight cases',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});
 for(const slug of ['glifo','christiano-tadeu','tdv-editorial','delfas-corpore','acolher-comissao','orbit','atrio','tadeon']){
  await page.goto('/trabalhos/'+slug+'/');
  const plates=page.locator('.estampa img, .spread-art img');
  expect(await plates.count()).toBeGreaterThanOrEqual(slug==='acolher-comissao'?2:3);
  await plates.evaluateAll(images=>Promise.all(images.map(element=>{const image=element as HTMLImageElement;image.loading='eager';return image.decode()})));
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
 }
});
