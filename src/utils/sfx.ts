// Polyphonic Web Audio Synthesizer & IELTS Pronunciation Engine

let audioCtx: AudioContext | null = null;
let soundEnabled = true;

export function setSoundEnabled(enabled: boolean): void {
  soundEnabled = enabled;
}

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioCtxClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (AudioCtxClass) {
      audioCtx = new AudioCtxClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  freq: number,
  dur = 0.14,
  type: OscillatorType = 'sine',
  vol = 0.09,
  delay = 0,
  endFreq?: number
): void {
  if (!soundEnabled) return;
  const c = getCtx();
  if (!c) return;
  try {
    const t = c.currentTime + delay;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    if (endFreq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), t + dur);
    }
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(vol, t + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  } catch {
    // Ignore autoplay or audio context errors silently
  }
}

export const SFX = {
  pop(): void {
    playTone(620, 0.055, 'sine', 0.065, 0, 740);
  },
  tap(): void {
    playTone(460, 0.045, 'triangle', 0.05, 0, 520);
  },
  flip(): void {
    playTone(340, 0.09, 'triangle', 0.06, 0, 620);
  },
  highlight(): void {
    playTone(540, 0.07, 'sine', 0.055, 0, 820);
    playTone(760, 0.08, 'sine', 0.045, 0.045, 980);
  },
  hint(): void {
    playTone(523.25, 0.12, 'sine', 0.07, 0);
    playTone(659.25, 0.14, 'sine', 0.06, 0.08);
  },
  success(combo = 1): void {
    const shift = Math.min(Math.max(combo - 1, 0), 6) * 28;
    playTone(523.25 + shift, 0.14, 'triangle', 0.09, 0);
    playTone(659.25 + shift, 0.16, 'triangle', 0.09, 0.075);
    playTone(783.99 + shift, 0.22, 'sine', 0.1, 0.15);
  },
  error(): void {
    playTone(230, 0.13, 'sawtooth', 0.055, 0, 175);
    playTone(175, 0.18, 'triangle', 0.065, 0.09, 145);
  },
  fanfare(): void {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      playTone(n, 0.24, idx === notes.length - 1 ? 'sine' : 'triangle', 0.095, idx * 0.085);
    });
  },
};

export function speakEnglish(word: string, rate = 0.8): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  const clean = (word || '').trim();
  if (!clean) return;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(clean);
    utter.lang = 'en-GB';
    utter.rate = rate;
    utter.pitch = 1.0;
    const voices = window.speechSynthesis.getVoices();
    const preferred =
      voices.find((v) => /en[-_](GB|US)/i.test(v.lang) && /natural|samantha|daniel|google/i.test(v.name)) ||
      voices.find((v) => /^en/i.test(v.lang));
    if (preferred) utter.voice = preferred;
    window.speechSynthesis.speak(utter);
  } catch {
    // Ignore speech synthesis errors
  }
}
