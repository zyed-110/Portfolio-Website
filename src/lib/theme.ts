import { useEffect, useState } from "react";

export interface ThemePreset {
  id: string;
  label: string;
  swatch: string;
  swatchB: string;
  vars: Record<string, string>;
  speckRgb: [number, number, number];
  shellRgb: [number, number, number];
  themeColor: string;
}

export const THEME_PRESETS: ThemePreset[] = [
  {
    id: "obsidian",
    label: "Obsidian",
    swatch: "#64748B",
    swatchB: "#38BDF8",
    themeColor: "#18181D",
    speckRgb: [0.22, 0.741, 0.973],
    shellRgb: [0.965, 0.969, 0.976],
    vars: {
      "--black": "#0B0B0E",
      "--ink": "#F6F7F9",
      "--ink-2": "#E0E3EB",
      "--paper": "#18181D",
      "--paper-2": "#24242C",
      "--paper-deep": "#101014",
      "--surface": "#121216",
      "--fg-2": "#B8BECB",
      "--fg-3": "#888E9C",
      "--line": "rgba(224, 227, 235, 0.18)",
      "--line-dark": "rgba(224, 227, 235, 0.22)",
      "--ember": "#64748B",
      "--ember-2": "#94A3B8",
      "--ember-deep": "#CBD5E1",
      "--ember-b": "#0284C7",
      "--ember-b-2": "#38BDF8",
      "--ember-b-deep": "#7DD3FC",
      "--teal": "#38BDF8",
      "--mk": "rgba(56, 189, 248, 0.28)",
      "--neu-dark": "#0d0d10",
      "--neu-light": "#26262f",
      "--neu-dark-hover": "#09090b",
      "--neu-light-hover": "#2f2f3b",
      "--conic-deep": "#1e3a5f",
      "--exp-paper": "#283548",
      "--exp-paper-2": "#163B52",
      "--exp-surface": "#14161D",
      "--exp-mk": "rgba(14, 165, 233, 0.34)",
    },
  },
  {
    id: "crimson",
    label: "Crimson",
    swatch: "#A52E36",
    swatchB: "#F59E0B",
    themeColor: "#351016",
    speckRgb: [0.961, 0.62, 0.043],
    shellRgb: [0.992, 0.957, 0.961],
    vars: {
      "--black": "#1D070B",
      "--ink": "#FDF4F5",
      "--ink-2": "#F5D6DA",
      "--paper": "#351016",
      "--paper-2": "#44161E",
      "--paper-deep": "#22090D",
      "--surface": "#280B10",
      "--fg-2": "#E3B4BA",
      "--fg-3": "#C48890",
      "--line": "rgba(245, 214, 218, 0.18)",
      "--line-dark": "rgba(245, 214, 218, 0.22)",
      "--ember": "#A52E36",
      "--ember-2": "#D96A73",
      "--ember-deep": "#F09CA3",
      "--ember-b": "#D97706",
      "--ember-b-2": "#F59E0B",
      "--ember-b-deep": "#FCD34D",
      "--teal": "#F59E0B",
      "--mk": "rgba(165, 46, 54, 0.48)",
      "--neu-dark": "#20080c",
      "--neu-light": "#4a1820",
      "--neu-dark-hover": "#1d070b",
      "--neu-light-hover": "#551d26",
      "--conic-deep": "#6e1823",
      "--exp-paper": "#A52E36",
      "--exp-paper-2": "#6B2430",
      "--exp-surface": "#351016",
      "--exp-mk": "rgba(217, 119, 6, 0.36)",
    },
  },
  {
    id: "midnight",
    label: "Midnight",
    swatch: "#2563EB",
    swatchB: "#22D3EE",
    themeColor: "#0F1E36",
    speckRgb: [0.133, 0.827, 0.933],
    shellRgb: [0.941, 0.965, 1.0],
    vars: {
      "--black": "#070E1A",
      "--ink": "#F0F6FF",
      "--ink-2": "#D2E4FF",
      "--paper": "#0F1E36",
      "--paper-2": "#172B4B",
      "--paper-deep": "#091426",
      "--surface": "#0B1628",
      "--fg-2": "#A3C2F2",
      "--fg-3": "#7297CE",
      "--line": "rgba(210, 228, 255, 0.18)",
      "--line-dark": "rgba(210, 228, 255, 0.22)",
      "--ember": "#2563EB",
      "--ember-2": "#60A5FA",
      "--ember-deep": "#93C5FD",
      "--ember-b": "#0891B2",
      "--ember-b-2": "#22D3EE",
      "--ember-b-deep": "#67E8F9",
      "--teal": "#22D3EE",
      "--mk": "rgba(37, 99, 235, 0.45)",
      "--neu-dark": "#081120",
      "--neu-light": "#182e52",
      "--neu-dark-hover": "#060d18",
      "--neu-light-hover": "#1f3a66",
      "--conic-deep": "#1E3A8A",
      "--exp-paper": "#1D4ED8",
      "--exp-paper-2": "#0E5A7A",
      "--exp-surface": "#0F1E36",
      "--exp-mk": "rgba(34, 211, 238, 0.34)",
    },
  },
  {
    id: "emerald",
    label: "Emerald",
    swatch: "#0F9D6E",
    swatchB: "#38BDF8",
    themeColor: "#0E2B21",
    speckRgb: [0.22, 0.741, 0.973],
    shellRgb: [0.937, 0.984, 0.965],
    vars: {
      "--black": "#061510",
      "--ink": "#EFFBF6",
      "--ink-2": "#CCEFE0",
      "--paper": "#0E2B21",
      "--paper-2": "#153C2E",
      "--paper-deep": "#081C15",
      "--surface": "#0A1F18",
      "--fg-2": "#9BD6BE",
      "--fg-3": "#6AA890",
      "--line": "rgba(204, 239, 224, 0.18)",
      "--line-dark": "rgba(204, 239, 224, 0.22)",
      "--ember": "#0F9D6E",
      "--ember-2": "#34D399",
      "--ember-deep": "#6EE7B7",
      "--ember-b": "#0284C7",
      "--ember-b-2": "#38BDF8",
      "--ember-b-deep": "#7DD3FC",
      "--teal": "#38BDF8",
      "--mk": "rgba(15, 157, 110, 0.45)",
      "--neu-dark": "#071712",
      "--neu-light": "#174233",
      "--neu-dark-hover": "#05120e",
      "--neu-light-hover": "#1d5240",
      "--conic-deep": "#065F46",
      "--exp-paper": "#0D8A60",
      "--exp-paper-2": "#0B5E78",
      "--exp-surface": "#0E2B21",
      "--exp-mk": "rgba(56, 189, 248, 0.34)",
    },
  },
  {
    id: "amethyst",
    label: "Amethyst",
    swatch: "#7C3AED",
    swatchB: "#EC4899",
    themeColor: "#241236",
    speckRgb: [0.925, 0.282, 0.6],
    shellRgb: [0.969, 0.949, 1.0],
    vars: {
      "--black": "#12081B",
      "--ink": "#F7F2FF",
      "--ink-2": "#E5D4FA",
      "--paper": "#241236",
      "--paper-2": "#331B4C",
      "--paper-deep": "#170B23",
      "--surface": "#1B0D29",
      "--fg-2": "#C8A8F0",
      "--fg-3": "#9A79C6",
      "--line": "rgba(229, 212, 250, 0.18)",
      "--line-dark": "rgba(229, 212, 250, 0.22)",
      "--ember": "#7C3AED",
      "--ember-2": "#A78BFA",
      "--ember-deep": "#C4B5FD",
      "--ember-b": "#DB2777",
      "--ember-b-2": "#F472B6",
      "--ember-b-deep": "#F9A8D4",
      "--teal": "#F472B6",
      "--mk": "rgba(124, 58, 237, 0.45)",
      "--neu-dark": "#14091f",
      "--neu-light": "#361d50",
      "--neu-dark-hover": "#0f0718",
      "--neu-light-hover": "#432463",
      "--conic-deep": "#4C1D95",
      "--exp-paper": "#6D28D9",
      "--exp-paper-2": "#8D1F62",
      "--exp-surface": "#241236",
      "--exp-mk": "rgba(244, 114, 182, 0.36)",
    },
  },
];

