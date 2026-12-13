#!/usr/bin/env node
// src/data/guides.ts içinden yayınlanmış rehberlerin özetini JSON olarak verir.
// Kullanım: node scripts/export-guides.mjs [cikti.json]   (yoksa stdout)
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'neleredikkat-export-'));

try {
  const src = fs.readFileSync(path.join(root, 'src/data/guides.ts'), 'utf8');
  const extra = fs.readFileSync(path.join(root, 'src/data/essentials.ts'), 'utf8');
  fs.writeFileSync(path.join(tmp, 'essentials.ts'), extra);
  const lines = src.replace("from './essentials'", "from './essentials.ts'").split('\n');
  if (!lines[0].startsWith("import { Guide } from '@/types/guide'")) {
    throw new Error('guides.ts ilk satırı beklenen import değil');
  }
  lines[0] = "import type { Guide } from './guide-types.ts';";
  fs.writeFileSync(path.join(tmp, 'guides.ts'), lines.join('\n'));
  fs.copyFileSync(path.join(root, 'src/types/guide.ts'), path.join(tmp, 'guide-types.ts'));
  fs.writeFileSync(
    path.join(tmp, 'run.mts'),
    `import { GUIDES } from './guides.ts';
const out = GUIDES.filter((g) => g.status === 'published').map((g) => ({
  slug: g.slug,
  categorySlug: g.categorySlug,
  title: g.title,
  shortTitle: g.shortTitle,
  redFlags: (g.redFlags || []).map((r) => ({ title: r.title })),
}));
process.stdout.write(JSON.stringify(out));
`
  );
  const json = execFileSync(
    process.execPath,
    ['--experimental-strip-types', '--no-warnings', path.join(tmp, 'run.mts')],
    { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 }
  );
  const target = process.argv[2];
  if (target) fs.writeFileSync(target, json);
  else process.stdout.write(json);
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
