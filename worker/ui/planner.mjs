import { domain } from '../atelier-domain.mjs';
import { receivable } from '../pricing.mjs';
const types = { tasks: 'Tarefas', projects: 'Projetos', leads: 'Contatos', orders: 'Pedidos 3D' };
const closed = new Set(['Concluída', 'Concluído', 'Arquivado', 'Cancelado', 'Contratado', 'Encerrado']);
const dayKey = (d) => d.toLocaleDateString('sv-SE');
const dateOf = (iso) => new Date(iso + 'T12:00:00');
const pretty = (iso, opts = { day: 'numeric', month: 'long' }) =>
  dateOf(iso).toLocaleDateString('pt-BR', opts);
function move(iso, days) {
  const d = dateOf(iso);
  d.setDate(d.getDate() + days);
  return dayKey(d);
}
const weekdays = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];
const currency = (n) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const key = (o) => o.due || '9999';
const active = (o) => !closed.has(o.stage || o.status);

export function createPlanner({ el, append, btn, api, today, edit, projectWorkspace, navigate, glyph }) {
  let selected = today(),
    kind = '',
    mode = 'date',
    compactMode = 'next';
  function route(label, section, find = '', cls = '') {
    const a = el('a', label, cls);
    const url = new URL('/admin/atelier/', location.href);
    url.searchParams.set('view', section);
    if (find) url.searchParams.set('find', find);
    a.href = url.href;
    return a;
  }
  function planner(state, compact = false) {
    const panel = el('section', undefined, compact ? 'planner week' : 'planner month');
    const calendar = el('div', undefined, 'planner-dates');
    const feed = el('div', undefined, 'planner-list');
    const production = el('section', undefined, 'production-card');
    const notice = el('small', 'Consultando pedidos…', 'sync-hint');
    const action = btn('Agendar tarefa', () => edit('tasks', undefined, { due: selected }), 'primary');
    const shell = el('div', undefined, compact ? 'schedule-preview' : 'schedule-full');
    const choose = btn(
      'Abrir agenda',
      () => {
        kind = '';
        mode = compactMode === 'late' ? 'late' : 'date';
        if (compactMode !== 'date') selected = today();
        navigate('agenda');
      },
      'agenda-link',
    );
    const caption = el('h2'),
      tools = el('div', undefined, 'planner-controls');
    let atelier;
    const jump = (delta) => {
      const d = dateOf(selected);
      d.setDate(1);
      d.setMonth(d.getMonth() + delta);
      selected = dayKey(d);
      mode = 'date';
      draw();
    };
    if (compact) {
      append(tools, caption, choose);
      append(panel, tools, calendar, feed, notice);
      append(shell, panel, production);
    } else {
      const previous = btn('‹', () => jump(-1)),
        next = btn('›', () => jump(1));
      previous.setAttribute('aria-label', 'Mês anterior');
      next.setAttribute('aria-label', 'Próximo mês');
      append(
        tools,
        caption,
        append(
          el('div'),
          previous,
          btn('Hoje', () => {
            selected = today();
            mode = 'date';
            draw();
          }),
          next,
        ),
      );
      const categories = el('div', undefined, 'planner-kinds');
      for (const [id, title] of Object.entries({ '': 'Tudo', ...types })) {
        const b = btn(title, () => {
          kind = id;
          draw();
        });
        b.dataset.kind = id;
        categories.append(b);
      }
      append(panel, tools, categories, calendar, notice);
      append(shell, panel, append(el('section', undefined, 'agenda-detail'), feed, action));
    }
    function showRow({ type, o }) {
      const dest =
        type === 'orders'
          ? route('', 'orders', o.id)
          : btn('', () => (type === 'projects' ? projectWorkspace(o.id) : edit(type, o.id)));
      dest.className = 'agenda-row';
      dest.dataset.kind = type;
      const sub = [
        { orders: 'Pedido 3D', tasks: 'Tarefa', leads: 'Contato', projects: 'Projeto' }[type],
        o.client || o.stage || o.status,
        o.priority === 'Alta' ? 'Alta prioridade' : '',
      ].filter(Boolean);
      const date = el(
        'time',
        o.due
          ? o.due === today()
            ? 'Hoje'
            : pretty(o.due, { day: '2-digit', month: '2-digit' })
          : 'Sem data',
      );
      if (o.due && o.due < today()) date.className = 'late';
      return append(
        dest,
        date,
        append(el('span'), el('strong', o.name), el('small', sub.join(' · '))),
        glyph('arrow'),
      );
    }
    function draw(focusDay = false) {
      const all = Object.keys(types)
        .flatMap((type) =>
          (type === 'orders' ? atelier?.orders || [] : state[type]).filter(active).map((o) => ({ type, o })),
        )
        .filter((e) => compact || !kind || kind === e.type)
        .sort(
          (a, b) =>
            key(a.o).localeCompare(key(b.o)) ||
            Number(b.o.priority === 'Alta') - Number(a.o.priority === 'Alta'),
        );
      const scheduled = all.filter((e) => e.o.due);
      const late = scheduled.filter((e) => e.o.due < today());
      const undated = all.filter((e) => !e.o.due);
      shell
        .querySelectorAll('.planner-kinds button')
        .forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.kind === kind)));
      calendar.replaceChildren();
      const start = compact ? today() : selected.slice(0, 7) + '-01';
      const first = dateOf(start);
      const offset = compact ? 0 : (first.getDay() + 6) % 7;
      caption.textContent = compact
        ? 'Próximos 7 dias'
        : pretty(selected, { month: 'long', year: 'numeric' });
      if (!compact) {
        for (const w of weekdays) calendar.append(el('small', w));
        for (let i = 0; i < offset; i++) calendar.append(el('span'));
      }
      const end = compact ? 7 : new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
      for (let i = 0; i < end; i++) {
        const iso = move(start, i),
          entries = scheduled.filter((e) => e.o.due === iso);
        const day = btn(
          '',
          () => {
            selected = iso;
            mode = 'date';
            compactMode = 'date';
            draw(true);
          },
          'planner-day',
        );
        day.setAttribute('aria-label', pretty(iso) + ' · ' + entries.length + ' compromissos');
        day.setAttribute(
          'aria-pressed',
          String(iso === selected && (compact ? compactMode : mode) === 'date'),
        );
        if (iso === today()) day.setAttribute('aria-current', 'date');
        if (compact) day.append(el('small', weekdays[(dateOf(iso).getDay() + 6) % 7]));
        day.append(el('strong', String(dateOf(iso).getDate())));
        const dots = el('span', undefined, 'planner-dots');
        for (const type of new Set(entries.map((e) => e.type))) {
          const dot = el('i');
          dot.dataset.kind = type;
          dots.append(dot);
        }
        day.append(dots);
        if (!compact && entries.length)
          day.append(el('small', entries.length > 1 ? entries.length + ' itens' : entries[0].o.name));
        calendar.append(day);
      }
      if (focusDay) calendar.querySelector('[aria-pressed=true]')?.focus({ preventScroll: true });
      const tabs = el('div', undefined, 'agenda-tabs');
      const current = compact ? compactMode : mode;
      const menu = compact
        ? [
            ['next', 'Prazos'],
            ['late', 'Atrasados · ' + late.length],
          ]
        : [
            ['date', pretty(selected, { day: '2-digit', month: 'short' })],
            ['late', 'Atrasados · ' + late.length],
            ['undated', 'Sem data · ' + undated.length],
          ];
      if (compact && current === 'date')
        menu.unshift(['date', pretty(selected, { day: '2-digit', month: 'short' })]);
      for (const [id, title] of menu) {
        const tab = btn(title, () => {
          if (compact) compactMode = id;
          else mode = id;
          draw();
        });
        tab.setAttribute('aria-pressed', String(current === id));
        tabs.append(tab);
      }
      const entries =
        current === 'late'
          ? late
          : current === 'undated'
            ? undated
            : current === 'date'
              ? scheduled.filter((e) => e.o.due === selected)
              : scheduled.filter((e) => e.o.due >= today() && e.o.due <= move(today(), 6));
      feed.replaceChildren(tabs);
      if (!entries.length) {
        const msg =
          current === 'late'
            ? 'Tudo em dia.'
            : current === 'undated'
              ? 'Todos os registros têm data.'
              : current === 'date'
                ? 'Dia livre.'
                : 'Semana sem prazos.';
        feed.append(
          append(
            el('div', undefined, 'agenda-empty'),
            el('strong', msg),
            compact
              ? btn('Agendar tarefa', () =>
                  edit('tasks', undefined, { due: current === 'date' ? selected : today() }),
                )
              : el('small', 'Escolha outra data ou registre uma tarefa.'),
          ),
        );
      }
      (compact ? entries.slice(0, 4) : entries).forEach((e) => feed.append(showRow(e)));
      action.textContent = 'Agendar tarefa · ' + pretty(selected, { day: '2-digit', month: '2-digit' });
    }
    function drawAtelier() {
      const activeOrders = atelier.orders.filter(active);
      const queue = activeOrders.filter((o) => o.status !== 'Orçamento');
      const low = atelier.spools.filter(
        (s) => (s.remaining - domain.reserved(atelier, s.id)) / s.weight <= 0.15,
      );
      const pending = atelier.orders.filter((o) => o.debited && receivable(atelier, o).paid == null);
      const balance = atelier.orders.reduce((v, o) => v + (receivable(atelier, o).balance || 0), 0);
      const title = append(
        route('', 'overview', '', 'production-cover'),
        el('small', 'Glifo Atelier'),
        el('h2', 'Impressão 3D'),
        glyph('arrow'),
      );
      const lines = el('div', undefined, 'production-readings');
      for (const [label, value, target, find] of [
        ['Orçamentos', activeOrders.length - queue.length, 'orders', 'Orçamento'],
        ['Em produção', queue.length, 'orders', 'Em produção'],
        [
          atelier.spools.length ? 'Até 15% livres' : 'Filamentos',
          atelier.spools.length ? low.length : 'Cadastrar',
          'stock',
          low.length ? 'Estoque baixo' : '',
        ],
        [
          pending.length ? 'Pagamentos a conferir' : 'A receber',
          pending.length || currency(balance),
          'costs',
          '',
        ],
      ])
        lines.append(append(route('', target, find), el('span', label), el('strong', String(value))));
      production.replaceChildren(
        title,
        lines,
        append(route('Calcular orçamento', 'quote', '', 'primary button'), glyph('arrow')),
      );
    }
    function load() {
      api('atelier')
        .then((d) => {
          if (!shell.isConnected) return;
          atelier = d.state;
          notice.hidden = true;
          if (compact) drawAtelier();
          const focused = calendar.contains(document.activeElement);
          draw(focused);
        })
        .catch(() => {
          notice.hidden = false;
          notice.replaceChildren(el('span', 'Pedidos 3D indisponíveis. '), btn('Tentar novamente', load));
          production.replaceChildren(route('Abrir Atelier', 'overview', '', 'button'));
        });
    }
    draw();
    load();
    return shell;
  }
  return planner;
}
