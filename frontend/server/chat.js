import { CV_URL, FOCUS, PROFILE, PROJECTS, SKILLS, SKILL_DESCRIPTIONS } from '../src/data.js';

const projects = PROJECTS.filter((p) => p.status === 'live');
const sources = {
  about: ['#about', 'About Manoj'], skills: ['#skills', 'Explore skills'],
  projects: ['#projects', 'View projects'], focus: ['#focus', 'Interests & focus'],
  contact: ['#contact', 'Contact Manoj'], github: [PROFILE.github, 'GitHub'],
  linkedin: [PROFILE.linkedin, 'LinkedIn'], email: ['mailto:' + PROFILE.email, 'Email Manoj'],
};
for (const p of projects) {
  sources[p.id + '-demo'] = [p.live, p.title + ' demo'];
  sources[p.id + '-source'] = [p.source, p.title + ' source'];
}
if (CV_URL) sources.cv = [CV_URL, 'Download CV'];

const facts = {
  name: PROFILE.fullName, degree: PROFILE.degree, campus: PROFILE.campus, batch: PROFILE.batch,
  goal: PROFILE.goal, email: PROFILE.email, cvAvailable: Boolean(CV_URL),
  phone: 'Visitors can reveal the number in the contact section.',
  skills: SKILLS.map(({ group, items }) => ({ group, names: items.map((s) => s.name) })),
  skillNotes: SKILL_DESCRIPTIONS, interests: FOCUS,
  projects: projects.map(({ id, title, blurb, tags }) => ({ id, title, blurb, tags })),
};
const instructions = `You are MK, the assistant for Manoj Kumar's portfolio. Speak about Manoj in the third person.
Answer conversationally in the visitor's language. Use the conversation to resolve follow-ups.
Use only the published facts below for claims about Manoj. When a detail is missing, say so briefly.
For unrelated questions, offer to discuss the portfolio. Use plain text, usually 1–3 sentences.
Select up to two relevant source IDs for clickable links. Keep URLs out of the reply text.
Published facts: ${JSON.stringify(facts)}`;
const schema = {
  type: 'object', additionalProperties: false, required: ['text', 'sources'],
  properties: { text: { type: 'string' }, sources: { type: 'array', items: { type: 'string', enum: Object.keys(sources) } } },
};

const json = (value, status = 200) => Response.json(value, {
  status, headers: { 'cache-control': 'no-store' },
});
// Log fixed diagnostic codes only. Provider messages can include submitted data.
function chatFailure(code, status = 502) {
  console.warn('portfolio_chat_error', code);
  return json({ code }, status);
}

const usage = new Map();
function allowRequest(client) {
  const now = Date.now();
  const slot = usage.get(client);
  if (slot?.until > now) return ++slot.count <= 12;
  if (usage.size >= 4096) {
    for (const [ip, entry] of usage) if (entry.until <= now) usage.delete(ip);
    if (usage.size >= 4096) return false;
  }
  usage.set(client, { count: 1, until: now + 60000 });
  return true;
}

export async function handleChat(request, env, client) {
  const key = env.OPENAI_API_KEY?.trim();
  if (request.method === 'GET') return json({ enabled: Boolean(key) });
  if (request.method !== 'POST') return json({}, 405);
  const origin = request.headers.get('origin');
  if (origin && origin !== new URL(request.url).origin) return chatFailure('origin_rejected', 403);
  if (!key) return chatFailure('chat_unconfigured', 503);
  if (request.headers.get('content-type')?.split(';')[0] !== 'application/json') return json({}, 415);
  if (Number(request.headers.get('content-length')) > 32000) return json({}, 413);

  let messages;
  try {
    const raw = await request.text();
    if (raw.length > 32000) return json({}, 413);
    messages = JSON.parse(raw).messages;
  } catch { return json({}, 400); }
  if (!Array.isArray(messages) || !messages.length || messages.length > 7 || messages.length % 2 !== 1 ||
      !messages.every((m, i) => m?.role === (i % 2 ? 'assistant' : 'user') &&
        typeof m.content === 'string' && m.content.trim() && m.content.length <= (i % 2 ? 1800 : 500))) return json({}, 400);
  if (!allowRequest(client)) return chatFailure('chat_rate_limit', 429);

  try {
    const response = await fetch('https://api.openai.com/v1/responses', {
      method: 'POST', headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' },
      body: JSON.stringify({ model: env.PORTFOLIO_CHAT_MODEL?.trim() || 'gpt-4.1-mini', instructions,
        input: messages.map(({ role, content }) => ({ role, content })), store: false, max_output_tokens: 420,
        text: { format: { type: 'json_schema', name: 'portfolio_reply', schema, strict: true } } }),
      signal: AbortSignal.timeout(12000),
    });
    if (!response.ok) {
      const detail = await response.json().catch(() => ({}));
      if (detail?.error?.code === 'insufficient_quota') return chatFailure('provider_quota_exhausted');
      const reason = { 400: 'provider_request_rejected', 401: 'provider_authentication',
        403: 'provider_access_denied', 404: 'provider_model_unavailable', 429: 'provider_rate_limit' };
      return chatFailure(reason[response.status] || 'provider_unavailable');
    }
    const result = await response.json();
    if (result.status !== 'completed') return chatFailure('provider_incomplete');
    const content = result.output?.flatMap((item) => item.content || []).find((part) => part.type === 'output_text');
    if (!content?.text) return chatFailure('provider_empty_reply');
    const reply = JSON.parse(content.text);
    if (typeof reply?.text !== 'string' || !reply.text.trim() || !Array.isArray(reply.sources)) return chatFailure('provider_invalid_reply');
    const links = [...new Set(reply.sources)].filter((id) => Object.hasOwn(sources, id)).slice(0, 2)
      .map((id) => ({ href: sources[id][0], label: sources[id][1] }));
    return json({ text: reply.text.trim().slice(0, 1800), links });
  } catch (error) {
    if (error?.name === 'TimeoutError' || error?.name === 'AbortError') return chatFailure('provider_timeout');
    return chatFailure(error instanceof SyntaxError ? 'provider_invalid_reply' : 'provider_connection_error');
  }
}
