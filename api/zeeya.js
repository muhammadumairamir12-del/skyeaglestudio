import { handleZeeyaRequest } from './_zeeya-core.js';

export default async function handler(req, res) {
  try {
    const forwarded = req.headers['x-forwarded-for'];
    const clientIp = typeof forwarded === 'string'
      ? forwarded.split(',')[0].trim()
      : (req.socket?.remoteAddress || 'unknown');

    let body = req.body;
    if (typeof body === 'string') {
      try { body = JSON.parse(body); } catch { body = {}; }
    }

    const result = await handleZeeyaRequest({
      method: req.method,
      headers: req.headers || {},
      body: body || {},
      clientIp,
      env: process.env
    });

    res.status(result.status).json(result.data);
  } catch (err) {
    const status = err.status || 500;
    res.status(status).json({
      error: {
        code: err.code || 'internal',
        message: err.message || 'Zeeya server error.'
      }
    });
  }
}
