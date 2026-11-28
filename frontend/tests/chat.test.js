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

test('every browsable question is unique and every project-specific reply keeps its context', () => {
  const all = FAQ_GROUPS.flatMap((g) => g.questions);
  assert.equal(new Set(all).size, all.length);
  for (const p of PROJECTS) {
    const group = FAQ_GROUPS.find((g) => g.title === p.title);
    for (const q of group.questions) assert.equal(answerQuestion(q).projectId, p.id, q);
  }
});

for (const [question, expected, project] of [
  ['which database does the food ordering project use?', 'Neon'],
  ['where is it hosted?', 'Render', 'hungryhub'],
  ['what about purchase prices?', 'purchase', 'hungryhub'],
  ['how many tracks can I add to a NexTune playlist?', '5–30'],
  ['how many mixes can I save?', 'ten', 'nextune'],
  ['keyboard controls?', 'Space', 'nextune'],
  ['how do you calculate the Circle Accuracy score?', 'standard deviation'],
  ['best score storage', 'sessionStorage', 'circle-accuracy'],
  ['what is React?', 'library'],
  ['can you tell me about React?', 'Component-driven'],
  ['Python for projects?', 'don’t list it'],
  ['request a quote', 'scope'],
  ['dark mode', 'sun or moon'],
]) {
  test('expanded FAQ: ' + question, () => assert.ok(answerQuestion(question, project).text.includes(expected)));
}

test('two known questions can be answered together', () => {
  const result = answerQuestion('What is his email and phone number?');
  assert.match(result.text, /Email Manoj/);
  assert.match(result.text, /reveal phone/);
});

test('unlisted questions offer direct contact even if they mention a known subject', () => {
  for (const [q, context] of [
    ['Who is his brother?'], ['How many paid users does NexTune have?'],
    ['What is the weather at his college?'], ['What is the budget of HungryHub?'],
    ['Who won the election?'], ['What is the revenue?', 'nextune'], ['What is his home address?'],
    ['What is the password for his GitHub?'], ['Does he use Rust?'], ['What is the price of React?'],
  ]) {
    const result = answerQuestion(q, context);
    assert.ok(result.text.includes('contact Manoj directly'), q);
    assert.deepEqual(result.links.map((l) => l.href), ['#contact', 'mailto:' + PROFILE.email], q);
  }
});
