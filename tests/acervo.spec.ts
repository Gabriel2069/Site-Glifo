import { test, expect } from '@playwright/test';

test('impressão 3D tem orçamento, modelos e ampliação', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const service = page.locator('#servicos details').filter({ hasText: 'Impressão 3D' });
  await service.locator('summary').click();
  await expect(service.locator('.service-contact')).toHaveAttribute('href', /impress%C3%A3o%203d/i);
  await service.locator('.service-proof').click();
  await expect(page).toHaveURL(/glifo\/#impressao-3d$/);
  const pieces = page.locator('#impressao-3d button');
  await expect(pieces).toHaveCount(3);
  await pieces.first().click();
  await expect(page.locator('[data-board-full-image]')).toHaveAttribute('src','/acervo/matriz.webp');
});

test('os dois novos cadernos voltam ao trabalho correspondente', async ({ page }) => {
  for (const slug of ['orbit','atrio']) {
    await page.goto('/identidades/'+slug+'/');
    await expect(page.locator('.identity-cover a.quiet-link')).toHaveAttribute('href','/trabalhos/'+slug+'/');
    await expect(page.locator('.identity-material-grid figure')).toHaveCount(slug==='atrio'?4:3);
    await page.locator('.identity-cover a.quiet-link').click();
    await expect(page.locator('.case-entry-document')).toHaveAttribute('href','/identidades/'+slug+'/');
  }
});

test('atalhos, links antigos e registro da participação social', async ({ page }) => {
  await page.goto('/trabalhos/nexos/');
  await expect(page).toHaveURL(/\/trabalhos\/orbit\/$/);
  for (const path of ['/bio/','/redirecionamento/']) {
    await page.goto(path);
    await expect(page.locator('.bio-links a')).toHaveCount(6);
    await expect(page.locator('.bio-links a').last()).toHaveAttribute('href',/^https:\/\/wa.me\/5562983010176\?text=/);
  }
  await page.goto('/');
  await expect(page.locator('#servicos a[href*="acolher"], #servicos img[src*="acolher"]')).toHaveCount(0);
  await page.goto('/trabalhos/acolher-comissao/');
  await expect(page.locator('.case-project-details')).toContainText('voluntária');
  await expect(page.locator('.case-end,.case-related')).toHaveCount(0);
  for (const path of ['/trabalhos/acolher-comissao/', '/identidades/acolher/', '/identidades/comissao/']) {
    await page.goto(path);
    await expect(page.locator('.footer-contact')).toContainText('Participação voluntária');
    await expect(page.locator('.site-footer a[href*="wa.me"]')).toHaveCount(0);
  }
});

test('Orbit exibe sete telas com origem, ampliação e navegação por teclado', async ({page}) => {
  await page.goto('/trabalhos/orbit/');
  const gallery=page.locator('.orbit-apps');
  const tabs=gallery.getByRole('tab');
  await expect(tabs).toHaveCount(7);
  for(const [i,key] of ['orbit','deck','link','dock','click','peak','sleek'].entries()){
    await tabs.nth(i).click();
    const panel=gallery.getByRole('tabpanel');
    await expect(panel).toHaveAttribute('id','tela-'+key);
    await expect(panel.locator('small')).toContainText(i>=3?'Arquivo':i===2?'Prévia local':'Demonstração');
    const src=await panel.locator('img').getAttribute('src');
    await panel.getByRole('button').click();
    await expect(page.locator('[data-board-full-image]')).toHaveAttribute('src',src!);
    await page.keyboard.press('Escape');
  }
  await tabs.last().press('Home');
  await expect(tabs.first()).toBeFocused();
  await tabs.first().press('ArrowLeft');
  await expect(tabs.last()).toHaveAttribute('aria-selected','true');
  await tabs.last().press('ArrowRight');
  await expect(tabs.first()).toBeFocused();
});

test('as capas publicadas são as originais e a tela do Orbit cabe na composição',async({page})=>{
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto('/trabalhos/');
  const plane=page.locator('[data-project-slug=orbit] .orbital-plane').first();
  await plane.scrollIntoViewIfNeeded();
  expect(await plane.evaluate(el=>{
    const frame=el.parentElement!.getBoundingClientRect(), rect=el.getBoundingClientRect();
    return rect.x>=frame.x && rect.y>=frame.y && rect.right<=frame.right && rect.bottom<=frame.bottom;
  })).toBe(true);
  for(const path of ['/','/trabalhos/tdv-editorial/','/identidades/tdv/']){
    await page.goto(path);
    await expect(page.locator(['livros','urdidura','arden','regras'].map(n=>'img[src="/acervo/'+n+'.webp"]').join(','))).toHaveCount(0);
  }
  await page.goto('/trabalhos/tdv-editorial/');
  await expect(page.locator('[data-editorial-sheet] img')).toHaveCount(7);
  await expect(page.locator('.case-project-visual img').first()).toHaveAttribute('src','/projects/tdv-cover.webp');
});
