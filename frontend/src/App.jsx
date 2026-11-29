import { useCallback, useEffect, useState } from 'react';
import { Prefs, usePrefsState, useReveal, useMedia } from './hooks';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Focus from './components/Focus';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Cursor from './components/Cursor';
import StaticSite from './components/StaticSite';
import PortfolioChat from './components/PortfolioChat';
import ModeSwitch from './components/ModeSwitch';
import SunMoonCradle from './components/SunMoonCradle';

function RobotEntry({ setMode }) {
  const [RobotMode, setRobotMode] = useState(null);
  const [ready, setReady] = useState(false);
  const [introPlayed, setIntroPlayed] = useState(false);
  const reducedMotion = useMedia('(prefers-reduced-motion: reduce)');
  const finishIntro = useCallback(() => setIntroPlayed(true), []);
  const finished = ready && (introPlayed || reducedMotion);

  useEffect(() => {
    let active = true;
    import('./components/RobotMode').then(
      ({ default: Scene }) => { if (active) setRobotMode(() => Scene); },
      () => { if (active) setMode('main'); }
    );
    return () => { active = false; };
  }, [setMode]);

  return <>
    <div inert={finished ? undefined : ''}>
      {RobotMode && <RobotMode onReady={() => setReady(true)} />}
      {finished && <ModeSwitch />}
    </div>
    <div className={`entry${finished ? ' entry-done' : ''}`} aria-hidden={finished}>
      <SunMoonCradle reducedMotion={reducedMotion} finished={finished} onPlayed={finishIntro} />
      <div className="entry-center">
        <div>
          <strong>Manoj Kumar</strong>
          <p role="status">Opening the robot studio…</p>
        </div>
        <button className="entry-skip" disabled={finished} onClick={() => setMode('main')}>View main portfolio ↗</button>
      </div>
    </div>
  </>;
}

function Interactive() {
  useReveal(true);
  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <div className="grain" aria-hidden="true" />
      <Cursor />
      <Header ready />
      <main id="main">
        <Hero ready />
        <About />
        <Focus />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <PortfolioChat />
    </>
  );
}

export default function App() {
  const prefs = usePrefsState();

  return (
    <Prefs.Provider value={prefs}>
      {prefs.mode === 'static' && <StaticSite />}
      {prefs.mode === 'robot' && <RobotEntry setMode={prefs.setMode} />}
      {prefs.mode === 'main' && <Interactive />}
      {prefs.mode !== 'robot' && <ModeSwitch />}
    </Prefs.Provider>
  );
}
