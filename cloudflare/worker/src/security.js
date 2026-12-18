/**
 * Security, CORS, Input Validation & Free-Tier Rate Limiting
 */

const rateBuckets = new Map();

export function buildCorsHeaders(request, env) {
  const origin = request.headers.get('Origin') || '';
  const allowed = (env.ALLOWED_ORIGINS || '')
    .split(',')
    .map(s => s.trim())
    .filter(Boolean);

  const isLocal = /^http:\/\/(127\.0\.0\.1|localhost)(:\d+)?$/.test(origin);
  const allowOrigin = (allowed.includes(origin) || isLocal) ? origin : (allowed[0] || '*');

  return {
    'Access-Control-Allow-Origin': allowOrigin,
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Max-Age': '86400',
    'Vary': 'Origin'
  };
}

export function jsonResponse(data, status = 200, corsHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...corsHeaders
    }
  });
}

export function errorResponse(code, message, status = 400, corsHeaders = {}) {
  return jsonResponse({ error: { code, message } }, status, corsHeaders);
}

/**
 * Lightweight in-isolate sliding-window rate limiter (zero external paid KV/DO required).
 * Protects Worker CPU & Firestore quota on Free tier.
 */
export function checkRateLimit(key, maxRequests = 30, windowMs = 60000) {
  const now = Date.now();
  const bucket = rateBuckets.get(key) || { count: 0, resetAt: now + windowMs };
  if (now > bucket.resetAt) {
    bucket.count = 0;
    bucket.resetAt = now + windowMs;
  }
  bucket.count += 1;
  rateBuckets.set(key, bucket);
  if (rateBuckets.size > 5000) {
    for (const [k, v] of rateBuckets.entries()) {
      if (now > v.resetAt) rateBuckets.delete(k);
    }
  }
  return {
    allowed: bucket.count <= maxRequests,
    remaining: Math.max(0, maxRequests - bucket.count),
    resetAt: bucket.resetAt
  };
}

export async function parseJsonBody(request, maxBytes = 65536) {
  const lenHeader = Number(request.headers.get('Content-Length') || 0);
  if (lenHeader > maxBytes) {
    throw Object.assign(new Error('Request payload too large.'), { status: 413, code: 'payload-too-large' });
  }
  const text = await request.text();
  if (text.length > maxBytes) {
    throw Object.assign(new Error('Request payload too large.'), { status: 413, code: 'payload-too-large' });
  }
  if (!text) return {};
  try {
    return JSON.parse(text);
  } catch {
    throw Object.assign(new Error('Invalid JSON body.'), { status: 400, code: 'invalid-json' });
  }
}

export function assertNonEmptyString(val, fieldName, maxLen = 200) {
  if (typeof val !== 'string' || !val.trim() || val.trim().length > maxLen) {
    throw Object.assign(new Error(`Invalid ${fieldName}.`), { status: 400, code: 'invalid-argument' });
  }
  return val.trim();
}
