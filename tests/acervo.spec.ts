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
    await expect(page.locator('.identity-material-grid figure')).toHaveCount(3);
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
