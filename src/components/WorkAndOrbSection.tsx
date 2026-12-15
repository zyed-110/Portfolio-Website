import { useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { PROFILE, PROJECTS, REPO_KEYCAPS, RepoKeycap } from "../data/portfolio";
import { sfx } from "../lib/sound";
import { useThemeColors } from "../lib/theme";
import { ArrowDiagonal, MagneticCta, SplitHeadline } from "./EffectsPrimitives";
import DecryptedText from "./reactbits/DecryptedText";
import Magnet from "./reactbits/Magnet";
import ShinyText from "./reactbits/ShinyText";
import SpotlightCard from "./reactbits/SpotlightCard";

function KeycapOrbCanvas({
  items,
  selectedKey,
  onHover,
  onSelect,
}: {
  items: RepoKeycap[];
  selectedKey: string;
  onHover: (item: RepoKeycap) => void;
  onSelect: (item: RepoKeycap) => void;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const selectedRef = useRef(selectedKey);
  selectedRef.current = selectedKey;
  const onHoverRef = useRef(onHover);
  onHoverRef.current = onHover;
  const onSelectRef = useRef(onSelect);
  onSelectRef.current = onSelect;

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return;
    }

    const w = host.clientWidth || 500;
    const h = host.clientHeight || 500;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(w, h);
    host.innerHTML = "";
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, w / h, 0.1, 100);
    camera.position.set(0, 0, 7.6);

    scene.add(new THREE.AmbientLight(0xffffff, 1.3));
    const dir1 = new THREE.DirectionalLight(0xfdf4f5, 1.9);
    dir1.position.set(4, 5, 6);
    scene.add(dir1);
    const dir2 = new THREE.DirectionalLight(0xa52e36, 1.4);
    dir2.position.set(-5, -3, 3);
    scene.add(dir2);

    const orbGroup = new THREE.Group();
    scene.add(orbGroup);

    // Subtle wireframe latitude rings
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xa52e36,
      transparent: true,
      opacity: 0.28,
    });
    const ringGeo = [-0.95, 0, 0.95].map((y) => {
      const r = Math.sqrt(Math.max(0.2, 2.05 * 2.05 - y * y));
      const geo = new THREE.TorusGeometry(r, 0.008, 8, 64);
      const ring = new THREE.Mesh(geo, ringMat);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = y;
      orbGroup.add(ring);
      return geo;
    });

    const readOrbTheme = () => {
      const cs = getComputedStyle(document.documentElement);
      const val = (k: string, d: string) => cs.getPropertyValue(k).trim() || d;
      return {
        paper: val("--paper", "#351016"),
        paperDeep: val("--paper-deep", "#22090D"),
        paper2: val("--paper-2", "#44161E"),
        ember: val("--ember", "#64748B"),
        ember2: val("--ember-2", "#94A3B8"),
        emberB2: val("--ember-b-2", "#38BDF8"),
        ink: val("--ink", "#F6F7F9"),
        fg2: val("--fg-2", "#E3B4BA"),
        fg3: val("--fg-3", "#C48890"),
        line: val("--line", "rgba(245, 214, 218, 0.32)"),
      };
    };

    let orbColors = readOrbTheme();

    // Core subtle sphere
    const coreGeo = new THREE.SphereGeometry(1.55, 32, 32);
    const coreMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(orbColors.paper),
      roughness: 0.72,
      metalness: 0.08,
      transparent: true,
      opacity: 0.78,
    });
    const core = new THREE.Mesh(coreGeo, coreMat);
    orbGroup.add(core);

    const makeKeyTexture = (item: RepoKeycap, active: boolean) => {
      const canvas = document.createElement("canvas");
      canvas.width = 256;
      canvas.height = 256;
      const ctx = canvas.getContext("2d")!;
      ctx.fillStyle = active ? orbColors.ember : item.highlight ? orbColors.paperDeep : orbColors.paper2;
      ctx.fillRect(0, 0, 256, 256);

      ctx.strokeStyle = active ? orbColors.ink : item.highlight ? orbColors.emberB2 : orbColors.line;
      ctx.lineWidth = 12;
      ctx.strokeRect(10, 10, 236, 236);

      ctx.fillStyle = orbColors.ink;
      ctx.font = "bold 56px monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(item.label, 128, 114);

      ctx.fillStyle = active ? "#FFFFFF" : item.highlight ? orbColors.fg2 : orbColors.fg3;
      ctx.font = "500 22px sans-serif";
      ctx.fillText(item.language, 128, 174);

      const tex = new THREE.CanvasTexture(canvas);
      tex.colorSpace = THREE.SRGBColorSpace;
      return tex;
    };

    const keyMeshes: {
      mesh: THREE.Mesh;
      item: RepoKeycap;
      normalMat: THREE.MeshStandardMaterial;
      activeMat: THREE.MeshStandardMaterial;
      sideMat: THREE.MeshStandardMaterial;
      normalTex: THREE.CanvasTexture;
      activeTex: THREE.CanvasTexture;
    }[] = [];
    const total = items.length;
    const radius = 2.05;
    const golden = Math.PI * (3 - Math.sqrt(5));
    const keyGeo = new THREE.BoxGeometry(0.68, 0.56, 0.24);

    items.forEach((item, i) => {
      const y = 1 - (i / Math.max(1, total - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = golden * i;
      const x = Math.cos(theta) * r;
      const z = Math.sin(theta) * r;

      const normalTex = makeKeyTexture(item, false);
      const activeTex = makeKeyTexture(item, true);
      const sideMat = new THREE.MeshStandardMaterial({
        color: item.highlight ? 0x0d0d0d : 0xd9d5ca,
        roughness: 0.45,
      });
      const normalFace = new THREE.MeshStandardMaterial({ map: normalTex, roughness: 0.35 });
      const activeFace = new THREE.MeshStandardMaterial({ map: activeTex, roughness: 0.3 });

      const mesh = new THREE.Mesh(keyGeo, [
        sideMat,
        sideMat,
        sideMat,
        sideMat,
        item.key === selectedRef.current ? activeFace : normalFace,
        sideMat,
      ]);
      mesh.position.set(x * radius, y * radius, z * radius);
      mesh.lookAt(x * radius * 2, y * radius * 2, z * radius * 2);
      mesh.userData.repoKey = item.key;
      orbGroup.add(mesh);
      keyMeshes.push({ mesh, item, normalMat: normalFace, activeMat: activeFace, sideMat, normalTex, activeTex });
    });

    const keyMeshObjects = keyMeshes.map((k) => k.mesh);
    const meshToEntry = new Map(keyMeshes.map((k) => [k.mesh, k]));

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2(-9, -9);
    let dragging = false;
    let moved = false;
    let prevX = 0;
    let prevY = 0;
    let velX = 0.004;
    let velY = 0;

    const canvas = renderer.domElement;
    canvas.style.cursor = "grab";
    canvas.style.touchAction = "pan-y";

    const updatePointer = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    };

    const onDown = (e: PointerEvent) => {
      dragging = true;
      moved = false;
      prevX = e.clientX;
      prevY = e.clientY;
      canvas.style.cursor = "grabbing";
    };

    const onMove = (e: PointerEvent) => {
      updatePointer(e);
      if (dragging) {
        const dx = e.clientX - prevX;
        const dy = e.clientY - prevY;
        if (e.pointerType === "touch" && Math.abs(dy) > Math.abs(dx) + 2) {
          dragging = false;
          canvas.style.cursor = "grab";
          return;
        }
        if (Math.abs(dx) + Math.abs(dy) > 3) moved = true;
        velX = dx * 0.008;
        velY = dy * 0.008;
        orbGroup.rotation.y += velX;
        orbGroup.rotation.x = Math.max(-0.8, Math.min(0.8, orbGroup.rotation.x + velY));
        prevX = e.clientX;
        prevY = e.clientY;
      } else if (e.pointerType !== "touch") {
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(keyMeshObjects);
        if (hits.length > 0) {
          canvas.style.cursor = "pointer";
          const hit = meshToEntry.get(hits[0].object as THREE.Mesh);
          if (hit) onHoverRef.current(hit.item);
        } else {
          canvas.style.cursor = "grab";
        }
      }
    };

    const onCancel = () => {
      dragging = false;
      canvas.style.cursor = "grab";
    };

    const onUp = (e: PointerEvent) => {
      if (!moved && dragging) {
        updatePointer(e);
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(keyMeshObjects);
        if (hits.length > 0) {
          const hit = meshToEntry.get(hits[0].object as THREE.Mesh);
          if (hit) {
            sfx.key();
            onSelectRef.current(hit.item);
          }
        }
      }
      dragging = false;
      canvas.style.cursor = "grab";
    };

    canvas.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    window.addEventListener("pointercancel", onCancel, { passive: true });

    const onResize = () => {
      if (!host || !renderer) return;
      const nw = host.clientWidth || 500;
      const nh = host.clientHeight || 500;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };
    window.addEventListener("resize", onResize);

    let raf = 0;
    let inView = false;
    const targetScale = new THREE.Vector3();

    const animate = () => {
      if (!inView || document.hidden) {
        raf = 0;
        return;
      }
      raf = requestAnimationFrame(animate);
      if (!dragging) {
        orbGroup.rotation.y += velX;
        velX = velX * 0.96 + 0.0032 * 0.04;
      }
      keyMeshes.forEach(({ mesh, item, normalMat, activeMat }) => {
        const mats = mesh.material as THREE.MeshStandardMaterial[];
        const targetMat = item.key === selectedRef.current ? activeMat : normalMat;
        if (mats[4] !== targetMat) {
          mats[4] = targetMat;
        }
        const s = item.key === selectedRef.current ? 1.14 : 1;
        targetScale.set(s, s, s);
        mesh.scale.lerp(targetScale, 0.14);
      });
      renderer!.render(scene, camera);
    };

    const startLoop = () => {
      if (!raf && inView && !document.hidden) {
        raf = requestAnimationFrame(animate);
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? false;
        if (inView) startLoop();
      },
      { threshold: 0.01 }
    );
    io.observe(host);

    const onVisibility = () => {
      if (!document.hidden) startLoop();
    };
    document.addEventListener("visibilitychange", onVisibility);

    const onThemeChange = () => {
      orbColors = readOrbTheme();
      coreMat.color.set(orbColors.paper);
      keyMeshes.forEach((entry) => {
        const oldNormal = entry.normalTex;
        const oldActive = entry.activeTex;
        entry.normalTex = makeKeyTexture(entry.item, false);
        entry.activeTex = makeKeyTexture(entry.item, true);
        entry.normalMat.map = entry.normalTex;
        entry.activeMat.map = entry.activeTex;
        entry.normalMat.needsUpdate = true;
        entry.activeMat.needsUpdate = true;
        oldNormal.dispose();
        oldActive.dispose();
      });
      renderer?.render(scene, camera);
    };
    window.addEventListener("zyed-theme-change", onThemeChange);

    // Render initial frame immediately so first paint has content even before scroll
    renderer.render(scene, camera);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("zyed-theme-change", onThemeChange);
      canvas.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onCancel);
      window.removeEventListener("resize", onResize);
      ringGeo.forEach((g) => g.dispose());
      ringMat.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      keyGeo.dispose();
      keyMeshes.forEach(({ normalMat, activeMat, sideMat, normalTex, activeTex }) => {
        normalMat.dispose();
        activeMat.dispose();
        sideMat.dispose();
        normalTex.dispose();
        activeTex.dispose();
      });
      renderer?.dispose();
      host.innerHTML = "";
    };
  }, [items]);

  return <div ref={hostRef} style={{ width: "100%", height: "100%" }} />;
}

