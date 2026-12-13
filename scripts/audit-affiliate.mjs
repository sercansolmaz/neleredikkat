import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
import { AMAZON_SEARCHES, exclusionReason, getAmazonSearches, getGiftSearch } from '../src/data/amazonSearches.ts';
import { TOOL_SEARCHES } from '../src/data/amazonTools.ts';
import { GIFT_GROUPS } from '../src/data/giftGuide.ts';
import { AMAZON_TR_TAG, amazonSearchUrl } from '../src/lib/amazon.ts';

const root = fileURLToPath(new URL('../', import.meta.url));
const guides = JSON.parse(execFileSync(process.execPath, ['scripts/export-guides.mjs'], {
  cwd: root, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024
}));
const bySlug = new Map(guides.map(g => [g.slug, g]));
assert.equal(bySlug.size, guides.length, 'Rehber slug değerleri benzersiz olmalı.');
assert.equal(AMAZON_TR_TAG, 'neleredikkat-21', 'Beklenmeyen takip kimliği');
function check(slug, value) {
  assert(typeof value === 'string' && value.trim() === value && value.length > 0 &&
    !/https?:|www\.|[?&#=<>₺$]|[0-9]\s*TL\b|indirim|en ucuz|kupon|ikinci el/i.test(value),
    'Sorgu veya etiket geçersiz: ' + slug + ' / ' + value);
  if (slug === 'park-yatak-alirken') assert.equal(value.toLocaleLowerCase('tr-TR'), 'park yatak');
  const url = new URL(amazonSearchUrl(value));
  assert.equal(url.origin + url.pathname, 'https://www.amazon.com.tr/s');
  assert.deepEqual([...url.searchParams], [['k', value], ['tag', AMAZON_TR_TAG]]);
}
for (const [slug, searches] of Object.entries(AMAZON_SEARCHES)) {
  assert(bySlug.has(slug), 'Yayınlanmış rehberi olmayan sorgu: ' + slug);
  assert(!exclusionReason(slug), 'Kapsam dışı rehber: ' + slug);
  assert(searches.length >= 1 && searches.length <= 3, 'Rehber başına 1–3 bağlantı: ' + slug);
  for (const field of ['label', 'query']) {
    const unique = new Set();
    for (const item of searches) {
      check(slug, item[field]);
      unique.add(item[field].normalize('NFC').toLocaleLowerCase('tr-TR').replace(/\s+/g, ' '));
    }
    assert.equal(unique.size, searches.length, 'Tekrarlanan alan: ' + slug + ' / ' + field);
  }
}
const gifts = GIFT_GROUPS.flatMap(group => group.ideas).filter(idea => idea.amazonQuery !== undefined);
for (const item of gifts) {
  assert(getGiftSearch(item.guideSlug, item.amazonQuery), 'Katalog dışı hediye: ' + item.guideSlug);
}
for (const [slug, variants] of Object.entries(TOOL_SEARCHES)) {
  assert(getAmazonSearches(slug).length, 'Onaysız araç: ' + slug);
  for (const text of Object.values(variants)) check(slug, text);
}
for (const slug of ['ikinci-el-tablet-alirken', 'ev-kiralarken', 'elektrikli-otomobil-alirken', 'usta-secerken', 'mutfak-yaptirirken']) {
  assert(exclusionReason(slug), slug);
  assert.deepEqual(getAmazonSearches(slug), []);
}
assert.deepEqual(getAmazonSearches('katalogda-olmayan-urun-alirken'), []);
assert.equal(getGiftSearch('park-yatak-alirken', 'ek yatak'), undefined);
const active = guides.filter(g => getAmazonSearches(g.slug).length);
const pending = guides.filter(g => !getAmazonSearches(g.slug).length && !exclusionReason(g.slug));
const stats = {
  rehber: guides.length, etkin: active.length, sorgu: Object.values(AMAZON_SEARCHES).flat().length,
  kapsamDisi: guides.length - active.length - pending.length, bekleyen: pending.length,
  hediye: gifts.length, arac: Object.keys(TOOL_SEARCHES).length
};
console.log('Amazon TR', stats);
if (pending.length) console.warn('Bağlantısız rehberler:', pending.map(g => g.slug));
if (process.argv.includes('--report')) {
  const plan = JSON.parse(fs.readFileSync(root + 'docs/icerik/envanter.json', 'utf8'));
  const records = plan.kayitlar.map(r => {
    const slug = r.adres?.split('/').at(-2);
    if (slug) assert(bySlug.has(slug), 'Plana bağlı rehber bulunamadı: ' + slug);
    const candidate = r.konu.toLocaleLowerCase('tr-TR');
    const reason = slug ? exclusionReason(slug)
      : r.tur !== 'Ürün' ? r.tur
      : /^(ikinci el|2\. el) /.test(candidate) ? 'İkinci el'
      : /(^| )(otomobil|otomobili|araba|minibüs|motosiklet|karavan|pikap|panelvan|motokaravan|ticari araç)$/.test(candidate) ? 'Taşıt'
      : null;
    const searches = slug ? getAmazonSearches(slug) : [];
    const status = reason ? 'Kapsam dışı' : searches.length ? 'Etkin' :
      slug ? 'Sorgu bekliyor' : r.yakin ? 'Önce kapsamı karşılaştır' : 'Editör incelemesi';
    return {
      id: r.id, konu: r.konu, kategori: r.kategori, asama: r.asama, rehber: r.durum,
      adres: r.adres, durum: status, neden: reason, kontrol: r.kontrol, yakin: r.yakin,
      sorgular: searches, asistan: searches.slice(0, 2).map(s => s.query),
      hediye: gifts.filter(x => x.guideSlug === slug).map(x => x.amazonQuery),
      arac: Object.values(TOOL_SEARCHES[slug] ?? {})
    };
  });
  assert.equal(records.filter(x => x.adres).length, guides.length, 'Envanteri güncelleyin.');
  const output = process.argv[process.argv.indexOf('--report') + 1] ?? 'affiliate-report.json';
  fs.writeFileSync(output, JSON.stringify({ tag: AMAZON_TR_TAG, stats, records }, null, 2) + '\n');
  const template = fs.readFileSync(root + 'scripts/affiliate-report.html', 'utf8');
  const html = output.replace(/\.json$/, '') + '.html';
  const payload = JSON.stringify({ tag: AMAZON_TR_TAG, stats, records }).replaceAll('<', '\\u003c');
  fs.writeFileSync(html, template.replace('REPORT_DATA', () => payload));
  console.log(output, html, records.length);
}
