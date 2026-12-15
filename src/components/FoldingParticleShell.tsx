/* eslint-disable */
// Folding Particle Shell — Originkit

import { useEffect, useRef } from "react";
import { getParticleThemeColors } from "../lib/theme";

const ADVANCED_DEFAULTS = {
  shellCount: 32500,
  shellSize: 22,
  foldScale: 232,
  ridge: 55,
  detail: 87,
  morph: 69,
  breathSec: 57,
  breathDepth: 45,
  pitDepth: 56,
  tilt: 7,
  lightAngle: 162,
  shellGlow: 71,
  backDim: 45,
  rim: 60,
  thickness: 7,
  pointSize: 77,
  halo: 61,
  shed: 66,
  speckCount: 1175,
  speckBright: 67,
  speckSize: 93,
  bands: 77,
  bandScale: 100,
  drift: 36,
  driftAngle: 135,
  twinkle: 50,
  gap: 60,
  trailCount: 30,
  trailStart: 3,
  trailFall: 5,
  trailWidth: 5,
  trailBright: 80,
  seed: 7,
  hover: 100,
};

const PIT_DIR = (() => {
  const l = Math.hypot(0.12, 0.3, 0.95);
  return [0.12 / l, 0.3 / l, 0.95 / l] as const;
})();
const LIGHT_DIR = (() => {
  const la = (ADVANCED_DEFAULTS.lightAngle * Math.PI) / 180;
  const lx = Math.cos(la);
  const ly = -Math.sin(la);
  const lz = 0.75;
  const ll = Math.hypot(lx, ly, lz);
  return [lx / ll, ly / ll, lz / ll] as const;
})();

const MAX_SHELL = 60000;
const MAX_SPECKS = 20000;
const MAX_TRAIL = 80;

const SNOISE = `
vec3 mod289(vec3 x){ return x - floor(x*(1.0/289.0))*289.0; }
vec4 mod289(vec4 x){ return x - floor(x*(1.0/289.0))*289.0; }
vec4 permute(vec4 x){ return mod289(((x*34.0)+1.0)*x); }
vec4 taylorInvSqrt(vec4 r){ return 1.79284291400159 - 0.85373472095314*r; }
float snoise(vec3 v){
  const vec2 C = vec2(1.0/6.0, 1.0/3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  i = mod289(i);
  vec4 p = permute(permute(permute(
        i.z + vec4(0.0, i1.z, i2.z, 1.0))
      + i.y + vec4(0.0, i1.y, i2.y, 1.0))
      + i.x + vec4(0.0, i1.x, i2.x, 1.0));
  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0*floor(p*ns.z*ns.z);
  vec4 x_ = floor(j*ns.z);
  vec4 y_ = floor(j - 7.0*x_);
  vec4 x = x_*ns.x + ns.yyyy;
  vec4 y = y_*ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0)*2.0 + 1.0;
  vec4 s1 = floor(b1)*2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;
  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
  vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
  m = m*m;
  return 42.0*dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
}
`;

