// All amounts refer to a batch. Each quote freezes its energy and spool rates.
export function validPricing(p, count) {
  if (
    !p ||
    !Array.isArray(p.rates) ||
    p.rates.length !== count ||
    !p.rates.every((n) => Number.isFinite(n) && n >= 0 && n <= 1e6)
  )
    return false;
  const limits = {
    quantity: 10000,
    tariff: 100,
    power: 3000,
    machine: 1e6,
    life: 1e6,
    risk: 100,
    supplies: 1e6,
    minutes: 60000,
    hourly: 1e6,
    paint: 1e6,
    markup: 10000,
    commission: 99.99,
    fee: 1e6,
  };
  return (
    Number.isInteger(p.quantity) &&
    p.quantity > 0 &&
    (!p.machine || p.life >= 1) &&
    ['direct', 'card', 'market'].includes(p.channel) &&
    Object.entries(limits).every(([key, max]) => Number.isFinite(p[key]) && p[key] >= 0 && p[key] <= max) &&
    (p.channel !== 'direct' || (!p.commission && !p.fee))
  );
}
export const cents = (n) => Math.round((n + Number.EPSILON) * 100) / 100;

export function priceBatch(order, lines = order.materials) {
  const p = order.pricing;
  const planned = order.materials;
  const materialOf = (rows) =>
    rows.reduce((a, m) => a + m.grams * p.rates[planned.findIndex((x) => x.spoolId === m.spoolId)], 0);
  const energy = (order.hours * p.power * p.tariff) / 1000;
  const wear = p.life ? (order.hours * p.machine) / p.life : 0;
  const material = materialOf(lines);
  const labor = (p.minutes * p.hourly) / 60;
  const machineRun = energy + wear + materialOf(planned);
  // The reserve affects the quote only. Actual grams replace it on settlement.
  const reserve = order.debited ? 0 : (machineRun * p.risk) / 100;
  const production = material + energy + wear + labor + reserve + p.supplies + order.extra;
  const suggested = cents((production * (1 + p.markup / 100) + p.paint + p.fee) / (1 - p.commission / 100));
  const sale = order.sale ?? suggested;
  const fees = cents((sale * p.commission) / 100 + p.fee);
  const total = cents(production + p.paint + fees);
  const gain = cents(sale - total);
  return {
    material,
    energy,
    wear,
    labor,
    reserve,
    production,
    suggested,
    sale,
    fees,
    total,
    gain,
    margin: sale ? (100 * gain) / sale : 0,
    unit: sale / p.quantity,
    extra: order.extra,
  };
}

export function receivable(state, order) {
  const paid = state.receipts?.find((row) => row.id === order.id)?.paid;
  return { paid, balance: paid == null ? null : cents(order.sale - paid) };
}
