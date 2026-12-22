import quickList from '../src/data/shortIndex.json' with {type:'json'};
import routes from './published.json' with {type:'json'};
import siteRoutes from './siteRoutes.json' with {type:'json'};
const sitePaths=new Set(siteRoutes);
const knownRoutes=new Set([...routes,...quickList.map(([slug])=>'/rehberler/'+slug+'/')]);
import { discover } from './amazon.js';
import { PRODUCTS } from '../src/data/products.ts';

// NelerDikkat — Cloudflare Worker
// Statik site (Workers Static Assets) + KV-backed /api/log-search endpoint.
// KV: ND_LOGS — "log:<query>" → {count,lastFound,lastMissing,lastSearched}
// Admin gate: /admin/* ve GET /api/log-search şifre korumalı (ADMIN_PASSWORD secret).

// CORS: site origin'leri
const ALLOWED_ORIGINS = new Set([
  'https://neleredikkat.com',
  'https://www.neleredikkat.com',
  'http://localhost:3000'
]);

function corsHeaders(origin) {
  const h = {
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400',
    'Vary': 'Origin'
  };
  if (origin && ALLOWED_ORIGINS.has(origin)) {
    h['Access-Control-Allow-Origin'] = origin;
  }
  return h;
}

function json(data, status, origin) {
  return new Response(JSON.stringify(data), {
    status: status || 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...corsHeaders(origin)
    }
  });
}

export function updateSearchStats(existing, resultFound, timestamp = new Date().toISOString()) {
  const legacyCount = Number(existing?.count) || 0;
  const totalCount = Number(existing?.totalCount) || legacyCount;
  const missingCount = Number(existing?.missingCount) || (existing?.lastMissing ? legacyCount : 0);
  const foundCount = Number(existing?.foundCount) || Math.max(0, totalCount - missingCount);
  return {
    totalCount: totalCount + 1,
    missingCount: missingCount + (resultFound ? 0 : 1),
    foundCount: foundCount + (resultFound ? 1 : 0),
    lastFound: resultFound ? timestamp : existing?.lastFound || null,
    lastMissing: resultFound ? existing?.lastMissing || null : timestamp,
    lastSearched: timestamp
  };
}

export function summarizeMissingSearch(key, value) {
  if (!value?.lastMissing) return null;
  const legacyCount = Number(value.count) || 0;
  return {
    query: key.slice(4),
    count: Number(value.missingCount) || legacyCount,
    totalCount: Number(value.totalCount) || legacyCount,
    lastSearched: value.lastMissing
  };
}

// ---------- Admin gate yardımcıları ----------

function parseCookies(request) {
  const header = request.headers.get('Cookie') || '';
  const out = {};
  for (const part of header.split(';')) {
    const idx = part.indexOf('=');
    if (idx > -1) out[part.slice(0, idx).trim()] = part.slice(idx + 1).trim();
  }
  return out;
}

// Şifreden deterministik token türet (şifreyi cookie'ye yazmadan karşılaştır)
async function adminToken(env) {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw', enc.encode(env.ADMIN_PASSWORD || ''), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']
  );
  const sig = await crypto.subtle.sign('HMAC', key, enc.encode('nd-admin-v1'));
  return [...new Uint8Array(sig)].map(b => b.toString(16).padStart(2, '0')).join('');
}

const NOINDEX = { 'X-Robots-Tag': 'noindex, nofollow', 'Cache-Control': 'no-store' };

// Giriş sonrası hedef forma ve Location başlığına yazılır: yalnız düz /admin/ yolları kabul edilir.
function safeAdminPath(next) {
  return /^\/admin\/(?:[a-z0-9-]+\/)*$/.test(next || '') ? next : '/admin/missing-searches/';
}

