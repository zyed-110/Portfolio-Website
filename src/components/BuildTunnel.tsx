import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, MotionValue } from "framer-motion";
import { TUNNEL_CARDS } from "../data/portfolio";
import { MagneticCta } from "./EffectsPrimitives";

function getPlacement(index: number, total: number) {
  const angle = (index / total) * Math.PI * 2 + 0.55;
  return {
    angleCos: Math.cos(angle),
    angleSin: Math.sin(angle),
    radiusFactorX: 0.28 + (index % 3) * 0.06,
    radiusFactorY: 0.26 + (index % 2) * 0.09,
    rotationZ: (index % 2 === 0 ? 1 : -1) * (3 + (index % 5) * 2),
  };
}

function TunnelCard({
  item,
  index,
  total,
  progress,
  px,
  py,
  stage,
}: {
  item: (typeof TUNNEL_CARDS)[number];
  index: number;
  total: number;
  progress: MotionValue<number>;
  px: MotionValue<number>;
  py: MotionValue<number>;
  stage: { width: number; height: number; isMobile: boolean };
}) {
  const d = getPlacement(index, total);
  const start = (index / total) * 0.55;
  const local = useTransform(progress, [start, start + 0.45], [0, 1]);
  const zFrom = stage.isMobile ? -1200 : -1700;
  const zTo = stage.isMobile ? 350 : 500;
  const z = useTransform(local, [0, 1], [zFrom, zTo]);
  const opacity = useTransform(local, [0, 0.18, 0.82, 0.98], [0, 1, 1, 0]);
  const visibility = useTransform(opacity, (o) => (o < 0.01 ? "hidden" : "visible"));

  const cardWidth = stage.isMobile
    ? Math.max(130, Math.min(180, 0.38 * stage.width))
    : Math.max(190, Math.min(280, 0.18 * stage.width));

  const baseX = Math.round(d.angleCos * (stage.width * d.radiusFactorX) * 10) / 10;
  const baseY = Math.round(d.angleSin * (stage.height * d.radiusFactorY) * 10) / 10;
  const parallax = stage.isMobile ? 20 : 45;

  const transform = useTransform([z, px, py], (vals: number[]) => {
    const [zv, x, y] = vals;
    return `translate3d(calc(-50% + ${(baseX - x * parallax).toFixed(1)}px), calc(-50% + ${(
      baseY -
      y * parallax
    ).toFixed(1)}px), ${zv.toFixed(1)}px) rotateZ(${d.rotationZ}deg)`;
  });

  return (
    <motion.div
      style={{
        width: cardWidth,
        transform,
        opacity,
        visibility,
        zIndex: index + 1,
      }}
      className="absolute left-1/2 top-1/2 aspect-[4/5] select-none will-change-transform"
    >
      {item.kind === "image" ? (
        <div
          className="group relative h-full w-full overflow-hidden rounded-2xl p-2 shadow-2xl shadow-black/45 transition-shadow duration-500"
          style={{
            background: "var(--paper-deep)",
            boxShadow: "0 25px 50px -12px rgba(0,0,0,0.5), 0 0 0 1px var(--line)",
          }}
        >
          <img
            src={item.src}
            alt={item.alt}
            draggable={false}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-contain transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div
            className="absolute inset-0 flex flex-col justify-end gap-1 p-4 sm:p-5"
            style={{
              background: "linear-gradient(to top, color-mix(in srgb, var(--black) 92%, transparent), color-mix(in srgb, var(--paper) 18%, transparent), transparent)",
            }}
          >
            <span className="font-mono text-[11px] uppercase tracking-widest drop-shadow-md sm:text-xs" style={{ color: "var(--ink)" }}>
              {item.title}
            </span>
            {item.caption && (
              <span className="font-mono text-[10px] uppercase tracking-widest" style={{ color: "var(--fg-2)" }}>
                {item.caption}
              </span>
            )}
          </div>
        </div>
      ) : (
        <div
          className="flex h-full w-full flex-col justify-between rounded-2xl p-5 shadow-2xl shadow-black/50"
          style={{
            background: "var(--paper-2)",
            color: "var(--ink)",
            boxShadow: "0 25px 50px -12px rgba(0,0,0,0.5), 0 0 0 1px var(--ember)",
          }}
        >
          <span className="font-mono text-xs" style={{ color: "var(--fg-2)" }}>{item.num}</span>
          <div className="flex flex-col gap-2">
            <span className="text-xl font-medium leading-tight tracking-tight sm:text-2xl">
              {item.title}
            </span>
            <span className="text-xs opacity-70">{item.sub}</span>
            <span className="hidden text-[12.5px] leading-snug opacity-85 sm:block">
              {item.text}
            </span>
          </div>
        </div>
      )}
    </motion.div>
  );
}

