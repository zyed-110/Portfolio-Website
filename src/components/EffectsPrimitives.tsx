import { useEffect, useRef } from "react";
import { sfx } from "../lib/sound";

export interface SplitWord {
  text: string;
  variant?: "plain" | "it" | "ol" | "mk";
  breakAfter?: boolean;
}

export function SplitHeadline({
  words,
  id,
  className = "h2",
  style,
}: {
  words: SplitWord[];
  id?: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <h2 className={className} data-rv="true" id={id} style={style}>
      {words.map((w, idx) => {
        const cls =
          w.variant === "it"
            ? "sw sw--it"
            : w.variant === "ol"
            ? "sw sw--ol"
            : w.variant === "mk"
            ? "sw sw--mk"
            : "sw";
        return (
          <span key={`${w.text}-${idx}`}>
            <span>
              <span className={cls} style={{ "--d": "0s" } as React.CSSProperties}>
                <span style={{ "--i": idx } as React.CSSProperties}>{w.text}</span>
              </span>
            </span>{" "}
            {w.breakAfter && <br />}
          </span>
        );
      })}
    </h2>
  );
}

export function ArrowDiagonal() {
  return (
    <svg aria-hidden="true" className="cta__ic" fill="none" viewBox="0 0 12 12">
      <path d="M2 10L10 2M10 2H3.5M10 2v6.5" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

export function MagneticCta({
  href,
  label,
  width = 300,
  onClick,
}: {
  href?: string;
  label: string;
  width?: number;
  onClick?: () => void;
}) {
  const inner = (
    <>
      <span className="cta__text">
        <span className="cta__label">{label}</span>
        <span aria-hidden="true" className="cta__label cta__label--hover">
          {label}
        </span>
      </span>
      <ArrowDiagonal />
    </>
  );

  if (href) {
    return (
      <a
        className="cta cta--light"
        href={href}
        style={{ "--cta-w": `${width}px` } as React.CSSProperties}
        onClick={() => sfx.pop()}
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      type="button"
      className="cta cta--light"
      style={{ "--cta-w": `${width}px` } as React.CSSProperties}
      onClick={() => {
        sfx.pop();
        onClick?.();
      }}
    >
      {inner}
    </button>
  );
}

export function ScrollBand({
  index,
  kicker,
  word,
  reverse = false,
}: {
  index: string;
  kicker: string;
  word: string;
  reverse?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    let inView = false;
    let lastP = "";

    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const total = window.innerHeight + r.height;
      const p = Math.min(1, Math.max(0, (window.innerHeight - r.top) / total)).toFixed(4);
      if (p !== lastP) {
        lastP = p;
        el.style.setProperty("--p", p);
      }
    };
    const onScroll = () => {
      if (inView && !raf) raf = requestAnimationFrame(update);
    };
    const io = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? false;
        if (inView) update();
      },
      { rootMargin: "120px 0px" }
    );
    io.observe(el);
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div aria-hidden="true" className={`sband${reverse ? " sband--rev" : ""}`} ref={ref}>
      <div className="sband__meta">
        <span>( {index} )</span>
        <span>{kicker}</span>
      </div>
      <div className="sband__track">
        <span>
          {[0, 1, 2].map((i) => (
            <span key={i}>
              <b>{word}</b>
              <i>{word}</i>
              <em>✳</em>
            </span>
          ))}
        </span>
      </div>
    </div>
  );
}

export function HorizontalTrack({
  label,
  intro,
  children,
}: {
  label: string;
  intro: React.ReactNode;
  children: React.ReactNode;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const rail = railRef.current;
    const bar = barRef.current;
    if (!wrap || !rail) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let maxDist = 0;

    const measure = () => {
      if (window.innerWidth <= 809 || reduced) {
        wrap.style.height = "auto";
        rail.style.transform = "";
        return;
      }
      maxDist = Math.max(0, rail.scrollWidth - window.innerWidth + 48);
      wrap.style.height = `${window.innerHeight + maxDist}px`;
    };

    let raf = 0;
    let inView = false;
    let lastProgress = "";

    const update = () => {
      raf = 0;
      if (window.innerWidth <= 809 || reduced || maxDist <= 0) return;
      const r = wrap.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, -r.top / maxDist));
      const pStr = progress.toFixed(4);
      if (pStr === lastProgress) return;
      lastProgress = pStr;
      rail.style.transform = `translate3d(${(-progress * maxDist).toFixed(1)}px, 0, 0)`;
      if (bar) bar.style.setProperty("--hp", pStr);
    };

    const onScroll = () => {
      if (inView && !raf) raf = requestAnimationFrame(update);
    };

    const io = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? false;
        if (inView) update();
      },
      { rootMargin: "120px 0px" }
    );
    io.observe(wrap);

    measure();
    update();
    const ro = new ResizeObserver(() => {
      measure();
      lastProgress = "";
      update();
    });
    ro.observe(rail);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="htrack" ref={wrapRef}>
      <div className="htrack__pin">
        <div className="htrack__rail" ref={railRef}>
          {intro}
          <div className="htrack__cards">{children}</div>
        </div>
        <div className="htrack__bar" aria-hidden="true" ref={barRef}>
          <span className="htrack__label">{label}</span>
          <i />
        </div>
      </div>
    </div>
  );
}

export function useRevealObserver() {
  useEffect(() => {
    const observed = new WeakSet<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    const observeEl = (el: HTMLElement) => {
      if (!observed.has(el) && !el.classList.contains("is-in")) {
        observed.add(el);
        io.observe(el);
      }
    };

    const scan = (root: ParentNode) => {
      root.querySelectorAll<HTMLElement>("[data-rv], [data-imgfx]").forEach(observeEl);
    };

    scan(document);

    const mo = new MutationObserver((mutations) => {
      for (const m of mutations) {
        m.addedNodes.forEach((node) => {
          if (node instanceof HTMLElement) {
            if (node.matches("[data-rv], [data-imgfx]")) observeEl(node);
            scan(node);
          }
        });
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      mo.disconnect();
      io.disconnect();
    };
  }, []);
}
