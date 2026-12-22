import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { AMAZON_DISCLOSURE } from '../src/lib/amazon.ts';
import { AMAZON_SEARCHES, getAmazonSearches } from '../src/data/amazonSearches.ts';
import { GIFT_GROUPS } from '../src/data/giftGuide.ts';
import { TOOL_SEARCHES } from '../src/data/amazonTools.ts';

const root = path.resolve('out');
const checklist = new Map();
const tools = new Set();
const field={...JSON.parse(fs.readFileSync('src/data/fieldGuides.json')),...JSON.parse(fs.readFileSync('src/data/criteria.json'))};
const names=new Map(JSON.parse(fs.readFileSync('src/data/shortIndex.json')).map(([slug,name])=>[slug,name]));
const totals = { field:0, checklist: 0, blog: 0, gift: 0, tool: 0 };
for (const file of fs.readdirSync(root, { recursive: true })) {
  if (!file.endsWith('.html')) continue;
  const html = fs.readFileSync(path.join(root, file), 'utf8');
  for (const [tag] of html.matchAll(/<a\s[^>]*>/g)) {
    const attr = name => tag.match(new RegExp('\\s' + name + '="([^"]*)"'))?.[1]?.replaceAll('&amp;', '&');
    const href = attr('href');
    if (!href?.startsWith('https://www.amazon.com.tr/') && !attr('data-affiliate')) continue;
    const guide = attr('data-guide');
    const area = attr('data-affiliate');
    const url = new URL(href);
    assert.equal(url.origin + url.pathname, 'https://www.amazon.com.tr/s', file);
    assert.deepEqual(url.searchParams.getAll('tag'), ['neleredikkat-21'], file);
    assert.equal(url.searchParams.size, 2, file);
    const query = url.searchParams.get('k');
    assert.equal(attr('target'), '_blank', file);
    for (const word of ['sponsored','noopener','nofollow']) assert(attr('rel')?.split(' ').includes(word), file);
    assert(html.includes(AMAZON_DISCLOSURE), file);
    if(area==='field'){
      assert(field[guide]?.shop&&file==='rehberler/'+guide+'/index.html'&&query===names.get(guide),file);
      totals.field++;continue;
    }
    assert(Object.hasOwn(totals, area) && getAmazonSearches(guide).length, file);
    if (area === 'tool') {
      tools.add(guide);
      assert(file.startsWith('araclar/') && Object.values(TOOL_SEARCHES[guide]).includes(query), file);
    } else {
      assert(getAmazonSearches(guide).some(s => s.query === query), file);
      if (area === 'checklist') {
        assert.equal(path.basename(path.dirname(file)), guide);
        if (!checklist.has(guide)) checklist.set(guide, new Set());
        assert(!checklist.get(guide).has(query), file);
        checklist.get(guide).add(query);
      } else if (area === 'blog') {
        assert(file.startsWith('blog/'), file);
      } else {
        assert(file.startsWith('yilbasi-hediye-rehberi/'), file);
      }
    }
    totals[area]++;
  }
}
for (const [slug, searches] of Object.entries(AMAZON_SEARCHES)) {
  assert.equal(checklist.get(slug)?.size, searches.length, slug);
}
assert.equal(totals.field,Object.values(field).filter(x=>x.shop).length);
assert.equal(totals.gift, GIFT_GROUPS.flatMap(g => g.ideas).filter(i => i.amazonQuery).length);
assert.deepEqual(tools, new Set(Object.keys(TOOL_SEARCHES)));
console.log('Statik Amazon bağlantıları', totals);
