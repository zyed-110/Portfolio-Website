import { useEffect, useState } from "react";
import { CERTIFICATIONS, NAV_ITEMS, PROFILE, PROJECTS } from "../data/portfolio";
import { sfx } from "../lib/sound";
import { ArrowDiagonal } from "./EffectsPrimitives";

export interface OriginRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

export function ProjectModal({
  projectIndex,
  originRect,
  onClose,
}: {
  projectIndex: number | null;
  originRect?: OriginRect | null;
  onClose: () => void;
}) {
  const [galleryIdx, setGalleryIdx] = useState(0);

  useEffect(() => {
    setGalleryIdx(0);
  }, [projectIndex]);

  useEffect(() => {
    if (projectIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [projectIndex, onClose]);

  if (projectIndex === null) return null;
  const project = PROJECTS[projectIndex];
  if (!project) return null;

  const activeMedia = project.gallery[galleryIdx];

  const popVars = (() => {
    if (!originRect || typeof window === "undefined") return undefined;
    const targetW = Math.min(820, window.innerWidth - 40);
    const targetH = Math.min(680, window.innerHeight - 40);
    const dx = originRect.left + originRect.width / 2 - window.innerWidth / 2;
    const dy = originRect.top + originRect.height / 2 - window.innerHeight / 2;
    const sx = Math.max(0.25, Math.min(0.92, originRect.width / Math.max(1, targetW)));
    const sy = Math.max(0.18, Math.min(0.92, originRect.height / Math.max(1, targetH)));
    return {
      "--pop-dx": `${dx.toFixed(1)}px`,
      "--pop-dy": `${dy.toFixed(1)}px`,
      "--pop-sx": sx.toFixed(3),
      "--pop-sy": sy.toFixed(3),
    } as React.CSSProperties;
  })();

  return (
    <div className="pmodal" role="dialog" aria-modal="true" aria-labelledby="pmodal-title">
      <div className="pmodal__backdrop" onClick={onClose} />
      <div className="pmodal__panel pmodal__panel--pop" style={popVars}>
        <button
          aria-label="Close modal"
          className="pmodal__close"
          type="button"
          onClick={() => {
            sfx.tick();
            onClose();
          }}
        >
          <svg aria-hidden="true" fill="none" viewBox="0 0 14 14">
            <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.6" />
          </svg>
        </button>

        {activeMedia ? (
          <figure className="pmodal__fig pmodal__stagger" style={{ "--si": 0 } as React.CSSProperties}>
            <img src={activeMedia.src} alt={activeMedia.caption} />
          </figure>
        ) : project.image ? (
          <figure className="pmodal__fig pmodal__stagger" style={{ "--si": 0 } as React.CSSProperties}>
            <img src={project.image} alt={project.name} />
          </figure>
        ) : null}

        <div className="pmodal__body">
          {project.gallery.length > 1 && (
            <div className="pmodal__stagger" style={{ display: "flex", flexWrap: "wrap", gap: "6px", "--si": 1 } as React.CSSProperties}>
              {project.gallery.map((g, gi) => (
                <button
                  key={g.src}
                  type="button"
                  className={`plink${gi === galleryIdx ? " plink--solid" : ""}`}
                  style={{ padding: "6px 11px", fontSize: "12px" }}
                  onClick={() => {
                    sfx.tick();
                    setGalleryIdx(gi);
                  }}
                >
                  Screen {gi + 1}
                </button>
              ))}
              {activeMedia && (
                <span style={{ fontSize: "12px", color: "var(--fg-2)", alignSelf: "center", marginLeft: "6px" }}>
                  {activeMedia.caption}
                </span>
              )}
            </div>
          )}

          <p className="pmodal__context pmodal__stagger" style={{ "--si": 1 } as React.CSSProperties}>
            {project.kind} · {project.status} · {project.architectureType}
          </p>
          <h2 className="pmodal__title pmodal__stagger" id="pmodal-title" style={{ "--si": 2 } as React.CSSProperties}>
            {project.name}
          </h2>
          <p className="pmodal__headline pmodal__stagger" style={{ "--si": 3 } as React.CSSProperties}>
            {project.headline}
          </p>

          <p className="pmodal__text pmodal__stagger" style={{ "--si": 4 } as React.CSSProperties}>
            <strong>Problem &amp; Objective:</strong> {project.problemStatement} {project.objective}
          </p>
          <p className="pmodal__text pmodal__stagger" style={{ "--si": 5 } as React.CSSProperties}>
            <strong>Architecture:</strong> {project.architecture}
          </p>

          <div className="pmodal__stagger" style={{ "--si": 6 } as React.CSSProperties}>
            <p className="pmodal__context" style={{ marginBottom: "8px" }}>
              Key Capabilities
            </p>
            <ul className="irow__points">
              {project.capabilities.map((cap) => (
                <li key={cap}>{cap}</li>
              ))}
            </ul>
          </div>

          <div className="pmodal__stagger" style={{ "--si": 7 } as React.CSSProperties}>
            <p className="pmodal__context" style={{ marginBottom: "8px" }}>
              Engineering Challenges &amp; Solutions
            </p>
            <ul className="irow__points">
              {project.challenges.map((ch, idx) => (
                <li key={idx}>
                  <strong>Challenge:</strong> {ch.challenge} <strong>Solution:</strong> {ch.solution}
                </li>
              ))}
            </ul>
          </div>

          <ul className="skills__items pmodal__stagger" style={{ "--si": 8 } as React.CSSProperties}>
            {project.stack.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>

          <div className="pmodal__links pmodal__stagger" style={{ "--si": 9 } as React.CSSProperties}>
            {project.github && (
              <a
                className="plink plink--solid"
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                View on GitHub <ArrowDiagonal />
              </a>
            )}
            <button type="button" className="plink" onClick={onClose}>
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ResumeModal({
  open,
  onClose,
  onOpenCert,
}: {
  open: boolean;
  onClose: () => void;
  onOpenCert: (file: string, title: string) => void;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="rmodal" role="dialog" aria-modal="true" aria-labelledby="rmodal-title">
      <div className="rmodal__backdrop" onClick={onClose} />
      <div className="rmodal__card">
        <button aria-label="Close" className="rmodal__close" type="button" onClick={onClose}>
          ×
        </button>
        <p className="rmodal__eyebrow">Résumé &amp; Credentials</p>
        <h2 className="rmodal__title" id="rmodal-title">
          Inspect or <em>download.</em>
        </h2>
        <p className="rmodal__lede">
          {PROFILE.fullName} — {PROFILE.degree} ({PROFILE.cgpa} CGPA). Open the PDF résumé in your
          browser, download a copy, or inspect verified internship certificates below.
        </p>

        <ul className="rmodal__list">
          <li>
            <span className="rmodal__tile" style={{ background: "var(--paper-2)", color: "var(--ink)" }}>
              <span style={{ background: "var(--ember)" }} />
              CV
            </span>
            <span className="rmodal__name">
              <b>Official Résumé (PDF)</b>
              <span>AI, Machine Learning, Backend Architecture &amp; Data Science</span>
            </span>
            <span className="rmodal__actions">
              <button
                type="button"
                className="plink"
                onClick={() => {
                  onClose();
                  onOpenCert(PROFILE.resumeFile, `${PROFILE.fullName} — Résumé`);
                }}
              >
                Open
              </button>
              <a
                className="plink plink--solid"
                href={PROFILE.resumeFile}
                download="Mohammed_Zyed_Aragiddi_Resume.pdf"
              >
                Download
              </a>
            </span>
          </li>

          {CERTIFICATIONS.slice(0, 3).map((cert) => (
            <li key={cert.id}>
              <span className="rmodal__tile" style={{ background: "var(--paper)", color: "var(--ink)" }}>
                <span style={{ background: "var(--ember)" }} />
                PDF
              </span>
              <span className="rmodal__name">
                <b>{cert.title}</b>
                <span>
                  {cert.org} · {cert.year}
                </span>
              </span>
              <span className="rmodal__actions">
                <button
                  type="button"
                  className="plink"
                  onClick={() => {
                    onClose();
                    onOpenCert(cert.file, `${cert.title} (${cert.org})`);
                  }}
                >
                  Open
                </button>
                <a className="plink plink--solid" href={cert.file} download>
                  Download
                </a>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function CertModal({
  cert,
  onClose,
}: {
  cert: { file: string; title: string } | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!cert) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [cert, onClose]);

  if (!cert) return null;

  return (
    <div className="pmodal" role="dialog" aria-modal="true" aria-labelledby="cert-modal-title">
      <div className="pmodal__backdrop" onClick={onClose} />
      <div className="pmodal__panel" style={{ width: "min(960px, 100%)" }}>
        <button aria-label="Close document viewer" className="pmodal__close" type="button" onClick={onClose}>
          <svg aria-hidden="true" fill="none" viewBox="0 0 14 14">
            <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.6" />
          </svg>
        </button>
        <div className="pmodal__body" style={{ paddingBottom: "18px" }}>
          <p className="pmodal__context">Verified Document Viewer</p>
          <h2 className="pmodal__title" id="cert-modal-title" style={{ fontSize: "clamp(22px, 2.4vw, 30px)" }}>
            {cert.title}
          </h2>
          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            <a className="plink plink--solid" href={cert.file} download>
              Download PDF
            </a>
            <a className="plink" href={cert.file} target="_blank" rel="noopener noreferrer">
              Open in new tab <ArrowDiagonal />
            </a>
          </div>
        </div>
        <iframe
          src={cert.file}
          title={cert.title}
          style={{ width: "100%", height: "70vh", border: 0, display: "block", background: "#fff" }}
        />
      </div>
    </div>
  );
}

/* Glowing conic-border contact link
   From Uiverse.io by Lakshay-art - https://uiverse.io/Lakshay-art/curvy-earwig-22
   MIT License, Copyright (c) Lakshay-art (Lakshay Gupta) */
function ContactGlowLink({
  href,
  label,
  value,
  kind,
  external = false,
  onClick,
}: {
  href: string;
  label: string;
  value: string;
  kind: "phone" | "mail" | "whatsapp";
  external?: boolean;
  onClick?: () => void;
}) {
  return (
    <a
      className="cglow"
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      onClick={onClick}
    >
      <div className="cglow__aura" aria-hidden="true" />
      <div className="cglow__darkbg" aria-hidden="true" />
      <div className="cglow__darkbg" aria-hidden="true" />
      <div className="cglow__white" aria-hidden="true" />
      <div className="cglow__border" aria-hidden="true" />

      <div className="cglow__main">
        <div className="cglow__pink-mask" aria-hidden="true" />
        <span className="cglow__icon" aria-hidden="true">
          {kind === "phone" && (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
          )}
          {kind === "mail" && (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <rect width="20" height="16" x="2" y="4" rx="2" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
          )}
          {kind === "whatsapp" && (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
            </svg>
          )}
        </span>

        <span className="cglow__copy">
          <span className="cglow__label">{label}</span>
          <span className="cglow__val">{value}</span>
        </span>

        <span className="cglow__badge-wrap" aria-hidden="true">
          <span className="cglow__badge-border" />
          <span className="cglow__badge">
            <ArrowDiagonal />
          </span>
        </span>
      </div>
    </a>
  );
}

export function ContactModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const defaultText = encodeURIComponent("Hello Zyed, I am reaching out from your portfolio.");
  const whatsappUrl = `https://wa.me/${PROFILE.whatsapp}?text=${defaultText}`;
  const emailUrl = `mailto:${PROFILE.email}?subject=Portfolio%20Inquiry&body=${defaultText}`;

  return (
    <div className="rmodal" role="dialog" aria-modal="true" aria-labelledby="contact-modal-title">
      <div className="rmodal__backdrop" onClick={onClose} />
      <div className="rmodal__card" style={{ width: "min(480px, 100%)" }}>
        <button aria-label="Close" className="rmodal__close" type="button" onClick={onClose}>
          ×
        </button>
        <p className="rmodal__eyebrow">Direct Contact</p>
        <h2 className="rmodal__title" id="contact-modal-title">
          Reach out <em>directly.</em>
        </h2>
        <p className="rmodal__lede">
          Choose Phone Call, WhatsApp for instant messaging, or Email for formal opportunities and
          project inquiries.
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: "14px", marginTop: "22px" }}>
          <ContactGlowLink
            href={PROFILE.phoneHref}
            kind="phone"
            label="Phone"
            value={PROFILE.phone}
            onClick={() => {
              sfx.pop();
              onClose();
            }}
          />

          <ContactGlowLink
            href={whatsappUrl}
            kind="whatsapp"
            label="WhatsApp"
            value="Message on WhatsApp"
            external
            onClick={() => {
              sfx.pop();
              onClose();
            }}
          />

          <ContactGlowLink
            href={emailUrl}
            kind="mail"
            label="Email"
            value={PROFILE.email}
            onClick={() => {
              sfx.pop();
              onClose();
            }}
          />

          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="plink"
            style={{ justifyContent: "center", padding: "12px 18px", marginTop: "4px" }}
            onClick={() => sfx.tick()}
          >
            LinkedIn Profile <ArrowDiagonal />
          </a>
        </div>
      </div>
    </div>
  );
}

export function FooterSection({
  onOpenResume,
  onOpenContact,
}: {
  onOpenResume: () => void;
  onOpenContact: () => void;
}) {
  const letters = "Say hello.".split("");
  const defaultText = encodeURIComponent("Hello Zyed, I am reaching out from your portfolio.");
  const whatsappUrl = `https://wa.me/${PROFILE.whatsapp}?text=${defaultText}`;

  return (
    <footer className="footer" id="contact">
      <div className="wrap">
        <div className="footer__top">
          <div>
            <h2 aria-label="Say hello." className="footer__title" data-rv="true">
              {letters.map((ch, idx) => (
                <span
                  key={idx}
                  aria-hidden="true"
                  className="footer__ch"
                  style={{ "--i": idx } as React.CSSProperties}
                >
                  {ch === " " ? "\u00A0" : ch}
                </span>
              ))}
            </h2>
            <p className="footer__blurb" style={{ marginTop: "24px", maxWidth: "46ch" }}>
              {PROFILE.fullName} is a Bengaluru-based AI &amp; Software Engineer building machine
              learning pipelines, computer vision systems, and scalable backends. Available for
              opportunities.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", alignItems: "center", marginTop: "24px" }}>
              <button
                type="button"
                className="plink plink--solid"
                onClick={() => {
                  sfx.pop();
                  onOpenContact();
                }}
              >
                Open Quick Contact ↗
              </button>
              <button
                type="button"
                className="plink"
                onClick={() => {
                  sfx.tick();
                  onOpenResume();
                }}
              >
                Résumé (PDF) ↗
              </button>
            </div>
          </div>

          {/* From Uiverse.io by adamgiebl - https://uiverse.io/adamgiebl/strong-zebra-87
              MIT License, Copyright (c) adamgiebl (Adam Giebl) */}
          <div className="footer__contact-card">
            <p className="footer__h" style={{ marginBottom: "14px" }}>
              Direct Contact
            </p>
            <div className="footer__glow-list">
              <ContactGlowLink
                href={PROFILE.phoneHref}
                kind="phone"
                label="Phone"
                value={PROFILE.phone}
                onClick={() => sfx.pop()}
              />
              <ContactGlowLink
                href={`mailto:${PROFILE.email}`}
                kind="mail"
                label="Email"
                value={PROFILE.email}
                onClick={() => sfx.pop()}
              />
              <ContactGlowLink
                href={whatsappUrl}
                kind="whatsapp"
                label="WhatsApp"
                value="Chat directly"
                external
                onClick={() => sfx.pop()}
              />
            </div>
          </div>
        </div>

        {/* From Uiverse.io by adamgiebl - https://uiverse.io/adamgiebl/strong-zebra-87
            MIT License, Copyright (c) adamgiebl (Adam Giebl) */}
        <div className="footer__grid">
          <div className="footer__card">
            <p className="footer__h">Socials</p>
            <ul className="footer__socials">
              <li>
                <a href={PROFILE.github} rel="noopener noreferrer" target="_blank">
                  GitHub <ArrowDiagonal />
                </a>
              </li>
              <li>
                <a href={PROFILE.linkedin} rel="noopener noreferrer" target="_blank">
                  LinkedIn <ArrowDiagonal />
                </a>
              </li>
              <li>
                <a href={PROFILE.instagram} rel="noopener noreferrer" target="_blank">
                  Instagram <ArrowDiagonal />
                </a>
              </li>
              <li>
                <a href={PROFILE.naukri} rel="noopener noreferrer" target="_blank">
                  Naukri <ArrowDiagonal />
                </a>
              </li>
            </ul>
          </div>

          <div className="footer__col footer__card">
            <p className="footer__h">Navigation</p>
            <ul>
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`}>{item.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col footer__card">
            <p className="footer__h">Flagship Work</p>
            <ul>
              {PROJECTS.map((p) => (
                <li key={p.id}>
                  <a href="#work">{p.name}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col footer__card">
            <p className="footer__h">Direct &amp; Credits</p>
            <ul>
              <li>
                <a href={PROFILE.phoneHref} onClick={() => sfx.tick()}>
                  Call {PROFILE.phone}
                </a>
              </li>
              <li>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  WhatsApp
                </a>
              </li>
              <li>
                <a href={`mailto:${PROFILE.email}`}>Email</a>
              </li>
              <li>
                <button type="button" onClick={onOpenResume}>
                  Résumé (PDF)
                </button>
              </li>
              <li>Bengaluru, Karnataka, India</li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <div className="footer__mark">
            Zyed Aragiddi<sup>®</sup>
          </div>
          <p className="footer__copy">© 2026 {PROFILE.fullName}. All rights reserved.</p>
          <a className="footer__top-link" href="#top" onClick={() => sfx.tick()}>
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