const STORAGE_KEY = "zyed-portfolio-theme";

let currentParticles: {
  speckRgb: [number, number, number];
  shellRgb: [number, number, number];
} = {
  speckRgb: THEME_PRESETS[0].speckRgb,
  shellRgb: THEME_PRESETS[0].shellRgb,
};

let currentPreset: ThemePreset = THEME_PRESETS[0];

export function getParticleThemeColors() {
  return currentParticles;
}

export function getActiveThemeColors() {
  const v = currentPreset.vars;
  return {
    id: currentPreset.id,
    ink: v["--ink"],
    ink2: v["--ink-2"],
    fg2: v["--fg-2"],
    fg3: v["--fg-3"],
    ember: v["--ember"],
    ember2: v["--ember-2"],
    emberDeep: v["--ember-deep"],
    emberB: v["--ember-b"],
    emberB2: v["--ember-b-2"],
    emberBDeep: v["--ember-b-deep"],
    surface: v["--surface"],
    paper: v["--paper"],
    paper2: v["--paper-2"],
    paperDeep: v["--paper-deep"],
  };
}

export function useThemeColors() {
  const [colors, setColors] = useState(getActiveThemeColors);

  useEffect(() => {
    const onChange = () => setColors(getActiveThemeColors());
    onChange();
    window.addEventListener("zyed-theme-change", onChange);
    return () => window.removeEventListener("zyed-theme-change", onChange);
  }, []);

  return colors;
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace("#", "").trim();
  const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean;
  const num = Number.parseInt(full, 16);
  if (!Number.isFinite(num)) return [165, 46, 54];
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function rgbToHsl(r: number, g: number, b: number): [number, number, number] {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;
  let h = 0;
  let s = 0;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case rn:
        h = (gn - bn) / d + (gn < bn ? 6 : 0);
        break;
      case gn:
        h = (bn - rn) / d + 2;
        break;
      default:
        h = (rn - gn) / d + 4;
        break;
    }
    h /= 6;
  }

  return [Math.round(h * 360), Math.round(s * 100), Math.round(l * 100)];
}

