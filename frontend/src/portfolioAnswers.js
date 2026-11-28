import { CV_URL, FOCUS, PROFILE, PROJECTS, SKILLS, SKILL_DESCRIPTIONS } from './data.js';

const projects = PROJECTS.filter((project) => project.status === 'live');
const skills = SKILLS.flatMap(({ items }) => items);
const normalize = (text) => text.toLowerCase().replace(/c\+\+|c plus plus/g, 'cpp')
  .replace(/c#/g, 'csharp').replace(/\.net\b/g, 'dotnet').replace(/next[. ]js/g, 'nextjs')
  .replace(/['’]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const includesName = (query, name) => (' ' + query + ' ').includes(' ' + normalize(name) + ' ');
const section = (id, label) => ({ href: '#' + id, label });
const link = (href, label) => ({ href, label });
const intro = `${PROFILE.fullName} is a ${PROFILE.degree} student at ${PROFILE.campus}. His goal is ${PROFILE.goal}.`;
const focusTerms = {
  'Full-stack systems': /\b(full stack|fullstack)\b/,
  'AI & interaction': /\b(ai|ml|machine learning|artificial intelligence)\b/,
  'Security mindset': /\b(cybersecurity|cyber security|security|ethical hacking)\b/,
  'Computer science': /\b(dsa|algorithms|operating systems|networks|dbms|fundamentals|core cs)\b/,
};
const projectTerms = {
  'circle-accuracy': /\b(circle|drawing game)\b/,
  hungryhub: /\b(hungry hub|food ordering)\b/,
  nextune: /\b(nex tune|music (project|app|website))\b/,
};

function projectAnswer(project) {
  return {
    text: `${project.title} — ${project.blurb}\n\nBuilt with ${project.tags.join(', ')}.`,
    links: [link(project.live, 'Live demo'), link(project.source, 'Source code')],
    projectId: project.id,
  };
}

export function answerQuestion(question, previousProjectId) {
  const q = normalize(question);
  const namedProject = projects.find((p) => includesName(q, p.title) || includesName(q, p.id) || projectTerms[p.id]?.test(q));
  if (namedProject) return projectAnswer(namedProject);
  const previous = projects.find((p) => p.id === previousProjectId);
  if (previous && /\b(its|it|that project|this project|the demo|the source|tell me more)\b/.test(q)
      && /\b(stack|built|tech\w*|demo|source|code|link|more|use[ds]?|does)\b/.test(q)) return projectAnswer(previous);

  if (/\b(resume|cv)\b/.test(q)) return CV_URL
    ? { text: 'You can download Manoj’s CV here.', links: [link(CV_URL, 'Download CV')] }
    : { text: 'Manoj’s CV is listed as coming soon. You can reach him through the contact section.', links: [section('contact', 'Contact Manoj')] };
  if (/\b(github|linkedin|linked in|email|e mail|phone|call|contact|reach|hire|hiring|collaborate|get in touch)\b/.test(q)) {
    if (/\b(phone|call)\b/.test(q)) return { text: 'Use “Click to reveal phone” in the contact section to see Manoj’s number.', links: [section('contact', 'Contact details')] };
    if (/\b(github|linkedin|linked in)\b/.test(q)) return { text: 'Here are Manoj’s public profiles.', links: [link(PROFILE.github, 'GitHub'), link(PROFILE.linkedin, 'LinkedIn')] };
    return { text: `You can email Manoj at ${PROFILE.email} or use the portfolio’s contact form.`, links: [link('mailto:' + PROFILE.email, 'Email Manoj'), section('contact', 'Contact form')] };
  }

  const namedSkills = skills.filter(({ name }) => includesName(q, name));
  const relatedProjects = projects.filter((p) => p.tags.some((tag) => includesName(q, tag)));
  if (/\b(projects?|built|builds|created|portfolio work)\b/.test(q)) {
    if (relatedProjects.length === 1) return projectAnswer(relatedProjects[0]);
    if (relatedProjects.length) return { text: relatedProjects.map((p) => p.title + ' — ' + p.blurb).join('\n\n'), links: [section('projects', 'View projects')] };
    if (namedSkills.length) return { text: `The portfolio lists ${namedSkills.map((s) => s.name).join(', ')} as a skill, but doesn’t identify a featured project using it.`, links: [section('projects', 'View projects')] };
    return { text: 'Manoj’s featured projects are:\n\n' + projects.map((p) => p.title + ' — ' + p.blurb).join('\n\n'), links: [section('projects', 'View projects')] };
  }
  if (namedSkills.length) return { text: namedSkills.map(({ name }) => name + ' — ' + SKILL_DESCRIPTIONS[name]).join('\n\n'), links: [section('skills', 'Explore skills')] };

  if (relatedProjects.length) {
    return { text: relatedProjects.map((p) => p.title + ' uses ' + p.tags.filter((tag) => includesName(q, tag)).join(', ') + '.').join(' '), links: [section('projects', 'View projects')] };
  }
  const focus = FOCUS.find((item) => includesName(q, item.title) || focusTerms[item.title]?.test(q));
  if (focus) return { text: `On ${focus.title.toLowerCase()}, Manoj writes: “${focus.text}”`, links: [section('focus', 'Interests & focus')] };
  const group = SKILLS.find(({ group }) => includesName(q, group) || includesName(q, group.replace(/s$/, '')))
    || (/\b(frontend|front end)\b/.test(q) && SKILLS.find((g) => g.group === 'Web'));
  if (group) return { text: group.group + ' skills listed in the portfolio include ' + group.items.map((s) => s.name).join(', ') + '.', links: [section('skills', 'Explore skills')] };
  if (/\b(skills?|stack|technologies|strengths|good at|what can (he|you) do)\b/.test(q)) return { text: SKILLS.map((g) => g.group + ': ' + g.items.map((s) => s.name).join(', ')).join('\n'), links: [section('skills', 'Explore skills')] };

  if (/\b(education|study|studies|studying|college|university|campus|degree|batch|graduate|graduation|based|location)\b/.test(q)) {
    return { text: `Manoj studies ${PROFILE.degree} at ${PROFILE.campus}, Kerala, in the ${PROFILE.batch} batch.`, links: [section('about', 'About Manoj')] };
  }
  if (/\b(focus|interests?|interested|learning|exploring|passions?)\b/.test(q)) return { text: 'Manoj focuses on ' + FOCUS.map((f) => f.title.toLowerCase()).join(', ') + '.', links: [section('focus', 'Interests & focus')] };
  if (/\b(about (me|him|yourself|manoj|you)|describe (him|manoj|yourself)|what is (his|your) background|who (is (he|manoj)|are you)|introduce|background|goals?|ambition|your name|his name|manojs name|what (do you|does he) do)\b/.test(q)
      || /^(manoj( kumar)?|about|bio)$/.test(q)) return { text: intro, links: [section('about', 'About Manoj')] };
  if (/^(hello|hi|hey|help)( there)?$/.test(q)) return { text: 'Hi! What would you like to know about Manoj? You can ask about his background, skills or a project by name.' };
  return { text: 'I couldn’t find that detail in Manoj’s portfolio. Try “What languages does he use?” or ask him directly.', links: [section('contact', 'Contact Manoj')] };
}
