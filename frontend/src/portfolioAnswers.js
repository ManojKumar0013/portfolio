import { faqGlossary } from './faqGlossary.js';
import { projectFaqs } from './projectFaqs.js';
import { CV_URL } from './cv.js';
import { FOCUS, PROFILE, PROJECTS, SKILLS, SKILL_DESCRIPTIONS } from './data.js';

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

const reply = (text, ...links) => ({ text, links });
const projectList = projects.map((p) => p.title + ' — ' + p.blurb).join('\n\n');
const intro = `${PROFILE.fullName} is a ${PROFILE.degree} student at ${PROFILE.campus}. His goal is ${PROFILE.goal}.`;

// Every menu entry and its typed aliases resolve to the same published answer.
function faq(question, aliases, answer) {
  return { question, aliases: aliases ? aliases.split('|') : [], answer };
}

const education = [
  faq('When is his expected graduation?', 'batch|cohort|what batch is he in|year of graduation|graduation year|passing year|pass out|which year|start year|when will he graduate',
    reply(`His degree batch is ${PROFILE.batch} at ${PROFILE.campus}.`, about)),
  faq('Where does Manoj study?', 'college|where does he study|which college is he studying in|which college does he go to|where does he attend college|university|university name|college name|campus|location|where is he based|where does he go to college|Amritapuri|Kerala',
    reply(`Manoj studies at ${PROFILE.campus}, in Kerala, India. His program is ${PROFILE.degree}.`, about)),
  faq('What degree is he pursuing?', 'education|degree|studies|studying|major|branch|qualification|qualifications|BTech|CSE|what is he studying|what is he studying for|field of study|field of education|is he a student|academic background',
    reply(`He is pursuing ${PROFILE.degree} at ${PROFILE.campus} (batch ${PROFILE.batch}).`, about)),
];
const profile = [
  faq('What is Manoj’s full name?', 'name|full name|real name|complete name|fullname|name of Manoj',
    reply(`His full name is ${PROFILE.fullName}.`, about)),
  faq('What is his career goal?', 'goal|career plan|career goal|dream career|future plans|ambition|aim|dream job|what does he want to become',
    reply(`Manoj’s goal is ${PROFILE.goal}. He is building his foundation in data structures, operating systems and computer networks.`, about)),
  faq('What are his strengths?', 'strengths|problem solving|logical thinking|soft skills|why hire him|what is he good at',
    reply('Manoj works on problem-solving, logical thinking and coding. His projects show how he connects an interface to application logic and data.', about, work)),
  faq('Who is Manoj?', 'about|bio|profile|summary|background|who is he|what do you do|what does Manoj do|short introduction|about him in brief|tell me about Manoj|about him|about me|describe yourself|introduce yourself|tell me about yourself|describe Manoj|what does he do|role|Manoj',
    reply(intro, about)),
];
const career = [
  faq('Does he have professional experience?', 'work experience|work history|professional background|any experience|experience|employer|employment history|professional experience|years of experience|industry experience',
    reply('The portfolio showcases student projects. It does not list an employer or a length of professional experience. You can review his work or ask him directly.', work, contact)),
  faq('Is he available for an internship or freelance work?', 'internship|internships|job|jobs|open to work|collaboration|availability|salary|freelance|hiring|can I hire him|rates|job opportunity',
    reply(`For internships, freelance work or collaboration, email Manoj at ${PROFILE.email} to confirm his availability and terms.`, email, contact)),
  faq('Where can I download his résumé?', 'resume|CV|curriculum vitae|download CV|request resume',
    CV_URL ? reply('You can download Manoj’s CV here.', link(CV_URL, 'Download CV'))
      : reply('His CV is listed as coming soon. Email Manoj to request a copy.', email)),
  faq('Does he list certifications or awards?', 'certifications|certificates|awards|hackathons|achievements',
    reply('The portfolio does not list awards or certifications. His featured projects include demos and source code you can explore.', work, contact)),
  faq('Is his GPA published?', 'cgpa|gpa|grades|marks|percentage',
    reply('His grades are not published in the portfolio. You can contact Manoj for academic details.', contact)),
];
const contacts = [
  faq('How can I call him?', 'phone|phone number|call him|mobile|mobile number|contact number|telephone',
    reply('Open Contact and choose “Click to reveal phone” to see Manoj’s published number.', contact)),
  faq('Where is his GitHub profile?', 'github|github profile|git hub|repositories', reply('You can explore Manoj’s repositories on GitHub.', github)),
  faq('How do I find him on LinkedIn?', 'linkedin|linkedin profile|linked in', reply('Here is Manoj’s LinkedIn profile.', linkedin)),
  faq('Where are his social profiles?', 'socials|social links|social media|social profiles', reply('You can find Manoj on GitHub and LinkedIn.', github, linkedin)),
  faq('What is his email address?', 'email|mail|gmail|email id|contact email|mail id|email address|contact details|how can I reach Manoj|how should I contact him|contact|contact Manoj|reach him|get in touch|send a message|connect with Manoj',
    reply(`Email Manoj at ${PROFILE.email}, or send a message from the portfolio’s contact section.`, email, contact)),
];
const focusAliases = {
  'Full-stack systems': 'full stack|fullstack|end to end',
  'AI & interaction': 'AI|ML|AI and ML|artificial intelligence|machine learning',
  'Security mindset': 'security|cybersecurity|cyber security interest|secure software|ethical hacking',
  'Computer science': 'core CS subjects|CS fundamentals|DSA|algorithms|data structures|operating systems|DBMS|computer networks',
};
const focusAreas = FOCUS.map((f) => faq('What interests him about ' + f.title.toLowerCase() + '?',
  focusAliases[f.title], reply(`Manoj on ${f.title.toLowerCase()}: “${f.text}”`, focus)));
