import React, { useEffect, useState } from 'react';
import CuteRobot from './CuteRobot';

// One-time playful intro (Tarek, Dec 31): on a visitor's FIRST visit only,
// three of the cute robots run in from the right edge chasing each other,
// the two chasers catch the lead robot and — comically, never violently —
// drag it back off to the right, "back inside", leaving the single chat
// robot settled in its corner launcher. The seen flag is persisted in
// localStorage, so it never replays on later visits. The stage is
// pointer-events-none (it can never block the page or a click), sits over
// the bottom strip of the page only, and is skipped entirely under
// prefers-reduced-motion. All motion lives in index.css keyframes that
// only apply under prefers-reduced-motion: no-preference.
const STORAGE_KEY = 'lbc-protocol-robot-intro-seen';
const DURATION_MS = 6000;

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handler = () => setReduced(mq.matches);
    handler();
    mq.addEventListener?.('change', handler);
    return () => mq.removeEventListener?.('change', handler);
  }, []);
  return reduced;
}

function Heart({ className, color }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      <path
        d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
        fill={color}
      />
    </svg>
  );
}

export default function RobotIntro() {
  const reduced = usePrefersReducedMotion();
  const [show, setShow] = useState(false);

  useEffect(() => {
    let seen = true;
    try {
      seen = !!window.localStorage.getItem(STORAGE_KEY);
      if (!seen) window.localStorage.setItem(STORAGE_KEY, '1');
    } catch {
      seen = true; // storage unavailable — never risk replaying
    }
    if (seen) return undefined;
    if (reduced) {
      setShow(false);
      return undefined;
    }
    setShow(true);
    const t = setTimeout(() => setShow(false), DURATION_MS);
    return () => clearTimeout(t);
  }, [reduced]);

  if (!show) return null;

  return (
    <div
      className="fixed inset-x-0 bottom-0 h-[150px] z-40 pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      <div className="intro-bot intro-bot-a">
        <div className="intro-bob">
          <CuteRobot eye="#A78BFA" accent="#7C3AED" accent2="#6366F1" style={{ height: 76, width: 'auto', display: 'block' }} />
        </div>
      </div>
      <div className="intro-bot intro-bot-b">
        <div className="intro-bob" style={{ animationDelay: '0.09s' }}>
          <CuteRobot eye="#818CF8" accent="#A34FE0" accent2="#7C3AED" style={{ height: 68, width: 'auto', display: 'block' }} />
        </div>
      </div>
      <div className="intro-bot intro-bot-c">
        <div className="intro-bob" style={{ animationDelay: '0.17s' }}>
          <CuteRobot eye="#C4B5FD" accent="#6366F1" accent2="#A34FE0" style={{ height: 71, width: 'auto', display: 'block' }} />
        </div>
      </div>
      <Heart className="intro-heart intro-heart-1" color="#A34FE0" />
      <Heart className="intro-heart intro-heart-2" color="#818CF8" />
    </div>
  );
}