function hslToRgb(h: number, s: number, l: number): [number, number, number] {
  const hn = ((h % 360) + 360) % 360 / 360;
  const sn = Math.max(0, Math.min(100, s)) / 100;
  const ln = Math.max(0, Math.min(100, l)) / 100;
  if (sn === 0) {
    const v = Math.round(ln * 255);
    return [v, v, v];
  }
  const q = ln < 0.5 ? ln * (1 + sn) : ln + sn - ln * sn;
  const p = 2 * ln - q;
  const hue2rgb = (t: number) => {
    let tn = t;
    if (tn < 0) tn += 1;
    if (tn > 1) tn -= 1;
    if (tn < 1 / 6) return p + (q - p) * 6 * tn;
    if (tn < 1 / 2) return q;
    if (tn < 2 / 3) return p + (q - p) * (2 / 3 - tn) * 6;
    return p;
  };
  return [
    Math.round(hue2rgb(hn + 1 / 3) * 255),
    Math.round(hue2rgb(hn) * 255),
    Math.round(hue2rgb(hn - 1 / 3) * 255),
  ];
}

function hslStr(h: number, s: number, l: number) {
  return `hsl(${h} ${Math.round(s)}% ${Math.round(l)}%)`;
}

function deriveCustomTheme(hex: string): ThemePreset {
  const [r, g, b] = hexToRgb(hex);
  const [h, s] = rgbToHsl(r, g, b);
  const h2 = (h + 44) % 360;
  const bgSat = Math.min(54, Math.max(12, Math.round(s * 0.68)));
  const accSat = Math.min(82, Math.max(24, s));
  const [sr, sg, sb] = hslToRgb(h2, accSat, 64);
  const [or, og, ob] = hslToRgb(h, Math.min(48, bgSat), 96);

  return {
    id: "custom",
    label: "Custom",
    swatch: hex,
    swatchB: hslStr(h2, accSat, 60),
    themeColor: hslStr(h, bgSat, 12),
    speckRgb: [sr / 255, sg / 255, sb / 255],
    shellRgb: [or / 255, og / 255, ob / 255],
    vars: {
      "--black": hslStr(h, bgSat, 6),
      "--ink": hslStr(h, Math.min(48, bgSat), 96),
      "--ink-2": hslStr(h, Math.min(42, bgSat), 89),
      "--paper": hslStr(h, bgSat, 12),
      "--paper-2": hslStr(h, bgSat, 16),
      "--paper-deep": hslStr(h, bgSat, 8),
      "--surface": hslStr(h, bgSat, 9),
      "--fg-2": hslStr(h, Math.min(34, bgSat), 78),
      "--fg-3": hslStr(h, Math.min(26, bgSat), 62),
      "--line": `hsla(${h}, ${Math.min(45, bgSat)}%, 88%, 0.18)`,
      "--line-dark": `hsla(${h}, ${Math.min(45, bgSat)}%, 88%, 0.22)`,
      "--ember": hslStr(h, accSat, 42),
      "--ember-2": hslStr(h, accSat, 64),
      "--ember-deep": hslStr(h, accSat, 77),
      "--ember-b": hslStr(h2, accSat, 44),
      "--ember-b-2": hslStr(h2, accSat, 64),
      "--ember-b-deep": hslStr(h2, accSat, 78),
      "--teal": hslStr(h2, accSat, 68),
      "--mk": `hsla(${h}, ${accSat}%, 44%, 0.45)`,
      "--neu-dark": hslStr(h, bgSat, 7),
      "--neu-light": hslStr(h, bgSat, 18),
      "--neu-dark-hover": hslStr(h, bgSat, 5.5),
      "--neu-light-hover": hslStr(h, bgSat, 21),
      "--conic-deep": hslStr(h2, Math.min(72, accSat), 24),
      "--exp-paper": hslStr(h, accSat, 38),
      "--exp-paper-2": hslStr(h2, accSat, 28),
      "--exp-surface": hslStr(h, bgSat, 12),
      "--exp-mk": `hsla(${h2}, ${bgSat}%, 18%, 0.48)`,
    },
  };
}

