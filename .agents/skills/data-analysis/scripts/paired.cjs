'use strict';
const fs = require('node:fs');

function ranks(x) {
  const order = x.map((_, i) => i).sort((a, b) => x[a] - x[b]);
  const values = new Array(x.length);
  let tiedRows = 0;
  for (let i = 0; i < order.length;) {
    let j = i + 1;
    while (j < order.length && x[order[j]] === x[order[i]]) j++;
    if (j - i > 1) tiedRows += j - i;
    const rank = (i + 1 + j) / 2;
    while (i < j) values[order[i++]] = rank;
  }
  return { values, tiedRows };
}

function paired(rows) {
  if (!Array.isArray(rows) || rows.length < 2) throw Error('Perlu minimal dua pasangan.');
  const ids = new Set();
  const labeled = rows.some(r => r && ('modelLabel' in Object(r) || 'expertLabel' in Object(r)));
  let matches = 0, caseOnlyDifferences = 0;
  for (const r of rows) {
    if (!r || typeof r.id !== 'string' || !r.id.trim() || ids.has(r.id.trim()))
      throw Error('ID kosong atau ganda. Pisahkan data per pakar.');
    ids.add(r.id.trim());
    if (![r.model, r.expert].every(Number.isFinite)) throw Error('Skor wajib berupa angka hingga.');
    if (labeled) {
      if (![r.modelLabel, r.expertLabel].every(v => typeof v === 'string' && v.trim()))
        throw Error('Lengkapi kedua label pada semua pasangan.');
      const model = r.modelLabel.trim();
      const expert = r.expertLabel.trim();
      if (model === expert) matches++;
      else if (model.toLowerCase() === expert.toLowerCase()) caseOnlyDifferences++;
    }
  }
  const n = rows.length;
  const a = ranks(rows.map(r => r.model));
  const b = ranks(rows.map(r => r.expert));
  let ab = 0, aa = 0, bb = 0;
  for (let i = 0; i < n; i++) {
    const x = a.values[i] - (n + 1) / 2;
    const y = b.values[i] - (n + 1) / 2;
    ab += x * y;
    aa += x * x;
    bb += y * y;
  }
  return { n, tiedRows: { model: a.tiedRows, expert: b.tiedRows },
    spearman: aa && bb ? ab / Math.sqrt(aa * bb) : null,
    caseOnlyDifferences: labeled ? caseOnlyDifferences : null,
    exactAgreement: labeled ? { matches, fraction: matches / n } : null };
}

if (require.main === module) {
  try {
    const data = JSON.parse(fs.readFileSync(process.argv[2], 'utf8').replace(/^\uFEFF/, ''));
    console.log(JSON.stringify(paired(data), null, 2));
  } catch (err) {
    console.error(err.code || err instanceof SyntaxError || err instanceof TypeError
      ? 'Periksa nama berkas dan format JSON lokal.' : err.message);
    process.exitCode = 1;
  }
}
module.exports = paired;
