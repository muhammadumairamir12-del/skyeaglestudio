/**
 * Firestore REST API v1 Client for Cloudflare Workers
 * Signs Service Account JWTs via Web Crypto API (zero paid services or Node SDKs).
 */

let cachedAccessToken = null;
let accessTokenExpiresAt = 0;

function toBase64Url(strOrBytes) {
  const bytes = typeof strOrBytes === 'string' ? new TextEncoder().encode(strOrBytes) : strOrBytes;
  let bin = '';
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function pemToArrayBuffer(pem) {
  const clean = pem
    .replace(/\\n/g, '\n')
    .replace(/-----BEGIN PRIVATE KEY-----/g, '')
    .replace(/-----END PRIVATE KEY-----/g, '')
    .replace(/\s+/g, '');
  const bin = atob(clean);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes.buffer;
}

export async function getServiceAccountAccessToken(env) {  const now = Math.floor(Date.now() / 1000);
  if (cachedAccessToken && now < accessTokenExpiresAt - 60) {
    return cachedAccessToken;
  }
  const clientEmail = env.FIREBASE_CLIENT_EMAIL;
  const privateKeyPem = env.FIREBASE_PRIVATE_KEY;
  if (!clientEmail || !privateKeyPem) {
    throw Object.assign(new Error('Missing Firebase service account secrets in Worker environment.'), { status: 500, code: 'server-misconfigured' });
  }

  const header = toBase64Url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const claim = toBase64Url(JSON.stringify({
    iss: clientEmail,
    scope: 'https://www.googleapis.com/auth/cloud-platform',
    aud: 'https://oauth2.googleapis.com/token',
    iat: now,
    exp: now + 3600
  }));

  const key = await crypto.subtle.importKey(
    'pkcs8',
    pemToArrayBuffer(privateKeyPem),
    { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sigBuf = await crypto.subtle.sign('RSASSA-PKCS1-v1_5', key, new TextEncoder().encode(`${header}.${claim}`));
  const jwt = `${header}.${claim}.${toBase64Url(new Uint8Array(sigBuf))}`;

  const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: `grant_type=urn%3Aietf%3Aparams%3Aoauth%3Agrant-type%3Ajwt-bearer&assertion=${encodeURIComponent(jwt)}`
  });
  if (!tokenRes.ok) {
    const errText = await tokenRes.text();
    throw Object.assign(new Error(`Google OAuth token error: ${errText}`), { status: 502, code: 'oauth-failed' });
  }
  const tok = await tokenRes.json();
  cachedAccessToken = tok.access_token;
  accessTokenExpiresAt = now + (tok.expires_in || 3600);
  return cachedAccessToken;
}

export class ServerTimestampSentinel {}
export class IncrementSentinel { constructor(amount) { this.amount = amount; } }
export class ArrayUnionSentinel { constructor(elements) { this.elements = elements; } }

export const serverTimestamp = () => new ServerTimestampSentinel();
export const increment = (n) => new IncrementSentinel(n);
export const arrayUnion = (...els) => new ArrayUnionSentinel(els);

export function toFirestoreValue(val) {
  if (val === null || val === undefined) return { nullValue: null };
  if (val instanceof Date) return { timestampValue: val.toISOString() };
  if (typeof val === 'boolean') return { booleanValue: val };
  if (typeof val === 'number') {
    return Number.isInteger(val) ? { integerValue: String(val) } : { doubleValue: val };
  }
  if (typeof val === 'string') return { stringValue: val };
  if (Array.isArray(val)) return { arrayValue: { values: val.map(toFirestoreValue) } };
  if (typeof val === 'object') {
    const fields = {};
    for (const [k, v] of Object.entries(val)) {
      if (v === undefined || v instanceof ServerTimestampSentinel || v instanceof IncrementSentinel || v instanceof ArrayUnionSentinel) continue;
      fields[k] = toFirestoreValue(v);
    }
    return { mapValue: { fields } };
  }
  return { stringValue: String(val) };
}

export function fromFirestoreValue(v) {
  if (!v || typeof v !== 'object') return null;
  if ('nullValue' in v) return null;
  if ('booleanValue' in v) return v.booleanValue;
  if ('integerValue' in v) return Number(v.integerValue);
  if ('doubleValue' in v) return Number(v.doubleValue);
  if ('stringValue' in v) return v.stringValue;
  if ('timestampValue' in v) return v.timestampValue;
  if ('arrayValue' in v) return (v.arrayValue.values || []).map(fromFirestoreValue);
  if ('mapValue' in v) {
    const out = {};
    for (const [k, mv] of Object.entries(v.mapValue.fields || {})) {
      out[k] = fromFirestoreValue(mv);
    }
    return out;
  }
  return null;
}

export function fromFirestoreDoc(docJson) {
  if (!docJson || !docJson.fields) return null;
  const out = {};
  for (const [k, v] of Object.entries(docJson.fields)) {
    out[k] = fromFirestoreValue(v);
  }
  if (docJson.name) {
    const segs = docJson.name.split('/');
    out._id = segs[segs.length - 1];
  }
  return out;
}

function extractFieldTransforms(docPath, dataObj) {
  const transforms = [];
  const plainFields = {};
  for (const [k, v] of Object.entries(dataObj)) {
    if (v instanceof ServerTimestampSentinel) {
      transforms.push({ fieldPath: k, setToServerValue: 'REQUEST_TIME' });
    } else if (v instanceof IncrementSentinel) {
      transforms.push({ fieldPath: k, increment: toFirestoreValue(v.amount) });
    } else if (v instanceof ArrayUnionSentinel) {
      transforms.push({ fieldPath: k, appendMissingElements: { values: v.elements.map(toFirestoreValue) } });
    } else if (v !== undefined) {
      plainFields[k] = toFirestoreValue(v);
    }
  }
  return { plainFields, transforms };
}

export function createFirestoreClient(env) {
  const projectId = env.FIREBASE_PROJECT_ID || 'doorskill-beff1';
  const baseDocUrl = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents`;
  const baseDbPath = `projects/${projectId}/databases/(default)/documents`;

  async function authedFetch(url, options = {}) {
    const token = await getServiceAccountAccessToken(env);
    const res = await fetch(url, {
      ...options,
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
        ...(options.headers || {})
      }
    });
    return res;
  }

  return {
    projectId,

    async getDoc(docPath) {
      const res = await authedFetch(`${baseDocUrl}/${docPath}`);
      if (res.status === 404) return null;
      if (!res.ok) throw new Error(`Firestore getDoc(${docPath}) failed: ${await res.text()}`);
      const json = await res.json();
      return fromFirestoreDoc(json);
    },

    async setDoc(docPath, data, { merge = false } = {}) {
      return await this.commitWrites([{ type: 'set', path: docPath, data, merge }]);
    },

    async updateDoc(docPath, data) {
      return await this.commitWrites([{ type: 'update', path: docPath, data }]);
    },

    async addDoc(colPath, data) {
      const id = crypto.randomUUID().replace(/-/g, '').slice(0, 20);
      await this.setDoc(`${colPath}/${id}`, data);
      return id;
    },

    async queryCollection(colPath, filters = []) {
      const parts = colPath.split('/');
      const collectionId = parts.pop();
      const parentPath = parts.length ? `${baseDocUrl}/${parts.join('/')}` : baseDocUrl;

      const structuredQuery = {
        from: [{ collectionId }]
      };
      if (filters.length === 1) {
        const f = filters[0];
        structuredQuery.where = {
          fieldFilter: {
            field: { fieldPath: f.field },
            op: f.op || 'EQUAL',
            value: toFirestoreValue(f.value)
          }
        };
      } else if (filters.length > 1) {
        structuredQuery.where = {
          compositeFilter: {
            op: 'AND',
            filters: filters.map(f => ({
              fieldFilter: {
                field: { fieldPath: f.field },
                op: f.op || 'EQUAL',
                value: toFirestoreValue(f.value)
              }
            }))
          }
        };
      }

      const res = await authedFetch(`${parentPath}:runQuery`, {
        method: 'POST',
        body: JSON.stringify({ structuredQuery })
      });
      if (!res.ok) throw new Error(`Firestore runQuery(${colPath}) failed: ${await res.text()}`);
      const arr = await res.json();
      return arr.filter(r => r.document).map(r => fromFirestoreDoc(r.document));
    },

    async commitWrites(ops = []) {
      if (!ops.length) return;
      const writes = [];
      for (const op of ops) {
        const fullName = `${baseDbPath}/${op.path}`;
        const { plainFields, transforms } = extractFieldTransforms(op.path, op.data || {});
        const fieldPaths = Object.keys(plainFields);

        if (op.type === 'update') {
          if (fieldPaths.length > 0) {
            writes.push({
              update: { name: fullName, fields: plainFields },
              updateMask: { fieldPaths },
              currentDocument: { exists: true }
            });
          }
          if (transforms.length > 0) {
            writes.push({ transform: { document: fullName, fieldTransforms: transforms } });
          }
        } else {
          // set (overwrite or merge)
          const w = { update: { name: fullName, fields: plainFields } };
          if (op.merge) {
            w.updateMask = { fieldPaths };
          }
          writes.push(w);
          if (transforms.length > 0) {
            writes.push({ transform: { document: fullName, fieldTransforms: transforms } });
          }
        }
      }

      const res = await authedFetch(`${baseDocUrl}:commit`, {
        method: 'POST',
        body: JSON.stringify({ writes })
      });
      if (!res.ok) throw new Error(`Firestore commit failed: ${await res.text()}`);
      return await res.json();
    }
  };
}