export function applyTheme(themeId: string, customHex?: string, persist = true) {
  const preset =
    themeId === "custom" && customHex
      ? deriveCustomTheme(customHex)
      : THEME_PRESETS.find((t) => t.id === themeId) ?? THEME_PRESETS[0];

  const root = document.documentElement;
  for (const [key, val] of Object.entries(preset.vars)) {
    root.style.setProperty(key, val);
  }

  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute("content", preset.themeColor);
  }

  currentPreset = preset;
  currentParticles = {
    speckRgb: preset.speckRgb,
    shellRgb: preset.shellRgb,
  };

  if (persist) {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ id: preset.id, customHex: themeId === "custom" ? customHex : undefined })
      );
    } catch {
      // ignore storage errors
    }
  }

  window.dispatchEvent(
    new CustomEvent("zyed-theme-change", {
      detail: { id: preset.id, speckRgb: preset.speckRgb, shellRgb: preset.shellRgb },
    })
  );

  return preset;
}

export function getSavedTheme(): { id: string; customHex: string } {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as { id?: string; customHex?: string };
      return {
        id: parsed.id || "obsidian",
        customHex: parsed.customHex || "#94A3B8",
      };
    }
  } catch {
    // ignore storage errors
  }
  return { id: "obsidian", customHex: "#94A3B8" };
}

export function initTheme() {
  const saved = getSavedTheme();
  applyTheme(saved.id, saved.customHex, false);
  return saved;
}
