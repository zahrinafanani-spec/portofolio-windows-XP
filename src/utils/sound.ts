class XpSoundEngine {
  private ctx: AudioContext | null = null;
  private enabled = false;

  public setEnabled(next: boolean) {
    this.enabled = next;
    if (next && !this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (next && this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    volume = 0.08,
    delay = 0,
    endFreq?: number
  ) {
    if (!this.enabled || !this.ctx) return;
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  public playStartup() {
    if (!this.enabled) return;
    // Warm XP-inspired ascending pentatonic chord progression
    const notes = [
      { freq: 392.0, delay: 0.0, dur: 0.45 },   // G4
      { freq: 493.88, delay: 0.14, dur: 0.45 }, // B4
      { freq: 587.33, delay: 0.28, dur: 0.55 }, // D5
      { freq: 783.99, delay: 0.44, dur: 0.85 }, // G5
      { freq: 659.25, delay: 0.62, dur: 0.9 },  // E5
    ];
    notes.forEach((n) => this.playTone(n.freq, n.dur, 'triangle', 0.07, n.delay));
  }

  public playClick() {
    this.playTone(950, 0.04, 'triangle', 0.04, 0, 620);
  }

  public playOpen() {
    this.playTone(523.25, 0.12, 'sine', 0.06, 0);
    this.playTone(659.25, 0.16, 'sine', 0.05, 0.06);
  }

  public playClose() {
    this.playTone(493.88, 0.11, 'sine', 0.05, 0);
    this.playTone(349.23, 0.16, 'sine', 0.04, 0.06);
  }

  public playBalloon() {
    this.playTone(880, 0.09, 'sine', 0.05, 0);
    this.playTone(1174.66, 0.18, 'sine', 0.05, 0.08);
  }

  public playCatch() {
    this.playTone(784, 0.07, 'square', 0.035, 0);
    this.playTone(1046.5, 0.11, 'square', 0.035, 0.05);
  }

  public playGameOver() {
    this.playTone(523.25, 0.12, 'triangle', 0.055, 0);
    this.playTone(659.25, 0.12, 'triangle', 0.055, 0.11);
    this.playTone(783.99, 0.24, 'triangle', 0.06, 0.22);
  }
}

export const soundEngine = new XpSoundEngine();
