import { useEffect, useRef, useState } from 'react';
import { ArrowUp, MessageCircle, X } from 'lucide-react';
import { answerQuestion } from '../portfolioAnswers';
import './PortfolioChat.css';

const prompts = ['Who is Manoj?', 'What are his skills?', 'What has he built?'];

export default function PortfolioChat() {
  const [open, setOpen] = useState(false);
  const [turns, setTurns] = useState([]);
  const [draft, setDraft] = useState('');
  const input = useRef(null);
  const launcher = useRef(null);
  const transcript = useRef(null);

  useEffect(() => {
    if (open) input.current.focus({ preventScroll: true });
  }, [open]);
  useEffect(() => {
    if (open) transcript.current.scrollTop = transcript.current.scrollHeight;
  }, [open, turns]);

  function close() {
    setOpen(false);
    launcher.current.focus({ preventScroll: true });
  }

  function ask(value) {
    const question = value.trim();
    if (!question) return;
    setTurns((history) => [...history, {
      question,
      answer: answerQuestion(question, history[history.length - 1]?.answer.projectId),
    }]);
    setDraft('');
    input.current.focus({ preventScroll: true });
  }

  return (
    <div className="portfolio-chat" onKeyDown={(event) => {
      if (open && event.key === 'Escape') close();
    }}>
      <button className="chat-launcher" type="button" ref={launcher}
        aria-label={open ? 'Close portfolio chat' : 'Open portfolio chat'} title="Ask about Manoj"
        aria-expanded={open} aria-controls="portfolio-chat-panel"
        onClick={() => open ? close() : setOpen(true)}>
        {open ? <X aria-hidden="true" size={21} /> : <MessageCircle aria-hidden="true" size={22} />}
      </button>
      {open && (
        <section id="portfolio-chat-panel" className="chat-panel" aria-labelledby="portfolio-chat-title">
          <header className="chat-heading">
            <span className="chat-avatar" aria-hidden="true">MK</span>
            <h2 id="portfolio-chat-title">Ask about Manoj</h2>
            <button type="button" onClick={close} aria-label="Close chat window"><X size={18} /></button>
          </header>
          <div className="chat-transcript" ref={transcript} role="log" aria-label="Portfolio conversation" tabIndex={0}>
            <p className="chat-reply">Hi! I can answer questions about Manoj’s background, skills and projects. What would you like to know?</p>
            {turns.map(({ question, answer }, index) => (
              <div className="chat-turn" key={index}>
                <p className="chat-question"><span className="sr-only">You: </span>{question}</p>
                <div className="chat-reply"><p><span className="sr-only">Portfolio assistant: </span>{answer.text}</p>
                  {answer.links && <div className="chat-links">
                    {answer.links.map(({ href, label }) => <a key={href} href={href}
                      target={href.startsWith('https:') ? '_blank' : undefined} rel="noopener noreferrer"
                      onClick={href.startsWith('#') ? close : undefined}>{label}</a>)}
                  </div>}
                </div>
              </div>
            ))}
          </div>
          {!turns.length && <div className="chat-prompts">{prompts.map((p) =>
            <button key={p} type="button" onClick={() => ask(p)}>{p}</button>)}</div>}
          <form className="chat-form" onSubmit={(event) => { event.preventDefault(); ask(draft); }}>
            <input ref={input} aria-label="Your question" placeholder="Ask a question…" value={draft}
              onChange={(event) => setDraft(event.target.value)} maxLength={500} autoComplete="off" />
            <button type="submit" aria-label="Send question" disabled={!draft.trim()}><ArrowUp size={18} /></button>
          </form>
        </section>
      )}
    </div>
  );
}
