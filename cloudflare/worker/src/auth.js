/**
 * Firebase ID Token Verification using Web Crypto API (RS256)
 * Verifies signature against official Google JWK keys, audience, issuer, expiration, and UID.
 * Also provides role & teacher-approval checks backed by Firestore.
 */

const FIREBASE_JWK_URL = 'https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com';

let cachedJwks = null;
let jwksExpiresAt = 0;

function base64UrlToUint8Array(b64u) {
  const pad = '='.repeat((4 - (b64u.length % 4)) % 4);
  const b64 = (b64u + pad).replace(/-/g, '+').replace(/_/g, '/');
  const raw = atob(b64);
  const out = new Uint8Array(raw.length);
  for (let i = 0; i < raw.length; i++) out[i] = raw.charCodeAt(i);
  return out;
}

function decodeJwtPart(b64u) {
  const bytes = base64UrlToUint8Array(b64u);
  return JSON.parse(new TextDecoder().decode(bytes));
}

async function fetchGoogleJwks(forceRefresh = false) {
  const now = Date.now();
  if (!forceRefresh && cachedJwks && now < jwksExpiresAt) {
    return cachedJwks;
  }
  const res = await fetch(FIREBASE_JWK_URL);
  if (!res.ok) {
    throw Object.assign(new Error('Unable to fetch Firebase signing keys.'), { status: 503, code: 'auth-keys-unavailable' });
  }
  const data = await res.json();
  const cc = res.headers.get('Cache-Control') || '';
  const maxAgeMatch = cc.match(/max-age=(\d+)/);
  const ttlSec = maxAgeMatch ? Number(maxAgeMatch[1]) : 3600;
  cachedJwks = data.keys || [];
  jwksExpiresAt = now + (ttlSec * 1000);
  return cachedJwks;
}

/**
 * Verify a Firebase ID token RS256 signature and claims.
 * Supports optional `jwksOverride` for deterministic offline unit tests.
 */
export async function verifyFirebaseIdToken(token, projectId, { jwksOverride = null, nowSec = Math.floor(Date.now() / 1000) } = {}) {
  if (!token || typeof token !== 'string') {
    throw Object.assign(new Error('Missing Firebase ID token.'), { status: 401, code: 'unauthenticated' });
  }
  const parts = token.split('.');
  if (parts.length !== 3) {
    throw Object.assign(new Error('Malformed JWT token.'), { status: 401, code: 'unauthenticated' });
  }

  let header, payload;
  try {
    header = decodeJwtPart(parts[0]);
    payload = decodeJwtPart(parts[1]);
  } catch {
    throw Object.assign(new Error('Invalid JWT encoding.'), { status: 401, code: 'unauthenticated' });
  }

  if (header.alg !== 'RS256' || !header.kid) {
    throw Object.assign(new Error('Unsupported JWT algorithm or missing kid.'), { status: 401, code: 'unauthenticated' });
  }

  let keys = jwksOverride || await fetchGoogleJwks(false);
  let jwk = keys.find(k => k.kid === header.kid);
  if (!jwk && !jwksOverride) {
    keys = await fetchGoogleJwks(true);
    jwk = keys.find(k => k.kid === header.kid);
  }
  if (!jwk) {
    throw Object.assign(new Error('Unknown signing key.'), { status: 401, code: 'unauthenticated' });
  }

  const cryptoKey = await crypto.subtle.importKey(
    'jwk',
    jwk,
    { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' },
    false,
    ['verify']
  );

  const signingInput = new TextEncoder().encode(`${parts[0]}.${parts[1]}`);
  const signature = base64UrlToUint8Array(parts[2]);
  const validSig = await crypto.subtle.verify('RSASSA-PKCS1-v1_5', cryptoKey, signature, signingInput);
  if (!validSig) {
    throw Object.assign(new Error('Invalid token signature.'), { status: 401, code: 'unauthenticated' });
  }

  const expectedIss = `https://securetoken.google.com/${projectId}`;
  if (payload.aud !== projectId) {
    throw Object.assign(new Error('Token audience mismatch.'), { status: 401, code: 'unauthenticated' });
  }
  if (payload.iss !== expectedIss) {
    throw Object.assign(new Error('Token issuer mismatch.'), { status: 401, code: 'unauthenticated' });
  }
  if (!payload.sub || typeof payload.sub !== 'string' || payload.sub.length > 128) {
    throw Object.assign(new Error('Invalid token subject.'), { status: 401, code: 'unauthenticated' });
  }
  if (typeof payload.exp !== 'number' || payload.exp <= nowSec) {
    throw Object.assign(new Error('Firebase ID token expired.'), { status: 401, code: 'token-expired' });
  }
  if (typeof payload.iat !== 'number' || payload.iat > nowSec + 60) {
    throw Object.assign(new Error('Token issued in the future.'), { status: 401, code: 'unauthenticated' });
  }

  return {
    uid: payload.sub,
    email: payload.email || null,
    phone: payload.phone_number || null,
    claims: payload
  };
}

export async function authenticateRequest(request, env) {
  const authHeader = request.headers.get('Authorization') || '';
  const match = authHeader.match(/^Bearer\s+(.+)$/i);
  if (!match) {
    throw Object.assign(new Error('Authorization Bearer token required.'), { status: 401, code: 'unauthenticated' });
  }
  return await verifyFirebaseIdToken(match[1].trim(), env.FIREBASE_PROJECT_ID || 'doorskill-beff1');
}

export async function isAdminUser(fsClient, uid) {
  const [adm, usr] = await Promise.all([
    fsClient.getDoc(`admins/${uid}`),
    fsClient.getDoc(`users/${uid}`)
  ]);
  return Boolean(adm || (usr && usr.role === 'admin'));
}

export async function assertAdminUser(fsClient, uid) {
  if (!(await isAdminUser(fsClient, uid))) {
    throw Object.assign(new Error('Admin privileges required.'), { status: 403, code: 'permission-denied' });
  }
}

export async function isApprovedTeacher(fsClient, uid) {
  const t = await fsClient.getDoc(`teachers/${uid}`);
  return Boolean(t && (t.status === 'approved' || t.status === 'active'));
}