const SHELL_VS = `#version 300 es
precision highp float;
layout(location=0) in vec3 aDir;
layout(location=1) in vec4 aSeed;
uniform vec2 uRes;
uniform vec2 uCenter;
uniform float uRadius;
uniform float uTime;
uniform float uMorph;
uniform float uFreq;
uniform float uAmp;
uniform float uRidge;
uniform float uDetail;
uniform float uPit;
uniform vec3 uPitDir;
uniform vec2 uRot;
uniform vec3 uLight;
uniform float uBackDim;
uniform float uRim;
uniform float uThick;
uniform float uPointPx;
uniform float uIntensity;
uniform vec3 uColor;
uniform float uShed;
uniform vec2 uMouse;
uniform float uHover;
out vec3 vCol;
out float vAlpha;
${SNOISE}
float field(vec3 p){
  float t = uTime*uMorph;
  float a = snoise(p*uFreq + vec3(0.0, t, t*0.7));
  float r = 1.0 - abs(snoise(p*(uFreq*2.3) + vec3(t*1.3, 4.1, -t)));
  float c = snoise(p*(uFreq*5.0) + vec3(-t*1.7, t, 9.0));
  float pit = uPit*exp((dot(p, uPitDir) - 1.0)*5.0);
  return uAmp*(a*0.62 + (r*r - 0.5)*uRidge*0.55 + c*uDetail*0.2) - pit;
}
mat3 rotY(float a){ float c = cos(a), s = sin(a); return mat3(c,0.0,-s, 0.0,1.0,0.0, s,0.0,c); }
mat3 rotX(float a){ float c = cos(a), s = sin(a); return mat3(1.0,0.0,0.0, 0.0,c,s, 0.0,-s,c); }
void main(){
  vec3 d = aDir;
  vec3 up = abs(d.y) < 0.95 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
  vec3 t1 = normalize(cross(d, up));
  vec3 t2 = cross(d, t1);
  const float e = 0.035;
  float f0 = field(d);
  float f1 = field(normalize(d + t1*e));
  float f2 = field(normalize(d + t2*e));
  vec3 grad = ((f1 - f0)*t1 + (f2 - f0)*t2)/e;
  vec3 n = normalize(d - grad/max(1.0 + f0, 0.2));
  float rad = uRadius*max(1.0 + f0, 0.15)*(1.0 + (aSeed.z - 0.5)*2.0*uThick);
  mat3 R = rotY(uRot.x)*rotX(uRot.y);
  vec3 p = R*(d*rad);
  n = R*n;
  vec2 s = vec2(p.x, -p.y);

  float lam = max(dot(n, uLight), 0.0);
  float fres = pow(1.0 - abs(n.z), 2.0);
  float face = mix(uBackDim, 1.0, smoothstep(-0.3, 0.3, n.z));
  float b = (0.2 + lam + uRim*fres*(0.35 + 0.65*lam))*face;
  float pitW = exp((dot(d, uPitDir) - 1.0)*5.0);
  b *= 1.0 - min(uPit*3.0, 0.75)*pitW;
  b *= 0.45 + 1.1*aSeed.x;
  float sparkle = step(0.985, aSeed.y);
  b *= 1.0 + sparkle*1.4;

  float shed = step(aSeed.w, uShed);
  float life = fract(uTime*0.06 + fract(aSeed.x*31.7 + aSeed.y*7.3));
  vec2 outward = normalize(s + vec2(0.001, 0.0007));
  s += shed*(outward*life*uRadius*0.9
      + vec2(sin(life*6.0 + aSeed.y*20.0), cos(life*5.0 + aSeed.z*17.0))*uRadius*0.1*life);
  b *= mix(1.0, (1.0 - life)*0.7, shed);

  vec2 sp = uCenter + s;
  vec2 mv = sp - uMouse;
  float md = length(mv);
  float h = uHover*exp(-md*md/(uRes.y*uRes.y*0.016));
  sp += mv/(md + 1.0)*h*uRes.y*0.06;
  b *= 1.0 + h*0.8;

  vCol = uColor*b*uIntensity;
  vAlpha = clamp(b, 0.0, 1.0);
  gl_PointSize = uPointPx*(0.8 + 0.4*aSeed.z)*(1.0 + sparkle*0.6);
  gl_Position = vec4(sp.x/uRes.x*2.0 - 1.0, 1.0 - sp.y/uRes.y*2.0, 0.0, 1.0);
}
`;

const SPECK_VS = `#version 300 es
precision highp float;
layout(location=0) in vec2 aBase;
layout(location=1) in vec4 aSeed;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uDrift;
uniform float uTwinkle;
uniform float uBright;
uniform float uSize;
uniform vec3 uColor;
uniform vec2 uCenter;
uniform float uRadius;
uniform float uGap;
uniform vec2 uMouse;
uniform float uHover;
out vec3 vCol;
out float vAlpha;
void main(){
  vec2 wob = vec2(sin(aBase.y*11.0 + uTime*0.37 + aSeed.x*6.2832),
                  cos(aBase.x*9.0 - uTime*0.31 + aSeed.y*6.2832))*0.004;
  vec2 uv = fract(aBase + uDrift*uTime + wob);
  vec2 p = uv*uRes;
  vec2 v = uMouse - p;
  float f = uHover*exp(-dot(v, v)/(uRes.y*uRes.y*0.03));
  p += v*f*0.3;
  float d = length(p - uCenter)/max(uRadius, 1.0);
  float g = mix(1.0 - uGap, 1.0, smoothstep(1.0, 1.5, d));
  float tw = 1.0 - uTwinkle*(0.5 + 0.5*sin(uTime*(3.0 + aSeed.z*9.0) + aSeed.w*40.0));
  float big = step(0.95, aSeed.y);
  float b = uBright*(0.3 + 0.7*aSeed.x*aSeed.x)*(1.0 + big*1.2)*tw*g*(1.0 + f*1.5);
  vCol = uColor*b;
  vAlpha = clamp(b, 0.0, 1.0);
  gl_PointSize = uSize*(1.0 + 0.6*aSeed.z + big*1.6);
  gl_Position = vec4(p.x/uRes.x*2.0 - 1.0, 1.0 - p.y/uRes.y*2.0, 0.0, 1.0);
}
`;

