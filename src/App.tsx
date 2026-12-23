import { Suspense, lazy, useCallback, useMemo, useState } from "react";
import { ChromeNav } from "./components/ChromeNav";
import { getGlassFilterMaps } from "./lib/liquidGlass";
import {
  AcademicsSection,
  CredentialsSection,
  FaqSection,
  FeedSection,
  InternshipsSection,
  OffclockSection,
  ShowcaseStageSection,
  SignalsSection,
  SkillsSection,
  StorySection,
  SystemsSpotlightSection,
  WallSection,
} from "./components/EditorialSections";
import { ScrollBand, useRevealObserver } from "./components/EffectsPrimitives";
import { Hero } from "./components/Hero";
import {
  CertModal,
  ContactModal,
  FooterSection,
  OriginRect,
  ProjectModal,
  ResumeModal,
} from "./components/ModalsAndFooter";
import { Preloader } from "./components/Preloader";
import ClickSpark from "./components/reactbits/ClickSpark";
import { useThemeColors } from "./lib/theme";

const BuildTunnel = lazy(() =>
  import("./components/BuildTunnel").then((m) => ({ default: m.BuildTunnel }))
);
const WorkAndOrbSection = lazy(() =>
  import("./components/WorkAndOrbSection").then((m) => ({ default: m.WorkAndOrbSection }))
);

export function App() {
  const themeColors = useThemeColors();
  const glassMaps = useMemo(() => getGlassFilterMaps(), []);
  const [ready, setReady] = useState(false);
  const [activeProject, setActiveProject] = useState<{
    index: number;
    originRect: OriginRect | null;
  } | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [activeCert, setActiveCert] = useState<{ file: string; title: string } | null>(null);

  useRevealObserver();

  const handleDone = useCallback(() => setReady(true), []);
  const handleOpenResume = useCallback(() => setResumeOpen(true), []);
  const handleCloseResume = useCallback(() => setResumeOpen(false), []);
  const handleOpenContact = useCallback(() => setContactOpen(true), []);
  const handleCloseContact = useCallback(() => setContactOpen(false), []);
  const handleOpenProject = useCallback((idx: number, originEl?: HTMLElement | null) => {
    const r = originEl?.getBoundingClientRect();
    setActiveProject({
      index: idx,
      originRect: r ? { left: r.left, top: r.top, width: r.width, height: r.height } : null,
    });
  }, []);
  const handleCloseProject = useCallback(() => setActiveProject(null), []);
  const handleOpenCert = useCallback((file: string, title: string) => setActiveCert({ file, title }), []);
  const handleCloseCert = useCallback(() => setActiveCert(null), []);

  return (
    <ClickSpark
      sparkColor={[themeColors.ink, themeColors.emberDeep, themeColors.emberB2]}
      sparkSize={11}
      sparkRadius={22}
      sparkCount={8}
      duration={440}
      easing="ease-out"
    >
      <div className="site">
      <svg
        aria-hidden="true"
        width="1"
        height="1"
        style={{
          position: "fixed",
          left: "-9999px",
          top: "-9999px",
          opacity: 0,
          pointerEvents: "none",
        }}
      >
        <defs>
          <filter
            id="real-liquid-glass"
            x="0%"
            y="0%"
            width="100%"
            height="100%"
            colorInterpolationFilters="sRGB"
          >
            {glassMaps.pillUrl ? (
              <feImage
                href={glassMaps.pillUrl}
                preserveAspectRatio="none"
                result="edgeMap"
              />
            ) : null}
            <feGaussianBlur in="SourceGraphic" stdDeviation="1.4" result="softBg" />
            {glassMaps.pillUrl ? (
              <>
                <feColorMatrix
                  in="edgeMap"
                  type="matrix"
                  values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 1 0 0"
                  result="blurAlpha"
                />
                <feComposite in="softBg" in2="blurAlpha" operator="in" result="fadedBlur" />
                <feComposite in="fadedBlur" in2="SourceGraphic" operator="over" result="gradualBlur" />
                <feDisplacementMap
                  in="gradualBlur"
                  in2="edgeMap"
                  scale="36"
                  xChannelSelector="R"
                  yChannelSelector="G"
                />
              </>
            ) : null}
          </filter>
          <filter
            id="real-liquid-glass-quad"
            x="0%"
            y="0%"
            width="100%"
            height="100%"
            colorInterpolationFilters="sRGB"
          >
            {glassMaps.quadUrl ? (
              <feImage
                href={glassMaps.quadUrl}
                preserveAspectRatio="none"
                result="edgeMapQuad"
              />
            ) : null}
            <feGaussianBlur in="SourceGraphic" stdDeviation="1.4" result="softQuadBg" />
            {glassMaps.quadUrl ? (
              <>
                <feColorMatrix
                  in="edgeMapQuad"
                  type="matrix"
                  values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 1 0 0"
                  result="quadBlurAlpha"
                />
                <feComposite in="softQuadBg" in2="quadBlurAlpha" operator="in" result="quadFadedBlur" />
                <feComposite in="quadFadedBlur" in2="SourceGraphic" operator="over" result="quadGradualBlur" />
                <feDisplacementMap
                  in="quadGradualBlur"
                  in2="edgeMapQuad"
                  scale="36"
                  xChannelSelector="R"
                  yChannelSelector="G"
                />
              </>
            ) : null}
          </filter>
        </defs>
      </svg>
      <Preloader onDone={handleDone} />

      <ChromeNav onOpenResume={handleOpenResume} />

      <Hero
        ready={ready}
        onOpenResume={handleOpenResume}
        onOpenContact={handleOpenContact}
      />

      <main className="paper" id="main">
        <SignalsSection />
        <ScrollBand index="01" kicker="Where it started" word="About" />
        <div id="story">
          <AcademicsSection />
          <StorySection />
        </div>
        <Suspense fallback={null}>
          <BuildTunnel />
        </Suspense>
        <InternshipsSection onOpenCert={handleOpenCert} />
        <SystemsSpotlightSection onOpenProject={handleOpenProject} />
        <ScrollBand index="02" kicker="What I build with" word="The stack" reverse />
        <SkillsSection onOpenResume={handleOpenResume} />
        <ScrollBand index="03" kicker="Things I shipped" word="Selected work" />
        <Suspense fallback={null}>
          <WorkAndOrbSection onOpenProject={handleOpenProject} />
        </Suspense>
        <ScrollBand index="04" kicker="Systems & execution" word="Showcase" reverse />
        <ShowcaseStageSection />
        <WallSection />
        <CredentialsSection onOpenCert={handleOpenCert} />
        <ScrollBand index="05" kicker="Around the internet" word="Build in public" />
        <FeedSection />
        <OffclockSection />
        <ScrollBand index="06" kicker="Ask me anything" word="Questions" reverse />
        <FaqSection onOpenContact={handleOpenContact} />
        <FooterSection onOpenResume={handleOpenResume} onOpenContact={handleOpenContact} />
      </main>

      <ProjectModal
        projectIndex={activeProject?.index ?? null}
        originRect={activeProject?.originRect ?? null}
        onClose={handleCloseProject}
      />
      <ResumeModal
        open={resumeOpen}
        onClose={handleCloseResume}
        onOpenCert={handleOpenCert}
      />
      <CertModal cert={activeCert} onClose={handleCloseCert} />
      <ContactModal open={contactOpen} onClose={handleCloseContact} />
      </div>
    </ClickSpark>
  );
}

export default App;
