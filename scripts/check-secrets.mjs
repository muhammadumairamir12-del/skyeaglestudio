import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const IGNORE_DIRS = new Set(['node_modules', '.git', '.vercel', 'scratch', 'build']);
const IGNORE_FILES = new Set(['important keys.txt', 'package-lock.json']);

const PATTERNS = [
  { name: 'Private Key Block', re: /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----[\r\n]+[A-Za-z0-9+/=]{20,}/ },
  { name: 'Service Account JSON', re: /"type"\s*:\s*"service_account"/ },
  { name: 'Stripe Live/Test Secret', re: /\bsk_(?:live|test)_[0-9a-zA-Z]{16,}/ },
  { name: 'GitHub Personal Token', re: /\bghp_[0-9a-zA-Z]{20,}/ },
  { name: 'Slack Token', re: /\bxox[baprs]-[0-9a-zA-Z-]{10,}/ },
  { name: 'Vercel Deploy Hook URL', re: /https:\/\/api\.vercel\.com\/v1\/integrations\/deploy\/[A-Za-z0-9_-]+/ }
];

const findings = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (IGNORE_DIRS.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full);
    } else if (!IGNORE_FILES.has(entry.name) && /\.(js|mjs|cjs|json|html|css|md|txt|toml|rules)$/i.test(entry.name)) {
      const content = fs.readFileSync(full, 'utf8');
      for (const p of PATTERNS) {
        if (p.re.test(content)) {
          findings.push({ file: path.relative(ROOT, full), issue: p.name });
        }
      }
    }
  }
}

walk(ROOT);
if (findings.length > 0) {
  console.warn('⚠️  SECURITY WARNING — Potential secret-like strings detected:');
  for (const f of findings) {
    console.warn(`   - ${f.file}: ${f.issue}`);
  }
  if (process.argv.includes('--strict')) process.exit(1);
} else {
  console.log('✅ Secret scan clean: no private keys or secret tokens found in tracked files.');
}
