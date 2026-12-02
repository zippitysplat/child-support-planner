import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { calculate, quarterly, parseMoney } from '../calculator.js';
const chart = JSON.parse(readFileSync(new URL('../bonus-chart.json', import.meta.url)));

test('all supplied chart rows and equivalent gross inputs', () => {
  for (let i = 0; i <= 50; i++) {
    const a = calculate(String(i * 100), 'additional', 'strict', chart);
    const b = calculate(String(4333 + i * 100), 'gross', 'strict', chart);
    assert.equal(a.child, chart.child[i] * 100);
    assert.equal(a.spousal, chart.spousal[i] * 100);
    assert.equal(a.combined, b.combined);
  }
});
test('interpolation and strict boundaries', () => {
  const r = calculate('1250', 'additional', 'interpolate', chart);
  assert.deepEqual([r.child, r.spousal, r.estimated], [40800, 16100, true]);
  assert.throws(() => calculate('1250', 'additional', 'strict', chart));
  assert.throws(() => calculate('5000.01', 'additional', 'interpolate', chart));
  for (const bad of ['', '-1', 'abc', '1.001']) assert.throws(() => parseMoney(bad));
  assert.equal(parseMoney('1.05'), 105);
});
test('quarterly example and missing months', () => {
  const rows = ['500', '1000', '1500'].map(x => calculate(x, 'additional', 'strict', chart));
  assert.deepEqual(quarterly(rows, 50000), { child: 97500, spousal: 38900, combined: 136400, remaining: 86400 });
  assert.throws(() => quarterly([rows[0], null, rows[2]]));
});
test('gross threshold and base support remain separate', () => {
  for (const income of ['4000', '4333']) {
    const r = calculate(income, 'gross', 'strict', chart);
    assert.deepEqual([r.qualifying, r.child, r.spousal, r.childTotal, r.spousalTotal], [0, 0, 0, 99000, 76000]);
  }
  const r = calculate('4433', 'gross', 'strict', chart);
  assert.deepEqual([r.qualifying, r.child, r.spousal, r.childTotal, r.spousalTotal], [10000, 3000, 1400, 102000, 77400]);
});
