// Cloudflare's static files ignore Range requests, and Safari won't play a video without them.
export default {
  async fetch(request, env) {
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
  },
};
