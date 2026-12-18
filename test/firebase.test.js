import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

test('firebase.json has valid hosting and firestore config without missing functions source', () => {
  const fb = JSON.parse(fs.readFileSync('firebase.json', 'utf8'));
  assert.equal(fb.hosting?.public, '.');
  assert.equal(fb.firestore?.rules, 'firestore.rules');
  assert.equal(fb.firestore?.indexes, 'firestore.indexes.json');
  assert.equal(fb.functions, undefined, 'firebase.json should not point to a non-existent functions/ directory');
});

test('firestore.rules enforces key privilege-escalation and ownership guards', () => {
  const rules = fs.readFileSync('firestore.rules', 'utf8');
  assert.match(rules, /request\.auth\.token\.admin == true/);
  assert.match(rules, /request\.resource\.data\.role == 'student'/);
  assert.match(rules, /match \/certificates\/\{id\}[\s\S]*allow create, update, delete: if isAdmin\(\);/);
  assert.match(rules, /match \/testAnswerKeys\/\{testId\}[\s\S]*allow read: if false;/);
  assert.match(rules, /request\.resource\.data\.enrolledCount == resource\.data\.enrolledCount \+ 1/);
  assert.match(rules, /match \/lessons\/\{lessonId\}[\s\S]*request\.resource\.data\.status == resource\.data\.status/);
  assert.match(rules, /match \/\{document=\*\*\}[\s\S]*allow read, write: if false;/);
  assert.equal(fs.existsSync('storage.rules'), true, 'storage.rules should exist');
  assert.equal(fs.existsSync('.gitignore'), true, '.gitignore should exist');
  assert.equal(fs.existsSync('api/[action].js'), true, 'Vercel /api/[action].js should exist');
});
