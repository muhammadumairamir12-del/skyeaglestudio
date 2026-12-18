import worker from '../cloudflare/worker/src/index.js';

export default async function handler(req, res) {
  try {
    const proto = req.headers['x-forwarded-proto'] || 'https';
    const host = req.headers['x-forwarded-host'] || req.headers.host || 'www.doorskill.com';
    const url = `${proto}://${host}${req.url}`;

    const headers = new Headers();
    for (const [k, v] of Object.entries(req.headers || {})) {
      if (typeof v === 'string') headers.set(k, v);
      else if (Array.isArray(v)) headers.set(k, v.join(','));
    }

    const hasBody = req.method !== 'GET' && req.method !== 'HEAD';
    const body = hasBody && req.body !== undefined
      ? (typeof req.body === 'string' ? req.body : JSON.stringify(req.body))
      : undefined;

    const webReq = new Request(url, { method: req.method, headers, body });
    const webRes = await worker.fetch(webReq, process.env);

    res.status(webRes.status);
    webRes.headers.forEach((val, key) => res.setHeader(key, val));
    const text = await webRes.text();
    res.send(text);
  } catch (err) {
    res.status(500).json({ error: { code: 'internal', message: err.message || 'Server error' } });
  }
}
