import assert from 'node:assert/strict';
import test from 'node:test';
import { PROFILE, PROJECTS, SKILLS } from '../src/data.js';
import { answerQuestion, FAQ_GROUPS } from '../src/portfolioAnswers.js';

const examples = [
  ['manoj full name', PROFILE.fullName], ['Who is Manoj?', PROFILE.degree],
  ['his university name?', PROFILE.campus], ['qualification', PROFILE.degree], ['graduation year', PROFILE.batch],
  ['career plan', PROFILE.goal], ['problem solving', 'logical thinking'],
  ['What are his programming languages?', 'C++'], ['front-end skills', 'JavaScript'],
  ['backend', 'Flask'], ['database skills', 'PostgreSQL'], ['IDE', 'VS Code'],
  ['Does he use React.js?', 'Component-driven'], ['résumé', 'CV'], ['python', 'automation'],
  ['C plus plus', 'systems thinking'], ['Does he use JS?', 'browser'],
  ['cyber security interest', 'ethical hacking'], ['AI and ML', 'intelligent systems'],
  ['core CS subjects', 'operating systems'], ['full-stack', 'interfaces'],
  ['TypeScript project?', 'HungryHub'], ['food ordering project', 'HungryHub'],
  ['music app', 'NexTune'], ['drawing game', 'Circle Accuracy'],
  ['How many projects are featured?', String(PROJECTS.length)],
  ['Do you have an internship?', PROFILE.email], ['CGPA', 'grades'],
  ['certifications', 'certifications'], ['work experience', 'experience'],
  ['email id', PROFILE.email], ['contact number', 'reveal phone'], ['What are his hobbies?', 'technical interests'],
  ['portfolio stack', 'Three.js'], ['robot mode', 'mode switch'], ['help', 'Browse FAQs'],
  ['Do you know his favorite pizza?', 'don’t have a published answer'],
];
for (const [question, expected] of examples) {
  test(question, () => assert.ok(answerQuestion(question).text.includes(expected), expected));
}

test('all menu questions and published skills produce an answer', () => {
  for (const { questions } of FAQ_GROUPS) for (const q of questions) {
    assert.doesNotMatch(answerQuestion(q).text, /don’t have a published answer/, q);
  }
  for (const { items } of SKILLS) for (const { name } of items) {
    assert.ok(answerQuestion('Tell me about ' + name).text.includes(name), name);
  }
});

test('project follow-ups use the active project and a new named project takes precedence', () => {
  for (const p of PROJECTS) {
    const context = answerQuestion(p.title).projectId;
    assert.equal(context, p.id);
    assert.equal(answerQuestion('Show me the source', context).links[0].href, p.source);
    assert.equal(answerQuestion('Show me the demo', context).links[0].href, p.live);
    assert.ok(answerQuestion('What is its stack?', context).text.includes(p.tags.join(', ')));
    assert.match(answerQuestion('manoj full name', context).text, /B\. Manoj Kumar/);
  }
  assert.equal(answerQuestion('NexTune', 'hungryhub').projectId, 'nextune');
  assert.match(answerQuestion('Compare HungryHub and NexTune').text, /HungryHub[^]*NexTune/);
});

test('technology filters and links resolve to the published entries', () => {
  assert.equal(answerQuestion('Which project uses React?').projectId, 'hungryhub');
  assert.match(answerQuestion('projects using Python').text, /don’t list it/);
  assert.doesNotMatch(answerQuestion('JavaScript projects').text, /HungryHub/);
  assert.deepEqual(answerQuestion('GitHub and LinkedIn').links.map((l) => l.href), [PROFILE.github, PROFILE.linkedin]);
});
