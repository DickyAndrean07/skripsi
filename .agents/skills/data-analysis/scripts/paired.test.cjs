const test = require('node:test');
const assert = require('node:assert/strict');
const paired = require('./paired.cjs');
const make = (a, b) => a.map((model, i) => ({ id: String(i), model, expert: b[i] }));
test('same order, labels absent', () => {
  const out = paired(make([1, 2, 3], [2, 4, 6]));
  assert.equal(out.spearman, 1);
  assert.equal(out.exactAgreement, null);
});
test('opposite order', () => assert.equal(paired(make([1, 2, 3], [3, 2, 1])).spearman, -1));
test('average ranks with ties', () => {
  const out = paired(make([1, 1, 3], [1, 2, 3]));
  assert.deepEqual(out.tiedRows, {model: 2, expert: 0});
  assert.ok(Math.abs(out.spearman - Math.sqrt(3)/2) < 1e-12);
});
test('constant ranks, agreement still defined', () => {
  const rows = make([1, 1], [2, 3]);
  rows.forEach((r,i) => {r.modelLabel='A'; r.expertLabel=i?'A':'B';});
  const out = paired(rows);
  assert.equal(out.spearman, null);
  assert.deepEqual(out.exactAgreement, {matches:1, fraction:0.5});
});
for (const [name, bad] of [
  ['too few', r => r.pop()], ['duplicate pair', r => r[1].id='0'],
  ['missing score', r => r[1].expert=null], ['nonfinite', r => r[1].model=Infinity],
  ['incomplete labels', r => r[0].expertLabel='A']
]) test(name, () => {
  const rows=make([1,2],[2,3]);
  bad(rows);
  assert.throws(() => paired(rows));
});

test('flag case-only differences without recoding exact agreement', () => {
  const rows = make([1, 2, 3], [1, 2, 3]);
  const labels = [[' Layak ', 'layak'], [' Cukup ', 'Cukup'], ['Baik', 'Buruk']];
  rows.forEach((r, i) => { [r.modelLabel, r.expertLabel] = labels[i]; });
  const out = paired(rows);
  assert.equal(out.caseOnlyDifferences, 1);
  assert.deepEqual(out.exactAgreement, {matches: 1, fraction: 1 / 3});
  assert.equal(out.spearman, 1);
  assert.equal(rows[0].modelLabel, ' Layak ');
});
test('count tied rows independently for each series', () => {
  const out = paired(make([1, 1, 2, 2, 2, 3], [4, 4, 4, 5, 6, 7]));
  assert.deepEqual(out.tiedRows, {model: 5, expert: 3});
  assert.equal(out.caseOnlyDifferences, null);
});
