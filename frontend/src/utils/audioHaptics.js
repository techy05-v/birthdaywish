// Subtle Web Audio Engine & Mobile Haptic Feedback Utility

export function triggerHaptic(pattern = 18) {
  try {
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate(pattern);
    }
  } catch {
    // Ignore on unsupported devices
  }
}

class QuietLuxuryAudio {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.musicPlaying = false;
    this.loopTimer = null;
  }

  ensure() {
    if (!this.ctx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) this.ctx = new Ctx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  setMuted(muted) {
    this.muted = muted;
    if (muted) this.stopCinematicMusic();
  }

  playTone(freq, duration = 1.6, volume = 0.04, type = 'sine', delay = 0) {
    if (this.muted) return;
    const ctx = this.ensure();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.05);
  }

  playScissorSnip() {
    triggerHaptic([15, 25, 30]);
    if (this.muted) return;
    const ctx = this.ensure();
    if (!ctx) return;

    const now = ctx.currentTime;
    const len = Math.floor(ctx.sampleRate * 0.14);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.sin((i / len) * Math.PI) * Math.exp(-i / (len * 0.45));
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(3500, now);
    filter.Q.value = 3;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.22, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start(now);
  }

  playPageTurn() {
    triggerHaptic(10);
    if (this.muted) return;
    const ctx = this.ensure();
    if (!ctx) return;

    const now = ctx.currentTime;
    const len = Math.floor(ctx.sampleRate * 0.22);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      const t = i / len;
      data[i] = (Math.random() * 2 - 1) * Math.sin(t * Math.PI) * (1 - t * 0.35);
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1100, now);
    filter.frequency.linearRampToValueAtTime(2100, now + 0.11);
    filter.frequency.linearRampToValueAtTime(880, now + 0.22);
    filter.Q.value = 0.9;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.085, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start(now);
  }

  playChime(pitch = 1) {
    triggerHaptic(12);
    [523.25, 659.25, 783.99].forEach((f, i) => {
      this.playTone(f * pitch, 0.9, 0.032, 'sine', i * 0.08);
    });
  }

  playBlow() {
    triggerHaptic(14);
    if (this.muted) return;
    const ctx = this.ensure();
    if (!ctx) return;

    const now = ctx.currentTime;
    const len = Math.floor(ctx.sampleRate * 0.24);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.42));
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(850, now);
    filter.frequency.exponentialRampToValueAtTime(260, now + 0.23);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.13, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start(now);
  }

  startCinematicMusic() {
    if (this.muted) return;
    this.stopCinematicMusic();
    this.ensure();
    this.musicPlaying = true;

    const playPhrase = () => {
      if (!this.musicPlaying || this.muted) return;
      // Warm Debussy-inspired quiet-luxury piano arpeggio
      const progression = [
        [261.63, 0], [329.63, 0.45], [392.0, 0.9], [493.88, 1.35],
        [293.66, 2.8], [369.99, 3.25], [440.0, 3.7], [587.33, 4.15],
        [220.0, 5.6], [329.63, 6.05], [392.0, 6.5], [493.88, 6.95],
        [196.0, 8.4], [293.66, 8.85], [392.0, 9.3], [493.88, 9.75],
      ];
      progression.forEach(([freq, delay]) => {
        this.playTone(freq, 2.4, 0.028, 'sine', delay);
      });
      this.loopTimer = setTimeout(playPhrase, 11800);
    };

    playPhrase();
  }

  stopCinematicMusic() {
    this.musicPlaying = false;
    if (this.loopTimer) {
      clearTimeout(this.loopTimer);
      this.loopTimer = null;
    }
  }
}

export const luxuryAudio = new QuietLuxuryAudio();