export function WorkAndOrbSection({
  onOpenProject,
}: {
  onOpenProject: (idx: number, originEl?: HTMLElement | null) => void;
}) {
  const themeColors = useThemeColors();
  const [activeRepo, setActiveRepo] = useState<RepoKeycap>(REPO_KEYCAPS[0]);

  const handleHover = useCallback((item: RepoKeycap) => {
    setActiveRepo((prev) => (prev.key === item.key ? prev : item));
  }, []);

  const handleSelect = useCallback(
    (item: RepoKeycap) => {
      setActiveRepo((prev) => (prev.key === item.key ? prev : item));
      if (typeof item.projectIndex === "number") {
        onOpenProject(item.projectIndex);
      }
    },
    [onOpenProject]
  );

  const langBreakdown = [
    { name: "Python", pct: 48, color: "#3572A5" },
    { name: "TypeScript", pct: 25, color: "#3178c6" },
    { name: "JavaScript", pct: 12, color: "#f1e05a" },
    { name: "Dart", pct: 8, color: "#00B4AB" },
    { name: "SQL / CSS", pct: 7, color: "#e38c00" },
  ];

  const spotlights = [
    { tag: "Most starred", item: REPO_KEYCAPS[4] },
    { tag: "Latest push", item: REPO_KEYCAPS[6] },
    { tag: "Flagship AI", item: REPO_KEYCAPS[0] },
  ];

  return (
    <section aria-labelledby="work-title" className="work" id="work">
      <div className="wrap">
        <div className="work__top">
          <p className="eyebrow rv" data-rv="true">
            <ShinyText
              text="Projects"
              speed={3.2}
              color={themeColors.fg2}
              shineColor={themeColors.ink}
            />
          </p>
          <SplitHeadline
            id="work-title"
            words={[
              { text: "Built," },
              { text: "shipped,", variant: "ol", breakAfter: true },
              { text: "and" },
              { text: "deployed", variant: "it" },
              { text: "end-to-end.", variant: "it" },
            ]}
          />
          <p className="lede">
            Featured engineering projects across Geospatial AI, Healthcare Machine Learning,
            Autonomous Voice Agents, and Cross-Platform Mobile Suites. Click any card for the full
            technical case study.
          </p>
        </div>

        <p className="work__sub">Featured</p>
        <ol className="work__featured">
          {PROJECTS.map((proj, idx) => (
            <li
              key={proj.id}
              className="fcardp"
              style={{ "--d": `${idx * 0.06}s` } as React.CSSProperties}
            >
              <SpotlightCard
                className="fcardp__spot !p-0 !rounded-[16px]"
                spotlightColor={idx % 2 === 0 ? themeColors.ember2 : themeColors.emberB2}
                intensity={0.22}
                borderGlow={0.78}
                spotlightSize={300}
                style={
                  {
                    "--spotlight-card-surface": "var(--surface)",
                    "--spotlight-card-border": "var(--line)",
                    "--spotlight-card-shadow": "0 20px 48px -28px rgba(0, 0, 0, 0.55)",
                  } as React.CSSProperties
                }
              >
                <button
                  aria-label={`${proj.name}: open expanded view`}
                  className="fcardp__hit"
                  type="button"
                  onClick={(e) => {
                    sfx.pop();
                    onOpenProject(idx, e.currentTarget.closest(".fcardp") as HTMLElement);
                  }}
                >
                  <figure className="pcard__media">
                    {proj.image ? (
                      <img src={proj.image} alt={proj.name} loading="lazy" decoding="async" />
                    ) : (
                      <div aria-hidden="true" className="pcover">
                        <span className="pcover__kind">{proj.kind}</span>
                        <span className="pcover__stat">{proj.coverStat}</span>
                        <span className="pcover__label">{proj.coverLabel}</span>
                      </div>
                    )}
                  </figure>
                  <div className="pcard__headrow">
                    <span className="pcard__kicker">
                      <span className="pcard__kind">{proj.kind}</span>
                    </span>
                    <span className="crow__toggle" aria-hidden="true">
                      ↗
                    </span>
                  </div>
                  <span className="pcard__title">
                    {proj.name}
                    <span className="pcard__headline">{proj.headline}</span>
                  </span>
                </button>
              </SpotlightCard>
            </li>
          ))}
        </ol>

        <p className="work__sub">Explore everything</p>
        <div className="korb">
          <div className="korb__ball">
            <KeycapOrbCanvas
              items={REPO_KEYCAPS}
              selectedKey={activeRepo.key}
              onHover={handleHover}
              onSelect={handleSelect}
            />
          </div>

          <div>
            <p className="korb__eyebrow">
              <DecryptedText
                text={`github.com/${PROFILE.handle}`}
                animateOn="inViewHover"
                speed={32}
                sequential
              />
            </p>
            <h3 className="korb__title">A codebase built one system at a time.</h3>
            <p className="korb__text">
              Every keycap on the orb is a public repository or core architecture module — dark keys
              are the highlights. Drag to spin, hover to inspect, or click a key to open its case
              study.
            </p>

            <div className="korb__stats">
              <span>6 highlights</span>
              <span>12 system keys</span>
              <span>GitHub @zyed-110</span>
            </div>

            <div className="korb__spot">
              {spotlights.map((sp) => (
                <button
                  key={sp.tag}
                  type="button"
                  onClick={() => {
                    sfx.key();
                    setActiveRepo(sp.item);
                  }}
                >
                  <span className="korb__spottag">{sp.tag}</span>
                  <span className="korb__spotname">{sp.item.name}</span>
                  <span className="korb__spotmeta">{sp.item.updated}</span>
                </button>
              ))}
            </div>

            <div className="korb__langs">
              <div className="korb__langbar">
                {langBreakdown.map((l) => (
                  <i
                    key={l.name}
                    style={{ width: `${l.pct}%`, background: l.color }}
                    title={`${l.name} ${l.pct}%`}
                  />
                ))}
              </div>
              <p>
                {langBreakdown.map((l) => (
                  <span key={l.name}>
                    <i style={{ background: l.color }} />
                    {l.name} <em>{l.pct}%</em>
                  </span>
                ))}
              </p>
            </div>

            <div className="korb__card">
              <div className="korb__kind">
                <i style={{ background: activeRepo.color }} />
                <span>{activeRepo.kind}</span>
                <span>·</span>
                <span>{activeRepo.language}</span>
                <span>·</span>
                <span>{activeRepo.updated}</span>
              </div>
              <p className="korb__name">
                <b>{activeRepo.label}</b>
                <span>{activeRepo.name}</span>
              </p>
              <p className="korb__desc">{activeRepo.description}</p>
              <div className="korb__links">
                <a
                  className="plink plink--solid"
                  href={activeRepo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => sfx.pop()}
                >
                  Open GitHub <ArrowDiagonal />
                </a>
                {typeof activeRepo.projectIndex === "number" && (
                  <button
                    type="button"
                    className="plink"
                    onClick={() => {
                      sfx.pop();
                      onOpenProject(activeRepo.projectIndex!);
                    }}
                  >
                    Case study
                  </button>
                )}
              </div>
            </div>

            <details className="korb__all">
              <summary>Or browse all {REPO_KEYCAPS.length} as a list</summary>
              <ul>
                {REPO_KEYCAPS.map((item) => (
                  <li key={item.key}>
                    <button
                      type="button"
                      onClick={() => {
                        sfx.key();
                        setActiveRepo(item);
                      }}
                    >
                      <b>{item.label}</b>
                      <span>{item.name}</span>
                      <em>{item.language}</em>
                    </button>
                  </li>
                ))}
              </ul>
            </details>
          </div>
        </div>

        <div style={{ marginTop: "56px" }}>
          <Magnet padding={28} magnetStrength={6} scale={1.02}>
            <MagneticCta href={PROFILE.github} label="15+ builds on GitHub" width={300} />
          </Magnet>
        </div>
      </div>
    </section>
  );
}