const TRAIL_VS = `#version 300 es
precision highp float;
layout(location=0) in vec4 aSeed;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uOrigin;
uniform float uFall;
uniform float uSpan;
uniform float uWidth;
uniform float uStart;
uniform float uBright;
uniform float uSize;
uniform vec3 uColor;
out vec3 vCol;
out float vAlpha;
void main(){
  float period = uSpan/max(uFall, 1.0) + 1.0;
  float age = mod(uTime + aSeed.x*period, period);
  float te = uTime - age;
  float alive = smoothstep(uStart, uStart + 1.5, te);
  float fr = clamp(age*uFall/max(uSpan, 1.0), 0.0, 1.0);
  vec2 p = uOrigin + vec2(
    (aSeed.y - 0.5)*uWidth*(0.35 + 0.65*fr) + sin(age*1.6 + aSeed.z*6.2832)*uWidth*0.12,
    age*uFall);
  float b = uBright*alive*(1.0 - fr)*smoothstep(0.0, 0.3, age)
          *(0.6 + 0.4*sin(uTime*5.0 + aSeed.w*30.0))*(0.5 + 0.5*aSeed.w);
  vCol = uColor*b;
  vAlpha = clamp(b, 0.0, 1.0);
  gl_PointSize = uSize*(0.8 + 0.5*aSeed.z);
  gl_Position = vec4(p.x/uRes.x*2.0 - 1.0, 1.0 - p.y/uRes.y*2.0, 0.0, 1.0);
}
`;

const POINT_FS = `#version 300 es
precision highp float;
in vec3 vCol;
in float vAlpha;
uniform float uHalo;
uniform float uAdditive;
out vec4 o;
void main(){
  vec2 d = gl_PointCoord*2.0 - 1.0;
  float r2 = dot(d, d);
  if (r2 > 1.0) discard;
  float a = exp(-r2*10.0) + uHalo*exp(-r2*2.5)*(1.0 - r2);
  if (uAdditive > 0.5) {
    o = vec4(vCol*a, a);
  } else {
    float alpha = clamp(a * vAlpha, 0.0, 1.0);
    o = vec4(vCol, alpha);
  }
}
`;

function num(v: unknown, d: number): number {
  return typeof v === "number" && Number.isFinite(v) ? v : d;
}

function clamp(v: number, a: number, b: number) {
  return Math.min(b, Math.max(a, v));
}

