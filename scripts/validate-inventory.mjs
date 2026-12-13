import assert from 'node:assert/strict';
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = (file) => fs.readFileSync(root + file, 'utf8');
const { kategoriler, kayitlar } = JSON.parse(read('docs/icerik/envanter.json'));
const exported = JSON.parse(execFileSync(process.execPath, ['scripts/export-guides.mjs'], {
  cwd: root, encoding: 'utf8', maxBuffer: 32 * 1024 * 1024
}));
const ids = new Set(kayitlar.map(item => item.id));
assert.equal(ids.size, kayitlar.length, 'Çift kayıt kimliği');
assert.equal(new Set(kayitlar.map(x => x.sira)).size, ids.size, 'Çift sıra');
const routes = new Set(exported.map(x => '/' + x.categorySlug + '/' + x.slug + '/'));
const planned = new Set();
const totals = new Map();
for (const cat of kategoriler) {
  for (const sub of cat.alt) {
    const key = cat.kod + '/' + sub.ad;
    assert(!totals.has(key), key);
    totals.set(key, sub.adet);
  }
}
for (const item of kayitlar) {
  const key = item.kategori + '/' + item.alt;
  assert(totals.has(key), key);
  totals.set(key, totals.get(key) - 1);
  assert(item.konu.trim() && item.odak.trim(), item.id);
  if (item.yakin) assert(ids.has(item.yakin) && item.yakin !== item.id, item.id);
  if (item.durum === 'Aday') {
    assert.equal(item.adres, null, item.id);
    continue;
  }
  assert(routes.has(item.adres) && !planned.has(item.adres), item.id);
  planned.add(item.adres);
}
for (const [key, remaining] of totals) assert.equal(remaining, 0, key);
assert.deepEqual(planned, routes, 'Plan ile rehber listesi farklı');
console.log(kayitlar.length + ' kayıt, ' + totals.size + ' alt grup, ' + planned.size + ' rehber adresi doğrulandı.');
