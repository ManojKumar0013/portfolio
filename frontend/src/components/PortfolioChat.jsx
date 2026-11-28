import { useEffect, useRef, useState } from 'react';
import { ArrowUp, ArrowUpRight, Bot, ChevronDown, Code2, Layers, MessageCircle, UserRound, X } from 'lucide-react';
import { answerQuestion, FAQ_GROUPS } from '../portfolioAnswers';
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
  const [started] = useState(Date.now);
  const input = useRef(null);
  const launcher = useRef(null);
  const transcript = useRef(null);
  const stickToBottom = useRef(true);

  useEffect(() => {
    if (!open) return;
    input.current.focus({ preventScroll: true });
  }, [open]);
  useEffect(() => {
    if (open && stickToBottom.current) transcript.current.scrollTop = transcript.current.scrollHeight;
  }, [open, turns]);

  function close() {
    setOpen(false);
    launcher.current.focus({ preventScroll: true });
  }

  function ask(value) {
    const question = value.trim();
    if (!question) return;
    const time = Date.now();
    stickToBottom.current = true;
    setTurns((history) => [...history, {
      question, time, answer: answerQuestion(question, history[history.length - 1]?.answer.projectId),
    }]);
    setDraft('');
    input.current.focus({ preventScroll: true });
  }

  const last = turns[turns.length - 1];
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
          {turns.map(({ question, time, answer }, i) => <div key={i} className="chat-turn">
            <Message visitor time={time}>{question}</Message>
            <Message time={time}>
              <p>{answer.text}</p>
              {!!answer.links?.length && <div className="chat-links">{answer.links.map(({ href, label }) =>
                <a key={href} href={href} target={href.startsWith('https:') ? '_blank' : undefined} rel="noopener noreferrer"
                  onClick={href.startsWith('#') ? close : undefined}>{label}<ArrowUpRight size={12} /></a>)}</div>}
            </Message>
          </div>)}
          {last?.answer?.projectId && <div className="chat-followups">
            <button type="button" onClick={() => ask('Show me the demo')}>See the demo</button>
            <button type="button" onClick={() => ask('Show me the source')}>Source code</button>
          </div>}
        </div>
        <label className="chat-faq-picker">
          <select value="" aria-label="Browse frequently asked questions" onChange={(e) => ask(e.target.value)}>
            <option value="" disabled>Browse FAQs</option>
            {FAQ_GROUPS.map(({ title, questions }) => <optgroup key={title} label={title}>
              {questions.map((q) => <option key={q} value={q}>{q}</option>)}
            </optgroup>)}
          </select>
        </label>
        <form className="chat-form" onSubmit={(e) => { e.preventDefault(); ask(draft); }}>
          <input ref={input} aria-label="Your question" placeholder="Ask about Manoj…" value={draft}
            maxLength={500} onChange={(e) => setDraft(e.target.value)} autoComplete="off" />
          <button type="submit" aria-label="Send question" disabled={!draft.trim()}><ArrowUp size={18} /></button>
        </form>
      </section>}
    </div>
  );
}
