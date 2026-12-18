import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {
  LIBRARY_SKILLS,
  LIBRARY_COURSES,
  LIBRARY_SOURCES,
  getLibraryStats
} from '../assets/data/doorskill-library.js';

test('10-skill library covers all 10 skills with Beginner, Intermediate, and Advanced courses', () => {
  assert.equal(LIBRARY_SKILLS.length, 10);
  assert.equal(LIBRARY_COURSES.length, 60);

  const levels = ['Beginner', 'Intermediate', 'Advanced'];
  for (const skill of LIBRARY_SKILLS) {
    const forSkill = LIBRARY_COURSES.filter(c => c.skillId === skill.id);
    assert.equal(forSkill.length, 6, `${skill.name} should have 6 courses (2 per level)`);
    for (const lvl of levels) {
      const count = forSkill.filter(c => c.level === lvl).length;
      assert.equal(count, 2, `${skill.name} should have 2 ${lvl} courses`);
    }
  }
});

test('every course has meaningful lessons, objectives, exercises, quizzes, projects, and draft attribution', () => {
  for (const c of LIBRARY_COURSES) {
    assert.ok(c.id && c.title && c.description, `Course ${c.id} missing core fields`);
    assert.equal(c.status, 'draft', `Imported course ${c.id} must start in draft status`);
    assert.ok(Array.isArray(c.learningObjectives) && c.learningObjectives.length >= 2, `${c.id} needs learningObjectives`);
    assert.ok(Array.isArray(c.modules) && c.modules.length >= 2, `${c.id} needs modules`);
    assert.ok(Array.isArray(c.lessons) && c.lessons.length >= 1, `${c.id} needs lessons`);
    assert.ok(Array.isArray(c.exercises) && c.exercises.length >= 1, `${c.id} needs exercises`);
    assert.ok(Array.isArray(c.quizzes) && c.quizzes.length >= 1, `${c.id} needs quizzes`);
    assert.ok(c.project && c.project.title, `${c.id} needs a real-world project`);
    assert.ok(Array.isArray(c.resourceLinks) && c.resourceLinks.length >= 1, `${c.id} needs resourceLinks`);
    assert.ok(c.sourceAttribution && c.license, `${c.id} needs sourceAttribution and license`);

    for (const l of c.lessons) {
      assert.ok(l.title && l.content && l.content.length > 40, `Lesson ${l.id} has thin content`);
      assert.doesNotMatch(l.content, /coming soon/i, `Lesson ${l.id} must not be a placeholder`);
    }
  }
});

test('source attributions cover all 32 inspected repositories and shared.js lists all 10 skills', () => {
  assert.equal(LIBRARY_SOURCES.length, 32);
  const stats = getLibraryStats();
  assert.equal(stats.skills, 10);
  assert.equal(stats.courses, 60);
  assert.ok(stats.lessons >= 80);

  const shared = fs.readFileSync('assets/shared.js', 'utf8');
  for (const skill of LIBRARY_SKILLS) {
    assert.ok(shared.includes(`id: '${skill.id}'`), `assets/shared.js DS_CATEGORIES missing ${skill.id}`);
  }
});