const interests = [...focusAreas, faq('What is he currently learning?', 'interests|interested in|focus|learning|currently exploring|passions|hobbies|technical interests',
  reply('His technical interests include ' + FOCUS.map((f) => f.title.toLowerCase()).join(', ') + '.', focus))];

const groupAliases = {
  Web: 'web|front end|frontend|frontend skills|front-end skills|UI technologies',
  Backend: 'backend|backend skills|backend tools|back end|server side', Databases: 'database|databases|database skills|data storage',
  Tools: 'tools|editor|IDE|version control', Languages: 'languages|programming languages|coding languages',
};
const skillGroups = SKILLS.map((g) => faq(`Which ${g.group.toLowerCase()} skills does he list?`, groupAliases[g.group],
  reply(g.group + ' skills include ' + g.items.map((s) => s.name).join(', ') + '.', stack)));
const skillFaqs = [...skillGroups, faq('What are his technical skills?', 'skills|skill set|what languages and tools does he know|what technologies does he know|technical skills|stack|technologies|toolkit|frameworks|expertise|what can he do',
  reply(SKILLS.map((g) => g.group + ': ' + g.items.map((s) => s.name).join(', ')).join('\n'), stack))];
const site = [
  faq('How do I switch portfolio modes?', 'robot|robot mode|robotic arm|switch mode|main mode|3D mode',
    reply('Use the mode switch at the bottom of the page to move between Main Mode and the interactive robot arm. In Robot Arm Mode, select a section on the floor.')),
  faq('How was this portfolio built?', 'portfolio stack|website stack|what powers the portfolio|how was the website made',
    reply('The portfolio uses React and Vite. Three.js powers the interactive robot arm. Main Mode includes the portfolio sections and this FAQ chat.')),
  faq('How does this chatbot work?', 'chatbot|faq|help|how does this chat work|who are you|what can I ask',
    reply('I match questions and keywords to Manoj’s published portfolio. Try a skill like “Python”, a project name, or choose a question under Browse FAQs.')),
];

