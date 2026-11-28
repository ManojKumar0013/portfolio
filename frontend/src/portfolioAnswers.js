import { CV_URL, FOCUS, PROFILE, PROJECTS, SKILLS, SKILL_DESCRIPTIONS } from './data.js';

const projects = PROJECTS.filter((p) => p.status === 'live');
const skills = SKILLS.flatMap((g) => g.items);
const link = (href, label) => ({ href, label });
const about = link('#about', 'About Manoj');
const focus = link('#focus', 'Interests & focus');
const stack = link('#skills', 'Explore skills');
const work = link('#projects', 'View projects');
const contact = link('#contact', 'Contact Manoj');
const email = link('mailto:' + PROFILE.email, 'Email Manoj');
const github = link(PROFILE.github, 'GitHub');
const linkedin = link(PROFILE.linkedin, 'LinkedIn');

function normalize(text) {
  return text.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    .replace(/c\+\+|c plus plus/g, 'cpp').replace(/c#/g, 'csharp').replace(/\.net\b/g, 'dotnet')
    .replace(/['’]/g, '').replace(/[^a-z0-9]+/g, ' ').trim()
    .replace(/\b(?:react js|reactjs)\b/g, 'react').replace(/\b(?:next js|nextjs)\b/g, 'nextjs')
    .replace(/\b(?:express js|expressjs)\b/g, 'express').replace(/\b(?:vue js|vuejs)\b/g, 'vue')
    .replace(/\bjs\b/g, 'javascript').replace(/\bts\b/g, 'typescript')
    .replace(/\bpostgres\b/g, 'postgresql').replace(/\bmongo db\b/g, 'mongodb')
    .replace(/\b(?:visual studio code|vscode)\b/g, 'vs code');
}

const hasName = (q, name) => (' ' + q + ' ').includes(' ' + normalize(name) + ' ');
const reply = (text, ...links) => ({ text, links });
const projectList = projects.map((p) => p.title + ' — ' + p.blurb).join('\n\n');
const intro = `${PROFILE.fullName} is a ${PROFILE.degree} student at ${PROFILE.campus}. His goal is ${PROFILE.goal}.`;

// The same entries supply the visible FAQ menu and the answers to typed questions.
// Specific FAQs come before broader ones, so "college name" resolves to education.
function faq(question, keywords, answer) { return { question, keywords, answer }; }

const education = [
  faq('When is his expected graduation?', /\b(batch|cohort|graduat\w*|passing year|pass out|which year|what year|start year)\b/,
    reply(`His degree batch is ${PROFILE.batch} at ${PROFILE.campus}.`, about)),
  faq('Where does Manoj study?', /\b(university|college|campus|school|located|location|based|where.*stud(?:y|ies|ying)|amritapuri|kerala)\b/,
    reply(`Manoj studies at ${PROFILE.campus}, in Kerala, India. His program is ${PROFILE.degree}.`, about)),
  faq('What degree is he pursuing?', /\b(education|educational|degree|pursu\w*|course|major|branch|qualification\w*|b ?tech|cse|student|academic background|studying|studies)\b/,
    reply(`He is pursuing ${PROFILE.degree} at ${PROFILE.campus} (batch ${PROFILE.batch}).`, about)),
];
const profile = [
  faq('What is Manoj’s full name?', /\b((?:full|real|complete|his|your|manoj(?:s| kumars?)?) name|name of manoj|fullname)\b|^name$/,
    reply(`His full name is ${PROFILE.fullName}.`, about)),
  faq('What is his career goal?', /\b(goals?|ambition\w*|aims?|aspir\w*|career plans?|future plans?|want.*become)\b/,
    reply(`Manoj’s goal is ${PROFILE.goal}. He is building his foundation in data structures, operating systems and computer networks.`, about)),
  faq('What are his strengths?', /\b(strengths?|problem solving|logical thinking|soft skills|why hire|good at)\b/,
    reply('Manoj works on problem-solving, logical thinking and coding. His projects show how he connects an interface to application logic and data.', about, work)),
  faq('Who is Manoj?', /\b(who is|about (?:me|him|you|yourself|manoj)|describe (?:him|yourself|manoj)|introduc\w*|background|bio|summary|what (?:do you|does he) do|role)\b|^(manoj( kumar)?|about|profile)$/,
    reply(intro, about)),
];
const career = [
  faq('Does he have professional experience?', /\b(work experience|industry experience|professional experience|years? of experience|experience|employment history|employer)\b/,
    reply('The portfolio showcases student projects. It does not list an employer or a length of professional experience. You can review his work or ask him directly.', work, contact)),
  faq('Is he available for an internship or freelance work?', /\b(internships?|intern|jobs?|hiring|hire|freelanc\w*|availability|available|open to work|opportunities|opportunity|collaborat\w*|rates?|salary)\b/,
    reply(`For internships, freelance work or collaboration, email Manoj at ${PROFILE.email} to confirm his availability and terms.`, email, contact)),
  faq('Where can I download his résumé?', /\b(resume|cv|curriculum vitae)\b/,
    CV_URL ? reply('You can download Manoj’s CV here.', link(CV_URL, 'Download CV'))
      : reply('His CV is listed as coming soon. Email Manoj to request a copy.', email)),
  faq('Does he list certifications or awards?', /\b(certifi\w*|awards?|achievements?|hackathons?)\b/,
    reply('The portfolio does not list awards or certifications. His featured projects include demos and source code you can explore.', work, contact)),
  faq('Is his GPA published?', /\b(cgpa|gpa|grades?|marks|percentage)\b/,
    reply('His grades are not published in the portfolio. You can contact Manoj for academic details.', contact)),
];
const contacts = [
  faq('How can I call him?', /\b(phone|mobile|call|telephone|whatsapp|contact number)\b/,
    reply('Open Contact and choose “Click to reveal phone” to see Manoj’s published number.', contact)),
  faq('Where is his GitHub profile?', /\b(github|git hub)\b/, reply('You can explore Manoj’s repositories on GitHub.', github)),
  faq('How do I find him on LinkedIn?', /\b(linkedin|linked in)\b/, reply('Here is Manoj’s LinkedIn profile.', linkedin)),
  faq('Where are his social profiles?', /\b(socials?|profiles|social media)\b/, reply('You can find Manoj on GitHub and LinkedIn.', github, linkedin)),
  faq('What is his email address?', /\b(email|e mail|mail|contact|reach|message|get in touch|connect)\b/,
    reply(`Email Manoj at ${PROFILE.email}, or send a message from the portfolio’s contact section.`, email, contact)),
];
const focusPatterns = {
  'Full-stack systems': /\b(full stack|fullstack|end to end)\b/,
  'AI & interaction': /\b(ai|ml|artificial intelligence|machine learning)\b/,
  'Security mindset': /\b(security|secure software|cyber ?security|ethical hacking|secure design)\b/,
  'Computer science': /\b(computer science|core cs|fundamentals|dsa|algorithms|data structures|operating systems|dbms|computer networks)\b/,
};
const focusAreas = FOCUS.map((f) => faq('What interests him about ' + f.title.toLowerCase() + '?',
  focusPatterns[f.title] || /$^/, reply(`Manoj on ${f.title.toLowerCase()}: “${f.text}”`, focus)));
const interests = [...focusAreas, faq('What is he currently learning?', /\b(interests?|interested|focus|learning|exploring|passions?|motivates|hobbies)\b/,
  reply('His technical interests include ' + FOCUS.map((f) => f.title.toLowerCase()).join(', ') + '.', focus))];

const groupPatterns = {
  Web: /\b(web|front ?end|ui technologies)\b/, Backend: /\b(back ?end|server side)\b/,
  Databases: /\b(databases?|data storage)\b/, Tools: /\b(tools?|editors?|ide|version control)\b/,
  Languages: /\b(languages?|programming|coding languages?)\b/,
};
const skillGroups = SKILLS.map((g) => faq(`Which ${g.group.toLowerCase()} skills does he list?`, groupPatterns[g.group] || /$^/,
  reply(g.group + ' skills include ' + g.items.map((s) => s.name).join(', ') + '.', stack)));
const skillFaqs = [...skillGroups, faq('What are his technical skills?', /\b(skills?|stack|technologies|toolkit|frameworks?|expertise|what can (he|you) do)\b/,
  reply(SKILLS.map((g) => g.group + ': ' + g.items.map((s) => s.name).join(', ')).join('\n'), stack))];
const site = [
  faq('How do I switch portfolio modes?', /\b(robot|robotic|main mode|switch modes?|3d mode)\b/,
    reply('Use the mode switch at the bottom of the page to move between Main Mode and the interactive robot arm. In Robot Arm Mode, select a section on the floor.')),
  faq('How was this portfolio built?', /\b(this (website|site|portfolio)|portfolio (website|stack|built|made)|website.*built)\b/,
    reply('The portfolio uses React and Vite. Three.js powers the interactive robot arm. Main Mode includes the portfolio sections and this FAQ chat.')),
  faq('How does this chatbot work?', /\b(chatbot|faq|faqs|assistant|chat work|what can i ask|help)\b|^who are you$/,
    reply('I match questions and keywords to Manoj’s published portfolio. Try a skill like “Python”, a project name, or choose a question under Browse FAQs.')),
];

const projectAliases = {
  'circle-accuracy': /\b(circle|drawing game|browser game)\b/,
  hungryhub: /\b(hungry hub|food (ordering|delivery)|restaurant app)\b/,
  nextune: /\b(nex tune|music (app|project|website)|playlist|mood driven)\b/,
};

function projectAnswer(p, q) {
  const demo = link(p.live, 'Open live demo');
  const source = link(p.source, 'Source code');
  const result = { projectId: p.id };
  if (/\b(source|repo|repository|github|code)\b/.test(q)) return { ...result, ...reply('Here’s the source code for ' + p.title + '.', source) };
  if (/\b(demo|try|preview|live|play|open|link|visit)\b/.test(q)) return { ...result, ...reply('You can try ' + p.title + ' in your browser.', demo) };
  if (/\b(stack|built with|technolog\w*|tech|frameworks?|languages?|use[ds]?|database)\b/.test(q)) {
    return { ...result, ...reply(p.title + ' uses ' + p.tags.join(', ') + '.', source) };
  }
  return { ...result, ...reply(p.title + ' — ' + p.blurb + '\n\nBuilt with ' + p.tags.join(', ') + '.', demo, source) };
}

const projectQuestions = ['What has he built?', 'How many projects are featured?', ...projects.map((p) => 'What is ' + p.title + '?')];
const catalog = [
  { title: 'About Manoj', entries: profile }, { title: 'Education', entries: education },
  { title: 'Skills', entries: skillFaqs }, { title: 'Interests', entries: interests },
  { title: 'Projects', questions: projectQuestions }, { title: 'Career & résumé', entries: career },
  { title: 'Contact', entries: contacts }, { title: 'Using the portfolio', entries: site },
];

const faqByQuestion = new Map(catalog.flatMap(({ entries = [] }) =>
  entries.map((entry) => [normalize(entry.question), entry.answer])));
export const FAQ_GROUPS = catalog.map(({ title, entries, questions }) =>
  ({ title, questions: questions || entries.map((entry) => entry.question) }));

function matchFaq(entries, q) { return entries.find((e) => e.keywords.test(q))?.answer; }

export function answerQuestion(question, previousProjectId) {
  const q = normalize(question);
  const exact = faqByQuestion.get(q);
  if (exact) return exact;
  const named = projects.filter((p) => hasName(q, p.title) || hasName(q, p.id) || projectAliases[p.id]?.test(q));
  if (named.length > 1) return reply(named.map((p) => p.title + ': ' + p.blurb + ' It uses ' + p.tags.join(', ') + '.').join('\n\n'),
    ...named.map((p) => link(p.live, p.title + ' demo')));
  if (named.length) return projectAnswer(named[0], q);
  const previous = projects.find((p) => p.id === previousProjectId);
  if (previous && (/\b(its|this project|that project|it|that one|this one)\b/.test(q) && /\b(stack|tech\w*|work|does|source|use[ds]?|built|demo|repo|play|try|link|features?)\b/.test(q)
    || /^(?:(?:show|send|give|open|share) (?:me )?)?(?:the )?(?:source(?: code)?|demo|live demo|stack|link|repo|tell me more)$/.test(q))) {
    return projectAnswer(previous, q);
  }

  const projectQuery = /\b(projects?|built|builds|created|made|examples of (?:his |your )?work)\b/.test(q);
  if (/\b(how many|number of|count)\b/.test(q) && projectQuery) return reply(
    `There are ${projects.length} featured projects: ${projects.map((p) => p.title).join(', ')}.`, work);

  // Specific project and technology names take precedence over broad catalog topics.
  const siteAnswer = matchFaq(site, q);
  if (siteAnswer) return siteAnswer;
  const group = SKILLS.find((g) => groupPatterns[g.group]?.test(q));
  const relevant = projects.filter((p) => p.tags.some((tag) => hasName(q, tag)));
  const namedSkills = skills.filter((s) => hasName(q, s.name));
  if (projectQuery) {
    if (relevant.length === 1) return projectAnswer(relevant[0], '');
    if (relevant.length) return reply(relevant.map((p) => p.title + ' — ' + p.blurb).join('\n\n'), work);
    if (namedSkills.length) return reply('The skills section lists ' + namedSkills.map((s) => s.name).join(', ') +
      ', but the featured projects don’t list it in their stacks.', stack, work);
    if (group) {
      const names = group.items.map((s) => s.name);
      const examples = projects.filter((p) => p.tags.some((tag) => names.includes(tag)));
      if (examples.length) return reply(examples.map((p) =>
        p.title + ' uses ' + p.tags.filter((tag) => names.includes(tag)).join(', ') + '.').join('\n'), work);
    }
    if (/\bfull ?stack\b/.test(q)) return reply(projects.filter((p) => p.blurb.includes('full-stack')).map((p) => p.title + ' — ' + p.blurb).join('\n') || projectList, work);
    return reply(projectList, work);
  }
  const careerAnswer = matchFaq(career, q);
  if (careerAnswer) return careerAnswer;
  if (/\bgithub\b/.test(q) && /\blinked ?in\b/.test(q)) return reply('Here are Manoj’s profiles.', github, linkedin);
  const contactAnswer = matchFaq(contacts, q);
  if (contactAnswer) return contactAnswer;
  if (namedSkills.length) return reply(namedSkills.map(({ name }) => name + ' — ' + SKILL_DESCRIPTIONS[name]).join('\n\n'), stack);
  if (relevant.length) return reply(relevant.map((p) => p.title + ' uses ' + p.tags.filter((tag) => hasName(q, tag)).join(', ') + '.').join(' '), work);

  const topic = matchFaq(education, q) || matchFaq(skillGroups, q) || matchFaq(interests, q) || matchFaq(skillFaqs, q) || matchFaq(profile, q);
  if (topic) return topic;
  if (/^(hi|hello|hey|good morning|good evening)( there| manoj)?$/.test(q)) return reply('Hi! Ask me about Manoj’s skills or projects, or pick a question under Browse FAQs.');
  if (/^(thanks|thank you|thx)( so much)?$/.test(q)) return { text: 'You’re welcome!', projectId: previousProjectId };
  return reply('I don’t have a published answer for that yet. Choose a question under Browse FAQs, or ask Manoj directly.', contact);
}