function loginPage(hasError, next) {
  const safeNext = safeAdminPath(next);
  const html = `<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>Yönetim Girişi | NelerDikkat</title>
<style>
  * { margin:0; padding:0; box-sizing:border-box; }
  body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
         background:#0f172a; color:#e2e8f0; min-height:100vh;
         display:flex; align-items:center; justify-content:center; padding:1rem; }
  .card { background:#1e293b; border:1px solid #334155; border-radius:1.25rem;
          padding:2.5rem; width:100%; max-width:24rem; }
  .logo { display:flex; align-items:center; gap:.6rem; margin-bottom:1.5rem; }
  .logo .mark { width:2.5rem; height:2.5rem; border-radius:.75rem; background:#059669;
                display:flex; align-items:center; justify-content:center; font-size:1.2rem; }
  .logo .name { font-weight:800; font-size:1.15rem; color:#fff; }
  .logo .name span { color:#34d399; }
  h1 { font-size:1rem; font-weight:700; color:#fff; margin-bottom:.25rem; }
  p.sub { font-size:.8rem; color:#94a3b8; margin-bottom:1.5rem; }
  label { display:block; font-size:.7rem; font-weight:700; text-transform:uppercase;
          letter-spacing:.08em; color:#94a3b8; margin-bottom:.4rem; }
  input[type=password] { width:100%; padding:.8rem 1rem; border-radius:.75rem;
          border:2px solid #334155; background:#0f172a; color:#fff; font-size:.95rem;
          outline:none; margin-bottom:1rem; }
  input[type=password]:focus { border-color:#059669; }
  button { width:100%; padding:.8rem; border:none; border-radius:.75rem; background:#059669;
           color:#fff; font-size:.9rem; font-weight:700; cursor:pointer; }
  button:hover { background:#047857; }
  .err { background:#7f1d1d33; border:1px solid #b91c1c66; color:#fca5a5;
         font-size:.8rem; padding:.6rem .8rem; border-radius:.6rem; margin-bottom:1rem; }
</style>
</head>
<body>
  <div class="card">
    <div class="logo">
      <div class="mark">&#10003;</div>
      <div class="name">Neler<span>Dikkat</span></div>
    </div>
    <h1>Yönetim Girişi</h1>
    <p class="sub">Bu alan yalnızca site yönetimi içindir.</p>
    ${hasError ? '<div class="err">Şifre hatalı. Tekrar dene.</div>' : ''}
    <form method="POST" action="/admin/login">
      <input type="hidden" name="next" value="${safeNext}">
      <label for="password">Şifre</label>
      <input type="password" id="password" name="password" required autofocus>
      <button type="submit">Giriş Yap</button>
    </form>
  </div>
</body>
</html>`;
  return html;
}

async function isAdmin(request, env) {
  const cookies = parseCookies(request);
  return cookies.nd_admin === (await adminToken(env));
}

// ---------- Ana fetch ----------

