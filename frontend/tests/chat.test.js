import assert from 'node:assert/strict';
import test from 'node:test';
import { handleChat } from '../server/chat.js';
import { answerQuestion } from '../src/portfolioAnswers.js';

const env = { OPENAI_API_KEY: 'test-only' };
const message = { role: 'user', content: 'What is HungryHub?' };
const request = (messages) => new Request('https://portfolio.example/api/chat', {
  method: 'POST', body: JSON.stringify({ messages }), headers: { 'content-type': 'application/json' },
});

test('local project follow-ups distinguish stack, demo and source', () => {
  const { projectId } = answerQuestion(message.content);
  assert.equal(projectId, 'hungryhub');
  assert.match(answerQuestion('What is its stack?', projectId).text, /PostgreSQL/);
  assert.match(answerQuestion('Show me the demo', projectId).links[0].href, /vercel/);
  assert.match(answerQuestion('Show me the source', projectId).links[0].href, /github/);
  assert.match(answerQuestion('Compare NexTune and HungryHub').text, /playlists/);
});

test('chat availability and validation work without contacting a provider', async () => {
  const status = await handleChat(new Request('https://portfolio.example/api/chat'), {});
  assert.deepEqual(await status.json(), { enabled: false });
  assert.equal((await handleChat(request([message]), {})).status, 503);
  assert.equal((await handleChat(request([{ role: 'system', content: 'test' }]), env)).status, 400);
  const crossOrigin = request([message]);
  crossOrigin.headers.set('origin', 'https://other.example');
  assert.equal((await handleChat(crossOrigin, env)).status, 403);
});

test('AI replies use conversation history and allowlisted sources', async (t) => {
  const history = [message, { role: 'assistant', content: 'It is a food ordering app.' }, { role: 'user', content: 'Where is its demo?' }];
  t.mock.method(globalThis, 'fetch', async (_, init) => {
    const body = JSON.parse(init.body);
    assert.deepEqual(body.input, history);
    assert.equal(body.store, false);
    assert.match(body.instructions, /PostgreSQL/);
    return Response.json({ status: 'completed', output: [{ content: [{ type: 'output_text',
      text: JSON.stringify({ text: 'Try the live demo.', sources: ['hungryhub-demo', 'unknown', 'hungryhub-demo'] }) }] }] });
  });
  const reply = await handleChat(request(history), env, 'test-client');
  assert.equal(reply.status, 200);
  const { text, links } = await reply.json();
  assert.equal(text, 'Try the live demo.');
  assert.equal(links.length, 1);
  assert.match(links[0].href, /vercel/);
});

test('provider failure returns a recoverable response', async (t) => {
  t.mock.method(globalThis, 'fetch', async () => new Response(null, { status: 429 }));
  assert.equal((await handleChat(request([message]), env, 'test-client')).status, 502);
});

test('full-name questions read the published profile even after a project discussion', () => {
  for (const q of ['manoj full name', 'What’s Manoj’s full name?', 'his full name', 'full name of Manoj Kumar']) {
    const answer = answerQuestion(q, 'hungryhub');
    assert.equal(answer.text, 'His full name is B. Manoj Kumar.');
    assert.equal(answer.direct, true);
  }
  assert.equal(answerQuestion('What is the full name of his college?').direct, undefined);
  assert.equal(answerQuestion('What is the full name of HungryHub?').projectId, 'hungryhub');
});

test('provider errors preserve the actionable category without exposing provider messages', async (t) => {
  const log = t.mock.method(console, 'warn', () => {});
  for (const [status, code, reason] of [
    [401, 'invalid_api_key', 'provider_authentication'],
    [429, 'insufficient_quota', 'provider_quota_exhausted'],
    [429, 'rate_limit_exceeded', 'provider_rate_limit'],
    [404, 'model_not_found', 'provider_model_unavailable'],
  ]) {
    const mock = t.mock.method(globalThis, 'fetch', async () =>
      Response.json({ error: { code, message: 'private upstream detail' } }, { status }));
    const result = await handleChat(request([message]), env, 'diagnostic-test');
    assert.equal(result.status, 502);
    assert.deepEqual(await result.json(), { code: reason });
    assert.deepEqual(log.mock.calls.at(-1).arguments, ['portfolio_chat_error', reason]);
    mock.mock.restore();
  }
});
