// Inputs and outputs use integer cents. Chart values are whole dollars.
export function parseMoney(value) {
  if (typeof value !== 'string' || !/^\d+(?:\.\d{1,2})?$/.test(value.trim())) throw new Error('Enter a nonnegative amount with at most two decimal places.');
  const [whole, fraction = ''] = value.trim().split('.');
  const cents = Number(whole) * 100 + Number(fraction.padEnd(2, '0'));
  if (!Number.isSafeInteger(cents)) throw new Error('Amount is too large.');
  return cents;
}

export function sumPaychecks(paychecks, other = '0') {
  if (!Array.isArray(paychecks) || ![2, 3].includes(paychecks.length)) throw new Error('Enter two or three paychecks.');
  const total = [...paychecks, other].reduce((sum, value) => sum + parseMoney(value), 0);
  if (!Number.isSafeInteger(total)) throw new Error('Total is too large.');
  return total;
}

export function calculate(value, mode, method, chart) {
  const input = parseMoney(value);
  if (!['gross', 'additional'].includes(mode)) throw new Error('Select an earnings mode.');
  if (!['strict', 'interpolate'].includes(method)) throw new Error('Select a calculation method.');
  const qualifying = mode === 'gross' ? Math.max(0, input - 433300) : input;
  if (qualifying > 500000) throw new Error('Above the chart maximum. Ask an attorney how to calculate this amount.');
  const lower = Math.floor(qualifying / 10000);
  const remainder = qualifying % 10000;
  const upper = Math.min(lower + 1, 50);
  if (remainder && method === 'strict') throw new Error('This amount falls between chart entries. Choose estimate or ask an attorney.');
  const amount = values => values[lower] * 100 + Math.round((values[upper] - values[lower]) * 100 * remainder / 10000);
  const child = amount(chart.child);
  const spousal = amount(chart.spousal);
  return { input, qualifying, child, spousal, combined: child + spousal, childTotal: 99000 + child, spousalTotal: 76000 + spousal, remaining: qualifying - child - spousal, estimated: remainder !== 0, lower, upper };
}

export function quarterly(results, paid = 0) {
  if (!Array.isArray(results) || results.length !== 3 || results.some(r => !r)) throw new Error('Enter all three months.');
  if (!Number.isSafeInteger(paid) || paid < 0) throw new Error('Enter a valid payment.');
  const child = results.reduce((n, r) => n + r.child, 0);
  const spousal = results.reduce((n, r) => n + r.spousal, 0);
  return { child, spousal, combined: child + spousal, remaining: Math.max(0, child + spousal - paid) };
}
