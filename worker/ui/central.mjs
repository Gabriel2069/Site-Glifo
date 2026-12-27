import { domain } from '../atelier-domain.mjs';
import { receivable } from '../pricing.mjs';

export const money = (value) => Number(value || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const finished = ['Concluído', 'Arquivado', 'Concluída', 'Encerrado', 'Contratado', 'Cancelado'];
const active = (r) => !finished.includes(r.stage || r.status);
const cashDue = (r) => r.received !== undefined && r.received !== '' && +r.budget > +r.received;
const pending = (c) => c.items.filter((i) => !['ATENDE', 'NÃO SE APLICA'].includes(i.state)).length;
const normalize = (s) =>
  String(s || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();

export function exportRows(name, rows) {
  const quote = (v) => {
    let s = String(v ?? '');
    if (/^\s*[+=@-]/.test(s)) s = "'" + s;
    return '"' + s.replaceAll('"', '""') + '"';
  };
  const a = document.createElement('a');
  a.href = URL.createObjectURL(
    new Blob(['\ufeff' + rows.map((r) => r.map(quote).join(';')).join('\r\n')], {
      type: 'text/csv;charset=utf-8',
    }),
  );
  a.download = name + '.csv';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

export function central({
  view,
  el,
  append,
  btn,
  glyph,
  get,
  save,
  today,
  edit,
  api,
  head,
  projectWorkspace,
  navigate,
  notice,
  shortDate,
  responseViewer,
  checklistEditor,
  modal,
  body,
  dialog,
  render,
  uid,
  openForms,
}) {
  const muted = (s) => el('small', s, 'muted');
  const href = (text, target, cls = 'button') => {
    const a = el('a', text, cls);
    a.href = target;
    return a;
  };
  const workshop = (area, find = '') =>
    '/admin/atelier/?view=' + area + (find ? '&find=' + encodeURIComponent(find) : '');
  const stamp = () => new Date().toISOString();
  let focusCategory = '';
  const key = 'glifo.ui.v2';
  let prefs = {};
  try {
    prefs = JSON.parse(localStorage.getItem(key) || '{}') || {};
  } catch {}
  function update() {
    document.body.classList.toggle('dense', !!prefs.dense);
    document.body.classList.toggle('quiet', !!prefs.quiet);
  }
  function persist() {
    update();
    try {
      localStorage.setItem(key, JSON.stringify(prefs));
    } catch {
      notice('Preferência mantida apenas nesta aba.');
    }
  }
  update();
  const pinned = (type, id) => prefs.stars?.includes(type + '/' + id);
  function pin(type, r, after) {
    const b = btn(
      '',
      () => {
        const set = new Set(prefs.stars || []),
          k = type + '/' + r.id;
        if (set.has(k)) set.delete(k);
        else set.add(k);
        prefs.stars = [...set];
        persist();
        sync();
        after?.();
      },
      'pin-star',
    );
    function sync() {
      const yes = !!pinned(type, r.id);
      b.textContent = yes ? '★' : '☆';
      b.setAttribute('aria-pressed', String(yes));
      b.title = (yes ? 'Desafixar ' : 'Fixar ') + (r.name || r.title);
      b.setAttribute('aria-label', b.title);
    }
    sync();
    return b;
  }
  function preferences() {
    const box = el('section', undefined, 'desk-options');
    box.append(el('h2', 'Neste dispositivo'));
    for (const [k, title] of [
      ['dense', 'Visualização compacta'],
      ['quiet', 'Reduzir movimento'],
    ]) {
      const i = el('input');
      i.type = 'checkbox';
      i.checked = !!prefs[k];
      i.onchange = () => {
        prefs[k] = i.checked;
        persist();
        window.dispatchEvent(new Event('resize'));
      };
      box.append(append(el('label'), i, el('span', title)));
    }
    box.append(
      muted('Fixados e preferências ficam neste navegador. Os dados do estúdio continuam na área privada.'),
    );
    return box;
  }
  function chooseNew() {
    modal('Criar no estúdio');
    const list = el('div', undefined, 'new-grid');
    for (const [label, key, copy] of [
      ['Projeto', 'projects', 'Cliente, escopo e valor'],
      ['Tarefa', 'tasks', 'Data e prioridade'],
      ['Contato', 'leads', 'Interesse e retorno'],
      ['Nota', 'notes', 'Decisão ou referência'],
      ['Link', 'bookmarks', 'Arquivo ou endereço'],
    ]) {
      list.append(
        append(
          btn('', () => edit(key)),
          el('strong', label),
          muted(copy),
          glyph('plus'),
        ),
      );
    }
    list.append(
      append(
        href('', workshop('quote')),
        el('strong', 'Orçamento 3D'),
        muted('Custos e proposta'),
        glyph('arrow'),
      ),
    );
    body.append(list);
  }
  function taskSet(project) {
    modal('Planejar etapas');
    const form = el('form'),
      lines = el('textarea'),
      start = el('input'),
      gap = el('input'),
      summary = el('p', '', 'muted');
    lines.rows = 7;
    lines.required = true;
    lines.maxLength = 6000;
    start.type = 'date';
    gap.type = 'number';
    gap.value = 1;
    gap.min = 0;
    gap.max = 365;
    gap.required = true;
    const existing = new Set(
      get()
        .tasks.filter((t) => t.projectId === project.id)
        .map((t) => normalize(t.name)),
    );
    function plan() {
      const used = new Set(existing),
        rows = [];
      for (const text of lines.value.split('\n')) {
        const name = text.trim();
        if (!name || used.has(normalize(name))) continue;
        used.add(normalize(name));
        let due = '';
        if (start.value) {
          const d = new Date(start.value + 'T12:00:00');
          d.setDate(d.getDate() + rows.length * +gap.value);
          if (!Number.isNaN(+d)) due = d.toLocaleDateString('sv-SE');
        }
        rows.push({ name, due });
      }
      return rows;
    }
    const preview = () => {
      const rows = plan();
      summary.textContent =
        rows.length +
        ' novas tarefas · ' +
        (rows.at(-1)?.due ? 'Última em ' + shortDate(rows.at(-1).due) : 'Sem datas') +
        '. Nomes já usados neste projeto são ignorados.';
    };
    const presets = el('div', undefined, 'actions');
    const pendingItems = get()
      .checklists.filter((c) => c.projectId === project.id)
      .flatMap((c) => c.items.filter((i) => !['ATENDE', 'NÃO SE APLICA'].includes(i.state)).map((i) => i.title));
    for (const [label, steps] of [
      ...(pendingItems.length ? [['Pendências dos checklists', pendingItems]] : []),
      [
        'Identidade',
        [
          'Recolher briefing e referências',
          'Apresentar direções visuais',
          'Revisar a assinatura',
          'Validar aplicações',
          'Preparar arquivos finais',
        ],
      ],
      [
        'Site',
        [
          'Definir páginas e conteúdo',
          'Aprovar a direção visual',
          'Implementar páginas',
          'Testar navegação e celular',
          'Validar publicação',
        ],
      ],
      [
        'Impressão 3D',
        [
          'Conferir dimensões e arquivo',
          'Fatiar e calcular consumo',
          'Aprovar orçamento',
          'Conferir acabamento',
          'Combinar entrega',
        ],
      ],
    ])
      presets.append(
        btn(label, () => {
          lines.value = [...new Set([...lines.value.split('\n'), ...steps].filter(Boolean))].join('\n');
          lines.dispatchEvent(new Event('input', { bubbles: true }));
        }),
      );
    const submit = el('button', 'Criar tarefas', 'primary');
    submit.type = 'submit';
    append(
      form,
      el('p', project.name, 'eyebrow'),
      presets,
      append(el('label', 'Uma tarefa por linha'), lines),
      append(
        el('div', undefined, 'form-grid'),
        append(el('label', 'Primeira data'), start),
        append(el('label', 'Intervalo em dias'), gap),
      ),
      summary,
      submit,
    );
    form.oninput = preview;
    preview();
    body.append(form);
    form.onsubmit = (e) => {
      e.preventDefault();
      const rows = plan(),
        state = get();
      if (
        !rows.length ||
        rows.length > 50 ||
        rows.some((t) => t.name.length > 1000) ||
        rows.length + state.tasks.length > 1500
      ) {
        summary.textContent = 'Revise os nomes e o limite de 50 tarefas novas por vez e 1.500 no espaço.';
        return;
      }
      const at = stamp(),
        added = rows.map((r) => ({
          ...r,
          id: uid(),
          createdAt: at,
          updatedAt: at,
          projectId: project.id,
          stage: 'Pendente',
          priority: 'Normal',
          notes: '',
        }));
      state.tasks.unshift(...added);
      dialog.close();
      save();
      render();
      projectWorkspace(project.id);
    };
  }
  function projectDetails(project, tasks, summary) {
    const label = el('strong'), bar = el('progress');
    const updateTrack = () => {
      const done = tasks.filter((t) => !active(t)).length;
      label.textContent = done + ' / ' + tasks.length;
      bar.max = tasks.length || 1;
      bar.value = done;
    };
    updateTrack();
    bar.setAttribute('aria-label', 'Conclusão das tarefas');
    const target = append(
      el('div', undefined, 'project-track'),
      append(el('div'), label, muted('Tarefas concluídas'), bar),
      append(
        el('div'),
        el('strong', project.budget ? money(project.budget) : 'Em aberto'),
        muted('Valor acordado'),
      ),
      append(
        el('div'),
        el(
          'strong',
          project.received !== undefined && project.received !== '' ? money(project.received) : 'A conferir',
        ),
        muted('Recebido'),
      ),
    );
    const links = el('div', undefined, 'project-relations');
    summary.append(
      target,
      append(
        el('div', undefined, 'actions'),
        btn('Planejar etapas', () => taskSet(project)),
        btn('Vincular link', () => edit('bookmarks', undefined, { projectId: project.id })),
        pin('projects', project),
      ),
      links,
    );
    Promise.allSettled([api('atelier'), api('studio')]).then(([a, s]) => {
      if (!links.isConnected) return;
      const orders = a.value?.state.orders.filter((o) => o.projectId === project.id) || [],
        studies = s.value?.studies.filter((r) => r.projectId === project.id) || [];
      for (const r of studies)
        links.append(
          href(r.name + ' · Studio', '/admin/?study=' + encodeURIComponent(r.id) + '#studio', 'resource-link'),
        );
      for (const r of orders)
        links.append(
          href(r.name + ' · ' + r.status + ' · ' + money(r.sale), workshop('orders', r.id), 'resource-link'),
        );
      if (a.status === 'rejected' || s.status === 'rejected')
        links.append(muted('Alguns vínculos estão indisponíveis.'));
    });
    return updateTrack;
  }
  function manageTasks(toolbar) {
    const panel = el('div', undefined, 'batch-tools'),
      all = el('input'),
      count = el('strong'),
      due = el('input');
    all.type = 'checkbox';
    due.type = 'date';
    due.setAttribute('aria-label', 'Nova data do grupo');
    let rows = [],
      enabled = false;
    const selected = new Set(),
      items = new Map();
    const toggle = btn(
      'Selecionar',
      () => {
        enabled = !enabled;
        selected.clear();
        sync();
      },
      'filter-chip',
    );
    const apply = btn('Reagendar', () => {
      if (!due.value) {
        due.focus();
        return;
      }
      change({ due: due.value });
    });
    const complete = btn('Concluir seleção', () => change({ stage: 'Concluída' }));
    const high = btn('Prioridade alta no grupo', () => change({ priority: 'Alta' }));
    panel.append(append(el('label'), all, el('span', 'Todos da lista')), count, due, apply, high, complete);
    function sync() {
      toggle.setAttribute('aria-pressed', String(enabled));
      panel.hidden = !enabled;
      all.checked = !!rows.length && selected.size === rows.length;
      all.indeterminate = !!selected.size && !all.checked;
      count.textContent = selected.size + ' selecionadas';
      complete.disabled = high.disabled = apply.disabled = !selected.size;
      items.forEach((el, r) => {
        el.hidden = !enabled;
        el.checked = selected.has(r);
        el.parentElement.classList.toggle('select-mode', enabled);
        el.parentElement.classList.toggle('chosen', el.checked);
      });
    }
    function change(patch) {
      if (!selected.size) return;
      const at = stamp(),
        records = [...selected].map((t) => ({
          t,
          prev: Object.fromEntries(Object.keys(patch).map((k) => [k, t[k]])),
        }));
      for (const { t } of records) Object.assign(t, patch, { updatedAt: at });
      save();
      render();
      notice('Grupo atualizado · ' + records.length, () => {
        for (const { t, prev } of records)
          if (get().tasks.includes(t) && t.updatedAt === at) Object.assign(t, prev, { updatedAt: stamp() });
        save();
        render();
      });
    }
    all.onchange = () => {
      selected.clear();
      if (all.checked) rows.forEach((r) => selected.add(r));
      sync();
    };
    toolbar.append(toggle);
    toolbar.after(panel);
    return (list, visible, board) => {
      selected.clear();
      items.clear();
      rows = visible;
      toggle.hidden = board || !rows.length;
      if (toggle.hidden) enabled = false;
      if (!board)
        list.querySelectorAll('.task').forEach((row, i) => {
          const r = rows[i],
            box = el('input');
          box.type = 'checkbox';
          box.className = 'batch-pick';
          box.setAttribute('aria-label', 'Selecionar ' + r.name);
          box.onchange = () => {
            if (box.checked) selected.add(r);
            else selected.delete(r);
            sync();
          };
          items.set(r, box);
          row.addEventListener('click', () => {
            if (enabled) box.click();
          });
          row.before(box);
          const wrap = el('div', undefined, 'batch-item');
          box.before(wrap);
          wrap.append(box, row);
        });
      sync();
    };
  }
  function favorites() {
    const state = get(),
      list = el('div', undefined, 'pin-shelf');
    for (const kind of ['projects', 'leads', 'notes', 'bookmarks']) {
      for (const r of state[kind].filter((r) => pinned(kind, r.id))) {
        const b = btn('', () => (kind === 'projects' ? projectWorkspace(r.id) : edit(kind, r.id)));
        list.append(
          append(
            b,
            el('span', '★'),
            el('strong', r.name),
            muted({ projects: 'Projeto', leads: 'Contato', notes: 'Nota', bookmarks: 'Link' }[kind]),
          ),
        );
      }
    }
    if (!list.children.length) return null;
    return list;
  }
  function focus() {
    head(
      'Pendências',
      'O que venceu, o que precisa de resposta e o que ainda falta conferir.',
      btn('Adicionar tarefa', () => edit('tasks'), 'primary'),
    );
    const state = get(),
      controls = el('div', undefined, 'focus-tabs'),
      feed = el('section', undefined, 'focus-stream'),
      query = el('input'),
      note = muted('Consultando o Atelier…');
    query.type = 'search';
    query.placeholder = 'Buscar nas pendências';
    query.setAttribute('aria-label', query.placeholder);
    let scope = focusCategory,
      printing;
    focusCategory = '';
    const categories = {
      '': 'Tudo',
      late: 'Atrasos',
      now: 'Hoje',
      reply: 'Retornos',
      review: 'Conferência',
      billing: 'Cobranças',
      print: 'Produção',
    };
    function draw() {
      const entries = [];
      const register = (group, tag, name, sub, open, due = '') =>
        entries.push({ group, tag, name, sub, open, due });
      for (const [type, noun] of [
        ['tasks', 'Tarefa'],
        ['projects', 'Projeto'],
        ['leads', 'Contato'],
      ]) {
        for (const r of state[type]) {
          const open = () => (type === 'projects' ? projectWorkspace(r.id) : edit(type, r.id));
          if (type === 'projects' && cashDue(r) && r.stage !== 'Arquivado')
            register('billing', 'Saldo', r.name, money(+r.budget - Number(r.received)) + ' a receber', () =>
              edit(type, r.id),
            );
          if (!active(r)) continue;
          if (r.due && r.due <= today())
            register(
              r.due < today() ? 'late' : 'now',
              noun,
              r.name,
              [r.client, r.stage].filter(Boolean).join(' · '),
              open,
              r.due,
            );
          else if (r.stage === 'Aguardando cliente' || r.stage === 'Proposta enviada')
            register('reply', noun, r.name, r.stage, open, r.due);
          else if (r.priority === 'Alta' && !r.due)
            register('review', 'Tarefa', r.name, 'Prioridade alta sem data', open);
        }
      }
      for (const r of state.responses.filter((r) => r.source === 'client' && !r.seenAt))
        register('reply', 'Resposta', r.name, 'Recebida pelo formulário', () => responseViewer(r));
      for (const c of state.checklists)
        if (pending(c))
          register('review', 'Checklist', c.name, pending(c) + ' itens em aberto', () => checklistEditor(c.id));
      if (printing) {
        for (const o of printing.orders) {
          if (active(o))
            register(
              o.due && o.due <= today() ? (o.due < today() ? 'late' : 'now') : 'print',
              'Pedido 3D',
              o.name,
              o.status,
              workshop('orders', o.id),
              o.due,
            );
          else if (o.debited && receivable(printing, o).paid == null)
            register('review', 'Pedido 3D', o.name, 'Conferir recebimento', workshop('costs', o.id));
          else if (o.debited && receivable(printing, o).balance > 0)
            register(
              'billing',
              'Pedido 3D',
              o.name,
              money(receivable(printing, o).balance) + ' a receber',
              workshop('costs', o.id),
            );
        }
        for (const s of printing.spools) {
          const free = s.remaining - domain.reserved(printing, s.id);
          if (free <= s.weight * 0.15)
            register('print', 'Estoque', s.name, Math.round(free) + ' g livres', workshop('stock', s.id));
        }
      }
      const rank = ['late', 'now', 'reply', 'billing', 'review', 'print'];
      entries.sort(
        (a, b) =>
          rank.indexOf(a.group) - rank.indexOf(b.group) || (a.due || '9999').localeCompare(b.due || '9999'),
      );
      const filtered = entries.filter((e) =>
        normalize([e.tag, e.name, e.sub].join(' ')).includes(normalize(query.value)),
      );
      controls.replaceChildren();
      feed.replaceChildren();
      for (const [k, v] of Object.entries(categories)) {
        const b = btn('', () => {
          scope = k;
          draw();
          controls.querySelector('[aria-pressed=true]').focus({ preventScroll: true });
        });
        append(b, el('span', v), el('b', String(filtered.filter((e) => !k || e.group === k).length)));
        b.setAttribute('aria-pressed', String(k === scope));
        controls.append(b);
      }
      for (const x of filtered.filter((e) => !scope || scope === e.group)) {
        const b = typeof x.open === 'string' ? href('', x.open, 'focus-row') : btn('', x.open, 'focus-row');
        b.dataset.group = x.group;
        feed.append(
          append(
            b,
            el('small', x.tag),
            append(el('span'), el('strong', x.name), muted(x.sub)),
            el('time', x.due ? shortDate(x.due) : categories[x.group]),
            glyph('arrow'),
          ),
        );
      }
      if (!feed.children.length)
        feed.append(
          el('p', entries.length ? 'Nenhuma pendência neste filtro.' : 'Está tudo em dia por aqui.', 'empty'),
        );
    }
    view.append(controls, query, note, feed);
    query.oninput = draw;
    draw();
    api('atelier')
      .then((r) => {
        printing = r.state;
        note.hidden = true;
        draw();
      })
      .catch(() => (note.textContent = 'Atelier indisponível. Exibindo registros do estúdio.'));
  }
  function clients() {
    head(
      'Clientes',
      'Projetos, conversas e pedidos agrupados pelo nome informado.',
      btn('Novo contato', () => edit('leads'), 'primary'),
    );
    const state = get(),
      query = el('input'),
      grid = el('section', undefined, 'client-directory'),
      status = muted('Consultando pedidos…');
    query.type = 'search';
    query.placeholder = 'Cliente, projeto ou serviço';
    query.setAttribute('aria-label', query.placeholder);
    const groups = new Map();
    function collect(rows, kind, field) {
      for (const r of rows) {
        const name = r[field]?.trim();
        if (!name) continue;
        const id = name.toLocaleLowerCase('pt-BR');
        if (!groups.has(id)) groups.set(id, { name, projects: [], leads: [], orders: [] });
        groups.get(id)[kind].push(r);
      }
    }
    collect(state.projects, 'projects', 'client');
    collect(state.leads, 'leads', 'name');
    function draw() {
      grid.replaceChildren();
      for (const group of [...groups.values()].sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'))) {
        const { name, projects, leads, orders } = group;
        const all = [...projects, ...leads, ...orders];
        if (
          !normalize([name, ...all.flatMap((x) => [x.name, x.contact, x.service])].join(' ')).includes(
            normalize(query.value),
          )
        )
          continue;
        const card = el('article', undefined, 'client-sheet'),
          links = el('div', undefined, 'client-files');
        const balance = projects
          .filter((p) => p.stage !== 'Arquivado' && cashDue(p))
          .reduce((a, p) => a + (+p.budget - Number(p.received)), 0);
        const initials = name
          .split(/\s+/)
          .slice(0, 2)
          .map((s) => s[0])
          .join('')
          .toUpperCase();
        append(
          card,
          append(
            el('header'),
            el('span', initials),
            append(
              el('div'),
              el('h2', name),
              muted([projects.length + ' proj.', orders.length + ' pedidos 3D'].join(' · ')),
            ),
          ),
        );
        if (balance) card.append(el('p', 'Saldo conferido dos projetos · ' + money(balance)));
        for (const p of projects)
          links.append(
            append(
              btn('', () => projectWorkspace(p.id)),
              el('strong', p.name),
              muted(p.stage),
            ),
          );
        for (const r of leads)
          links.append(
            append(
              btn('', () => edit('leads', r.id)),
              el('strong', r.contact || 'Contato'),
              muted(r.stage),
            ),
          );
        for (const o of orders)
          links.append(
            append(
              href('', workshop('orders', o.id), 'client-order'),
              el('strong', o.name),
              muted('3D · ' + o.status),
            ),
          );
        card.append(
          links,
          append(
            el('footer'),
            btn('Criar projeto', () =>
              edit('projects', undefined, { client: name, service: leads[0]?.service || '' }),
            ),
            btn('Agendar retorno', () =>
              edit('tasks', undefined, {
                name: 'Retornar para ' + name,
                due: today(),
                projectId: projects.length === 1 ? projects[0].id : '',
              }),
            ),
          ),
        );
        grid.append(card);
      }
      if (!grid.children.length)
        grid.append(
          el(
            'p',
            groups.size
              ? 'Nenhum cliente encontrado.'
              : 'Cadastre um contato ou informe o cliente em um projeto para começar.',
            'empty',
          ),
        );
    }
    query.oninput = draw;
    view.append(query, status, grid);
    draw();
    api('atelier')
      .then((d) => {
        collect(d.state.orders, 'orders', 'client');
        status.hidden = true;
        draw();
      })
      .catch(() => (status.textContent = 'Pedidos do Atelier indisponíveis.'));
  }
  function pulse() {
    const state = get(),
      late = [...state.tasks, ...state.projects, ...state.leads].filter(
        (r) => active(r) && r.due && r.due < today(),
      ).length;
    const unread = state.responses.filter((r) => r.source === 'client' && !r.seenAt).length;
    const open = state.projects.filter((p) => p.stage !== 'Arquivado' && cashDue(p));
    const box = el('div', undefined, 'desk-pulse');
    for (const [name, count, target] of [
      [
        'Prazos vencidos',
        late,
        () => {
          focusCategory = 'late';
          navigate('focus');
        },
      ],
      ['Respostas novas', unread, openForms],
      [
        'Saldo dos projetos',
        money(open.reduce((a, p) => a + (+p.budget - Number(p.received)), 0)),
        () => navigate('money'),
      ],
    ]) {
      box.append(append(btn('', target), el('small', name), el('strong', String(count)), glyph('arrow')));
    }
    return box;
  }
  return { focus, clients, pin, pinned, projectDetails, preferences, manageTasks, favorites, pulse, chooseNew };
}
