import { useEffect, useRef, useState } from "react";
import { PROFILE } from "../data/portfolio";
import { sfx } from "../lib/sound";

export function SocialCircle() {
  const [expandedCard, setExpandedCard] = useState<string | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!expandedCard) return;
    const onOutside = (e: PointerEvent | TouchEvent) => {
      const target = e.target as Node | null;
      if (rootRef.current && target && !rootRef.current.contains(target)) {
        setExpandedCard(null);
      }
    };
    document.addEventListener("pointerdown", onOutside, { passive: true });
    document.addEventListener("touchstart", onOutside, { passive: true });
    return () => {
      document.removeEventListener("pointerdown", onOutside);
      document.removeEventListener("touchstart", onOutside);
    };
  }, [expandedCard]);

  const handleTap = (id: string, url: string) => {
    const isTouchLike =
      window.matchMedia("(hover: none), (pointer: coarse)").matches ||
      window.innerWidth <= 991;
    if (isTouchLike && expandedCard !== id) {
      sfx.tick();
      setExpandedCard(id);
      return;
    }
    sfx.pop();
    setExpandedCard(null);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div ref={rootRef} className="quad-socials" aria-label="Expanding social links">
      <div className="quad-main">
        <div className="quad-up">
          <button
            type="button"
            className={`quad-card1${expandedCard === "instagram" ? " is-expanded" : ""}${expandedCard === "linkedin" ? " is-shifted" : ""}`}
            aria-label="Instagram"
            aria-expanded={expandedCard === "instagram"}
            onClick={() => handleTap("instagram", PROFILE.instagram)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0,0,256,256"
              width="30px"
              height="30px"
              className="quad-icon quad-instagram"
              aria-hidden="true"
            >
              <g transform="scale(8,8)">
                <path d="M11.46875,5c-3.55078,0 -6.46875,2.91406 -6.46875,6.46875v9.0625c0,3.55078 2.91406,6.46875 6.46875,6.46875h9.0625c3.55078,0 6.46875,-2.91406 6.46875,-6.46875v-9.0625c0,-3.55078 -2.91406,-6.46875 -6.46875,-6.46875zM11.46875,7h9.0625c2.47266,0 4.46875,1.99609 4.46875,4.46875v9.0625c0,2.47266 -1.99609,4.46875 -4.46875,4.46875h-9.0625c-2.47266,0 -4.46875,-1.99609 -4.46875,-4.46875v-9.0625c0,-2.47266 1.99609,-4.46875 4.46875,-4.46875zM21.90625,9.1875c-0.50391,0 -0.90625,0.40234 -0.90625,0.90625c0,0.50391 0.40234,0.90625 0.90625,0.90625c0.50391,0 0.90625,-0.40234 0.90625,-0.90625c0,-0.50391 -0.40234,-0.90625 -0.90625,-0.90625zM16,10c-3.30078,0 -6,2.69922 -6,6c0,3.30078 2.69922,6 6,6c3.30078,0 6,-2.69922 6,-6c0,-3.30078 -2.69922,-6 -6,-6zM16,12c2.22266,0 4,1.77734 4,4c0,2.22266 -1.77734,4 -4,4c-2.22266,0 -4,-1.77734 -4,-4c0,-2.22266 1.77734,-4 4,-4z" />
              </g>
            </svg>
            <span className="quad-social-text">Instagram</span>
          </button>

          <button
            type="button"
            className={`quad-card2${expandedCard === "linkedin" ? " is-expanded" : ""}`}
            aria-label="LinkedIn"
            aria-expanded={expandedCard === "linkedin"}
            onClick={() => handleTap("linkedin", PROFILE.linkedin)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              width="30px"
              height="30px"
              className="quad-icon quad-linkedin"
              aria-hidden="true"
            >
              <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
            </svg>
            <span className="quad-social-text">LinkedIn</span>
          </button>
        </div>

        <div className="quad-down">
          <button
            type="button"
            className={`quad-card3${expandedCard === "github" ? " is-expanded" : ""}${expandedCard === "naukri" ? " is-shifted" : ""}`}
            aria-label="GitHub"
            aria-expanded={expandedCard === "github"}
            onClick={() => handleTap("github", PROFILE.github)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 30 30"
              width="30px"
              height="30px"
              className="quad-icon quad-github"
              aria-hidden="true"
            >
              <path d="M15,3C8.373,3,3,8.373,3,15c0,5.623,3.872,10.328,9.092,11.63C12.036,26.468,12,26.28,12,26.047v-2.051 c-0.487,0-1.303,0-1.508,0c-0.821,0-1.551-0.353-1.905-1.009c-0.393-0.729-0.461-1.844-1.435-2.526 c-0.289-0.227-0.069-0.486,0.264-0.451c0.615,0.174,1.125,0.596,1.605,1.222c0.478,0.627,0.703,0.769,1.596,0.769 c0.433,0,1.081-0.025,1.691-0.121c0.328-0.833,0.895-1.6,1.588-1.962c-3.996-0.411-5.903-2.399-5.903-5.098 c0-1.162,0.495-2.286,1.336-3.233C9.053,10.647,8.706,8.73,9.435,8c1.798,0,2.885,1.166,3.146,1.481C13.477,9.174,14.461,9,15.495,9 c1.036,0,2.024,0.174,2.922,0.483C18.675,9.17,19.763,8,21.565,8c0.732,0.731,0.381,2.656,0.102,3.594 c0.836,0.945,1.328,2.066,1.328,3.226c0,2.697-1.904,4.684-5.894,5.097C18.199,20.49,19,22.1,19,23.313v2.734 c0,0.104-0.023,0.179-0.035,0.268C23.641,24.676,27,20.236,27,15C27,8.373,21.627,3,15,3z" />
            </svg>
            <span className="quad-social-text">GitHub</span>
          </button>

          <button
            type="button"
            className={`quad-card4${expandedCard === "naukri" ? " is-expanded" : ""}`}
            aria-label="Naukri"
            aria-expanded={expandedCard === "naukri"}
            onClick={() => handleTap("naukri", PROFILE.naukri)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              width="28px"
              height="28px"
              className="quad-icon quad-naukri"
              aria-hidden="true"
            >
              <path d="M20 6h-4V4c0-1.11-.89-2-2-2h-4c-1.11 0-2 .89-2 2v2H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-6 0h-4V4h4v2z" />
            </svg>
            <span className="quad-social-text">Naukri</span>
          </button>
        </div>
      </div>
    </div>
  );
}
