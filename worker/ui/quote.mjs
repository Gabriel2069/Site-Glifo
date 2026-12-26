import { priceBatch, validPricing } from '../pricing.mjs';

const dateBR = (d) => (d ? new Date(d + 'T12:00:00').toLocaleDateString('pt-BR') : 'A combinar');
export function quotation(
  {
    root,
    state,
    projects,
    initialProject,
    domain,
    node,
    add,
    button,
    field,
    info,
    money,
    fmt,
    save,
    spool,
    mark,
    reset,
  },
  r = {},
) {
  const p = r.pricing || {},
    q = node('form', null, 'quotation'),
    body = node('div', null, 'quote-fields');
  const summary = node('section', null, 'quote-total'),
    tip = node('p', '', 'quote-warning');
  tip.setAttribute('role', 'status');
  const title = node('h1', r.id ? 'Revisar pedido' : 'Calculadora 3D');
  const top = add(
    node('header', null, 'quote-head'),
    add(node('div'), node('small', r.id ? r.status : 'Atelier  /  Orçamentos'), title),
    button('Novo cálculo', reset),
  );
  const section = (n, t, ...items) =>
    add(node('section', null, 'quote-section'), add(node('h2'), node('small', n), node('span', t)), ...items);
  const row = (...a) => add(node('div', null, 'quote-row'), ...a);
  const num = (label, k, v = 0, max = 1e6, integer = false) => {
    const f = field(label, k, 'number', v, { max });
    if (integer) f.lastChild.step = 1;
    f.lastChild.inputMode = integer ? 'numeric' : 'decimal';
    return f;
  };
  const select = (label, k, v, items) => field(label, k, 'select', v, { required: false, items });
  const text = (label, k, value = '', required = false, max = 240) => {
    const f = field(label, k, 'text', value, { required });
    f.lastChild.maxLength = max;
    return f;
  };
  const get = (k) => q.elements.namedItem(k);
  const n = (k) => Number(get(k).value);
  const val = (k) => get(k).value.trim();
  const qty = num('Quantidade', 'quantity', p.quantity ?? 1, 10000, true);
  qty.lastChild.min = 1;
  const projectId = r.projectId || (r.id ? '' : initialProject);
  const project = select('Projeto', 'projectId', projectId, [
    ['', 'Sem vínculo'],
    ...projects.map((x) => [x.id, x.name]),
    ...(projectId && !projects.some((x) => x.id === projectId) ? [[projectId, 'Projeto arquivado']] : []),
  ]);
  const client = text('Cliente', 'client', r.client ?? projects.find((x) => x.id === projectId)?.client);
  let prev = client.lastChild.value;
  project.lastChild.onchange = () => {
    if (!val('client') || val('client') === prev)
      get('client').value = projects.find((x) => x.id === val('projectId'))?.client || '';
    prev = projects.find((x) => x.id === val('projectId'))?.client || '';
  };
  const name = text('Peça ou pedido', 'name', r.name, true);
  name.lastChild.placeholder = 'Nome que vai na proposta';
  const due = field('Prazo', 'due', 'date', r.due || '', { required: false });
  const model = select('Modelo', 'modelId', r.modelId || '', [
    ['', 'Sem vínculo'],
    ...state.models.map((x) => [x.id, x.name]),
  ]);
  const materials = node('div', null, 'quote-materials');
  const lines = [];
  const first = r.materials || (r.spoolId ? domain.materials(r) : []);
  const available = (s) => s.remaining - domain.reserved(state, s.id, r.id);
  const options = state.spools.map((s) => [
    s.id,
    [s.name, s.color, fmt(available(s)) + ' g livres'].filter(Boolean).join(' · '),
  ]);
  const addLine = button('+ Outra bobina', () => {
    insert();
    mark(true);
    update();
  });
  const rate = num('Preço do kg (R$)', 'kilo', 0);
  function insert(line = {}, savedRate) {
    const id = line.spoolId || options.find(([id]) => !lines.some((l) => l.s.value === id))?.[0];
    const s = select('Bobina', 'spool', id, options).lastChild;
    const g = num('Peso (g)', 'grams', line.grams ?? 0, 10000).lastChild;
    const caption = node('small'),
      title = node('span', null, 'spool-title');
    const item = { s, g, id, savedRate, caption };
    lines.push(item);
    const remove = button(
      '×',
      () => {
        wrap.remove();
        lines.splice(lines.indexOf(item), 1);
        mark(true);
        update();
      },
      'remove-line',
    );
    remove.setAttribute('aria-label', 'Retirar bobina');
    const wrap = add(
      node('div', null, 'quote-material'),
      state.spools.length ? add(node('label'), title, s) : rate,
      add(node('label', 'Peso (g)'), g),
      remove,
      caption,
    );
    Object.assign(item, { title, remove });
    materials.append(wrap);
  }
  if (first.length) first.forEach((x, i) => insert(x, p.rates?.[i]));
  else insert();
  const t = Math.round((r.hours || 0) * 60 * 1e6) / 1e6;
  const hours = num('Horas', 'hours', Math.floor(t / 60), 1000, true);
  const mins = num('Minutos', 'mins', +(t % 60).toFixed(6), 59.999999);
  const power = num('Potência (W)', 'power', p.power ?? state.settings.power, 3000);
  const tariff = num('Tarifa (R$/kWh)', 'tariff', p.tariff ?? state.settings.tariff, 100);
  const extras = section('03', 'Custos adicionais');
  const optional = [
    [
      'Desgaste',
      'Valor da máquina dividido pela vida útil, por hora de impressão.',
      num('Máquina (R$)', 'machine', p.machine),
      num('Vida útil (h)', 'life', p.life),
    ],
    [
      'Reserva para falhas',
      'Sobre filamento, energia e desgaste. Na baixa, vale o consumo real.',
      num('Reserva (%)', 'risk', p.risk, 100),
    ],
    ['Consumíveis', 'Ímãs, ferragens, cola e embalagem.', num('Total (R$)', 'supplies', p.supplies)],
    [
      'Mão de obra',
      'Preparação, retirada de suportes, montagem e acabamento.',
      num('Tempo (min)', 'minutes', p.minutes, 60000),
      num('Valor da hora (R$)', 'hourly', p.hourly),
    ],
    ['Pintura', 'Repassada pelo custo, sem acréscimo de lucro.', num('Pintura (R$)', 'paint', p.paint)],
    ['Outros custos', 'Modelagem, serviços ou materiais adicionais.', num('Outros (R$)', 'extra', r.extra)],
  ];
  for (const [label, hint, ...fields] of optional) {
    const flag = node('input');
    flag.type = 'checkbox';
    flag.checked = fields.some((f) => Number(f.lastChild.value) > 0);
    const inputs = row(...fields);
    const toggle = () => {
      inputs.hidden = !flag.checked;
      fields.forEach((f) => (f.lastChild.disabled = !flag.checked));
    };
    flag.onchange = () => {
      toggle();
      update();
    };
    toggle();
    extras.append(
      add(
        node('div', null, 'quote-option'),
        add(node('label'), add(node('span'), node('strong', label), info(hint)), flag),
        inputs,
      ),
    );
  }
  const markup = num('Lucro sobre o custo (%)', 'markup', p.markup ?? 100, 10000);
  const presets = row(
    ...[50, 100, 150].map((x) =>
      button(x + '%', () => {
        get('markup').value = x;
        mark(true);
        update();
      }),
    ),
  );
  const channel = select('Canal de venda', 'channel', p.channel || 'direct', [
    ['direct', 'Direta / Pix'],
    ['card', 'Cartão'],
    ['market', 'Marketplace'],
  ]);
  const fees = row(
    num('Comissão (%)', 'commission', p.commission, 99.99),
    num('Tarifa fixa (R$)', 'fee', p.fee),
  );
  const manual = num('Preço combinado (R$)', 'manual', r.sale || 0);
  manual.lastChild.required = true;
  manual.lastChild.step = '0.01';
  const override = node('input');
  override.type = 'checkbox';
  override.checked = !!r.id;
  const settings = add(
    node('details', null, 'quote-detail'),
    node('summary', 'Modelo e nota interna'),
    row(model, text('Nota interna', 'note', r.note, false, 500)),
  );
  body.append(
    section('01', 'Pedido', row(name, qty), row(client, project, due), settings),
    section(
      '02',
      'Impressão',
      info('Use o peso e o tempo do lote inteiro, incluindo suportes e purga.'),
      materials,
      state.spools.length
        ? addLine
        : button(
            'Cadastrar primeira bobina',
            () =>
              spool((x) => {
                state.spools.push(x);
                options.push([x.id, x.name]);
                const grams = lines[0].g.value;
                materials.replaceChildren();
                lines.length = 0;
                insert({ spoolId: x.id, grams });
                mark(true);
                update();
                body.querySelector('.new-spool').remove();
              }),
            'new-spool',
          ),
      row(hours, mins, tariff, power),
    ),
    extras,
    section(
      '04',
      'Venda',
      row(markup, presets),
      channel,
      fees,
      info('O preço sugerido já compensa as taxas do canal.'),
      add(node('label', null, 'quote-manual'), override, node('span', 'Fixar preço combinado')),
      manual,
    ),
  );
  const readout = node('div'),
    quote = node('button', r.id ? 'Salvar alterações' : 'Salvar orçamento', 'primary');
  quote.type = 'submit';
  const print = button('Imprimir / Salvar PDF', () => {
    const data = update();
    if (!data || !q.reportValidity() || !data.name) return;
    printProposal(data);
  });
  const copy = button('Copiar proposta', async () => {
    const data = update();
    if (!data || !q.reportValidity() || !data.name) return;
    try {
      await navigator.clipboard.writeText(proposal(data).join('\n'));
      tip.textContent = 'Proposta copiada.';
    } catch {
      tip.textContent = 'Cópia indisponível. Use a versão para impressão.';
    }
  });
  function proposal(data) {
    return [
      'Glifo · Impressão 3D',
      data.name,
      data.client ? 'Cliente · ' + data.client : '',
      data.pricing.quantity + ' un.  ·  Prazo · ' + dateBR(data.due),
      'Total · ' + money(data.sale),
    ].filter(Boolean);
  }
  function printProposal(data) {
    const logo = node('img');
    logo.src = '/brand/symbol.png';
    logo.alt = 'Glifo';
    logo.width = 54;
    const paper = add(
      node('article', null, 'quote-paper'),
      logo,
      node('small', 'Orçamento   /   ' + new Date().toLocaleDateString('pt-BR')),
      ...proposal(data).map((s, i) => node(i === 1 ? 'h1' : 'p', s)),
    );
    document.body.append(paper);
    try {
      window.print();
    } finally {
      paper.remove();
    }
  }
  const dock = button('Ver preço', () => summary.scrollIntoView({ block: 'start' }), 'quote-dock');
  summary.append(
    readout,
    tip,
    quote,
    copy,
    print,
    info('A proposta mostra apenas a peça, o cliente, a quantidade, o prazo e o total.'),
  );
  body.prepend(dock);
  q.append(body, summary);
  root.append(top, q);
  function update() {
    addLine.hidden = lines.length >= Math.min(4, options.length);
    fees.hidden = val('channel') === 'direct';
    for (const f of fees.querySelectorAll('input')) f.disabled = fees.hidden;
    manual.hidden = manual.lastChild.disabled = !override.checked;
    for (const b of presets.children)
      b.setAttribute('aria-pressed', String(parseInt(b.textContent) === n('markup')));
    const active = (k) => (get(k).disabled ? 0 : n(k));
    const pricing = { rates: [], channel: val('channel') };
    for (const key of [
      'quantity',
      'tariff',
      'power',
      'machine',
      'life',
      'risk',
      'supplies',
      'minutes',
      'hourly',
      'paint',
      'markup',
      'commission',
      'fee',
    ])
      pricing[key] = active(key);
    const warnings = [];
    const m = lines.map(({ s, g, savedRate, id, title, caption, remove }, i) => {
      const x = state.spools.find((x) => x.id === s.value);
      const unit = x
        ? id === s.value && savedRate != null
          ? savedRate
          : x.price / x.weight
        : n('kilo') / 1000;
      pricing.rates.push(unit);
      title.textContent = 'Bobina ' + (i + 1);
      remove.hidden = lines.length === 1;
      const grams = Number(g.value),
        free = x ? available(x) - grams : 0;
      caption.textContent =
        money(unit * grams) +
        (x
          ? '  ·  ' + (free < 0 ? 'Faltam ' + fmt(-free) + ' g' : fmt(free) + ' g após o lote')
          : '  ·  Simulação sem estoque');
      caption.classList.toggle('negative', free < 0);
      if (free < 0) warnings.push('Estoque insuficiente para entrar na fila.');
      if (!unit) warnings.push('Filamento sem preço.');
      return { spoolId: s.value, grams };
    });
    if (!pricing.power || !pricing.tariff) warnings.push('Energia fora da conta.');
    if (n('hours') + n('mins') === 0) warnings.push('Tempo de impressão zerado.');
    if (!options.length) warnings.push('Cadastre uma bobina para salvar.');
    const data = {
      name: val('name'),
      client: val('client'),
      due: val('due'),
      projectId: val('projectId'),
      modelId: val('modelId'),
      note: val('note'),
      materials: m,
      grams: domain.sum(m),
      spoolId: m[0].spoolId,
      hours: n('hours') + n('mins') / 60,
      extra: active('extra'),
      pricing,
    };
    if (override.checked) data.sale = n('manual');
    let problem = '';
    if (
      !validPricing(pricing, m.length) ||
      data.hours > 1000 ||
      q.querySelector('input[type=number]:invalid')
    )
      problem = 'Confira os valores, a vida útil e o tempo do lote.';
    else if (options.length && !domain.validLines(m, state.spools)) problem = 'Escolha bobinas diferentes.';
    const b = problem ? null : priceBatch(data);
    if (b && (b.sale > 1e6 || b.total > 1e6)) problem = 'O total excede o limite de R$ 1 milhão.';
    quote.disabled = !!problem || !options.length;
    print.disabled = copy.disabled = !!problem;
    if (problem) {
      tip.textContent = problem;
      readout.replaceChildren();
      dock.textContent = 'Revisar cálculo';
      return;
    }
    data.sale = b.sale;
    data.cost = b.total;
    suggestion = b.suggested;
    const items = [
      ['Filamento', b.material],
      ['Energia', b.energy],
      ['Desgaste', b.wear],
      ['Reserva', b.reserve],
      ['Mão de obra', b.labor],
      ['Consumíveis', pricing.supplies],
      ['Outros', data.extra],
      ['Pintura', pricing.paint],
      ['Taxas', b.fees],
      ['Lucro', Math.max(b.gain, 0)],
    ];
    const bar = node('div', null, 'quote-bar'),
      legend = node('dl');
    items.forEach(([k, v], i) => {
      if (!v && i > 1) return;
      const strip = node('i', null, 'pigment-' + i);
      strip.style.flexGrow = String(v);
      if (v) bar.append(strip);
      legend.append(add(node('dt'), node('i', null, strip.className), node('span', k)), node('dd', money(v)));
    });
    const badge = node(
      'p',
      money(b.gain) + '  ·  ' + (b.sale ? fmt(b.margin) + '% de margem' : 'sem venda'),
      b.gain < 0 ? 'negative' : 'positive',
    );
    readout.replaceChildren(
      node('small', override.checked ? 'Preço combinado' : 'Preço sugerido'),
      node('strong', money(b.sale), 'quote-price'),
      badge,
      node('p', fmt(pricing.quantity) + ' un.  ·  ' + money(b.unit) + ' por unidade'),
      bar,
      legend,
      add(node('div', null, 'quote-sub'), node('span', 'Custo total'), node('strong', money(b.total))),
      override.checked
        ? info('Sugestão para o lote · ' + money(b.suggested))
        : info(fmt(pricing.markup) + '% sobre o custo de produção'),
    );
    dock.textContent = money(b.sale) + '  ·  Ver cálculo ↓';
    tip.textContent = [...new Set(warnings)].join(' ');
    return data;
  }
  let suggestion = 0;
  q.oninput = (e) => {
    if (e.target === override && override.checked && !r.id && !n('manual'))
      get('manual').value = String(suggestion);
    mark(true);
    update();
  };
  q.onchange = update;
  q.onsubmit = async (e) => {
    e.preventDefault();
    const data = update();
    if (!data || !options.length) return;
    if (!data.name || data.materials.some((m) => !m.grams)) {
      tip.textContent = 'Dê um nome à peça e indique o peso de cada bobina.';
      return;
    }
    quote.disabled = true;
    try {
      await save(data);
    } catch (e) {
      tip.textContent = e.message;
    } finally {
      quote.disabled = false;
    }
  };
  update();
}