const personal = [
  faq('What is Manoj’s academic timeline?', 'study timeline|academic years|degree duration', reply(`Manoj’s published degree batch is ${PROFILE.batch}. He is pursuing ${PROFILE.degree}.`, about)),
  faq('Which state is his campus in?', 'campus state|college location|campus location|which state', reply(`His campus is in Amritapuri, Kerala, India, at ${PROFILE.campus}.`, about)),
  faq('Which systems topics is he studying?', 'core subjects|CS subjects|systems topics', reply('Manoj is strengthening his understanding of data structures and algorithms, operating systems, databases and computer networks.', focus)),
  faq('What kind of software does he want to build?', 'software objectives|engineering interests', reply('Manoj wants to understand how systems work internally and build efficient, secure software.', about, focus)),
  faq('Which project shows end-to-end development?', 'full stack project|end to end example', reply('HungryHub connects a React interface to an Express API and PostgreSQL database.', work)),
  faq('Which project explores user interaction?', 'interaction design example|user interface design project', reply('NexTune explores mood-based music discovery through an interactive player and playlist builder.', work)),
  faq('What can I look at before interviewing him?', 'interview preparation|evaluate his work|review his work', reply('Start with the featured projects. Each has a live demo and source code so you can try the interface and inspect the implementation.', work, github)),
];
const hiring = [
  ['How do I invite Manoj to interview?', 'interview invitation|schedule an interview', 'Email Manoj the role, a few possible times and your time zone so he can confirm a slot.'],
  ['Can Manoj work remotely?', 'remote work|onsite|hybrid|relocation', 'His work-location preferences are not published. Contact Manoj to discuss remote, hybrid or on-site arrangements.'],
  ['When can he start a role?', 'start date|notice period|joining date|weekly availability', 'Manoj has not published a start date or weekly schedule. Contact him with your proposed dates.'],
  ['Can I get a project estimate?', 'quote|request a quote|budget|pricing|hourly rate|project timeline', 'For an estimate, contact Manoj with the scope, deliverables and deadline.'],
  ['Can I request a reference?', 'references|reference letter|recommendation letter', 'The portfolio does not list references. Contact Manoj with the role and the information you need.'],
  ['Does he publish a transcript?', 'academic transcript|semester results', 'His portfolio lists his degree and campus. Contact Manoj for a transcript or semester results.'],
  ['How can I propose a collaboration?', 'pitch an idea|partner on a project|propose collaboration', 'Share your idea, the contribution you have in mind and how to reach you.'],
  ['Can I report a problem with a demo?', 'bug report|broken link|report an issue|project feedback', 'Send Manoj the project name, page URL and a description of what happened.'],
].map(([question, aliases, text]) => faq(question, aliases, reply(text, contact, email)));

const navigation = [
  ['How do I send the portfolio contact form?', 'send an enquiry|contact form fields|submit the contact form', 'Enter your name, email and message in Contact, then use the send button.', contact],
  ['Why did the contact form open my email app?', 'email draft|mail app opened', 'When the mail service is unavailable, the form prepares a draft in your email app. Review it and press Send there.', contact],
  ['How do I copy Manoj’s email?', 'copy email|copy address', 'Use the copy button next to the email address in Contact.', contact],
  ['How do I see the phone number?', 'reveal phone|show phone number', 'In Contact, select “Click to reveal phone” to display the number.', contact],
  ['How do I switch the colour theme?', 'light mode|dark mode|light theme|dark theme|theme toggle', 'Use the sun or moon button in the header to switch between light and dark themes.'],
  ['How do I mute the portfolio music?', 'sound off|music toggle|turn off music|unmute', 'Use the speaker button in the header to turn background music off or back on.'],
  ['Where do I find the assistant?', 'open chat|chat button', 'Switch to Main Mode and use the chat button in the lower-left corner.'],
  ['How do I close the chat using the keyboard?', 'escape key|close chat', 'With focus inside the widget, press Escape. Focus returns to the chat launcher.'],
  ['Can I ask another question about the same project?', 'follow up question|project follow ups', 'Yes. After a project answer, ask about its stack, source or demo. Name a different project to change the subject.'],
  ['Does the FAQ send my chat messages anywhere?', 'chat privacy|offline chat|chat cost|API key|chat history saved', 'The FAQ matches questions in your browser. Chat messages stay in this widget’s memory and are cleared when it unmounts or you reload.'],
  ['Which sections can I visit?', 'site navigation|portfolio sections|site menu', 'Main Mode includes About, Interests & Focus, Skills, Projects and Contact. Use the Menu button to jump to a section.'],
  ['How do I get an answer that is missing here?', 'missing answer|ask a human|talk to Manoj', 'Contact Manoj directly through the contact form or email him.', contact, email],
].map(([question, aliases, text, ...links]) => faq(question, aliases, reply(text, ...links)));

