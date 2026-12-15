import { useEffect, useRef, useState } from "react";
import {
  ACADEMICS_CARDS,
  CERTIFICATIONS,
  FAQ_ITEMS,
  FEED_LINKS,
  INTERNSHIPS,
  OFFCLOCK_ITEMS,
  PROFILE,
  SHOWCASE_SLIDES,
  SHOWCASE_STATS,
  SIGNALS_ITEMS,
  SKILL_GROUPS,
  SPOTLIGHT_SYSTEMS,
  STORY_CHAPTERS,
  WALL_TILES,
} from "../data/portfolio";
import { sfx } from "../lib/sound";
import { useThemeColors } from "../lib/theme";
import { ArrowDiagonal, HorizontalTrack, MagneticCta, SplitHeadline } from "./EffectsPrimitives";
import CountUp from "./reactbits/CountUp";
import DecryptedText from "./reactbits/DecryptedText";
import Magnet from "./reactbits/Magnet";
import ShinyText from "./reactbits/ShinyText";
import SpotlightCard from "./reactbits/SpotlightCard";

function AnimatedMetric({ value }: { value: string }) {
  const match = /^([+-]?)(\d+(?:\.\d+)?)(.*)$/.exec(value.trim());
  if (!match) return <>{value}</>;
  const [, rawPrefix, numStr, suffix] = match;
  const num = Number(numStr);
  const decimals = numStr.includes(".") ? numStr.split(".")[1].length : 0;
  const leadingZero = !numStr.includes(".") && numStr.length > 1 && numStr.startsWith("0") ? "0" : "";
  return (
    <CountUp
      to={num}
      from={num > 100 ? Math.max(0, num - 26) : 0}
      decimals={decimals}
      prefix={`${rawPrefix}${leadingZero}`}
      suffix={suffix}
      duration={1.5}
      easing="expo"
      trigger="view"
    />
  );
}

