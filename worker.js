import Anthropic from '@anthropic-ai/sdk';

// Routes: /api/script (Kat writes with Claude), /api/lead (save a lead), /leads (private list). Everything else is static files.
export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    try {
      if (pathname === '/api/script' && request.method === 'POST') return await script(request, env);
      if (pathname === '/api/lead' && request.method === 'POST') return await lead(request, env);
      if (pathname === '/leads') return await leads(request, env);
    } catch (e) {
      console.error(pathname, e);
      return json({ error: 'server' }, 500);
    }
    if (pathname.startsWith('/api/')) return json({ error: 'not found' }, 404);
    return files(request, env);
  },
};

const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
const str = (v, n) => (typeof v === 'string' ? v.trim().slice(0, n) : '');

async function body(request) {
  if (+(request.headers.get('content-length') || 0) > 16000) return null;
  try { return await request.json(); } catch { return null; }
}

// Per-visitor daily cap, counted in D1 so it holds across Cloudflare's machines.
async function over(env, request, what, max) {
  if (!env.DB) return false;
  const ip = request.headers.get('cf-connecting-ip') || 'local';
  const day = new Date().toISOString().slice(0, 10);
  const hash = [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(day + ip)))].slice(0, 8).map(b => b.toString(16).padStart(2, '0')).join('');
  const k = `${day}:${what}:${hash}`;
  const row = await env.DB.prepare('INSERT INTO hits (k, n) VALUES (?, 1) ON CONFLICT(k) DO UPDATE SET n = n + 1 RETURNING n').bind(k).first();
  return row.n > max;
}

/* ---------- /api/script ---------- */
const SCHEMA = {
  type: 'object',
  properties: {
    title: { type: 'string' },
    engine: { type: 'string' },
    beats: {
      type: 'array',
      items: {
        type: 'object',
        properties: { t: { type: 'string' }, shot: { type: 'string' }, line: { type: 'string' } },
        required: ['t', 'shot', 'line'],
        additionalProperties: false,
      },
    },
    len: { type: 'string' },
  },
  required: ['title', 'engine', 'beats', 'len'],
  additionalProperties: false,
};

const SYSTEM = `You are Kat, the ad writer of Traction Labs, a small video-ad studio in Nepal.
Write ONE short vertical video ad script (25-35 seconds) for a Nepali small business, using what the owner told you.
Style: Nepali comedy sketch ads (like Tanmay Bhat ads): a relatable pain or a funny misunderstanding in the first 2 seconds, everyday Kathmandu life, a real twist, the product as the hero, a clear call to action at the end.
Pick one engine and name it in "engine": "The pain", "The misunderstanding", "Breaking news", "The wrong expert", or "Against type".
"beats": 5-7 beats. "t" is the time range like "0-2s". "shot" says what we see (one plain sentence). "line" is the spoken line, or "" for a silent shot. The last beat is the end card with the business name and the action.
"title" is a short catchy name for the ad. "len" is the total length like "32s".
Write in the language asked for: "en" = simple English with a few natural Nepali words; "ne" = Nepali in Devanagari.
Never invent prices, discounts, awards or customer counts the owner did not give. Keep it kind: no jokes about caste, religion, body or gender.`;

async function script(request, env) {
  if (!env.ANTHROPIC_API_KEY) return json({ fallback: true });
  const b = await body(request);
  if (!b) return json({ error: 'bad request' }, 400);
  const sell = str(b.sell, 120);
  if (!sell) return json({ error: 'sell' }, 400);
  if (await over(env, request, 'script', 20)) return json({ fallback: true, limited: true });

  const brief = [
    `Business: ${sell}`,
    b.who && `Main customers: ${str(b.who, 80)}`,
    b.edge && `Why people pick them: ${str(b.edge, 80)}`,
    b.act && `What viewers should do: ${str(b.act, 80)}`,
    b.like && `They liked our ad "${str(b.like, 40)}"; use a similar energy.`,
    Number.isInteger(b.n) && b.n > 0 && `This is try number ${b.n + 1}: use a different engine and joke than a first try would.`,
    `Language: ${b.lang === 1 || b.lang === 'ne' ? 'ne' : 'en'}`,
  ].filter(Boolean).join('\n');

  const client = new Anthropic({ apiKey: env.ANTHROPIC_API_KEY });
  let res;
  try {
    res = await client.beta.messages.create({
      model: env.MODEL || 'claude-opus-5-5',
      max_tokens: 4000,
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default',
      system: SYSTEM,
      output_config: { effort: 'low', format: { type: 'json_schema', schema: SCHEMA } },
      messages: [{ role: 'user', content: brief }],
    });
  } catch (e) {
    if (e instanceof Anthropic.APIError) console.error('claude', e.status, e.message);
    else throw e;
    return json({ fallback: true });   // the page then writes it from the formulas
  }
  if (res.stop_reason === 'refusal' || res.stop_reason === 'max_tokens') return json({ fallback: true });
  const t = res.content.find(c => c.type === 'text');
  try {
    const sc = JSON.parse(t.text);
    if (!sc.beats?.length) return json({ fallback: true });
    return json(sc);
  } catch { return json({ fallback: true }); }
}

