// WebAudio synthesizer matching ujesh.in sound effects (enabled by default)

let audioCtx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!audioCtx) {
    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return null;
    audioCtx = new Ctx();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  freq: number,
  duration = 0.05,
  type: OscillatorType = "sine",
  gainVal = 0.035,
  freqEnd?: number
) {
  const ctx = getCtx();
  if (!ctx) return;
  try {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (freqEnd) {
      osc.frequency.exponentialRampToValueAtTime(freqEnd, now + duration);
    }
    gain.gain.setValueAtTime(gainVal, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.01);
  } catch {
    // ignore audio restrictions
  }
}

export const sfx = {
  chirp: () => playTone(680 + Math.random() * 240, 0.025, "triangle", 0.018, 920),
  pop: () => playTone(380, 0.055, "sine", 0.04, 640),
  key: () => playTone(520 + Math.random() * 140, 0.03, "square", 0.014, 320),
  tick: () => playTone(440, 0.025, "sine", 0.02, 540),
  chime: () => {
    playTone(587.33, 0.08, "sine", 0.03);
    setTimeout(() => playTone(880, 0.11, "sine", 0.025), 55);
  },
};
