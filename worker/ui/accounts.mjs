import { exportRows } from './central.mjs';
// Cash records are explicit. An empty paid field must never be read as zero.
export function validPayment(r) {
  if (r.received === undefined || r.received === '') return true;
  const amount = (v) =>
    typeof v === 'string' &&
    v.trim() !== '' &&
    Number.isFinite(+v) &&
    +v >= 0 &&
    +v <= 1e10 &&
    Math.abs(+v * 100 - Math.round(+v * 100)) < 0.001;
  return amount(r.budget) && amount(r.received) && Number(r.received) <= Number(r.budget);
}

const real = (n) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const sum = (rows, f) => rows.reduce((n, r) => n + Math.round(f(r) * 100), 0) / 100;
const known = (r) => r.received != null && r.received !== '' && validPayment(r);
const agreed = (r) => !!r.budget && Number.isFinite(+r.budget) && +r.budget >= 0;
const missing = (r) => !agreed(r) || !known(r);
const open = (r) => known(r) && +r.received < +r.budget;
export function accounts({ view, state, el, append, btn, edit, projectWorkspace, normalize }) {
  const search = el('input');
  search.type = 'search';
  search.placeholder = 'Buscar projeto ou cliente';
  search.setAttribute('aria-label', search.placeholder);
  const filters = el('div', undefined, 'account-filters'),
    totals = el('section', undefined, 'money-panel'),
    list = el('section', undefined, 'account-list');
  let mode = 'all';
  const options = {
    all: 'Projetos',
    open: 'A receber',
    pending: 'A conferir',
    paid: 'Quitados',
    archive: 'Arquivados',
  };
  const buttons = Object.entries(options).map(([id, name]) => {
    const b = btn(
      name,
      () => {
        mode = id;
        draw();
      },
      'filter-chip',
    );
    b.dataset.scope = id;
    return b;
  });
  let filtered = [];
  const csv = btn('Exportar extrato', () =>
    exportRows('Projetos-' + new Date().toLocaleDateString('sv-SE'), [
      ['Projeto', 'Cliente', 'Etapa', 'Acordado (R$)', 'Recebido (R$)', 'Saldo (R$)'],
      ...filtered.map((p) => [
        p.name,
        p.client,
        p.stage,
        p.budget,
        p.received,
        known(p) ? (+p.budget - Number(p.received)).toFixed(2) : '',
      ]),
    ]),
  );
  filters.append(...buttons, search, csv);
  function draw() {
    const rows = state.projects
      .filter(
        (r) =>
          (mode === 'archive') === (r.stage === 'Arquivado') &&
          normalize([r.client, r.name, r.service].join(' ')).includes(normalize(search.value.trim())),
      )
      .filter((r) =>
        mode === 'open'
          ? open(r)
          : mode === 'pending'
            ? missing(r)
            : mode === 'paid'
              ? !missing(r) && !open(r)
              : true,
      );
    buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.scope === mode)));
    filtered = rows;
    csv.disabled = !rows.length;
    const tracked = rows.filter(known);
    const paid = sum(tracked, (r) => +r.received),
      balance = sum(tracked, (r) => +r.budget - Number(r.received));
    const card = (title, value, hint) => append(el('div'), el('small', title), el('strong', value), el('p', hint));
    totals.replaceChildren(
      card(
        'Valor acordado',
        real(sum(rows.filter(agreed), (r) => +r.budget)),
        rows.length === 1 ? '1 registro' : rows.length + ' registros',
      ),
      card('Recebido', real(paid), 'Valores confirmados'),
      card('A receber', real(balance), 'Somente saldos conferidos'),
      card('A conferir', String(rows.filter(missing).length), 'Valor ou recebimento em branco'),
    );
    list.replaceChildren();
    for (const r of rows.sort(
      (a, b) => Number(open(b)) - Number(open(a)) || (a.client || '').localeCompare(b.client || '', 'pt-BR'),
    )) {
      const column = (label, amount) => append(el('div'), el('small', label), el('strong', amount));
      const name = append(
        btn('', () => projectWorkspace(r.id), 'account-name'),
        el('strong', r.name),
        el('small', [r.client, r.stage].filter(Boolean).join(' · ')),
      );
      const progress = el('progress');
      progress.max = Number(r.budget) || 1;
      progress.value = Number(r.received) || 0;
      progress.setAttribute('aria-label', 'Recebido · ' + r.name);
      const record = column('Recebido', known(r) ? real(+r.received) : 'A conferir');
      if (known(r)) record.append(progress);
      list.append(
        append(
          el('article'),
          name,
          column('Acordado', agreed(r) ? real(+r.budget) : 'Sem valor'),
          record,
          column('Saldo', missing(r) ? 'A conferir' : open(r) ? real(+r.budget - Number(r.received)) : 'Quitado'),
          btn('Atualizar', () => edit('projects', r.id)),
        ),
      );
    }
    if (!rows.length)
      list.append(
        el(
          'p',
          state.projects.length
            ? 'Nenhum projeto neste filtro.'
            : 'Registre um projeto com o valor combinado para acompanhar os recebimentos.',
          'muted',
        ),
      );
  }
  search.oninput = draw;
  const workshop = el('a', undefined, 'money-workshop');
  workshop.href = '/admin/atelier/?view=costs';
  append(
    workshop,
    el('strong', 'Contas do Atelier  →'),
    el('small', 'Os pedidos 3D ficam separados para evitar somar duas vezes uma peça incluída no projeto.'),
  );
  view.append(workshop, filters, totals, list);
  draw();
}
