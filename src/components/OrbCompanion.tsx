import { useEffect, useRef, useState } from "react";
import { PROFILE } from "../data/portfolio";
import { sfx } from "../lib/sound";

interface OrbCompanionProps {
  onOpenResume: () => void;
  onOpenContact: () => void;
}

const SHORTCUTS = [
  { key: "1", label: "About", href: "#story" },
  { key: "2", label: "Skills", href: "#skills" },
  { key: "3", label: "Projects", href: "#work" },
  { key: "4", label: "Experience", href: "#internships" },
  { key: "5", label: "Systems", href: "#systems" },
  { key: "6", label: "Certificates", href: "#certifications" },
];

function MiniOrbCanvas({ active }: { active: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !active) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const size = 64;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const N = 220;
    const golden = Math.PI * (3 - Math.sqrt(5));
    const pts: { x: number; y: number; z: number; phase: number }[] = [];
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = golden * i;
      pts.push({
        x: Math.cos(theta) * r,
        y,
        z: Math.sin(theta) * r,
        phase: (i * 1.37) % (Math.PI * 2),
      });
    }

    let raf = 0;
    let t = 0;
    let last = performance.now();

    const draw = (now: number) => {
      if (document.hidden) {
        raf = 0;
        return;
      }
      raf = requestAnimationFrame(draw);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      t += dt;

      ctx.clearRect(0, 0, size, size);
      const cx = size / 2;
      const cy = size / 2;
      const baseR = 23;
      const rotY = t * 0.7;
      const rotX = Math.sin(t * 0.45) * 0.35;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      for (let i = 0; i < N; i++) {
        const p = pts[i];
        const fold = 1 + 0.14 * Math.sin(p.x * 4 + t * 1.4 + p.phase) * Math.cos(p.y * 3 - t);
        const px = p.x * fold;
        const py = p.y * fold;
        const pz = p.z * fold;

        const x1 = px * cosY - pz * sinY;
        const z1 = px * sinY + pz * cosY;
        const y2 = py * cosX - z1 * sinX;
        const z2 = py * sinX + z1 * cosX;

        const depth = (z2 + 1.3) / 2.6;
        const sx = cx + x1 * baseR;
        const sy = cy + y2 * baseR;
        const alpha = Math.max(0.18, Math.min(0.98, depth));
        const dotR = 0.8 + depth * 0.95;

        ctx.fillStyle = i % 7 === 0 ? `rgba(201, 75, 83, ${alpha})` : `rgba(253, 244, 245, ${alpha})`;
        ctx.beginPath();
        ctx.arc(sx, sy, dotR, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    raf = requestAnimationFrame(draw);
    const onVis = () => {
      if (!document.hidden && !raf) {
        last = performance.now();
        raf = requestAnimationFrame(draw);
      }
    };
    document.addEventListener("visibilitychange", onVis);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [active]);

  return <canvas ref={canvasRef} className="orb-dock__canvas" aria-hidden="true" />;
}

export function OrbCompanion({ onOpenResume, onOpenContact }: OrbCompanionProps) {
  const [docked, setDocked] = useState(false);
  const [open, setOpen] = useState(false);
  const dockRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const threshold = Math.max(window.innerHeight * 0.45, 220);
      setDocked(window.scrollY > threshold);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        return;
      }
      const found = SHORTCUTS.find((s) => s.key === e.key);
      if (found) {
        sfx.pop();
        setOpen(false);
        document.querySelector(found.href)?.scrollIntoView({ behavior: "smooth" });
      } else if (e.key.toLowerCase() === "r") {
        sfx.pop();
        setOpen(false);
        onOpenResume();
      } else if (e.key.toLowerCase() === "c") {
        sfx.pop();
        setOpen(false);
        onOpenContact();
      }
    };
    const onOutside = (e: PointerEvent) => {
      if (dockRef.current && !dockRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onOutside, { passive: true });
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onOutside);
    };
  }, [open, onOpenContact, onOpenResume]);

  return (
    <div ref={dockRef} className={`orb-dock${docked || open ? " is-docked" : ""}`}>
      <button
        type="button"
        className={`orb-dock__btn${open ? " is-open" : ""}`}
        aria-label={open ? "Close navigation shortcuts" : "Open navigation shortcuts"}
        aria-expanded={open}
        onClick={() => {
          sfx.pop();
          setOpen((v) => !v);
        }}
      >
        <MiniOrbCanvas active={docked || open} />
      </button>

      {open && (
        <div className="orb-dock__panel" role="dialog" aria-label="Quick navigation shortcuts">
          <div className="orb-dock__head">
            <div>
              <p className="orb-dock__eyebrow">Quick Navigate</p>
              <h3 className="orb-dock__title">{PROFILE.shortName} · Shortcuts</h3>
            </div>
            <button
              type="button"
              className="orb-dock__close"
              aria-label="Close shortcuts"
              onClick={() => {
                sfx.tick();
                setOpen(false);
              }}
            >
              ×
            </button>
          </div>

          <div className="orb-dock__shortcuts" aria-label="Section shortcuts">
            {SHORTCUTS.map((s) => (
              <button
                key={s.key}
                type="button"
                className="orb-dock__key"
                onClick={() => {
                  sfx.pop();
                  setOpen(false);
                  document.querySelector(s.href)?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                <kbd>{s.key}</kbd>
                <span>{s.label}</span>
              </button>
            ))}
            <button
              type="button"
              className="orb-dock__key"
              onClick={() => {
                sfx.pop();
                setOpen(false);
                onOpenResume();
              }}
            >
              <kbd>R</kbd>
              <span>Résumé</span>
            </button>
            <button
              type="button"
              className="orb-dock__key"
              onClick={() => {
                sfx.pop();
                setOpen(false);
                onOpenContact();
              }}
            >
              <kbd>C</kbd>
              <span>Contact</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
