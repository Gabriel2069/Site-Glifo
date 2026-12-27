import assert from 'node:assert/strict';
export async function verifyCentral({ page, context, base }) {
  assert.equal(new URL(base).hostname, '127.0.0.1');
  const go = (view) => page.locator('[data-view=' + view + ']').click();
  const btn = (name) => page.getByRole('button', { name, exact: true });
  const read = async () => (await (await context.request.get(base + '/api/admin/workspace')).json()).state;
  const saved = () => page.locator('#save-status').filter({ hasText: 'Salvo' }).waitFor();
  async function size(name) {
    for (const width of [320, 390, 768, 1440]) {
      await page.setViewportSize({ width, height: 940 });
      assert.ok(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        name + ' em ' + width,
      );
    }
  }
  const name = 'Projeto para conferência';
  const project = (await read()).projects.find((p) => p.name === name);
  await go('projects');
  await btn('Fixar ' + name).click();
  await go('home');
  await page.locator('.pin-shelf button').filter({ hasText: name }).click();
  await page.locator('#editor .project-track').waitFor();
  await size('Ficha');
  await btn('Preparar briefing').click();
  assert.equal(await page.getByLabel('Projeto para novos formulários').inputValue(), project.id);
  await btn('Criar link').first().click();
  assert.equal(await page.locator('#editor [name=projectId]').inputValue(), project.id);
  await page.click('#close-editor');
  await go('home');
  await page.locator('.pin-shelf button').filter({ hasText: name }).click();
  await btn('Planejar etapas').click();
  await btn('Site').click();
  await btn('Site').click();
  await page.getByLabel('Primeira data').fill('2027-01-29');
  await page.getByLabel('Intervalo em dias').fill('2');
  await btn('Criar tarefas').click();
  await saved();
  await page.locator('#editor').getByLabel('Concluir Definir páginas e conteúdo').check();
  await saved();
  assert.equal(await page.locator('#editor .project-track progress').getAttribute('value'), '1');
  await page.click('#close-editor');
  const linked = async () => (await read()).tasks.filter((t) => t.projectId === project.id);
  assert.equal((await linked()).length, 5);
  assert.equal((await linked()).find((t) => t.name === 'Validar publicação').due, '2027-02-06');
  await go('tasks');
  await btn('Selecionar').click();
  await page.getByLabel('Selecionar Validar publicação', { exact: true }).check();
  await size('Seleção de tarefas');
  await page.getByLabel('Nova data do grupo').fill('2027-03-21');
  await btn('Reagendar').click();
  await saved();
  assert.equal((await linked()).filter((t) => t.due === '2027-03-21').length, 1);
  await btn('Desfazer').click();
  await saved();
  assert.equal((await linked()).filter((t) => t.due === '2027-03-21').length, 0);
  const [file] = await Promise.all([page.waitForEvent('download'), btn('Exportar CSV').click()]);
  assert.ok(file.suggestedFilename().endsWith('.csv'));
  await go('focus');
  await page.locator('.focus-stream').getByText(name, { exact: true }).first().waitFor();
  await size('Pendências');
  await go('clients');
  await page.locator('.client-directory').waitFor({ state: 'attached' });
  await size('Clientes');
  await go('settings');
  await page.getByLabel('Visualização compacta').check();
  await page.getByLabel('Reduzir movimento').check();
  await page.goto(base + '/admin/atelier/');
  await page.waitForSelector('body.quiet.dense .work-signals');
  await page.click('[data-tab=stock]');
  await btn('Menor saldo livre').click();
  await page.getByText('Valor em estoque', { exact: true }).waitFor();
  await size('Materiais');
  await page.click('[data-tab=orders]');
  await btn('Por entrega').click();
  await page.locator('.work-entry').filter({ hasText: 'Estojo para duas peças' }).waitFor();
  await size('Prazos da oficina');
  await btn('Por etapa').click();
  assert.equal(await page.locator('.lane-count').count(), 6);
  await page.goto(base + '/admin/');
  await page.waitForSelector('.pin-shelf button');
  console.log('Central, briefing, fixados, etapas, lote, CSV, estoque e entregas verificados.');
}