function mulberry32(a: number) {
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hash3(i: number, j: number, s: number) {
  let h = (Math.imul(i, 374761393) + Math.imul(j, 668265263) + Math.imul(s, 1442695041)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}

function pnoise(x: number, y: number, px: number, py: number, s: number) {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const fx = x - xi;
  const fy = y - yi;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);
  const i0 = ((xi % px) + px) % px;
  const i1 = (i0 + 1) % px;
  const j0 = ((yi % py) + py) % py;
  const j1 = (j0 + 1) % py;
  const a = hash3(i0, j0, s);
  const b = hash3(i1, j0, s);
  const c = hash3(i0, j1, s);
  const d = hash3(i1, j1, s);
  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
}

function pfbm(x: number, y: number, px: number, py: number, s: number) {
  let sum = 0;
  let amp = 0.5;
  let norm = 0;
  let f = 1;
  for (let o = 0; o < 4; o++) {
    sum += amp * pnoise(x * f, y * f, px * f, py * f, s + o * 17);
    norm += amp;
    amp *= 0.5;
    f *= 2;
  }
  return sum / norm;
}

function genShell(seed: number) {
  const rnd = mulberry32(seed * 9973 + 1);
  const out = new Float32Array(MAX_SHELL * 7);
  for (let i = 0; i < MAX_SHELL; i++) {
    const o = i * 7;
    const z = rnd() * 2 - 1;
    const ph = rnd() * Math.PI * 2;
    const r = Math.sqrt(Math.max(0, 1 - z * z));
    out[o] = r * Math.cos(ph);
    out[o + 1] = z;
    out[o + 2] = r * Math.sin(ph);
    out[o + 3] = rnd();
    out[o + 4] = rnd();
    out[o + 5] = rnd();
    out[o + 6] = rnd();
  }
  return out;
}

function genSpecks(seed: number, fx: number, fy: number, band: number) {
  const rnd = mulberry32(seed * 7919 + 13);
  const out = new Float32Array(MAX_SPECKS * 6);
  for (let i = 0; i < MAX_SPECKS; i++) {
    let u = 0;
    let v = 0;
    for (let k = 0; k < 24; k++) {
      u = rnd();
      v = rnd();
      const wx = pfbm(u * fx + 3.1, v * fy + 7.7, fx, fy, seed + 101) - 0.5;
      const wy = pfbm(u * fx + 11.3, v * fy + 2.9, fx, fy, seed + 202) - 0.5;
      const n = pfbm(u * fx + wx * 1.6, v * fy + wy * 1.6, fx, fy, seed);
      const ridge = Math.pow(1 - Math.abs(2 * n - 1), 10);
      const acc = (1 - band) * 0.35 + band * ridge;
      if (rnd() < acc) break;
    }
    const o = i * 6;
    out[o] = u;
    out[o + 1] = v;
    out[o + 2] = rnd();
    out[o + 3] = rnd();
    out[o + 4] = rnd();
    out[o + 5] = rnd();
  }
  return out;
}

function genTrail(seed: number) {
  const rnd = mulberry32(seed * 6151 + 29);
  const out = new Float32Array(MAX_TRAIL * 4);
  for (let i = 0; i < out.length; i++) out[i] = rnd();
  return out;
}

function compile(gl: WebGL2RenderingContext, type: number, src: string) {
  const sh = gl.createShader(type);
  if (!sh) throw new Error("FoldingParticleShell: createShader failed");
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    const log = gl.getShaderInfoLog(sh);
    gl.deleteShader(sh);
    throw new Error("FoldingParticleShell shader: " + log);
  }
  return sh;
}

function program(gl: WebGL2RenderingContext, vs: string, fs: string) {
  const p = gl.createProgram();
  if (!p) throw new Error("FoldingParticleShell: createProgram failed");
  const v = compile(gl, gl.VERTEX_SHADER, vs);
  const f = compile(gl, gl.FRAGMENT_SHADER, fs);
  gl.attachShader(p, v);
  gl.attachShader(p, f);
  gl.linkProgram(p);
  gl.deleteShader(v);
  gl.deleteShader(f);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
    throw new Error("FoldingParticleShell link: " + gl.getProgramInfoLog(p));
  }
  return p;
}

function uniforms(gl: WebGL2RenderingContext, p: WebGLProgram, names: string[]) {
  const out: Record<string, WebGLUniformLocation | null> = {};
  for (const n of names) {
    out[n] = gl.getUniformLocation(p, n);
  }
  return out;
}

export interface FoldingParticleShellProps {
  mode?: "all" | "orb" | "specks";
  speed?: number;
  scale?: number;
  fold?: number;
  density?: number;
}

