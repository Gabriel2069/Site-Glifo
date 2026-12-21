import { test, expect } from '@playwright/test';

test('impressão 3D prepara o pedido com medidas e quantidade para o WhatsApp', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const service = page.locator('#servicos details').filter({ hasText: 'Impressão 3D' });
  await service.locator('summary').click();
  await expect(service.locator('.service-contact')).toHaveAttribute('href', /impress%C3%A3o%203d/i);
  await service.locator('.service-proof').click();
  await expect(page).toHaveURL(/glifo\/#impressao-3d$/);
  const quote=page.locator('#impressao-3d form');
  await quote.getByLabel('Peça e uso previsto').fill('Suporte de mesa');
  await quote.getByLabel('Medidas aproximadas').fill('8 cm');
  await quote.getByLabel('Quantidade').fill('3');
  await page.evaluate(()=>{ window.open=(url)=>{ document.body.dataset.preview=String(url);return null; }; });
  await quote.getByRole('button').click();
  const preview=new URL((await page.locator('body').getAttribute('data-preview'))!);
  expect(preview.host).toBe('wa.me');
  expect(preview.searchParams.get('text')).toContain('Suporte de mesa');
  expect(preview.searchParams.get('text')).toContain('8 cm');
  expect(preview.searchParams.get('text')).toContain('Quantidade · 3');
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

test('Orbit exibe sete telas e ícones com redução, ampliação e navegação por teclado', async ({page}) => {
  await page.goto('/trabalhos/orbit/');
  const gallery=page.locator('.orbit-apps');
  const tabs=gallery.getByRole('tab');
  await expect(tabs).toHaveCount(7);
  for(const [i,key] of ['orbit','deck','link','dock','click','peak','sleek'].entries()){
    await tabs.nth(i).click();
    const panel=gallery.getByRole('tabpanel');
    await expect(panel).toHaveAttribute('id','tela-'+key);
    await expect(panel.locator('small')).toHaveText(['64 px','32 px','16 px']);
    await expect(panel.locator('.app-icon img')).toHaveAttribute('src','/provas/'+key+'.svg');
    const src=await panel.locator('.app-icon img').getAttribute('src');
    const shot=panel.getByRole('button',{name:/Ampliar a tela/});
    const file='/orbit/'+key+'.webp';
    await expect(shot.locator('img')).toHaveAttribute('src',file);
    await shot.click();
    const full=page.locator('[data-board-full-image]');
    await expect(full).toHaveAttribute('src',file);
    await expect(page.locator('[data-board-image-count]')).toHaveText(`${i+1} / 7`);
    if(i===0){
      await page.keyboard.press('ArrowLeft');
      await expect(full).toHaveAttribute('src','/orbit/sleek.webp');
      await page.keyboard.press('ArrowRight');
      await expect(full).toHaveAttribute('src',file);
    }
    await expect.poll(()=>full.evaluate((img:HTMLImageElement)=>img.complete && img.naturalWidth>=1000)).toBe(true);
    await page.keyboard.press('Escape');
    await expect(shot).toBeFocused();
    await panel.getByRole('button',{name:/Ampliar o ícone/}).click();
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

test('as capas publicadas são as originais e a família Orbit cabe na composição',async({page})=>{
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

test('cada trabalho comercial prepara uma conversa contextual e o voluntariado fica fora', async ({page})=>{
  for(const slug of ['glifo','delfas-corpore','christiano-tadeu','tadeon','tdv-editorial','orbit','atrio','acolher-comissao']){
    await page.goto('/trabalhos/'+slug+'/');
    const contact=page.locator('.project-inquiry a');
    if(slug==='acolher-comissao'){
      await expect(contact).toHaveCount(0);
      continue;
    }
    const url=new URL((await contact.getAttribute('href'))!);
    expect(url.host).toBe('wa.me');
    const title=slug==='glifo'?'Glifo':(await page.locator('h1').innerText()).replace(/\s+/g,' ');
    expect(url.searchParams.get('text')).toContain(title);
    if(slug==='atrio'){
      const button=page.getByRole('button',{name:'Girar o símbolo'});
      await button.click();
      await expect(page.locator('.spread-0 .piece img')).toHaveCSS('rotate','180deg');
      await button.click();
      await expect(button).toHaveAttribute('aria-pressed','false');
    }
  }
});

test('os seis destaques respeitam a área da composição e evitam prévias descartadas',async({page})=>{
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto('/');
  for(const tab of await page.locator('[data-project-tab]').all()){
    await tab.click();
    const art=page.locator('.collection-panel:visible .selected-print');
    const rect=await art.boundingBox();
    expect(rect!.height/rect!.width).toBeLessThan(0.85);
    await expect(art.locator('img').first()).toBeVisible();
  }
  for(const route of ['/','/trabalhos/','/identidades/','/links/','/trabalhos/orbit/','/identidades/orbit/','/trabalhos/delfas-corpore/','/identidades/delfas-corpore/','/trabalhos/glifo/']){
    await page.goto(route);
    const excluded=await page.evaluate(()=>Array.from(document.images).map(i=>i.getAttribute('src')).filter(src=>src&&/provas\/(?:peak-musica|click-gestos|dock-previas|sleek-painel|df-.*|link|deck|orbit-.*)\.webp|acervo\/(?:talho|matriz|placa)\.webp/.test(src)));
    expect(excluded,route).toEqual([]);
  }
});

test('Orbit mantém o link direto do aplicativo e outras duas telas na identidade',async({page})=>{
  await page.goto('/trabalhos/orbit/#tela-click');
  await expect(page.locator('.orbit-apps').getByRole('tabpanel')).toHaveAttribute('id','tela-click');
  await page.goto('/identidades/orbit/');
  for(const name of ['foco','editor']){
    const image=page.locator(`.identity-material img[src="/orbit/${name}.webp"]`);
    await image.scrollIntoViewIfNeeded();
    await expect.poll(()=>image.evaluate((img:HTMLImageElement)=>img.naturalWidth)).toBeGreaterThan(1900);
    await image.click();
    await expect(page.locator('[data-board-full-image]')).toHaveAttribute('src',`/orbit/${name}.webp`);
    await page.keyboard.press('Escape');
  }
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
});

test('as fotos de impressão mostram o acabamento, o encaixe e a montagem',async({page})=>{
  await page.goto('/trabalhos/glifo/#impressao-3d');
  const area=page.locator('#impressao-3d');
  await expect(area.locator('figure')).toHaveCount(3);
  await area.getByRole('button',{name:'Ver de perto'}).click();
  const macro=area.getByRole('button',{name:/Ampliar foto · Detalhe/});
  await macro.click();
  const viewer=page.getByRole('dialog',{name:'Fotos de impressão 3D'});
  for(const file of ['camadas','estojo-aberto','estojo-fechado','figura','fidget']){
    const img=viewer.locator('[data-board-full-image]');
    await expect(img).toHaveAttribute('src','/impressao/'+file+'.webp');
    await expect.poll(()=>img.evaluate((el:HTMLImageElement)=>el.complete && el.naturalHeight)).toBe(2048);
    await page.keyboard.press('ArrowRight');
  }
  await page.keyboard.press('Escape');
  await expect(macro).toBeFocused();
  await area.getByRole('button',{name:'Ver fechado'}).click();
  await expect(area.locator('img[src$="/estojo-fechado.webp"]')).toBeVisible();
  await area.getByRole('button',{name:'Ver aberto'}).click();
  await expect(area.locator('img[src$="/estojo-aberto.webp"]')).toBeVisible();
  await area.getByRole('link',{name:'Pedir orçamento'}).click();
  await expect(area.locator('textarea')).toBeInViewport();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
});