export function SignalsSection() {
  const marqueeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = marqueeRef.current;
    if (!el) return;
    let lastY = window.scrollY;
    let skew = 0;
    let raf = 0;
    let inView = false;

    const tick = () => {
      raf = 0;
      const y = window.scrollY;
      const vel = Math.max(-24, Math.min(24, (y - lastY) * 0.4));
      lastY = y;
      skew += (vel * 0.25 - skew) * 0.14;
      if (Math.abs(skew) > 0.02 || Math.abs(vel) > 0.02) {
        el.style.setProperty("--skew", `${skew.toFixed(2)}deg`);
        if (inView) raf = requestAnimationFrame(tick);
      } else {
        skew = 0;
        el.style.setProperty("--skew", "0deg");
      }
    };

    const onScroll = () => {
      if (inView && !raf) {
        raf = requestAnimationFrame(tick);
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? false;
        if (inView) {
          lastY = window.scrollY;
        } else if (raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
      },
      { threshold: 0.01 }
    );
    io.observe(el);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const doubled = [...SIGNALS_ITEMS, ...SIGNALS_ITEMS];

  return (
    <section aria-label="Where the work has landed" className="signals">
      <div className="wrap">
        <div className="signals__intro">
          <p className="signals__label">
            <DecryptedText
              text="WHERE THE WORK HAS LANDED"
              animateOn="inViewHover"
              speed={36}
              sequential
            />
          </p>
          <p className="signals__text">
            Two industry internships in Bengaluru, four flagship AI &amp; mobile systems, 15+ builds
            and six verified certificates across data science and software engineering.
          </p>
        </div>
      </div>
      <div aria-label="Highlights" className="marquee" ref={marqueeRef} role="group">
        <ul className="marquee__track">
          {doubled.map((item, idx) => (
            <li
              key={`${item.name}-${idx}`}
              aria-hidden={idx >= SIGNALS_ITEMS.length}
              className="marquee__item"
            >
              <span className="marquee__name">{item.name}</span>
              <span className="marquee__tag">{item.tag}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function StorySection() {
  const themeColors = useThemeColors();
  return (
    <section aria-labelledby="story-title" className="story" id="story-chapters">
      <div className="wrap">
        <div className="story__head">
          <p className="eyebrow rv" data-rv="true">
            <ShinyText
              text="The story so far"
              speed={3.2}
              color={themeColors.fg2}
              shineColor={themeColors.ink}
            />
          </p>
          <SplitHeadline
            id="story-title"
            words={[
              { text: "Eight" },
              { text: "chapters," },
              { text: "one" },
              { text: "habit:" },
              { text: "engineer", variant: "it" },
              { text: "the", variant: "it" },
              { text: "system,", variant: "it" },
              { text: "then" },
              { text: "ship", variant: "mk" },
              { text: "it", variant: "mk" },
              { text: "clean.", variant: "mk" },
            ]}
          />
        </div>
        <ol className="story__grid">
          {STORY_CHAPTERS.map((ch, idx) => (
            <li
              key={ch.issue}
              className="story__cell rv"
              data-rv="true"
              style={{ "--d": `${(idx % 4) * 0.06}s` } as React.CSSProperties}
            >
              {/* From Uiverse.io by adamgiebl - https://uiverse.io/adamgiebl/strong-zebra-87
                  MIT License, Copyright (c) adamgiebl (Adam Giebl) */}
              <a className="story__card" href={ch.href} onClick={() => sfx.pop()}>
                <span className="story__issue">
                  <DecryptedText text={ch.issue} animateOn="inViewHover" speed={28} sequential />
                </span>
                <span className="story__title">{ch.title}</span>
                <span className="story__text">{ch.text}</span>
                <span aria-hidden="true" className="story__go">
                  {ch.go} ↓
                </span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function InternshipsSection({
  onOpenCert,
}: {
  onOpenCert: (file: string, title: string) => void;
}) {
  const themeColors = useThemeColors();
  return (
    <section
      aria-labelledby="intern-title"
      className="intern theme-green"
      id="internships"
    >
      <HorizontalTrack
        label="Experience"
        intro={
          <div className="hpanel hpanel--intro">
            <p className="eyebrow rv" data-rv="true">
              <ShinyText
                text="Experience"
                speed={3.2}
                color={themeColors.ink2}
                shineColor={themeColors.ink}
              />
            </p>
            <SplitHeadline
              id="intern-title"
              words={[
                { text: "Two" },
                { text: "internships," },
                { text: "real", variant: "it" },
                { text: "systems", variant: "it" },
                { text: "in" },
                { text: "production", variant: "mk" },
                { text: "code.", variant: "mk" },
              ]}
            />
            <p className="lede">
              Backend architecture and FastAPI services at Contriver alongside automated data
              preprocessing and supervised ML pipelines at Skillfied Mentor.
            </p>
            <p aria-hidden="true" className="hpanel__hint">
              <span className="hint-desk">Keep scrolling →</span>
              <span className="hint-touch">Swipe for more →</span>
            </p>
          </div>
        }
      >
        {INTERNSHIPS.map((item, idx) => (
          <SpotlightCard
            key={item.num}
            className="hcard icard !p-0 !rounded-[16px]"
            spotlightColor={idx % 2 === 0 ? themeColors.emberDeep : themeColors.emberB2}
            intensity={0.18}
            borderGlow={0.7}
            spotlightSize={280}
            style={
              {
                "--spotlight-card-surface": "var(--surface)",
                "--spotlight-card-border": "var(--line)",
                "--spotlight-card-shadow": "0 20px 44px -26px rgba(0, 0, 0, 0.55)",
              } as React.CSSProperties
            }
          >
            <div className="hcard__body">
              <p className="hcard__num">
                {item.num} · {item.when} · {item.where}
              </p>
              <h3 className="hcard__title">{item.company}</h3>
              <p className="hcard__role">{item.role}</p>
              <p className="hcard__sub">{item.sub}</p>
              <ul className="irow__points">
                {item.points.map((pt, idx) => (
                  <li key={idx}>{pt}</li>
                ))}
              </ul>
              {item.note && <p className="irow__note">{item.note}</p>}
              {item.certFile && (
                <button
                  type="button"
                  className="plink"
                  onClick={() => {
                    sfx.pop();
                    onOpenCert(item.certFile!, `${item.company} — ${item.role}`);
                  }}
                >
                  View certificate ↗
                </button>
              )}
            </div>
          </SpotlightCard>
        ))}
      </HorizontalTrack>
    </section>
  );
}

export function SystemsSpotlightSection({
  onOpenProject,
}: {
  onOpenProject: (idx: number, originEl?: HTMLElement | null) => void;
}) {
  const themeColors = useThemeColors();
  return (
    <section
      aria-labelledby="systems-title"
      className="clients theme-cream"
      id="systems"
    >
      <div className="wrap">
        <div className="clients__head">
          <p className="eyebrow rv" data-rv="true">
            <ShinyText
              text="Flagship systems"
              speed={3.2}
              color={themeColors.fg2}
              shineColor={themeColors.ink}
            />
          </p>
          <SplitHeadline
            id="systems-title"
            words={[
              { text: "Systems" },
              { text: "built" },
              { text: "for" },
              { text: "people", variant: "it" },
              { text: "who" },
              { text: "rely", variant: "mk" },
              { text: "on", variant: "mk" },
              { text: "them.", variant: "mk" },
            ]}
          />
          <p className="lede rv" data-rv="true">
            Click any project card to pop it out and explore its full engineering architecture.
          </p>
        </div>

        <ol className="clients__cards">
          {SPOTLIGHT_SYSTEMS.map((sys, idx) => (
            <li key={sys.name} className="crow">
              <SpotlightCard
                className="crow__spot !p-0 !rounded-[14px]"
                spotlightColor={idx % 2 === 0 ? themeColors.ember2 : themeColors.emberB2}
                intensity={0.22}
                borderGlow={0.78}
                spotlightSize={280}
                style={
                  {
                    "--spotlight-card-surface": "var(--surface)",
                    "--spotlight-card-border": "var(--line)",
                    "--spotlight-card-shadow": "0 16px 38px -24px rgba(0, 0, 0, 0.55)",
                  } as React.CSSProperties
                }
              >
                <button
                  type="button"
                  className="crow__trigger"
                  onClick={(e) => {
                    sfx.pop();
                    onOpenProject(sys.projectIndex, e.currentTarget.closest(".crow") as HTMLElement);
                  }}
                >
                  <div className="crow__top">
                    <div className="crow__meta">
                      <span className="crow__role">{sys.role}</span>
                      <span className="crow__year">{sys.year}</span>
                    </div>
                    <h3 className="crow__name">{sys.name}</h3>
                    <p className="crow__what">{sys.what}</p>
                  </div>
                  <span className="crow__toggle" aria-hidden="true">
                    ↗
                  </span>
                </button>
              </SpotlightCard>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function SkillsSection({ onOpenResume }: { onOpenResume: () => void }) {
  const themeColors = useThemeColors();
  return (
    <section aria-labelledby="skills-title" className="skills" id="skills">
      <div className="wrap">
        <div className="skills__head">
          <div>
            <p className="eyebrow rv" data-rv="true">
              <ShinyText
                text="The stack"
                speed={3.2}
                color={themeColors.fg2}
                shineColor={themeColors.ink}
              />
            </p>
            <SplitHeadline
              id="skills-title"
              style={{ marginTop: "18px" }}
              words={[
                { text: "Tools" },
                { text: "I" },
                { text: "reach", variant: "it" },
                { text: "for.", variant: "it" },
              ]}
            />
          </div>
          <Magnet padding={28} magnetStrength={6} scale={1.02}>
            <MagneticCta label="View résumé" width={260} onClick={onOpenResume} />
          </Magnet>
        </div>

        <div className="skills__grid">
          {/* From Uiverse.io by adamgiebl - https://uiverse.io/adamgiebl/strong-zebra-87
              MIT License, Copyright (c) adamgiebl (Adam Giebl) */}
          {SKILL_GROUPS.map((group, idx) => (
            <div
              key={group.name}
              className="skills__group rv"
              data-rv="true"
              style={{ "--d": `${(idx % 3) * 0.07}s` } as React.CSSProperties}
            >
              <p className="skills__name">{group.name}</p>
              <ul className="skills__items">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AcademicsSection() {
  const themeColors = useThemeColors();
  return (
    <section aria-labelledby="academics-title" className="lead" id="academics">
      <HorizontalTrack
        label="Academics & Foundations"
        intro={
          <div className="hpanel hpanel--intro">
            <p className="eyebrow rv" data-rv="true">
              <ShinyText
                text="Academics & foundations"
                speed={3.2}
                color={themeColors.fg2}
                shineColor={themeColors.ink}
              />
            </p>
            <SplitHeadline
              id="academics-title"
              words={[
                { text: "Built", variant: "mk" },
                { text: "on", variant: "mk" },
                { text: "strong", variant: "mk" },
                { text: "fundamentals," },
                { text: "not" },
                { text: "just", variant: "it" },
                { text: "syntax.", variant: "it" },
              ]}
            />
            <p className="lede">
              B.E. in CSE (Data Science) at KNS Institute of Technology (VTU), Bengaluru — pairing
              core CS theory with applied AI, DBMS, and backend engineering.
            </p>
            <p aria-hidden="true" className="hpanel__hint">
              <span className="hint-desk">Keep scrolling →</span>
              <span className="hint-touch">Swipe for more →</span>
            </p>
          </div>
        }
      >
        <figure className="hphoto hphoto--tall" data-imgfx="true" data-rv="true">
          <img
            src={PROFILE.portrait}
            alt="Mohammed Zyed Aragiddi portrait"
            loading="lazy"
            decoding="async"
            style={{ objectPosition: "center top" }}
          />
        </figure>
        {ACADEMICS_CARDS.map((card, idx) => (
          <SpotlightCard
            key={card.title}
            className="hcard lcard !p-0 !rounded-[14px]"
            spotlightColor={idx % 2 === 0 ? themeColors.ember2 : themeColors.emberB2}
            intensity={0.22}
            borderGlow={0.75}
            spotlightSize={260}
            style={
              {
                "--spotlight-card-surface": "var(--surface)",
                "--spotlight-card-border": "var(--line)",
                "--spotlight-card-shadow": "0 18px 42px -24px rgba(0, 0, 0, 0.55)",
              } as React.CSSProperties
            }
          >
            <div className="hcard__body">
              <p className="lrow__role">{card.role}</p>
              <p className="lcard__stat">
                <b>
                  <AnimatedMetric value={card.stat} />
                </b>
                {card.unit}
              </p>
              <h3 className="hcard__title">{card.title}</h3>
              <p className="lrow__text">{card.text}</p>
            </div>
          </SpotlightCard>
        ))}
      </HorizontalTrack>
    </section>
  );
}

export function ShowcaseStageSection() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      setActive((cur) => (cur + 1) % SHOWCASE_SLIDES.length);
    }, 5200);
    return () => clearInterval(id);
  }, [paused]);

  const slide = SHOWCASE_SLIDES[active];

  return (
    <section aria-labelledby="wins-title" className="wins" id="wins">
      <div
        className="wins__stage"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {SHOWCASE_SLIDES.map((s, idx) => (
          <div
            key={s.title}
            aria-hidden={idx !== active}
            className={`wins__slide${idx === active ? " is-on" : ""}`}
          >
            {s.image ? (
              <img src={s.image} alt={s.alt || s.title} loading="lazy" decoding="async" />
            ) : (
              <div className="wins__type">
                <span>{s.number}</span>
              </div>
            )}
          </div>
        ))}

        <div aria-hidden="true" className="wins__veil" />

        <div aria-label="Highlights" className="wins__dots" role="tablist">
          {SHOWCASE_SLIDES.map((s, idx) => (
            <button
              key={s.title}
              aria-label={`${s.title}: ${s.result}`}
              aria-selected={idx === active}
              className={idx <= active ? "is-done" : ""}
              role="tab"
              type="button"
              onClick={() => {
                sfx.tick();
                setActive(idx);
              }}
            >
              <i />
            </button>
          ))}
        </div>

        <p aria-live="polite" className="wins__name">
          <span className="wins__result">{slide.result}</span>
          <span>{slide.title}</span>
        </p>
      </div>

      <div className="wrap wins__bar">
        <div>
          <p className="eyebrow">Showcase</p>
          <SplitHeadline
            id="wins-title"
            className="wins__title"
            words={[
              { text: "15+ projects." },
              { text: "Two internships." },
              { text: "Built", variant: "it" },
              { text: "to", variant: "it" },
              { text: "ship.", variant: "it" },
            ]}
          />
        </div>
        <p className="wins__text">
          Geospatial AI navigation, healthcare biomarkers, voice automation, and dual-sided mobile
          logistics — backed by verified credentials and clean engineering execution.
        </p>
      </div>

      <div className="wrap">
        <ul className="wins__stats">
          {SHOWCASE_STATS.map((st) => (
            <li key={st.label} className="wins__stat rv" data-rv="true">
              <b>
                <AnimatedMetric value={st.value} />
              </b>
              <span>{st.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function WallSection() {
  return (
    <section aria-labelledby="wall-title" className="wall" id="wall">
      <div className="wrap">
        <div className="wall__head">
          <p className="eyebrow rv" data-rv="true">
            Inside the builds
          </p>
          <SplitHeadline
            id="wall-title"
            words={[
              { text: "Interfaces," },
              { text: "pipelines" },
              { text: "and" },
              { text: "working", variant: "it" },
              { text: "screens.", variant: "it" },
            ]}
          />
          <p className="lede rv" data-rv="true">
            Live mobile captures from AI Navigation System and desktop screens from EV Personal AI
            Assistant — every interface wired to a real backend.
          </p>
        </div>

        <ul className="wall__grid">
          {WALL_TILES.map((tile, idx) => (
            <li
              key={tile.title + idx}
              className={`wall__tile rv ${tile.span}`}
              data-rv="true"
              style={{ "--d": `${(idx % 4) * 0.06}s` } as React.CSSProperties}
            >
              <figure className="wall__fig" data-imgfx="true" data-rv="true">
                <img src={tile.src} alt={tile.alt} loading="lazy" decoding="async" />
                <span aria-hidden="true" className="wall__shine" />
                <figcaption className="wall__cap">
                  <b>{tile.title}</b>
                  <span>{tile.sub}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function CertDiagram({ type }: { type: string }) {
  return (
    <div aria-hidden="true" className="wvis">
      <svg preserveAspectRatio="xMidYMid slice" viewBox="0 0 400 225">
        <defs>
          <pattern height="16" id={`grid-${type}`} patternUnits="userSpaceOnUse" width="16">
            <path d="M16 0H0V16" fill="none" stroke="rgba(245,214,218,0.1)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect fill="var(--paper)" height="225" width="400" />
        <rect fill={`url(#grid-${type})`} height="225" width="400" />
        <line stroke="var(--line-dark)" strokeWidth="1" x1="70" x2="200" y1="112" y2="58" />
        <line stroke="var(--line-dark)" strokeWidth="1" x1="200" x2="330" y1="58" y2="112" />
        <line stroke="var(--line-dark)" strokeWidth="1" x1="70" x2="200" y1="112" y2="168" />
        <line stroke="var(--line-dark)" strokeWidth="1" x1="200" x2="330" y1="168" y2="112" />
        <line
          className="wvis__pulse"
          stroke="var(--ember-2)"
          strokeWidth="2.5"
          x1="70"
          x2="200"
          y1="112"
          y2="58"
        />
        <line
          className="wvis__pulse"
          stroke="var(--ember-b-2)"
          strokeWidth="2.5"
          style={{ animationDelay: "0.4s" }}
          x1="200"
          x2="330"
          y1="58"
          y2="112"
        />
        <rect
          fill="var(--paper-deep)"
          height="28"
          rx="4"
          stroke="var(--ember-b-2)"
          width="76"
          x="162"
          y="44"
        />
        <text
          fill="var(--ink)"
          fontFamily="monospace"
          fontSize="10"
          textAnchor="middle"
          x="200"
          y="62"
        >
          {type.toUpperCase()}
        </text>
        <circle cx="70" cy="112" r="14" fill="var(--ink)" stroke="var(--ember)" />
        <circle cx="330" cy="112" r="14" fill="var(--ember-b)" stroke="var(--ink)" />
        <circle cx="200" cy="168" r="10" fill="var(--ember-2)" />
      </svg>
    </div>
  );
}

export function CredentialsSection({
  onOpenCert,
}: {
  onOpenCert: (file: string, title: string) => void;
}) {
  const themeColors = useThemeColors();
  return (
    <section
      aria-labelledby="cert-title"
      className="research theme-dark"
      id="certifications"
    >
      <HorizontalTrack
        label="Verified Certificates"
        intro={
          <div className="hpanel hpanel--intro">
            <p className="eyebrow rv" data-rv="true">
              <ShinyText
                text="Licenses & certificates"
                speed={3.2}
                color={themeColors.fg2}
                shineColor={themeColors.ink}
              />
            </p>
            <SplitHeadline
              id="cert-title"
              words={[
                { text: "Six", variant: "mk" },
                { text: "verified" },
                { text: "certificates" },
                { text: "ready", variant: "it" },
                { text: "to", variant: "it" },
                { text: "inspect.", variant: "it" },
              ]}
            />
            <p className="lede">
              Enterprise internship certificates from Contriver and Skillfied Mentor alongside
              specialized certificates from IBM, Deloitte, HP LIFE, and EBSCO.
            </p>
            <p aria-hidden="true" className="hpanel__hint">
              <span className="hint-desk">Keep scrolling →</span>
              <span className="hint-touch">Swipe for more →</span>
            </p>
          </div>
        }
      >
        {CERTIFICATIONS.map((cert, idx) => (
          <SpotlightCard
            key={cert.id}
            className="rcard !p-0 !rounded-[12px]"
            spotlightColor={idx % 2 === 0 ? themeColors.ember2 : themeColors.emberB2}
            intensity={0.2}
            borderGlow={0.72}
            spotlightSize={260}
            style={
              {
                "--spotlight-card-surface": "var(--paper)",
                "--spotlight-card-border": "var(--line)",
                "--spotlight-card-shadow": "0 20px 44px -26px rgba(0, 0, 0, 0.5)",
              } as React.CSSProperties
            }
          >
            <div className="rcard__meta">
              <span className={`pill${cert.isHot ? " pill--hot" : ""}`}>{cert.status}</span>
              <span className="pill">{cert.year}</span>
            </div>
            <figure className="rcard__fig">
              <CertDiagram type={cert.diagramType} />
            </figure>
            <div className="rcard__txt">
              <p className="rcard__kind">
                {cert.code} · {cert.kind}
              </p>
              <h3 className="rcard__title">{cert.title}</h3>
              <p className="rcard__venue">{cert.org}</p>
              <p className="rcard__text">{cert.summary}</p>
              <div className="rcard__more">
                <button
                  type="button"
                  className="plink"
                  onClick={() => {
                    sfx.pop();
                    onOpenCert(cert.file, `${cert.title} (${cert.org})`);
                  }}
                >
                  View PDF ↗
                </button>
                <a
                  className="plink plink--solid"
                  href={cert.file}
                  download
                  onClick={() => sfx.tick()}
                >
                  Download
                </a>
              </div>
            </div>
          </SpotlightCard>
        ))}
      </HorizontalTrack>
    </section>
  );
}

export function FeedSection() {
  return (
    <section aria-labelledby="feed-title" className="feed" id="feed">
      <div className="wrap">
        <div className="feed__head">
          <div>
            <p className="eyebrow rv" data-rv="true">
              Around the internet
            </p>
            <SplitHeadline
              id="feed-title"
              words={[
                { text: "Code," },
                { text: "profiles" },
                { text: "and" },
                { text: "direct", variant: "it" },
                { text: "channels.", variant: "it" },
              ]}
            />
          </div>
        </div>

        <ul className="feed__grid">
          {FEED_LINKS.map((card, idx) => (
            <li
              key={card.platform}
              className="rv"
              data-rv="true"
              style={{ "--d": `${idx * 0.05}s` } as React.CSSProperties}
            >
              <a
                className="fcard"
                href={card.href}
                rel="noopener noreferrer"
                style={{ "--glow": card.glow } as React.CSSProperties}
                target="_blank"
                onClick={() => sfx.pop()}
              >
                <span className="fcard__platform">
                  <span>{card.platform}</span>
                  <ArrowDiagonal />
                </span>
                <span>
                  <span className="fcard__handle">{card.handle}</span>
                  <span className="fcard__note">{card.note}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function OffclockIcon({ name }: { name: string }) {
  if (name === "eye") {
    return (
      <svg aria-hidden="true" className="offclock__icon" viewBox="0 0 32 32" fill="none">
        <path
          d="M3 16s5-8 13-8 13 8 13 8-5 8-13 8S3 16 3 16Z"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <circle cx="16" cy="16" r="3.5" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    );
  }
  if (name === "bot") {
    return (
      <svg aria-hidden="true" className="offclock__icon" viewBox="0 0 32 32" fill="none">
        <rect x="6" y="10" width="20" height="15" rx="4" stroke="currentColor" strokeWidth="1.6" />
        <path d="M16 5v5M12 17h.01M20 17h.01M12 21h8" stroke="currentColor" strokeLinecap="round" strokeWidth="1.6" />
      </svg>
    );
  }
  if (name === "phone") {
    return (
      <svg aria-hidden="true" className="offclock__icon" viewBox="0 0 32 32" fill="none">
        <rect x="9" y="4" width="14" height="24" rx="3" stroke="currentColor" strokeWidth="1.6" />
        <path d="M14 24h4" stroke="currentColor" strokeLinecap="round" strokeWidth="1.6" />
      </svg>
    );
  }
  if (name === "chart") {
    return (
      <svg aria-hidden="true" className="offclock__icon" viewBox="0 0 32 32" fill="none">
        <path d="M5 26h22M9 22v-6M16 22V10M23 22v-9" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" />
      </svg>
    );
  }
  return (
    <svg aria-hidden="true" className="offclock__icon" viewBox="0 0 32 32" fill="none">
      <path d="M16 5 5 11l11 6 11-6-11-6ZM5 17l11 6 11-6M5 23l11 6 11-6" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" />
    </svg>
  );
}

export function OffclockSection() {
  return (
    <section
      aria-labelledby="offclock-title"
      className="offclock theme-green"
      id="offclock"
    >
      <div className="wrap">
        <div className="offclock__row">
          <div>
            <p className="eyebrow rv" data-rv="true">
              Focus areas
            </p>
            <h2 className="offclock__title rv" data-rv="true" id="offclock-title">
              Where my curiosity goes.
            </h2>
          </div>
          <ul className="offclock__list">
            {OFFCLOCK_ITEMS.map((item, idx) => (
              <li
                key={item.title}
                className="offclock__item rv"
                data-rv="true"
                style={{ "--d": `${idx * 0.06}s` } as React.CSSProperties}
              >
                <OffclockIcon name={item.icon} />
                <b>{item.title}</b>
                <span>{item.note}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function FaqSection({ onOpenContact }: { onOpenContact: () => void }) {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section aria-labelledby="faq-title" className="faq" id="faq">
      <div className="wrap faq__grid">
        <div className="faq__left">
          <h2 className="faq__h2" data-rv="true" id="faq-title">
            <span style={{ display: "block" }}>
              <span className="sw" style={{ "--d": "0s" } as React.CSSProperties}>
                <span style={{ "--i": 0 } as React.CSSProperties}>Questions?</span>
              </span>
            </span>
            <span style={{ display: "block" }}>
              <span className="sw sw--it" style={{ "--d": "0.1s" } as React.CSSProperties}>
                <span style={{ "--i": 0 } as React.CSSProperties}>Answered</span>
              </span>
            </span>
            <span style={{ display: "block" }}>
              <span className="sw sw--mk" style={{ "--d": "0.2s" } as React.CSSProperties}>
                <span style={{ "--i": 0 } as React.CSSProperties}>right</span>
              </span>{" "}
              <span className="sw sw--mk" style={{ "--d": "0.2s" } as React.CSSProperties}>
                <span style={{ "--i": 1 } as React.CSSProperties}>here.</span>
              </span>
            </span>
          </h2>
          <p className="eyebrow rv" data-rv="true">
            Let&apos;s talk
          </p>
          <div className="rv" data-rv="true">
            <Magnet padding={28} magnetStrength={6} scale={1.02}>
              <MagneticCta label="Contact me (WhatsApp / Mail)" width={290} onClick={onOpenContact} />
            </Magnet>
          </div>
        </div>

        <ul className="faq__list">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <li
                key={item.q}
                className="faq__item rv"
                data-open={isOpen ? "true" : "false"}
                data-rv="true"
              >
                <h3 style={{ margin: 0 }}>
                  <button
                    aria-controls={`faq-a-${idx}`}
                    aria-expanded={isOpen}
                    className="faq__q"
                    id={`faq-q-${idx}`}
                    type="button"
                    onClick={() => {
                      sfx.pop();
                      setOpenIdx(isOpen ? -1 : idx);
                    }}
                  >
                    {item.q}
                    <span aria-hidden="true" className="faq__plus" />
                  </button>
                </h3>
                <div aria-labelledby={`faq-q-${idx}`} className="faq__a" id={`faq-a-${idx}`} role="region">
                  <div>
                    <p>{item.a}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
