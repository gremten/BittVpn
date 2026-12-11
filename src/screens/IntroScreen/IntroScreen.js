import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { AppTabBar, Button } from '../../components/ui';
import './IntroScreen.css';

export default function IntroScreen({ onSkip, onContinue, onMatching, onBack, matching, active, restoredGoals, resultsReady, fontsReady }) {
  const frameRef = useRef(null);
  const sectionRef = useRef(null);
  const [started, setStarted] = useState(false);
  const [rendererReady, setRendererReady] = useState(false);
  const [goals, setGoals] = useState(false);
  const [goalAction, setGoalAction] = useState(null);
  const [recommendationArtReady, setRecommendationArtReady] = useState(false);

  const post = useCallback((message) => {
    frameRef.current?.contentWindow?.postMessage(message, window.location.origin);
  }, []);

  // The renderer lives in its own document, so it cannot read the app safe-area variable: send it as pixels.
  const postInsets = useCallback(() => {
    const probe = document.createElement('div');
    probe.style.cssText = 'position:absolute;visibility:hidden;pointer-events:none;padding-top:var(--app-safe-top,0px);padding-bottom:var(--app-safe-bottom,0px)';
    sectionRef.current?.appendChild(probe);
    const insets = window.getComputedStyle(probe);
    const top = parseFloat(insets.paddingTop) || 0;
    const bottom = parseFloat(insets.paddingBottom) || 0;
    probe.remove();
    post({ type: 'bitt-intro-insets', top, bottom });
  }, [post]);

  useLayoutEffect(() => {
    if (!active || matching || !restoredGoals.length) return;
    postInsets();
    post({ type: 'bitt-intro-goals-restore', goals: restoredGoals });
  }, [active, matching, post, postInsets, restoredGoals]);

  useEffect(() => {
    let active = true;
    const image = new Image();
    const done = () => { if (active) setRecommendationArtReady(true); };
    image.onload = () => {
      if (typeof image.decode === "function") image.decode().catch(() => {}).then(done);
      else done();
    };
    image.onerror = done;
    const timeout = window.setTimeout(done, 4000);
    image.src = process.env.PUBLIC_URL + "/intro/assets/onboarding-illustration.webp";
    return () => { active = false; window.clearTimeout(timeout); image.onload = null; image.onerror = null; };
  }, []);

  useEffect(() => {
    if (matching && resultsReady && recommendationArtReady) post({ type: 'bitt-intro-matching-ready' });
  }, [matching, post, resultsReady, recommendationArtReady]);

  useEffect(() => {
    const handleMessage = (event) => {
      if (event.origin !== window.location.origin || event.source !== frameRef.current?.contentWindow) return;
      if (event.data?.type === 'bitt-intro-ready') {
        setStarted(true);
        setRendererReady(true);
        postInsets();
      }
      if (event.data?.type === 'bitt-intro-goals-action') {
        setGoalAction({ enabled: event.data.enabled, label: event.data.label });
      }
      if (event.data?.type === 'bitt-intro-matching') onMatching(event.data.goals);
      if (event.data?.type === 'bitt-intro-goals-submit') onContinue(event.data.goals);
    };
    window.addEventListener('message', handleMessage);
    window.addEventListener('resize', postInsets);
    // Keep the controls reachable even if the decorative renderer cannot load.
    const fallback = window.setTimeout(() => setStarted(true), 3000);
    return () => {
      window.removeEventListener('message', handleMessage);
      window.removeEventListener('resize', postInsets);
      window.clearTimeout(fallback);
    };
  }, [onContinue, onMatching, postInsets]);

  const handleStart = () => {
    // Without the renderer there is no goals stage: keep the previous behaviour.
    if (!rendererReady) { onSkip(); return; }
    post({ type: 'bitt-intro-goals-start' });
    setGoals(true);
  };

  return (
    <section
      ref={sectionRef}
      className={`intro-screen${started ? ' intro-screen--started' : ''}${goals ? ' intro-screen--goals' : ''}${!fontsReady ? ' intro-screen--fonts-pending' : ''}`}
      aria-label="Знакомство с BittVPN"
    >
      {matching && onBack && (
        <Button className="intro-screen__back" size="small" type="ghost" color="none" onClick={onBack}>
          ‹ Назад
        </Button>
      )}
      <iframe
        ref={frameRef}
        className="intro-screen__planet"
        src={`${process.env.PUBLIC_URL}/intro/planet.html?v=onboarding-morph-10`}
        title={goals ? 'Для чего тебе нужен ВПН?' : ''}
        aria-hidden={goals ? undefined : 'true'}
        tabIndex={goals ? 0 : -1}
      />
      <Button className="intro-screen__skip" size="small" type="ghost" color="none" onClick={onSkip} tabIndex={started && !goals && fontsReady ? 0 : -1}>
        Пропустить
      </Button>
      <div className="intro-screen__copy">
        <p className="intro-screen__brand">BITTVPN</p>
        <h1 className="intro-screen__title">Нужные сервисы<br />без границ</h1>
      </div>
      {goals && goalAction && (
        <div className="intro-screen__goal-appear"><AppTabBar type="action" color="ghost" hidden={matching}>
          <Button
            className="intro-screen__goal-button"
            size="large"
            type="primary"
            color="accent"
            state={goalAction.enabled && !matching ? 'default' : 'disabled'}
            fullWidth
            onClick={() => post({ type: 'bitt-intro-goals-match' })}
          >
            {goalAction.label}
          </Button>
        </AppTabBar></div>
      )}
      <div className="intro-screen__action" inert={goals ? '' : undefined}>
        <AppTabBar type="action" color="ghost">
          <Button size="large" type="primary" color="accent" fullWidth disabled={!fontsReady} onClick={handleStart}>
            Начать путешествие
          </Button>
        </AppTabBar>
      </div>
    </section>
  );
}