const projectNames = {
  'circle-accuracy': ['circle accuracy', 'perfect circle', 'circle game', 'drawing game', 'browser game', 'circle'],
  hungryhub: ['hungry hub', 'food ordering project', 'food delivery project', 'restaurant app'],
  nextune: ['nex tune', 'music project', 'music app', 'music player'],
};

// Group variants with the same meaning so "React.js projects" and "Which projects use React?" agree.
// Keep unknown nouns and modifiers: a shared word alone is insufficient evidence for an answer.
const filler = new Set(('a an the i me my you your he him his himself manoj manojs kumar kumars please kindly can could would do does did is are was were has have had ' +
  'what which where how who to of in on at for by as from with about and it its this that tell show give us find get listed list lists any then me be really also some currently more information details').split(' '));
function signature(text) {
  const words = normalize(text).replace(/\b(?:whats|whos|hows|wheres)\b/g, '')
    .replace(/\b(?:actually|really)\b/g, '').replace(/\b(?:built|made) (?:by|with)\b/g, 'build').replace(/\bfavourites?\b/g, 'favorite')
    .replace(/\b(?:uses|using|used)\b/g, 'use').replace(/\b(?:built|builds|made|created)\b/g, 'build')
    .replace(/\btechnologies\b/g, 'technology').replace(/\bfront end\b/g, 'frontend').replace(/\bback end\b/g, 'backend')
    .split(' ').filter((w) => w && !filler.has(w))
    .map((w) => w.length > 4 && w.endsWith('s') && !w.endsWith('ss') ? w.slice(0, -1) : w);
  return [...new Set(words)].sort().join(' ');
}

const liveProjects = projects.map((p) => {
  const demo = link(p.live, 'Open live demo');
  const source = link(p.source, 'Source code');
  const entries = [];
  function add(question, aliases, text, ...links) {
    const answer = { ...reply(text, ...links), projectId: p.id };
    entries.push(faq(question, aliases, answer));
  }
  add('What is ' + p.title + '?', 'overview|summary|tell me more|features|purpose', p.title + ' — ' + p.blurb + '\n\nBuilt with ' + p.tags.join(', ') + '.', demo, source);
  add('Where can I try ' + p.title + '?', 'demo|open|link|live demo|play|preview|try', 'You can try ' + p.title + ' in your browser.', demo);
  add('Where is the source code for ' + p.title + '?', 'repo|repository|github|source|source code|code', 'Here’s the source code for ' + p.title + '.', source);
  add('What technologies does ' + p.title + ' use?', 'stack|tech stack|tech|technology|built with|frameworks|languages|stack used',
    p.title + ' uses ' + p.tags.join(', ') + '.', source);
  for (const [question, aliases, text] of projectFaqs[p.id] || []) add(question, aliases, text, source);
  for (const tag of p.tags) {
    add('Does ' + p.title + ' use ' + tag + '?', 'use ' + tag + '|' + tag + ' used|' + tag + ' in the stack',
      p.title + ' lists ' + tag + ' in its published stack: ' + p.tags.join(', ') + '.', source);
  }
  return { project: p, title: p.title, entries };
});