export function FoldingParticleShell({
  mode = "all",
  speed = 100,
  scale = 105,
  fold = 100,
  density = 55,
}: FoldingParticleShellProps) {
  const wantOrb = mode !== "specks";
  const wantSpecks = mode !== "orb";
  const isFixed = mode === "specks" || mode === "all";
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const live = useRef({ speed, scale, fold, density });
  live.current = { speed, scale, fold, density };
  const themeRgbRef = useRef(getParticleThemeColors());

  useEffect(() => {
    const syncColors = () => {
      themeRgbRef.current = getParticleThemeColors();
    };
    syncColors();
    window.addEventListener("zyed-theme-change", syncColors);
    return () => window.removeEventListener("zyed-theme-change", syncColors);
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) return;
    const gl = canvas.getContext("webgl2", {
      antialias: false,
      alpha: true,
      premultipliedAlpha: false,
      preserveDrawingBuffer: false,
    }) as WebGL2RenderingContext | null;
    if (!gl) return;

    const shellProg = wantOrb ? program(gl, SHELL_VS, POINT_FS) : null;
    const speckProg = wantSpecks ? program(gl, SPECK_VS, POINT_FS) : null;
    const trailProg = wantOrb ? program(gl, TRAIL_VS, POINT_FS) : null;

    const shellU = shellProg
      ? uniforms(gl, shellProg, [
          "uRes", "uCenter", "uRadius", "uTime", "uMorph", "uFreq", "uAmp", "uRidge",
          "uDetail", "uPit", "uPitDir", "uRot", "uLight", "uBackDim", "uRim", "uThick",
          "uPointPx", "uIntensity", "uColor", "uShed", "uMouse", "uHover", "uHalo", "uAdditive",
        ])
      : null;
    const speckU = speckProg
      ? uniforms(gl, speckProg, [
          "uRes", "uTime", "uDrift", "uTwinkle", "uBright", "uSize", "uColor", "uCenter",
          "uRadius", "uGap", "uMouse", "uHover", "uHalo", "uAdditive",
        ])
      : null;
    const trailU = trailProg
      ? uniforms(gl, trailProg, [
          "uRes", "uTime", "uOrigin", "uFall", "uSpan", "uWidth", "uStart", "uBright",
          "uSize", "uColor", "uHalo", "uAdditive",
        ])
      : null;

    const shellBuf = wantOrb ? gl.createBuffer() : null;
    const shellVao = wantOrb ? gl.createVertexArray() : null;
    if (wantOrb && shellVao && shellBuf) {
      gl.bindVertexArray(shellVao);
      gl.bindBuffer(gl.ARRAY_BUFFER, shellBuf);
      gl.bufferData(gl.ARRAY_BUFFER, MAX_SHELL * 7 * 4, gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0);
      gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 28, 0);
      gl.enableVertexAttribArray(1);
      gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 28, 12);
    }

    const speckBuf = wantSpecks ? gl.createBuffer() : null;
    const speckVao = wantSpecks ? gl.createVertexArray() : null;
    if (wantSpecks && speckVao && speckBuf) {
      gl.bindVertexArray(speckVao);
      gl.bindBuffer(gl.ARRAY_BUFFER, speckBuf);
      gl.bufferData(gl.ARRAY_BUFFER, MAX_SPECKS * 6 * 4, gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0);
      gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 24, 0);
      gl.enableVertexAttribArray(1);
      gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 24, 8);
    }

    const trailBuf = wantOrb ? gl.createBuffer() : null;
    const trailVao = wantOrb ? gl.createVertexArray() : null;
    if (wantOrb && trailVao && trailBuf) {
      gl.bindVertexArray(trailVao);
      gl.bindBuffer(gl.ARRAY_BUFFER, trailBuf);
      gl.bufferData(gl.ARRAY_BUFFER, MAX_TRAIL * 4 * 4, gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0);
      gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 16, 0);
    }
    gl.bindVertexArray(null);

    let shellSeed = NaN;
    let trailSeed = NaN;
    let speckKey = "";

    let cssW = root.offsetWidth;
    let cssH = root.offsetHeight;
    const ro = new ResizeObserver(() => {
      cssW = root.offsetWidth;
      cssH = root.offsetHeight;
    });
    ro.observe(root);

    const mq = typeof window.matchMedia === "function" ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
    let reduced = !!mq?.matches;
    const onMq = () => {
      reduced = !!mq?.matches;
    };
    mq?.addEventListener?.("change", onMq);

    const ptr = { x: 0, y: 0, over: 0, down: 0, seen: false };
    const eased = { x: 0, y: 0, over: 0, down: 0 };
    let inView = true;
    let raf = 0;
    let last = -1;
    let t = 0;

    const setPointer = (clientX: number, clientY: number, burst = false) => {
      if (!inView && !isFixed) return;
      if (isFixed) {
        ptr.x = clientX;
        ptr.y = clientY;
      } else {
        const rect = root.getBoundingClientRect();
        ptr.x = clientX - rect.left;
        ptr.y = clientY - rect.top;
      }
      ptr.over = 1;
      if (!ptr.seen || (burst && eased.over < 0.25)) {
        eased.x = ptr.x;
        eased.y = ptr.y;
        if (burst) {
          eased.over = Math.max(eased.over, 0.75);
          eased.down = Math.max(eased.down, 0.75);
        }
        ptr.seen = true;
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      setPointer(e.clientX, e.clientY);
    };
    const onPointerLeave = () => {
      ptr.over = 0;
      ptr.down = 0;
    };
    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      setPointer(e.clientX, e.clientY, true);
      ptr.down = 1;
    };
    const onPointerUp = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      ptr.down = 0;
    };
    const onTouchStart = (e: TouchEvent) => {
      const touch = e.touches[0];
      if (!touch) return;
      setPointer(touch.clientX, touch.clientY, true);
      ptr.down = 1;
    };
    const onTouchMove = (e: TouchEvent) => {
      const touch = e.touches[0];
      if (!touch) return;
      setPointer(touch.clientX, touch.clientY);
      ptr.down = 1;
    };
    const onTouchEnd = () => {
      ptr.down = 0;
      ptr.over = 0;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    window.addEventListener("pointercancel", onPointerUp, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("touchcancel", onTouchEnd, { passive: true });

    const frame = (now: number) => {
      if ((!inView && !isFixed) || document.hidden) {
        raf = 0;
        last = -1;
        return;
      }
      raf = requestAnimationFrame(frame);
      const dt = last < 0 ? 0 : Math.min((now - last) / 1000, 1 / 20);
      last = now;
      if (gl.isContextLost()) return;

      const L = live.current;
      const adv = ADVANCED_DEFAULTS;

      const rate = reduced ? 0 : Math.max(0, num(L.speed, 50)) / 50;
      t += dt * rate;
      const ts = t % 3600;

      const isMobile = cssW < 810;
      const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 2);
      const W = Math.max(1, Math.round(cssW * dpr));
      const H = Math.max(1, Math.round(cssH * dpr));
      if (canvas.width !== W || canvas.height !== H) {
        canvas.width = W;
        canvas.height = H;
      }
      if (cssW < 2 || cssH < 2) return;

      const seed = Math.round(num(adv.seed, 7));
      if (wantOrb && shellBuf && seed !== shellSeed) {
        shellSeed = seed;
        gl.bindBuffer(gl.ARRAY_BUFFER, shellBuf);
        gl.bufferSubData(gl.ARRAY_BUFFER, 0, genShell(seed));
      }
      if (wantOrb && trailBuf && seed !== trailSeed) {
        trailSeed = seed;
        gl.bindBuffer(gl.ARRAY_BUFFER, trailBuf);
        gl.bufferSubData(gl.ARRAY_BUFFER, 0, genTrail(seed));
      }
      if (wantSpecks && speckBuf) {
        const bandFreq = Math.max(1, Math.round((2.5 * clamp(num(adv.bandScale, 100), 20, 400)) / 100));
        const fy = bandFreq;
        const fx = Math.max(1, Math.round(bandFreq * (W / H)));
        const band = clamp(num(adv.bands, 70) / 100, 0, 1);
        const key = `${seed}|${fx}|${fy}|${band}`;
        if (key !== speckKey) {
          speckKey = key;
          gl.bindBuffer(gl.ARRAY_BUFFER, speckBuf);
          gl.bufferSubData(gl.ARRAY_BUFFER, 0, genSpecks(seed, fx, fy, band));
        }
      }

      const k = 1 - Math.exp(-dt * 6);
      const sx = W / Math.max(cssW, 1);
      eased.x += (ptr.x - eased.x) * k;
      eased.y += (ptr.y - eased.y) * k;
      eased.over += (ptr.over - eased.over) * k;
      eased.down += (ptr.down - eased.down) * (1 - Math.exp(-dt * 10));
      const mx = eased.x * sx;
      const my = eased.y * sx;
      const hs = (eased.over * Math.max(0, num(adv.hover, 50))) / 50;
      const hover = hs * (1 + 0.8 * eased.down);

      const sc = Math.max(0.1, num(L.scale, 100) / 100) * (isMobile ? 0.9 : 1.15);
      const baseCx = (W * (isMobile ? 50 : 73)) / 100;
      const baseCy = (H * (isMobile ? 28 : 50)) / 100;
      const baseR = Math.min((H * num(adv.shellSize, 22)) / 100, W * 0.32) * sc;

      // Smoothly shrink & fade Hero orb out as the user scrolls down
      const dockThreshold = Math.max(cssH * 0.45, 220);
      const dockP = mode === "orb" ? clamp(window.scrollY / dockThreshold, 0, 1) : 0;
      const easeDock = dockP * dockP * (3 - 2 * dockP);
      const dockCenterX = (cssW - (cssW <= 991 ? 56 : 129)) * dpr;
      const dockCenterY = (window.scrollY + (cssW <= 991 ? 136 : 168)) * dpr;
      const dockRadius = 0;

      const cx = baseCx + (dockCenterX - baseCx) * easeDock;
      const cy = baseCy + (dockCenterY - baseCy) * easeDock;
      const R = baseR + (dockRadius - baseR) * easeDock;
      const orbFade = mode === "orb" ? clamp(1 - Math.max(0, dockP - 0.55) / 0.45, 0, 1) : 1;

      const dens = Math.max(0, num(L.density, 70)) / 70;
      const shellN = wantOrb
        ? clamp(Math.round(num(adv.shellCount, 32500) * dens * (isMobile ? 0.5 : 1)), 0, MAX_SHELL)
        : 0;
      const speckN = wantSpecks
        ? clamp(Math.round(num(adv.speckCount, 1175) * dens * (isMobile ? 0.75 : 1)), 0, MAX_SPECKS)
        : 0;
      const trailN = wantOrb ? clamp(Math.round(num(adv.trailCount, 30)), 0, MAX_TRAIL) : 0;

      const breath = Math.max(1, num(adv.breathSec, 57));
      const depth = clamp(num(adv.breathDepth, 45) / 100, 0, 1);
      const crumple = 1 - depth * (0.5 + 0.5 * Math.cos((2 * Math.PI * t) / breath));

      const additive = 1.0;

      gl.viewport(0, 0, W, H);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE);

      if (speckProg && speckU && speckVao && speckN > 0) {
        const da = (num(adv.driftAngle, 135) * Math.PI) / 180;
        const dr = num(adv.drift, 36) / 1000;
        const [sr, sg, sb] = themeRgbRef.current.speckRgb;
        gl.useProgram(speckProg);
        gl.uniform2f(speckU.uRes, W, H);
        gl.uniform1f(speckU.uTime, ts);
        gl.uniform2f(speckU.uDrift, Math.cos(da) * dr, Math.sin(da) * dr * (W / H));
        gl.uniform1f(speckU.uTwinkle, clamp(num(adv.twinkle, 50) / 100, 0, 1));
        gl.uniform1f(speckU.uBright, (num(adv.speckBright, 67) / 100) * 2.0);
        gl.uniform1f(speckU.uSize, 4.5 * dpr * Math.max(0.1, num(adv.speckSize, 93) / 100));
        gl.uniform3f(speckU.uColor, sr, sg, sb);
        gl.uniform2f(speckU.uCenter, cx, cy);
        gl.uniform1f(speckU.uRadius, R);
        gl.uniform1f(speckU.uGap, clamp(num(adv.gap, 60) / 100, 0, 1));
        gl.uniform2f(speckU.uMouse, mx, my);
        gl.uniform1f(speckU.uHover, hover * 0.5);
        gl.uniform1f(speckU.uHalo, 0.2);
        gl.uniform1f(speckU.uAdditive, additive);
        gl.bindVertexArray(speckVao);
        gl.drawArrays(gl.POINTS, 0, speckN);
      }

      if (trailProg && trailU && trailVao && trailN > 0 && orbFade > 0.01) {
        const oy = cy + R * 0.95;
        const [or, og, ob] = themeRgbRef.current.shellRgb;
        gl.useProgram(trailProg);
        gl.uniform2f(trailU.uRes, W, H);
        gl.uniform1f(trailU.uTime, ts);
        gl.uniform2f(trailU.uOrigin, cx + H * 0.02, oy);
        gl.uniform1f(trailU.uFall, Math.max(1, (num(adv.trailFall, 5) / 100) * H));
        gl.uniform1f(trailU.uSpan, Math.max(1, H - oy));
        gl.uniform1f(trailU.uWidth, (num(adv.trailWidth, 5) / 100) * H);
        gl.uniform1f(trailU.uStart, num(adv.trailStart, 3));
        gl.uniform1f(trailU.uBright, (num(adv.trailBright, 80) / 100) * 1.4 * orbFade * (1 - easeDock));
        gl.uniform1f(trailU.uSize, 10 * dpr * Math.max(0.1, num(adv.pointSize, 77) / 100));
        gl.uniform3f(trailU.uColor, or, og, ob);
        gl.uniform1f(trailU.uHalo, 0.5);
        gl.uniform1f(trailU.uAdditive, additive);
        gl.bindVertexArray(trailVao);
        gl.drawArrays(gl.POINTS, 0, trailN);
      }

      if (shellProg && shellU && shellVao && shellN > 0 && orbFade > 0.01) {
        const tilt = (num(adv.tilt, 7) * Math.PI) / 180;
        const px01 = mx / W - 0.5;
        const py01 = my / H - 0.5;
        const [or, og, ob] = themeRgbRef.current.shellRgb;
        gl.useProgram(shellProg);
        gl.uniform2f(shellU.uRes, W, H);
        gl.uniform2f(shellU.uCenter, cx, cy);
        gl.uniform1f(shellU.uRadius, R);
        gl.uniform1f(shellU.uTime, ts);
        gl.uniform1f(shellU.uMorph, num(adv.morph, 69) / 500);
        gl.uniform1f(shellU.uFreq, Math.max(0.1, num(adv.foldScale, 232) / 100));
        gl.uniform1f(shellU.uAmp, (Math.max(0, num(L.fold, 100)) / 100) * 0.42 * crumple);
        gl.uniform1f(shellU.uRidge, num(adv.ridge, 55) / 100);
        gl.uniform1f(shellU.uDetail, num(adv.detail, 87) / 100);
        gl.uniform1f(shellU.uPit, (num(adv.pitDepth, 56) / 100) * 0.3 * crumple * crumple);
        gl.uniform3f(shellU.uPitDir, PIT_DIR[0], PIT_DIR[1], PIT_DIR[2]);
        gl.uniform2f(
          shellU.uRot,
          tilt * Math.sin(t * 0.13) + px01 * 0.3 * hs,
          tilt * 0.6 * Math.sin(t * 0.09 + 1) + py01 * 0.25 * hs
        );
        gl.uniform3f(shellU.uLight, LIGHT_DIR[0], LIGHT_DIR[1], LIGHT_DIR[2]);
        gl.uniform1f(shellU.uBackDim, clamp(num(adv.backDim, 45) / 100, 0, 1));
        gl.uniform1f(shellU.uRim, num(adv.rim, 60) / 60);
        gl.uniform1f(shellU.uThick, num(adv.thickness, 7) / 100);
        gl.uniform1f(shellU.uPointPx, 5.4 * dpr * Math.max(0.1, num(adv.pointSize, 77) / 100) * (1 - 0.45 * easeDock));
        gl.uniform1f(shellU.uIntensity, (num(adv.shellGlow, 71) / 40) * orbFade);
        gl.uniform3f(shellU.uColor, or, og, ob);
        gl.uniform1f(shellU.uShed, (clamp(num(adv.shed, 66), 0, 100) / 100) * 0.2 * (1 - easeDock));
        gl.uniform2f(shellU.uMouse, mx, my);
        gl.uniform1f(shellU.uHover, hover);
        gl.uniform1f(shellU.uHalo, (num(adv.halo, 61) / 100) * 0.15);
        gl.uniform1f(shellU.uAdditive, additive);
        gl.bindVertexArray(shellVao);
        gl.drawArrays(gl.POINTS, 0, shellN);
      }

      gl.bindVertexArray(null);
    };

    const startLoop = () => {
      if (!raf && (inView || isFixed) && !document.hidden) {
        last = -1;
        raf = requestAnimationFrame(frame);
      }
    };

    const io = !isFixed
      ? new IntersectionObserver(
          (entries) => {
            inView = entries[0]?.isIntersecting ?? true;
            if (inView) startLoop();
          },
          { threshold: 0.01 }
        )
      : null;
    io?.observe(root);

    const onVisibility = () => {
      if (!document.hidden) startLoop();
    };
    document.addEventListener("visibilitychange", onVisibility);

    startLoop();

    return () => {
      cancelAnimationFrame(raf);
      io?.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      ro.disconnect();
      mq?.removeEventListener?.("change", onMq);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
      document.removeEventListener("mouseleave", onPointerLeave);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("touchcancel", onTouchEnd);
      if (shellBuf) gl.deleteBuffer(shellBuf);
      if (speckBuf) gl.deleteBuffer(speckBuf);
      if (trailBuf) gl.deleteBuffer(trailBuf);
      if (shellVao) gl.deleteVertexArray(shellVao);
      if (speckVao) gl.deleteVertexArray(speckVao);
      if (trailVao) gl.deleteVertexArray(trailVao);
      if (shellProg) gl.deleteProgram(shellProg);
      if (speckProg) gl.deleteProgram(speckProg);
      if (trailProg) gl.deleteProgram(trailProg);
    };
  }, [isFixed, mode, wantOrb, wantSpecks]);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      style={{
        position: isFixed ? "fixed" : "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        overflow: "hidden",
        pointerEvents: "none",
        zIndex: isFixed ? 1 : 2,
      }}
    >
      <canvas
        ref={canvasRef}
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: "block" }}
      />
    </div>
  );
}