export function BuildTunnel() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [stage, setStage] = useState({ width: 1440, height: 900, isMobile: false });

  useEffect(() => {
    const update = () => {
      setStage({
        width: window.innerWidth,
        height: window.innerHeight,
        isMobile: window.innerWidth < 768,
      });
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 80, damping: 30, restDelta: 0.0001 });

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const px = useSpring(mx, { stiffness: 60, damping: 25, mass: 0.5 });
  const py = useSpring(my, { stiffness: 60, damping: 25, mass: 0.5 });

  useEffect(() => {
    if (reduced) return;
    const onMove = (e: PointerEvent) => {
      mx.set((e.clientX / window.innerWidth - 0.5) * 2);
      my.set((e.clientY / window.innerHeight - 0.5) * 2);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduced, mx, my]);

  const titleScale = useTransform(progress, [0, 0.5, 1], [0.8, 1, 1.22]);
  const titleOpacity = useTransform(progress, [0, 0.1, 0.88, 1], [0.35, 1, 1, 0.25]);
  const promptOpacity = useTransform(progress, [0, 0.08], [1, 0]);

  return (
    <section aria-labelledby="build-title" className="build-tunnel" id="build">
      <div
        ref={ref}
        className="relative"
        style={{ height: stage.isMobile ? "340vh" : "420vh" }}
      >
        <div
          className="sticky top-0 flex h-[100svh] w-full items-center justify-center overflow-hidden"
          style={{ perspective: stage.isMobile ? "900px" : "1200px", transformStyle: "preserve-3d" }}
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-60 [background-size:28px_28px]"
            style={{
              backgroundImage: "radial-gradient(var(--fg-3) 1px, transparent 1px)",
              maskImage: "radial-gradient(ellipse 70% 70% at 50% 50%, #000 60%, transparent 100%)",
            }}
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{ background: "radial-gradient(circle at center, var(--mk) 0%, transparent 70%)" }}
          />
          <div
            className="pointer-events-none absolute h-[48vmin] w-[48vmin] rounded-full border"
            style={{ borderColor: "var(--line)" }}
          />
          <div
            className="pointer-events-none absolute h-[76vmin] w-[76vmin] rounded-full border border-dashed"
            style={{ borderColor: "var(--line)" }}
          />

          <motion.div
            style={{ scale: titleScale, opacity: titleOpacity }}
            className="relative z-0 flex max-w-xl flex-col items-center px-6 text-center"
          >
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.4em]" style={{ color: "var(--ember-deep)" }}>
              AI · Backend · Computer Vision · Mobile
            </p>
            <div className="text-5xl font-medium leading-[0.9] tracking-tighter sm:text-7xl md:text-8xl" style={{ color: "var(--ink)" }}>
              <h2 id="build-title" style={{ fontFamily: "var(--font-h)" }}>
                What I build.
              </h2>
            </div>
            <p className="mt-5 max-w-[38ch] text-sm sm:text-base" style={{ color: "var(--fg-2)" }}>
              Intelligent applications, clinical ML pipelines, voice assistants, and accessible
              mobile systems engineered end to end.
            </p>
            <div className="pointer-events-auto mt-7">
              <MagneticCta href="#skills" label="See every skill" width={280} />
            </div>
          </motion.div>

          <motion.div
            style={{ opacity: promptOpacity, color: "var(--fg-3)" }}
            className="pointer-events-none absolute bottom-8 z-20 flex flex-col items-center gap-2 font-mono text-xs uppercase tracking-[0.3em]"
          >
            <span>Keep scrolling</span>
            <div className="h-6 w-px" style={{ background: "linear-gradient(to bottom, var(--ember), transparent)" }} />
          </motion.div>

          <div className="pointer-events-none absolute inset-0" style={{ transformStyle: "preserve-3d" }}>
            {TUNNEL_CARDS.map((item, idx) => (
              <TunnelCard
                key={`${item.title}-${idx}`}
                item={item}
                index={idx}
                total={TUNNEL_CARDS.length}
                progress={progress}
                px={px}
                py={py}
                stage={stage}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
