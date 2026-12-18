export default function handler(req, res) {
  const fwd = req.headers['x-forwarded-for'];
  const ip = typeof fwd === 'string'
    ? fwd.split(',')[0].trim()
    : (req.headers['x-real-ip'] || req.socket?.remoteAddress || 'unknown');
  const userAgent = String(req.headers['user-agent'] || '').slice(0, 240);
  const country = String(req.headers['x-vercel-ip-country'] || '').slice(0, 10);

  res.setHeader('Cache-Control', 'no-store');
  res.status(200).json({
    ip,
    userAgent,
    country,
    timestamp: new Date().toISOString()
  });
}