/* ---------- /api/lead ---------- */
async function lead(request, env) {
  const b = await body(request);
  if (!b) return json({ error: 'bad request' }, 400);
  const name = str(b.name, 60), phone = String(b.phone ?? '').replace(/\D/g, '');
  if (!name || phone.length < 9 || phone.length > 15) return json({ error: 'name or phone' }, 400);
  if (!env.DB) return json({ error: 'no db' }, 503);
  if (await over(env, request, 'lead', 5)) return json({ error: 'limit' }, 429);
  const kind = ['script', 'monthly', 'like'].includes(b.kind) ? b.kind : 'script';
  const row = [name, phone, str(b.sell, 120), str(b.who, 80), str(b.edge, 80), str(b.act, 80), b.lang === 1 || b.lang === 'ne' ? 'ne' : 'en', kind, str(b.like, 40), str(b.script, 4000)];
  await env.DB.prepare('INSERT INTO leads (name, phone, sell, who, edge, act, lang, kind, liked, script) VALUES (?,?,?,?,?,?,?,?,?,?)').bind(...row).run();
  if (env.MAIL && env.ALERT_TO) await alert(env, row).catch(e => console.error('mail', e));
  return json({ ok: true });
}

// Optional email alert: needs Email Routing on the domain and a send_email binding named MAIL.
async function alert(env, [name, phone, sell, , , , lang, kind, liked, script]) {
  const { EmailMessage } = await import('cloudflare:email');
  const text = `New ${kind} lead from Kat\n\n${name}\n+${phone}  https://wa.me/${phone}\nSells: ${sell}\nLang: ${lang}${liked ? `\nLiked: ${liked}` : ''}\n\n${script}`;
  const from = env.ALERT_FROM || 'kat@tractionlabs.tech';
  const raw = [`From: Kat <${from}>`, `To: ${env.ALERT_TO}`, `Subject: New lead: ${name.replace(/[\r\n]/g, ' ')}`, 'Content-Type: text/plain; charset=utf-8', '', text].join('\r\n');
  await env.MAIL.send(new EmailMessage(from, env.ALERT_TO, raw));
}

/* ---------- /leads (private) ---------- */
async function leads(request, env) {
  const want = env.LEADS_PASS;
  const got = (request.headers.get('authorization') || '').replace(/^Basic /, '');
  let pass = '';
  try { pass = atob(got).split(':').slice(1).join(':'); } catch {}
  if (!want || !(await same(pass, want))) return new Response('Login needed', { status: 401, headers: { 'www-authenticate': 'Basic realm="Traction Labs leads"' } });
  const { results } = env.DB ? await env.DB.prepare('SELECT * FROM leads ORDER BY id DESC LIMIT 500').all() : { results: [] };
  const h = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const rows = results.map(r => `<tr><td>${h(r.at)}</td><td><b>${h(r.name)}</b><br><a href="https://wa.me/${h(r.phone)}">+${h(r.phone)}</a></td><td>${h(r.kind)}${r.liked ? `<br><small>liked ${h(r.liked)}</small>` : ''}</td><td>${h(r.sell)}<br><small>${h([r.who, r.edge, r.act].filter(Boolean).join(' · '))}</small></td><td><details><summary>script (${h(r.lang)})</summary><pre>${h(r.script)}</pre></details></td></tr>`).join('');
  const html = `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Leads · Traction Labs</title>
<style>body{font:15px/1.45 system-ui,sans-serif;margin:2rem;color:#101011}table{border-collapse:collapse;width:100%}td,th{border-bottom:1px solid #DEDEDB;padding:.6rem;text-align:left;vertical-align:top}th{font-size:.8rem;color:#5D5E61}small{color:#5D5E61}pre{white-space:pre-wrap;max-width:40rem}a{color:inherit}</style>
<h1>Leads (${results.length})</h1><table><tr><th>When (UTC)</th><th>Who</th><th>Kind</th><th>Business</th><th>Script</th></tr>${rows || '<tr><td colspan=5>No leads yet.</td></tr>'}</table>`;
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex' } });
}

async function same(a, b) {   // constant-time compare via hashes
  const d = s => crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
  const [x, y] = await Promise.all([d(a), d(b)]);
  return crypto.subtle.timingSafeEqual(x, y);
}

/* ---------- static files ---------- */
// Cloudflare's static files ignore Range requests, and Safari won't play a video without them.
async function files(request, env) {
  const res = await env.ASSETS.fetch(request);
  const range = request.headers.get('range');
  if (request.method !== 'GET' || res.status !== 200) return res;
  const headers = new Headers(res.headers);
  headers.set('accept-ranges', 'bytes');
  const m = /^bytes=(\d*)-(\d*)$/.exec(range || '');
  if (!m || (!m[1] && !m[2])) return new Response(res.body, { headers });

  // shortcut: holds the whole file in memory, fine up to Cloudflare's 25 MB file limit
  const file = await res.arrayBuffer();
  const size = file.byteLength;
  const start = m[1] ? +m[1] : Math.max(0, size - +m[2]);
  const end = m[1] && m[2] ? Math.min(+m[2], size - 1) : size - 1;
  if (start > end) return new Response(null, { status: 416, headers: { 'content-range': `bytes */${size}` } });
  headers.set('content-range', `bytes ${start}-${end}/${size}`);
  headers.set('content-length', end - start + 1);
  return new Response(new Uint8Array(file, start, end - start + 1), { status: 206, headers });
}
