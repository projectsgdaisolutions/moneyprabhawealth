/**
 * Web Audio API sound synthesizer for interactive form feedback.
 * Synthesizes soft chimes and glides without external audio files.
 */

let sharedAudioCtx: AudioContext | null = null;
let soundEnabled = true;

function getAudioContext(): AudioContext | null {
  if (!soundEnabled || typeof window === 'undefined') return null;
  try {
    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return null;
    if (!sharedAudioCtx) {
      sharedAudioCtx = new Ctx();
    }
    if (sharedAudioCtx.state === 'suspended') {
      void sharedAudioCtx.resume();
    }
    return sharedAudioCtx;
  } catch {
    return null;
  }
}

export function setSoundEnabled(enabled: boolean): void {
  soundEnabled = enabled;
}

export function isSoundEnabled(): boolean {
  return soundEnabled;
}

function playTone(
  freq: number,
  duration: number,
  type: OscillatorType = 'sine',
  volume = 0.08,
  delay = 0,
  endFreq?: number
): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
    }

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2400, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  } catch {
    // Ignore audio context restrictions
  }
}

/** Soft D5 + D6 chime on card or option selection */
export function playClickSound(): void {
  playTone(587.33, 0.12, 'sine', 0.07);
  playTone(1174.66, 0.12, 'triangle', 0.035);
}

/** Rising 440Hz -> 554.37Hz glide on input focus */
export function playFocusSound(): void {
  playTone(440, 0.14, 'sine', 0.045, 0, 554.37);
}

/** Descending two-tone on validation error */
export function playErrorSound(): void {
  playTone(233.08, 0.16, 'triangle', 0.07, 0);
  playTone(220.0, 0.18, 'triangle', 0.07, 0.12);
}

/** Ascending 3-note D-major arpeggio on advancing a valid step */
export function playSuccessSound(): void {
  [587.33, 739.99, 880.0].forEach((freq, idx) => {
    playTone(freq, 0.18, 'sine', 0.065, idx * 0.07);
  });
}

/** Ascending 5-note Cmaj7 arpeggio on final submission */
export function playCompleteSound(): void {
  [261.63, 329.63, 392.0, 493.88, 523.25].forEach((freq, idx) => {
    playTone(freq, 0.24, 'sine', 0.075, idx * 0.085);
  });
}

/** Subtle navigation glide on Previous / back action */
export function playNavigateSound(): void {
  playTone(350, 0.1, 'sine', 0.05, 0, 500);
}