const tagProjects = (name) => projects.filter((p) => p.tags.includes(name));
const technologies = [...new Set([...skills.map((s) => s.name), ...projects.flatMap((p) => p.tags)])];
const technologyGroups = new Map(SKILLS.map((g) => [g.group, []]));
technologyGroups.set('Other project technologies', []);
for (const name of technologies) {
  const related = tagProjects(name);
  const group = SKILLS.find((g) => g.items.some((s) => s.name === name));
  const relatedText = related.length ? related.map((p) => p.title + ' — ' + p.blurb).join('\n\n') :
    name + ' is listed as a skill, but the featured projects don’t list it in their stacks.';
  const examples = reply(relatedText, ...related.map((p) => link(p.live, p.title + ' demo')), work);
  if (related.length === 1) examples.projectId = related[0].id;
  const result = [faq('Which featured projects use ' + name + '?', [name + ' project', 'projects using ' + name, 'examples of ' + name, name + ' portfolio project'].join('|'), examples)];
  if (group) {
    result.push(faq('What does Manoj use ' + name + ' for?', [name, 'know ' + name, 'use ' + name, name + ' skills', 'work with ' + name].join('|'),
      reply(name + ' — ' + SKILL_DESCRIPTIONS[name], stack)));
    result.push(faq('Where is ' + name + ' in his skill set?', name + ' skill category|' + name + ' group',
      reply(name + ' appears in the ' + group.group + ' group in Manoj’s skills section.', stack)));
  } else {
    result.push(faq('Where does ' + name + ' appear in his stack?', name + '|use ' + name, reply(related.map((p) => p.title + ' lists ' + name + ' in its stack.').join(' '), work)));
  }
  if (related.length) {
    result.push(faq('Which technologies appear alongside ' + name + '?', 'used alongside ' + name + '|tools paired with ' + name,
      reply(related.map((p) => p.title + ': ' + p.tags.filter((tag) => tag !== name).join(', ') + '.').join('\n'), work)));
  }
  technologyGroups.get(group?.group || 'Other project technologies').push(...result);
}

const projectIndex = [
  faq('What has he built?', 'projects|featured work|portfolio projects|what projects|projects he has built|what did he make', reply(projectList, work)),
  faq('How many projects are featured?', 'project count|how many projects|number of projects',
    reply(`There are ${projects.length} featured projects: ${projects.map((p) => p.title).join(', ')}.`, work)),
  faq('Can I see all live project demos?', 'all demos|project demos|live projects', reply('Choose a project to open its demo.', ...projects.map((p) => link(p.live, p.title)))),
  faq('Where are all the project repositories?', 'project repos|project source code', reply('Choose a project to view its repository.', ...projects.map((p) => link(p.source, p.title)))),
  ...SKILLS.map((g) => {
    const names = g.items.map((s) => s.name);
    const examples = projects.filter((p) => p.tags.some((tag) => names.includes(tag)));
    const answer = examples.map((p) => p.title + ' uses ' + p.tags.filter((tag) => names.includes(tag)).join(', ') + '.').join('\n');
    return faq('Which projects list ' + g.group.toLowerCase() + ' skills?', g.group + ' projects|' + g.group.replace(/s$/, '') + ' project',
      reply(answer || 'The featured project stacks do not name tools from this skills group. See the skills section for the full list.', stack, work));
  }),
  ...projects.flatMap((p, i) => projects.slice(i + 1).map((other) => faq('How do ' + p.title + ' and ' + other.title + ' compare?', '',
    reply(p.title + ' — ' + p.blurb + '\n\n' + other.title + ' — ' + other.blurb, link(p.live, p.title), link(other.live, other.title))))),
];

const glossary = faqGlossary.map(([term, meaning]) => {
  const subject = term.replace(/^(an? )/, '');
  return faq('What is ' + term + '?', 'define ' + subject + '|meaning of ' + subject + '|explain ' + subject, reply(meaning));
});
const catalog = [
  { title: 'About Manoj', entries: [...profile, ...personal] }, { title: 'Education', entries: education },
  { title: 'Contact', entries: contacts }, { title: 'Career & opportunities', entries: [...career, ...hiring] },
  { title: 'Interests', entries: interests }, { title: 'Skills overview', entries: skillFaqs },
  { title: 'Technical glossary', entries: glossary },
  { title: 'Featured projects', entries: projectIndex }, ...liveProjects,
  ...Array.from(technologyGroups, ([title, entries]) => ({ title, entries })),
  { title: 'Using the portfolio', entries: [...site, ...navigation] },
];
export const FAQ_GROUPS = catalog.map(({ title, entries }) =>
  ({ title, questions: entries.map((e) => e.question).sort((a, b) => a.localeCompare(b)) }))
  .sort((a, b) => a.title.localeCompare(b.title));

