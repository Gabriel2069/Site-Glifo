export function productionDesk({ node, add, info, button, go, render, get, fmt, money, domain, metric }) {
  let byDate = false,
    shortest = false;
  const today = () => new Date().toLocaleDateString('sv-SE', { timeZone: 'America/Sao_Paulo' });
  const open = (o) => !['Cancelado', 'Concluído'].includes(o.status);
  const late = (o) => open(o) && o.due && o.due < today();
  const free = (s) => s.remaining - domain.reserved(get(), s.id);
  const low = (s) => free(s) <= 0.15 * s.weight;
  function choices(options) {
    const bar = node('div', null, 'work-choices');
    for (const [label, on, action] of options) {
      const b = button(label, action);
      b.setAttribute('aria-pressed', String(!!on));
      bar.append(b);
    }
    return bar;
  }
  function signals() {
    const { spools, orders } = get();
    const row = node('div', null, 'work-signals');
    const queued = orders.filter((o) => o.status === 'Fila');
    for (const [label, total, caption, action] of [
      [
        'Pedidos atrasados',
        orders.filter(late).length,
        'Ver por entrega',
        () => {
          byDate = true;
          go('orders', 'Atrasados');
        },
      ],
      [
        'Tempo em fila',
        fmt(queued.reduce((n, o) => n + o.hours, 0)) + ' h',
        queued.length + ' na fila · estimativa',
        () => {
          byDate = true;
          go('orders', 'Fila');
        },
      ],
      ['Estoque baixo', spools.filter(low).length, 'Até 15% livre', () => go('stock', 'Estoque baixo')],
    ])
      row.append(
        add(button('', action), node('small', label), node('strong', String(total)), node('span', caption + ' ↗')),
      );
    return row;
  }
  function inventory(root, rows, q) {
    const value = rows.reduce((a, s) => a + (s.price * s.remaining) / s.weight, 0);
    const reserved = rows.reduce((a, s) => a + domain.reserved(get(), s.id), 0);
    const remaining = rows.reduce((a, s) => a + free(s), 0);
    root.append(
      choices([
        ['Todas as bobinas', !q, () => go('stock')],
        ['Estoque baixo', q === 'Estoque baixo', () => go('stock', 'Estoque baixo')],
        [
          'Menor saldo livre',
          shortest,
          () => {
            shortest = !shortest;
            render();
          },
        ],
      ]),
      add(
        node('section', null, 'metrics'),
        metric('Material disponível', fmt(remaining) + ' g', rows.length + ' bobinas na seleção'),
        metric('Reservado', fmt(reserved) + ' g', 'Separado para produção'),
        metric('Valor em estoque', money(value), 'Saldo físico ao custo de compra'),
      ),
    );
    return shortest ? [...rows].sort((a, b) => free(a) - free(b)) : rows;
  }
  function production(root, rows, q) {
    root.append(
      choices([
        [
          'Por etapa',
          !byDate,
          () => {
            byDate = false;
            render();
          },
        ],
        [
          'Por entrega',
          byDate,
          () => {
            byDate = true;
            render();
          },
        ],
        ['Todos os pedidos', !q, () => go('orders')],
        ['Em produção', q === 'Em produção', () => go('orders', 'Em produção')],
        ['Atrasados', q === 'Atrasados', () => go('orders', 'Atrasados')],
      ]),
    );
    if (!byDate) return null;
    const timeline = node('div', null, 'work-timeline');
    const list = rows.filter(open).sort((a, b) => (a.due || '9999').localeCompare(b.due || '9999'));
    if (!list.length) timeline.append(info('Nenhuma entrega em aberto nesta seleção.'));
    for (const o of list) {
      const date = o.due ? o.due.split('-').reverse().join('/') : 'Sem prazo';
      const item = add(
        node('div', null, 'work-entry'),
        add(
          node('div'),
          node('strong', date),
          node('small', late(o) ? 'Em atraso' : o.due === today() ? 'Hoje' : o.status),
        ),
      );
      if (late(o)) item.classList.add('overdue');
      timeline.append(item);
    }
    root.append(timeline);
    return new Map(list.map((o, i) => [o, timeline.children[i]]));
  }
  return { signals, inventory, production, low, late };
}
