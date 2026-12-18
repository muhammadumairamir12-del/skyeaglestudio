import test from 'node:test';
import assert from 'node:assert/strict';
import { checkCourseQuality } from '../scripts/publish-courses.mjs';

test('checkCourseQuality rejects placeholder text and too-few lessons, passes real courses', () => {
  const bad = checkCourseQuality(
    { title: 'Test Course', description: 'Short' },
    [{ title: 'L1', content: 'Coming soon...' }],
    { minLessons: 3 }
  );
  assert.equal(bad.passed, false);
  assert.ok(bad.failures.includes('missing-or-short-description'));
  assert.ok(bad.failures.some(f => f.startsWith('too-few-lessons')));

  const good = checkCourseQuality(
    { title: 'Python Basics', description: 'A complete beginner-friendly Python programming course with examples.' },
    [
      { title: 'Variables', content: 'Variables store values in memory. For example, x = 10 stores an integer cleanly.' },
      { title: 'Loops', content: 'For loops iterate over sequences such as lists and ranges in Python.' },
      { title: 'Functions', content: 'Functions group reusable logic using the def keyword and return values.' }
    ],
    { minLessons: 3 }
  );
  assert.equal(good.passed, true);
});
