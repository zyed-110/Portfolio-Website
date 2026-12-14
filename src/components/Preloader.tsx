import { useEffect, useState } from "react";

interface PreloaderProps {
  onDone: () => void;
}

const BOOT_LINES = [
  "Waking up the stand-in…",
  "Servos warm, antennae up",
  "Loading 15+ projects",
  "Ready. Say hi.",
];

export function Preloader({ onDone }: PreloaderProps) {
  const [progress, setProgress] = useState(0.08);
  const [bootStep, setBootStep] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setDone(true);
      onDone();
      return;
    }

    const t1 = window.setTimeout(() => {
      setProgress(0.35);
      setBootStep(1);
    }, 240);
    const t2 = window.setTimeout(() => {
      setProgress(0.68);
      setBootStep(2);
    }, 560);
    const t3 = window.setTimeout(() => {
      setProgress(0.92);
      setBootStep(3);
    }, 880);
    const t4 = window.setTimeout(() => {
      setProgress(1);
      setBootStep(4);
    }, 1150);
    const t5 = window.setTimeout(() => {
      setDone(true);
      onDone();
    }, 1450);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
    };
  }, [onDone]);

  const pctLabel = String(Math.round(progress * 100)).padStart(3, "0");

  return (
    <div aria-hidden="true" className={`pl${done ? " is-done" : ""}`}>
      <div className="pl__stack">
        <div
          className="pl__block"
          style={{ visibility: bootStep === 0 ? "visible" : "hidden" }}
        >
          <p>Mohammed Zyed Aragiddi, AI &amp; software engineer</p>
          <p>Python, FastAPI, ML &amp; React Native</p>
          <p>Based in Bengaluru, building for anywhere</p>
        </div>
        <div
          className="pl__block pl__block--boot"
          style={{ visibility: bootStep > 0 ? "visible" : "hidden" }}
        >
          {BOOT_LINES.slice(0, bootStep).map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
        <div className="pl__logo">
          <span>Zyed A</span>
          <span className="pl__bar" style={{ "--p": progress } as React.CSSProperties}>
            <i />
          </span>
          <span>{pctLabel}</span>
        </div>
      </div>
    </div>
  );
}
