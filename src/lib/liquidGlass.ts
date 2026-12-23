/**
 * Generates an RGBA PNG displacement + edge-blur-fade map for SVG backdrop-filter.
 *
 * Channel layout (Alpha kept strictly 255 to avoid premultiplication corruption on R/G):
 * - R: Horizontal displacement along bevel normal (128 = 0, center is flat 128)
 * - G: Vertical displacement along bevel normal (128 = 0, center is flat 128)
 * - B: Blur fade weight (255 inside body = full ~10% blur, smoothly fading to 0 at outer edges)
 */
export interface GlassFilterMaps {
  pillUrl: string;
  quadUrl: string;
}

function buildRoundedBevelMap(
  width: number,
  height: number,
  radius: number,
  bezel: number,
  blurFadeWidth: number
): string {
  if (typeof document === "undefined") return "";
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";

  const img = ctx.createImageData(width, height);
  const data = img.data;
  const cx = width * 0.5;
  const cy = height * 0.5;
  const r = Math.min(radius, cx, cy);
  const bx = cx - r;
  const by = cy - r;

  const sdf = (x: number, y: number): number => {
    const qx = Math.abs(x - cx) - bx;
    const qy = Math.abs(y - cy) - by;
    const out = Math.hypot(Math.max(qx, 0), Math.max(qy, 0));
    const inn = Math.min(Math.max(qx, qy), 0);
    return out + inn - r;
  };

  const smoothstep = (edge0: number, edge1: number, val: number): number => {
    const t = Math.max(0, Math.min(1, (val - edge0) / (edge1 - edge0)));
    return t * t * (3 - 2 * t);
  };

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const dist = Math.max(0, -sdf(x + 0.5, y + 0.5));
      const idx = (y * width + x) * 4;

      // Blur fades smoothly from 0 at the outer rim to 1 inside the glass body
      const blurWeight = smoothstep(1.5, blurFadeWidth, dist);

      let rx = 128;
      let gy = 128;

      if (dist < bezel) {
        // Outward gradient of SDF gives exact C1 normal around edges & corners
        const gx = sdf(x + 1.5, y + 0.5) - sdf(x - 0.5, y + 0.5);
        const gyy = sdf(x + 0.5, y + 1.5) - sdf(x + 0.5, y - 0.5);
        const len = Math.hypot(gx, gyy) || 1;
        // Inward normal pulls interior backdrop cleanly across the visible bevel without outside clipping
        const nx = -gx / len;
        const ny = -gyy / len;

        // Convex lens curve distributed visibly across the inner 2px..bezel rim (0 in center)
        const t = 1 - dist / bezel;
        const mag = Math.sin(t * Math.PI * 0.5) * smoothstep(0, 0.28, t);

        rx = Math.max(0, Math.min(255, Math.round(128 + nx * mag * 127)));
        gy = Math.max(0, Math.min(255, Math.round(128 + ny * mag * 127)));
      }

      data[idx] = rx;
      data[idx + 1] = gy;
      data[idx + 2] = Math.round(blurWeight * 255);
      data[idx + 3] = 255;
    }
  }

  ctx.putImageData(img, 0, 0);
  return canvas.toDataURL("image/png");
}

let cachedMaps: GlassFilterMaps | null = null;

export function getGlassFilterMaps(): GlassFilterMaps {
  if (cachedMaps) return cachedMaps;
  const pillUrl = buildRoundedBevelMap(560, 56, 28, 17, 23);
  const quadUrl = buildRoundedBevelMap(180, 180, 44, 34, 42);
  if (pillUrl || quadUrl) {
    cachedMaps = { pillUrl, quadUrl };
    return cachedMaps;
  }
  return { pillUrl: "", quadUrl: "" };
}
