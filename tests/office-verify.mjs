import assert from 'node:assert/strict';
export async function verifyOffice({ page, base, context }) {
  assert.equal(new URL(base).hostname, '127.0.0.1');
  const results = new URL('../test-results/admin/', import.meta.url).pathname;
  const get = async () => (await context.request.get(base + '/api/admin/atelier')).json();
  const field = (k) => page.locator('.quotation [name="' + k + '"]');
  const fill = (k, v) => field(k).fill(String(v));
  const button = (name) => page.getByRole('button', { name, exact: true });
  const screen = async (name, width) => {
    await page.setViewportSize({ width, height: 920 });
    await page.screenshot({
      path: results + name + '-' + width + '.png',
      animations: 'disabled',
      fullPage: true,
    });
    assert.ok(
      await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1),
      name + ' at ' + width,
    );
  };
  const today = await page.evaluate(() => new Date().toLocaleDateString('sv-SE'));
  const before = await get();
  await page.goto(base + '/admin/atelier/?view=quote');
  await fill('name', 'Estojo para duas peças');
  await fill('client', 'Teste local');
  await fill('due', today);
  await fill('quantity', 2);
  await fill('hours', 10);
  await fill('mins', 23);
  await fill('power', 300);
  await fill('tariff', 0.95);
  await fill('grams', 100);
  await button('+ Outra bobina').click();
  await field('grams').last().fill('50');
  await page.locator('.quote-option').filter({ hasText: 'Pintura' }).locator('input[type=checkbox]').check();
  await fill('paint', 10);
  await field('channel').selectOption('card');
  await fill('commission', 10);
  await fill('fee', 2);
  assert.match(await page.locator('.quote-price').innerText(), /58,80/);
  for (const width of [320, 390, 768, 1440]) await screen('quote', width);
  assert.equal((await get()).version, before.version);
  await page.evaluate(() => {
    const print = window.print;
    window.print = () => {
      window.proposalText = document.querySelector('.quote-paper').textContent;
      window.print = print;
    };
  });
  await button('Imprimir / Salvar PDF').click();
  const text = await page.evaluate(() => window.proposalText);
  assert.match(text, /Estojo para duas peças/);
  assert.match(text, /58,80/);
  assert.doesNotMatch(text, /margem|custo|comissão|lucro|filamento/i);
  await button('Salvar orçamento').click();
  const card = page.locator('.order').filter({ hasText: 'Estojo para duas peças' });
  await card.waitFor();
  const saved = await get(),
    order = saved.state.orders.find((x) => x.name === 'Estojo para duas peças');
  assert.equal(order.sale, 58.8);
  assert.equal(order.pricing.quantity, 2);
  assert.equal(order.pricing.paint, 10);
  assert.deepEqual(saved.state.spools, before.state.spools);
  await card.getByText('Editar', { exact: true }).click();
  assert.equal(await field('mins').inputValue(), '23');
  assert.equal(await field('paint').inputValue(), '10');
  await page.goto(base + '/admin/#agenda');
  await page.locator('.agenda-row').filter({ hasText: order.name }).waitFor();
  await button('Próximo mês').click();
  await button('Hoje').click();
  await page.locator('.planner-kinds [data-kind=orders]').click();
  for (const width of [320, 390, 768, 1440]) await screen('planner', width);
  await page.locator('.agenda-row').filter({ hasText: order.name }).click();
  await card.getByText('Enviar à fila').click();
  await card.getByText('Iniciar impressão').waitFor();
  await page.locator('[data-tab=costs]').click();
  await button('Conferir').click();
  await page.locator('#form [name=paid]').fill('20');
  await button('Salvar').click();
  await page
    .locator('.cash-line')
    .filter({ hasText: /Falta.*20,00/ })
    .waitFor();
  for (const width of [320, 390, 1440]) await screen('payments', width);
  const final = await get();
  assert.equal(final.state.receipts[0].paid, 20);
  await page.goto(base + '/admin/#projects');
  await button('Ver por etapa').click();
  await page.locator('.stage-paper').first().waitFor();
  await screen('board', 390);
  const step = page.locator('.stage-paper select').first();
  await step.selectOption('Em revisão');
  await button('Desfazer').click();
  await page.locator('#save-status').filter({ hasText: 'Salvo' }).waitFor();
  await page.locator('[data-view=money]').click();
  await button('Novo projeto').click();
  await page.locator('#editor [name=name]').fill('Projeto para conferência');
  await page.locator('#editor [name=budget]').fill('130');
  await page.locator('#editor [name=received]').fill('150');
  await button('Salvar').click();
  await page.locator('#editor .error-text').filter({ hasText: 'valor acordado' }).waitFor();
  await page.locator('#editor [name=received]').fill('55');
  await button('Salvar').click();
  await page.locator('#save-status').filter({ hasText: 'Salvo' }).waitFor();
  await page.reload();
  await page.locator('[data-scope=open]').click();
  await page.locator('.account-list article').filter({ hasText: /75,00/ }).waitFor();
  for (const width of [320, 390, 768, 1440]) await screen('accounts', width);
  await page.setViewportSize({ width: 1440, height: 950 });
  await page.goto(base + '/admin/');
  await page.getByRole('heading', { name: 'Cuidar do que ganha forma.' }).waitFor();
  console.log('Agenda, produção, precificação, reserva, recebimentos e etapas verificados.');
}
