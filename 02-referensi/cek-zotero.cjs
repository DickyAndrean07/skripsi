// Read-only validation. Never copy raw Zotero fields to the public repository.
const fs = require('node:fs');
const path = require('node:path');
const expected = require('./metadata/pancokuy.json');
const norm = v => String(v ?? '').normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
const doi = v => String(v ?? '').trim().toLowerCase().replace(/^(https?:\/\/(dx\.)?doi\.org\/|doi:\s*)/, '');
const year = v => Number(v.issued?.['date-parts']?.[0]?.[0]);
const names = v => Array.isArray(v.author) ? v.author.map(a => norm(a?.literal || a?.family || a?.given)) : [];

function check(rows) {
  if (!Array.isArray(rows) || rows.some(r => !r || typeof r !== 'object')) throw Error();
  const seen = new Set();
  let issues = 0;
  for (const ref of expected) {
    const candidates = rows.filter(r => (ref.DOI && doi(r.DOI) === doi(ref.DOI)) ||
      norm(r.title) === norm(ref.title));
    const errors = [];
    if (candidates.length !== 1) errors.push(candidates.length ? 'ambigu/duplikat' : 'tidak ditemukan');
    else {
      const r = candidates[0];
      if (seen.has(r)) errors.push('item sudah dipakai');
      seen.add(r);
      if (norm(r.title) !== norm(ref.title)) errors.push('judul');
      if (names(r).join('|') !== names(ref).join('|')) errors.push('nama utama/urutan penulis');
      if (year(r) !== year(ref)) errors.push('tahun');
      if (doi(r.DOI) !== doi(ref.DOI)) errors.push(r.DOI ? 'DOI berbeda' : 'DOI kosong');
      if (r.type !== ref.type) errors.push('tipe');
    }
    if (errors.length) issues++;
    console.log(ref.id, errors.join(', ') || 'OK');
  }
  console.log('Item ekspor:', rows.length, '| Pasangan unik:', seen.size, '| Perlu diperiksa:', issues);
  return issues || rows.length !== expected.length || seen.size !== expected.length ? 1 : 0;
}

if (require.main === module) {
  const source = path.join(__dirname, '..', 'inbox', 'privat', 'PancoKuy-Zotero.json');
  try {
    process.exitCode = check(JSON.parse(fs.readFileSync(source, 'utf8').replace(/^\uFEFF/, '')));
  } catch {
    console.error('Periksa lokasi dan format CSL JSON pada inbox/privat/PancoKuy-Zotero.json.');
    process.exitCode = 2;
  }
}
module.exports = check;
