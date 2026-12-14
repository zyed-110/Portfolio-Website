import { useEffect, useState } from "react";
import { PROFILE } from "../data/portfolio";
import { sfx } from "../lib/sound";
import { FoldingParticleShell } from "./FoldingParticleShell";

interface HeroProps {
  ready: boolean;
  onOpenResume: () => void;
  onOpenContact: () => void;
}

const FULL_LINE = "Hello there, I'm Zyed.";

export function Hero({ ready, onOpenResume, onOpenContact }: HeroProps) {
  const [typedCount, setTypedCount] = useState(0);
  const [textDone, setTextDone] = useState(false);

  // Typewriter title animation after preloader clears
  useEffect(() => {
    if (!ready) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setTypedCount(FULL_LINE.length);
      setTextDone(true);
      return;
    }

    let i = 0;
    let doneTimer = 0;
    const timer = window.setInterval(() => {
      i += 1;
      setTypedCount(i);
      if (i % 3 === 0) sfx.chirp();
      if (i >= FULL_LINE.length) {
        clearInterval(timer);
        doneTimer = window.setTimeout(() => setTextDone(true), 200);
      }
    }, 46);

    return () => {
      clearInterval(timer);
      clearTimeout(doneTimer);
    };
  }, [ready]);

  const visibleText = FULL_LINE.slice(0, typedCount);
  const nameStart = FULL_LINE.indexOf("Zyed");
  const prefix = visibleText.slice(0, Math.min(visibleText.length, nameStart));
  const namePart = visibleText.length > nameStart ? visibleText.slice(nameStart) : "";

  return (
    <section aria-label="Introduction" className="hero" id="top">
      <FoldingParticleShell mode="orb" />
      <div className="wrap hero__content">
        <p className="hero__eyebrow">
          {PROFILE.fullName} · {PROFILE.role} · Bengaluru
        </p>
        <h1 className="hero__title">
          <span className="sr-only">{FULL_LINE}</span>
          <span aria-hidden="true">
            {prefix}
            {namePart && (
              <span className="hero__name" data-text={namePart}>
                {namePart}
              </span>
            )}
          </span>
        </h1>
        <p className={`hero__lead${textDone ? " is-in" : ""}`}>
          AI &amp; software engineer building machine learning systems, computer vision pipelines,
          and scalable backend architectures, end to end. Software Engineering Intern at Contriver,
          Data Science Intern at Skillfied Mentor, and 2026 CSE (Data Science) graduate.
        </p>
        <div className={`hero__actions${textDone ? " is-in" : ""}`}>
          <a className="hero__next" href="#story" onClick={() => sfx.pop()}>
            Scroll to explore
            <svg aria-hidden="true" viewBox="0 0 12 12">
              <path
                d="M6 1v10M1.5 6.5L6 11l4.5-4.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
              />
            </svg>
          </a>
          <button
            type="button"
            className="plink plink--solid"
            onClick={() => {
              sfx.pop();
              onOpenResume();
            }}
          >
            Résumé &amp; CV ↗
          </button>
          <button
            type="button"
            className="plink"
            onClick={() => {
              sfx.pop();
              onOpenContact();
            }}
          >
            Contact me ↗
          </button>
        </div>
      </div>
    </section>
  );
}