const worker = {
  async fetch(request, env) {
    const url = new URL(request.url);
    const origin = request.headers.get('Origin');

    if (url.pathname === '/api/amazon-categories') {
      if (request.method !== 'GET') return json([],405,origin);
      const params=url.searchParams;
      const result=await discover(params.get('guide')||'',env,{
        index:params.get('index')||'',variant:Number(params.get('variant')||0),
        path:params.get('path')?.split(',')||[]
      });
      if(params.get('v')!=='2')return json(result.nodes,200,origin);
      const {state,...data}=result;
      return json({...data,state:['empty','leaf','ok','busy','invalid'].includes(state)?state:'unavailable'},state==='invalid'?400:200,origin);
    }

    if(url.pathname==='/api/popular'){
      const date=new Date(Date.now()+10800000);
      date.setUTCDate(date.getUTCDate()-(date.getUTCDay()+6)%7);
      const prefix='picked:'+date.toISOString().slice(0,10)+':';
      if(request.method==='POST'){
        if(origin!==url.origin)return json([],403,origin);
        const body=await request.json().catch(()=>null);
        if(!knownRoutes.has(body?.route))return json([],400,origin);
        const key=prefix+body.route;
        const n=Number(await env.ND_LOGS.get(key))||0;
        await env.ND_LOGS.put(key,String(n+1),{expirationTtl:691200,metadata:{n:n+1}});
        return new Response(null,{status:204});
      }
      if(request.method!=='GET')return json([],405,origin);
      const top=[];
      let cursor;
      do{
        const page=await env.ND_LOGS.list({prefix,cursor});
        for(const key of page.keys){
          const path=key.name.slice(prefix.length);
          if(knownRoutes.has(path)&&key.metadata?.n>=3)top.push([path,key.metadata.n]);
        }
        cursor=page.list_complete?undefined:page.cursor;
      }while(cursor);
      return json(top.sort((a,b)=>b[1]-a[1]).slice(0,15).map(x=>x[0]),200,origin);
    }
    // Featured guide views since Monday, Istanbul time. No visitor identifiers.
    if (url.pathname === '/api/weekly') {
      const day = new Date(Date.now() + 3 * 3600000);
      day.setUTCDate(day.getUTCDate() - (day.getUTCDay()+6)%7);
      const prefix = 'views:' + day.toISOString().slice(0,10) + ':';
      const keys = PRODUCTS.map(p => prefix + p.slug);
      if (request.method === 'POST') {
        const slug = url.searchParams.get('guide');
        if (origin !== url.origin || !keys.includes(prefix+slug)) return json([],403,origin);
        // KV counts are approximate under concurrent writes.
        const count = Number(await env.ND_LOGS.get(prefix+slug)) || 0;
        await env.ND_LOGS.put(prefix+slug,String(count+1),{expirationTtl: 8*86400});
        return new Response(null,{status:204});
      }
      if (request.method !== 'GET') return json([],405,origin);
      const counts = await env.ND_LOGS.get(keys,{type:'text',cacheTtl:300});
      const ranking = keys.filter(k=>Number(counts.get(k))>=3)
        .sort((a,b)=>Number(counts.get(b))-Number(counts.get(a))).slice(0,3)
        .map(k=>k.slice(prefix.length));
      return json(ranking,200,origin);
    }

    // ----- Admin kapısı -----
    if (url.pathname === '/admin/login' && request.method === 'POST') {
      const form = await request.formData();
      const password = String(form.get('password') || '');
      const next = safeAdminPath(String(form.get('next') || ''));
      const ip = request.headers.get('CF-Connecting-IP') || 'unknown';

      // Brute-force koruması: 5 deneme / 15 dk
      const rlKey = `adminrl:${ip}`;
      const tries = parseInt((await env.ND_LOGS.get(rlKey)) || '0', 10);
      if (tries >= 5) {
        return new Response('Çok fazla deneme. 15 dakika sonra tekrar dene.', { status: 429, headers: NOINDEX });
      }

      if (password !== (env.ADMIN_PASSWORD || '')) {
        await env.ND_LOGS.put(rlKey, String(tries + 1), { expirationTtl: 900 });
        return new Response(loginPage(true, next), {
          status: 401,
          headers: { 'Content-Type': 'text/html; charset=utf-8', ...NOINDEX }
        });
      }

      const token = await adminToken(env);
      return new Response(null, {
        status: 302,
        headers: {
          'Location': next,
          'Set-Cookie': `nd_admin=${token}; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=604800`,
          ...NOINDEX
        }
      });
    }

    if (url.pathname.startsWith('/admin')) {
      if (await isAdmin(request, env)) {
        // Girişli → statik admin sayfasını servis et
        const res = await env.ASSETS.fetch(request);
        const headers = new Headers(res.headers);
        headers.set('X-Robots-Tag', 'noindex, nofollow');
        return new Response(res.body, { status: res.status, headers });
      }
      return new Response(loginPage(false, url.pathname), {
        status: 401,
        headers: { 'Content-Type': 'text/html; charset=utf-8', ...NOINDEX }
      });
    }

    // ----- API -----
    if (url.pathname === '/api/log-search') {
      if (request.method === 'OPTIONS') {
        return new Response(null, { status: 204, headers: corsHeaders(origin) });
      }

      // Keep historical summaries accessible to the admin. Do not collect raw queries.
      if (request.method === 'POST') return json([],410,origin);

      if (request.method === 'GET') {
        // Arama talebi verileri gizli → yalnızca admin
        if (!(await isAdmin(request, env))) {
          return json({ error: 'Unauthorized' }, 403, origin);
        }
        const list = await env.ND_LOGS.list({ prefix: 'log:' });
        const summaries = [];
        for (const key of list.keys) {
          const val = await env.ND_LOGS.get(key.name, 'json');
          const summary = summarizeMissingSearch(key.name, val);
          if (summary) summaries.push(summary);
        }
        summaries.sort((a, b) => b.count - a.count);
        return json({ summaries }, 200, origin);
      }

      return json({ error: 'Method Not Allowed' }, 405, origin);
    }

    // Only redirect known static directories. Leave API, admin and missing paths alone.
    if (['GET','HEAD'].includes(request.method) && !url.pathname.endsWith('/') &&
        /^\/[a-z0-9-]+(?:\/[a-z0-9-]+)*$/.test(url.pathname) &&
        (knownRoutes.has(url.pathname+'/') || sitePaths.has(url.pathname+'/'))) {
      return Response.redirect('https://neleredikkat.com'+url.pathname+'/'+url.search,301);
    }

    // www -> apex redirect
    if (url.hostname === 'www.neleredikkat.com' && request.method === 'GET') {
      return Response.redirect('https://neleredikkat.com' + url.pathname + url.search, 301);
    }

    // Diğer her şey: statik assetler (env.ASSETS)
    return env.ASSETS.fetch(request);
  }
};

export default worker;
