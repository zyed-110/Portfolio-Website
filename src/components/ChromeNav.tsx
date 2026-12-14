import { useEffect, useState } from "react";
import { PROFILE } from "../data/portfolio";
import { sfx } from "../lib/sound";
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
  const [activeId, setActiveId] = useState("top");
  const [scrollProg, setScrollProg] = useState(0);
  const [istTime, setIstTime] = useState("--:--:-- --");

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
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      setScrolled(y > 40);

      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setScrollProg(Math.min(1, Math.max(0, y / maxScroll)));

      if (y < Math.max(120, window.innerHeight * 0.35)) {
        setActiveId("top");
        return;
      }

      if (window.innerHeight + y >= document.documentElement.scrollHeight - 36) {
        setActiveId("contact");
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
      setActiveId(current);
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

  const activeLabel = RIBBON_ITEMS.find((item) => item.id === activeId)?.label ?? "Top";

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      {/* Top Navigation Ribbon */}
      <nav className={`navbar${scrolled ? " scrolled" : ""}`} id="navbar" aria-label="Primary">
        <div className="nav-container">
          <div
            className={`ribbon-pill${expanded ? " expanded" : ""}`}
            style={{ "--sp": scrollProg.toFixed(4) } as React.CSSProperties}
          >
            <a
              href="#top"
              className={`logo${activeId === "top" ? " active" : ""}`}
              aria-label={`${PROFILE.fullName}, back to top`}
              onClick={() => sfx.tick()}
            >
              <span className="logo-symbol">[</span>
              <span className="logo-name">{PROFILE.shortName}</span>
              <span className="logo-symbol">]</span>
            </a>

            <span className="nav-current" aria-hidden="true">
              {activeLabel}
            </span>

            <ul className="nav-links">
              {RIBBON_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`nav-anim-btn${activeId === item.id ? " active" : ""}`}
                    aria-label={item.label}
                    onClick={() => {
                      sfx.pop();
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
                  type="button"
                  className="nav-anim-btn"
                  aria-label="Open Résumé"
                  onClick={() => {
                    sfx.pop();
                    setExpanded(false);
                    onOpenResume();
                  }}
                >
                  <NavIcon name="resume" />
                  <span className="nav-link-text">Résumé</span>
                </button>
              </li>
            </ul>

            <button
              type="button"
              className="menu-toggle"
              aria-label="Toggle navigation menu"
              aria-expanded={expanded}
              onClick={() => {
                sfx.pop();
                setExpanded((v) => !v);
              }}
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>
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
