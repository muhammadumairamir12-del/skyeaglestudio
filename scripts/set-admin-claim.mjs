/**
 * One-time local script to grant Firebase Auth custom claim { admin: true }.
 * Usage:
 *   1. Download your Firebase Service Account JSON to ./serviceAccountKey.json (git-ignored!)
 *   2. Run: npm install --no-save firebase-admin
 *   3. Run: node scripts/set-admin-claim.mjs admin@doorskill.com
 */
import fs from 'node:fs';
import path from 'node:path';

const targetEmail = process.argv[2];
if (!targetEmail) {
  console.error('Usage: node scripts/set-admin-claim.mjs <admin-email>');
  process.exit(1);
}

const keyPath = process.env.GOOGLE_APPLICATION_CREDENTIALS || path.join(process.cwd(), 'serviceAccountKey.json');
if (!fs.existsSync(keyPath)) {
  console.error(`Service account key not found at ${keyPath}. Download it from Firebase Console -> Project Settings -> Service accounts.`);
  process.exit(1);
}

const { initializeApp, cert } = await import('firebase-admin/app');
const { getAuth } = await import('firebase-admin/auth');

const serviceAccount = JSON.parse(fs.readFileSync(keyPath, 'utf8'));
initializeApp({ credential: cert(serviceAccount) });

const user = await getAuth().getUserByEmail(targetEmail);
await getAuth().setCustomUserClaims(user.uid, { admin: true });
console.log(`✅ Custom claim { admin: true } granted to ${user.email} (UID: ${user.uid}).`);
console.log('The user must sign out and sign back in to refresh their ID token.');
