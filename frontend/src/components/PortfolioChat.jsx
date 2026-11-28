import { useEffect, useRef, useState } from 'react';
import { ArrowUp, ArrowUpRight, Bot, ChevronDown, Code2, Layers, MessageCircle, UserRound, X } from 'lucide-react';
import { answerQuestion } from '../portfolioAnswers';
import './PortfolioChat.css';

const starters = [
  { label: 'Meet Manoj', question: 'Who is Manoj?', Icon: UserRound },
  { label: 'Explore skills', question: 'What are his skills?', Icon: Code2 },
  { label: 'See projects', question: 'What has he built?', Icon: Layers },
];
const clock = new Intl.DateTimeFormat(undefined, { hour: 'numeric', minute: '2-digit' });

function Avatar({ visitor = false }) {
  return <span className={'chat-avatar ' + (visitor ? 'chat-guest' : 'chat-brand')} aria-hidden="true">
    {visitor ? <UserRound size={15} /> : <Bot size={19} strokeWidth={1.8} />}
  </span>;
}

function Message({ visitor, time, children }) {
  return <div className={'chat-row' + (visitor ? ' chat-outgoing' : '')}>
    <Avatar visitor={visitor} />
    <div className="chat-message">
      <div className="chat-meta"><strong>{visitor ? 'You' : 'MK Assistant'}</strong>
        <time dateTime={new Date(time).toISOString()}>{clock.format(time)}</time>
      </div>
      <div className={visitor ? 'chat-question' : 'chat-reply'}>{children}</div>
    </div>
  </div>;
}

export default function PortfolioChat() {
  const [open, setOpen] = useState(false);
  const [turns, setTurns] = useState([]);
  const [draft, setDraft] = useState('');
  const [enabled, setEnabled] = useState(null);
  const [started] = useState(Date.now);
  const input = useRef(null);
  const launcher = useRef(null);
  const transcript = useRef(null);
  const active = useRef(null);
  const stickToBottom = useRef(true);

  useEffect(() => {
    if (!open) return;
    input.current.focus({ preventScroll: true });
    const check = new AbortController();
    fetch('/api/chat', { signal: check.signal }).then((r) => r.ok ? r.json() : null)
      .then((data) => { if (!check.signal.aborted) setEnabled(data?.enabled === true); })
      .catch(() => { if (!check.signal.aborted) setEnabled(false); });
    return () => check.abort();
  }, [open]);
  useEffect(() => () => active.current?.abort(), []);
  useEffect(() => {
    if (open && stickToBottom.current) transcript.current.scrollTop = transcript.current.scrollHeight;
  }, [open, turns]);

  function close() {
    setOpen(false);
    launcher.current.focus({ preventScroll: true });
  }

  async function ask(value) {
    const question = value.trim();
    if (!question || active.current) return;
    const local = answerQuestion(question, turns[turns.length - 1]?.answer?.projectId);
    const turn = { question, time: Date.now() };
    stickToBottom.current = true;
    setDraft('');
    input.current.focus({ preventScroll: true });
    if (local.direct || enabled === false) {
      setTurns([...turns, { ...turn, answer: local, replied: turn.time }]);
      return;
    }
    const controller = new AbortController();
    active.current = controller;
    setTurns([...turns, turn]);
    let answer = local;
    let usedFallback = false;
    const timer = setTimeout(() => controller.abort(), 15000);
    try {
      const messages = turns.slice(-3).flatMap((t) => [
        { role: 'user', content: t.question }, { role: 'assistant', content: t.answer.text.slice(0, 1800) },
      ]);
      messages.push({ role: 'user', content: question });
      const r = await fetch('/api/chat', { method: 'POST', signal: controller.signal,
        headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messages }) });
      if (!r.ok) throw new Error('Chat unavailable');
      const data = await r.json();
      if (typeof data.text !== 'string' || !data.text.trim()) throw new Error('Empty reply');
      answer = { ...data, projectId: local.projectId };
    } catch {
      usedFallback = true;
      if (local.unknown) answer = {
        text: 'I couldn’t reach live chat for that question. Please try again, or contact Manoj directly.',
        links: local.links, unavailable: true,
      };
    }
    finally {
      clearTimeout(timer);
      active.current = null;
    }
    setTurns((history) => history.map((t) => t === turn ? { ...t, answer, usedFallback, replied: Date.now() } : t));
  }

  const last = turns[turns.length - 1];
  const pending = Boolean(last && !last.answer);
  return (
    <div className="portfolio-chat" onKeyDown={(e) => { if (open && e.key === 'Escape') close(); }}>
      <button type="button" className="chat-launcher" ref={launcher} onClick={() => open ? close() : setOpen(true)}
        aria-label={open ? 'Close portfolio chat' : 'Open portfolio chat'} aria-expanded={open} aria-controls="portfolio-chat-panel">
        {open ? <ChevronDown size={24} /> : <MessageCircle size={24} />}
      </button>
      {open && <section className="chat-panel" id="portfolio-chat-panel" aria-labelledby="portfolio-chat-title">
        <header className="chat-heading">
          <Avatar />
          <div><h2 id="portfolio-chat-title">MK Assistant</h2>
            <p>Manoj’s portfolio assistant</p></div>
          <button type="button" onClick={close} aria-label="Close chat window"><X size={18} /></button>
        </header>
        <div className="chat-transcript" ref={transcript} role="log" aria-label="Portfolio conversation" tabIndex={0}
          onScroll={({ currentTarget: el }) => { stickToBottom.current = el.scrollHeight - el.scrollTop - el.clientHeight < 40; }}>
          <Message time={started}>Hi! I’m Manoj’s portfolio assistant. Want to explore a project or see what he builds with?</Message>
          {!turns.length && <div className="chat-starters">{starters.map(({ label, question, Icon }) =>
            <button type="button" key={label} onClick={() => ask(question)}><Icon size={15} />{label}<ArrowUpRight size={13} /></button>)}</div>}
          {turns.map(({ question, time, answer, replied, usedFallback }, i) => <div key={i} className="chat-turn">
            <Message visitor time={time}>{question}</Message>
            {answer ? <Message time={replied}>
              <p>{answer.text}</p>
              {!!answer.links?.length && <div className="chat-links">{answer.links.map(({ href, label }) =>
                <a key={href} href={href} target={href.startsWith('https:') ? '_blank' : undefined} rel="noopener noreferrer"
                  onClick={href.startsWith('#') ? close : undefined}>{label}<ArrowUpRight size={12} /></a>)}</div>}
              {usedFallback && !answer.unavailable && <small className="chat-note">Answered from the portfolio</small>}
            </Message> : <div className="chat-row chat-pending"><Avatar /><span role="status">Preparing a reply<span aria-hidden="true">…</span></span></div>}
          </div>)}
          {last?.answer?.projectId && <div className="chat-followups">
            <button type="button" onClick={() => ask('Show me the demo')}>See the demo</button>
            <button type="button" onClick={() => ask('Show me the source')}>Source code</button>
          </div>}
        </div>
        <form className="chat-form" onSubmit={(e) => { e.preventDefault(); ask(draft); }}>
          <input ref={input} aria-label="Your question" placeholder="Ask about Manoj…" value={draft}
            maxLength={500} onChange={(e) => setDraft(e.target.value)} autoComplete="off" />
          <button type="submit" aria-label="Send question" disabled={pending || !draft.trim()}><ArrowUp size={18} /></button>
        </form>
      </section>}
    </div>
  );
}