const exact = new Map();
const topics = new Map();
const projectTopics = new Map();
function register(index, question, answer) {
  const key = signature(question);
  if (key && !index.has(key)) index.set(key, answer);
}
for (const { entries, project } of catalog) {
  const shortForms = new Map();
  for (const entry of entries) {
    exact.set(normalize(entry.question), entry.answer);
    if (project) {
      const short = normalize(entry.question).replace(normalize(project.title), '').trim();
      for (const phrase of [short, ...entry.aliases]) register(shortForms, phrase, entry.answer);
    } else {
      for (const phrase of [entry.question, ...entry.aliases]) {
        exact.set(normalize(phrase), entry.answer);
        if (entries !== glossary || /^(define |meaning of |explain )/.test(phrase)) register(topics, phrase, entry.answer);
      }
    }
  }
  if (project) projectTopics.set(project.id, shortForms);
}

const unknown = reply(`I don’t have a published answer for that. Please contact Manoj directly at ${PROFILE.email}.`, contact, email);
function findProject(q) {
  let rest = ' ' + q + ' ';
  const matches = [];
  for (const p of projects) {
    const names = [p.title, p.id, ...(projectNames[p.id] || [])].map(normalize).sort((a, b) => b.length - a.length);
    if (names.some((name) => rest.includes(' ' + name + ' '))) {
      matches.push(p);
      for (const name of names) rest = rest.replaceAll(' ' + name + ' ', ' ');
    }
  }
  return { rest: rest.trim(), matches };
}

function matchQuestion(q, previousProjectId) {
  if (exact.has(q)) return exact.get(q);
  const polite = q.replace(/^(?:hey |hi )?(?:please |can you |could you |would you )+/, '').replace(/ please$/, '');
  if (exact.has(polite)) return exact.get(polite);
  const { matches, rest } = findProject(q);
  const key = signature(rest);
  if (matches.length > 1) {
    if (!['', 'compare', 'comparison', 'difference', 'different', 'between difference', 'versus', 'vs'].includes(key)) return unknown;
    return reply(matches.map((p) => p.title + ' — ' + p.blurb + ' It uses ' + p.tags.join(', ') + '.').join('\n\n'),
      ...matches.map((p) => link(p.live, p.title + ' demo')));
  }
  if (matches.length) {
    const p = matches[0];
    if (key) return projectTopics.get(p.id).get(key);
    return liveProjects.find((group) => group.project === p).entries[0].answer;
  }
  const previous = projectTopics.get(previousProjectId);
  if (previous?.has(key)) return previous.get(key);
  if (topics.has(key)) return topics.get(key);
  if (/^(hi|hello|hey|good morning|good evening)( there| manoj)?$/.test(q)) return reply('Hi! Ask about Manoj or choose a question under Browse FAQs.');
  if (/^(thanks|thank you|thx)( so much)?$/.test(q)) return { text: 'You’re welcome!', projectId: previousProjectId };
  if (key === signature('github and linkedin')) return reply('Here are Manoj’s profiles.', github, linkedin);
  return undefined;
}

export function answerQuestion(question, previousProjectId) {
  const q = normalize(question);
  const answer = matchQuestion(q, previousProjectId);
  if (answer) return answer;
  const parts = q.split(/ and | also /);
  if (parts.length === 2 && parts.every(Boolean)) {
    const first = matchQuestion(parts[0], previousProjectId);
    const second = matchQuestion(parts[1], first?.projectId || previousProjectId);
    if (first && second && first !== unknown && second !== unknown) {
      const links = new Map([...(first.links || []), ...(second.links || [])].map((item) => [item.href, item]));
      return { ...reply([first.text, second.text].filter((text, i, both) => both.indexOf(text) === i).join('\n\n'), ...links.values()),
        projectId: second.projectId || first.projectId };
    }
  }
  return unknown;
}
