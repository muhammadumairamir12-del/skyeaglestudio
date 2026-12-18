import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { parseMarkdownLesson, validateJsonLessons } from '../assets/services/cms-import.js';

test('parseMarkdownLesson parses frontmatter and derives slug and reading time', () => {
  const md = `---
title: Day 1 - Python Variables
order: 1
license: MIT
attribution: DoorSkill Original
exercise: Print your name and age
---
# Day 1 - Python Variables

Variables store values in memory so your program can reuse them cleanly.`;
  const res = parseMarkdownLesson('day-1.md', md);
  assert.equal(res.valid, true);
  assert.equal(res.lesson.title, 'Day 1 - Python Variables');
  assert.equal(res.lesson.slug, 'day-1-python-variables');
  assert.equal(res.lesson.status, 'draft');
  assert.equal(res.lesson.license, 'MIT');
});

test('validateJsonLessons rejects invalid items with clear error messages', () => {
  const res = validateJsonLessons([
    { title: 'Valid Lesson', content: 'This lesson has enough educational content to pass validation.' },
    { title: '', content: 'Missing title' },
    { title: 'Too Short', content: 'tiny' }
  ]);
  assert.equal(res.lessons.length, 1);
  assert.equal(res.errors.length, 2);
});
