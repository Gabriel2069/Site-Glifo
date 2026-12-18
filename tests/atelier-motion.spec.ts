import {expect,test} from '@playwright/test';

test('the press advances by itself, continues after a manual selection',async({page})=>{
 await page.emulateMedia({reducedMotion:'no-preference'});
 await page.goto('/');
 const stage=page.locator('.impressao-campo');
 await expect(stage.locator('.fundicao')).toBeVisible();
 await expect(stage).toHaveAttribute('data-prova','matriz',{timeout:15000});
 await expect(stage).toHaveAttribute('data-prova','mesa',{timeout:15000});
 await stage.getByRole('button',{name:'Na gravura'}).click();
 await expect(stage).toHaveAttribute('data-prova','gravura');
 await expect(stage.getByRole('button',{name:/Pausar sequência|Retomar sequência/})).toHaveCount(0);
 await expect(stage).toHaveAttribute('data-prova','simbolo',{timeout:15000});
});

test('reduced motion keeps the first print still and every view accessible',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.goto('/');
 const stage=page.locator('.impressao-campo');
 await expect(stage.locator('[data-impressao-play]')).toBeHidden();
 await expect(stage).toHaveAttribute('data-prova','simbolo');
 await stage.getByRole('button',{name:'Na mesa'}).click();
 await expect(stage).toHaveAttribute('data-prova','mesa');
 await expect(stage.locator('[data-vista=mesa] .tempo-cena')).toHaveCSS('transform','matrix(0, 0, 0, 1, 0, 0)');
});

test('a slow sheet keeps the previous image in place until the swap',async({page})=>{
 let release!:()=>void;
 const hold=new Promise<void>(resolve=>release=resolve);
 await page.route(/\/brand\/oficio\/mesa-(panoramica|do-atelie-800)\.webp$/,async route=>{
  await hold;
  await route.continue();
 });
 try {
  await page.goto('/',{waitUntil:'domcontentloaded'});
  const stage=page.locator('.impressao-campo');
  await stage.getByRole('button',{name:'Na matriz'}).click();
  await expect(stage.getByRole('button',{name:'Na mesa'})).toBeVisible();
  await stage.getByRole('button',{name:'Na mesa'}).click();
  await expect(stage).toHaveAttribute('data-prova','matriz');
  await expect(stage.locator('.matriz-cena')).toBeVisible();
  release();
  await expect(stage).toHaveAttribute('data-prova','mesa');
  await expect(stage.locator('[data-outgoing]')).toHaveCount(0);
 } finally {release()}
});

test('the deck wraps, responds to dragging and keeps its reading in sync',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.goto('/');
 const deck=page.locator('.baralho');
 const active=deck.locator('[aria-pressed=true]');
 await deck.getByRole('button',{name:'Carta anterior'}).click();
 await expect(active).toHaveAccessibleName('Selar');
 await active.press('ArrowRight');
 await expect(active).toHaveAccessibleName('Avistar');
 await expect(deck.locator('article:visible')).toContainText('Por que esse nome?');
 const bounds=await active.boundingBox();
 const x=bounds!.x+bounds!.width/2;
 const y=bounds!.y+bounds!.height/2;
 await page.mouse.move(x,y);
 await page.mouse.down();
 await page.mouse.move(x-75,y,{steps:5});
 await page.mouse.up();
 await expect(active).toHaveAccessibleName('Recolher');
 await expect(deck.locator('article:visible')).toContainText('O que chamou sua atenção?');
});

test('palette focus previews its own identity without changing the destination',async({page})=>{
 await page.goto('/identidades/');
 for(const link of await page.locator('[data-pigment]').all()){
  await link.focus();
  const slug=await link.getAttribute('data-pigment');
  await expect(page.locator('.prova-identidade.chosen')).toHaveAttribute('data-proof',slug!);
  await expect(link).toHaveAttribute('href','/identidades/'+slug+'/');
 }
});
