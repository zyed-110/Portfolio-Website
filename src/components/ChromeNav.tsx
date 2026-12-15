import { useEffect, useRef, useState } from "react";
import { PROFILE } from "../data/portfolio";
import { sfx } from "../lib/sound";
import { THEME_PRESETS, applyTheme, getSavedTheme } from "../lib/theme";
import { SocialCircle } from "./SocialCircle";

interface ChromeNavProps {
  onOpenResume: () => void;
}

const RIBBON_ITEMS = [
  { id: "story", label: "About", icon: "user" },
  { id: "skills", label: "Skills", icon: "code" },
  { id: "work", label: "Projects", icon: "laptop" },
  { id: "certifications", label: "Certificates", icon: "cert" },
  { id: "contact", label: "Contact", icon: "mail" },
];

function NavIcon({ name }: { name: string }) {
  if (name === "user") {
    return (
      <svg className="nav-icon" viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
        <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
      </svg>
    );
  }
  if (name === "code") {
    return (
      <svg className="nav-icon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    );
  }
  if (name === "laptop") {
    return (
      <svg className="nav-icon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="4" width="18" height="12" rx="2" />
        <line x1="2" y1="20" x2="22" y2="20" />
      </svg>
    );
  }
  if (name === "cert") {
    return (
      <svg className="nav-icon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="8" r="6" />
        <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
      </svg>
    );
  }
  if (name === "resume") {
    return (
      <svg className="nav-icon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
      </svg>
    );
  }
  if (name === "theme") {
    return (
      <svg className="nav-icon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
        <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
        <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
        <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
        <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" />
      </svg>
    );
  }
  return (
    <svg className="nav-icon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

export function ChromeNav({
  onOpenResume,
}: ChromeNavProps) {
  const [scrolled, setScrolled] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [themeOpen, setThemeOpen] = useState(false);
  const [themeState, setThemeState] = useState(() => getSavedTheme());
  const navContainerRef = useRef<HTMLDivElement>(null);
  const ribbonRef = useRef<HTMLDivElement>(null);
  const lensRef = useRef<HTMLSpanElement>(null);
  const itemRefs = useRef<Record<string, HTMLElement | null>>({});
  const lastLensKeyRef = useRef<string>("");
  const [activeId, setActiveId] = useState("top");
  const [istTime, setIstTime] = useState("--:--:-- --");

  useEffect(() => {
    if (!themeOpen) return;
    const onOutside = (e: PointerEvent) => {
      if (navContainerRef.current && !navContainerRef.current.contains(e.target as Node)) {
        setThemeOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setThemeOpen(false);
    };
    document.addEventListener("pointerdown", onOutside, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onOutside);
      window.removeEventListener("keydown", onKey);
    };
  }, [themeOpen]);

  const selectPreset = (id: string) => {
    sfx.pop();
    applyTheme(id);
    setThemeState((prev) => ({ ...prev, id }));
  };

  const selectCustomColor = (hex: string) => {
    applyTheme("custom", hex);
    setThemeState({ id: "custom", customHex: hex });
  };

  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Date();
        const fmt = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        }).format(now);
        setIstTime(fmt);
      } catch {
        setIstTime(new Date().toLocaleTimeString());
      }
    };
    updateClock();
    const id = window.setInterval(updateClock, 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    let raf = 0;
    let lastSp = "";
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      const isScrolled = y > 40;
      setScrolled((prev) => (prev === isScrolled ? prev : isScrolled));

      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const sp = Math.min(1, Math.max(0, y / maxScroll)).toFixed(4);
      if (ribbonRef.current && sp !== lastSp) {
        lastSp = sp;
        ribbonRef.current.style.setProperty("--sp", sp);
      }

      if (y < Math.max(120, window.innerHeight * 0.35)) {
        setActiveId((prev) => (prev === "top" ? prev : "top"));
        return;
      }

      if (window.innerHeight + y >= document.documentElement.scrollHeight - 36) {
        setActiveId((prev) => (prev === "contact" ? prev : "contact"));
        return;
      }

      const probeY = window.innerHeight * 0.45;
      let current = "story";
      let bestTop = -Infinity;
      for (const item of RIBBON_ITEMS) {
        const sec = document.getElementById(item.id);
        if (!sec) continue;
        const top = sec.getBoundingClientRect().top;
        if (top <= probeY && top > bestTop) {
          bestTop = top;
          current = item.id;
        }
      }
      setActiveId((prev) => (prev === current ? prev : current));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const lensTarget = themeOpen ? "theme" : activeId;

  useEffect(() => {
    const pill = ribbonRef.current;
    const lens = lensRef.current;
    if (!pill || !lens) return;

    const isMobile = window.innerWidth <= 1180;
    const key = isMobile && lensTarget === "top" ? "story" : lensTarget;
    const targetEl = itemRefs.current[key];

    if (!targetEl || (isMobile && !expanded)) {
      lens.style.opacity = "0";
      return;
    }

    const syncLens = () => {
      const pRect = pill.getBoundingClientRect();
      const eRect = targetEl.getBoundingClientRect();
      if (eRect.width < 2 || eRect.height < 2) {
        lens.style.opacity = "0";
        return;
      }
      const x = eRect.left - pRect.left;
      const y = eRect.top - pRect.top;
      lens.style.width = `${eRect.width.toFixed(1)}px`;
      lens.style.height = `${eRect.height.toFixed(1)}px`;
      lens.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      lens.style.opacity = "1";
    };

    if (lastLensKeyRef.current && lastLensKeyRef.current !== key) {
      lens.classList.add("is-gliding");
      const timer = window.setTimeout(() => lens.classList.remove("is-gliding"), 280);
      syncLens();
      lastLensKeyRef.current = key;
      const ro = new ResizeObserver(syncLens);
      ro.observe(pill);
      window.addEventListener("resize", syncLens, { passive: true });
      return () => {
        window.clearTimeout(timer);
        ro.disconnect();
        window.removeEventListener("resize", syncLens);
      };
    }

    lastLensKeyRef.current = key;
    const rafId = requestAnimationFrame(syncLens);
    const delayId = window.setTimeout(syncLens, 340);
    const ro = new ResizeObserver(syncLens);
    ro.observe(pill);
    window.addEventListener("resize", syncLens, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(delayId);
      ro.disconnect();
      window.removeEventListener("resize", syncLens);
    };
  }, [lensTarget, expanded]);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      {/* Top Navigation Ribbon */}
      <nav className={`navbar${scrolled ? " scrolled" : ""}`} id="navbar" aria-label="Primary">
        <div className="nav-container" ref={navContainerRef}>
          <div
            ref={ribbonRef}
            className={`ribbon-pill${expanded ? " expanded" : ""}`}
          >
            <span ref={lensRef} className="nav-glass-lens" aria-hidden="true" />
            <a
              ref={(el) => {
                itemRefs.current["top"] = el;
              }}
              href="#top"
              className={`logo${lensTarget === "top" ? " active" : ""}`}
              aria-label={`${PROFILE.fullName}, back to top`}
              onClick={() => sfx.tick()}
            >
              <span className="logo-symbol">[</span>
              <span className="logo-name">{PROFILE.shortName}</span>
              <span className="logo-symbol">]</span>
            </a>

            <ul className="nav-links">
              {RIBBON_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    ref={(el) => {
                      itemRefs.current[item.id] = el;
                    }}
                    href={`#${item.id}`}
                    className={`nav-anim-btn${lensTarget === item.id ? " active" : ""}`}
                    aria-label={item.label}
                    onClick={() => {
                      sfx.pop();
                      setActiveId(item.id);
                      setExpanded(false);
                    }}
                  >
                    <NavIcon name={item.icon} />
                    <span className="nav-link-text">{item.label}</span>
                  </a>
                </li>
              ))}
              <li>
                <button
                  ref={(el) => {
                    itemRefs.current["resume"] = el;
                  }}
                  type="button"
                  className="nav-anim-btn"
                  aria-label="Open Résumé"
                  onClick={() => {
                    sfx.pop();
                    setExpanded(false);
                    setThemeOpen(false);
                    onOpenResume();
                  }}
                >
                  <NavIcon name="resume" />
                  <span className="nav-link-text">Résumé</span>
                </button>
              </li>
              <li>
                <button
                  ref={(el) => {
                    itemRefs.current["theme"] = el;
                  }}
                  type="button"
                  className={`nav-anim-btn${themeOpen ? " active" : ""}`}
                  aria-label="Theme color"
                  aria-expanded={themeOpen}
                  onClick={() => {
                    sfx.tick();
                    setExpanded(false);
                    setThemeOpen((v) => !v);
                  }}
                >
                  <NavIcon name="theme" />
                  <span className="nav-link-text">Theme</span>
                </button>
              </li>
            </ul>

            <button
              type="button"
              className="menu-toggle"
              aria-label={expanded ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={expanded}
              onClick={() => {
                sfx.pop();
                setThemeOpen(false);
                setExpanded((v) => !v);
              }}
            >
              {expanded ? (
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              ) : (
                <>
                  <span className="menu-toggle__label">Menu</span>
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </>
              )}
            </button>
          </div>

          <div
            className={`theme-panel${themeOpen ? " is-open" : ""}`}
            role="dialog"
            aria-label="Choose theme color"
            aria-hidden={!themeOpen}
          >
            <div className="theme-panel__head">
              <span className="theme-panel__title">Theme Color</span>
              <button
                type="button"
                className="theme-panel__close"
                aria-label="Close theme picker"
                tabIndex={themeOpen ? 0 : -1}
                onClick={() => {
                  sfx.tick();
                  setThemeOpen(false);
                }}
              >
                ×
              </button>
            </div>

            <div className="theme-panel__swatches">
              {THEME_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  tabIndex={themeOpen ? 0 : -1}
                  className={`theme-swatch${themeState.id === preset.id ? " is-active" : ""}`}
                  onClick={() => selectPreset(preset.id)}
                >
                  <span
                    className="theme-swatch__dot"
                    style={{ background: `linear-gradient(135deg, ${preset.swatch} 0%, ${preset.swatchB} 100%)` }}
                    aria-hidden="true"
                  />
                  <span>{preset.label}</span>
                </button>
              ))}

              <label
                className={`theme-swatch theme-swatch--custom${themeState.id === "custom" ? " is-active" : ""}`}
              >
                <span
                  className="theme-swatch__dot"
                  style={{ background: themeState.customHex }}
                  aria-hidden="true"
                />
                <span>Custom</span>
                <input
                  type="color"
                  className="theme-swatch__input"
                  value={themeState.customHex}
                  tabIndex={themeOpen ? 0 : -1}
                  aria-label="Pick custom accent color"
                  onChange={(e) => selectCustomColor(e.target.value)}
                />
              </label>
            </div>
          </div>
        </div>
      </nav>

      {/* Fixed Top-Right Expanding Social Media Circle */}
      <div className="fixed-top-socials">
        <div className="desktop-socials-wrap">
          <SocialCircle />
        </div>
      </div>

      {/* Bottom Editorial HUD Bar */}
      <div aria-hidden="true" className="hbar">
        <span>©2026</span>
        <span className="hbar__clock">
          <span className="hbar__tz">(IST, UTC+5:30)</span>
          <span className="hbar__time">{istTime}</span>
        </span>
      </div>
    </>
  );
}
