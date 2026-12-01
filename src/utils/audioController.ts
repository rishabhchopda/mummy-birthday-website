/**
 * Lightweight audio controller supporting a configurable local audio file
 * with a gentle Web Audio API ambient music-box fallback if no MP3 is provided.
 * Never autoplays before explicit user interaction.
 */

class AmbientMusicController {
  private audioEl: HTMLAudioElement | null = null;
  private audioCtx: AudioContext | null = null;
  private loopTimer: number | null = null;
  private isPlayingState = false;
  private useFallbackSynth = false;
  private noteIndex = 0;

  // Gentle warm lullaby progression in F major / C major (frequencies in Hz)
  private readonly melodyNotes = [
    349.23, // F4
    440.0,  // A4
    523.25, // C5
    659.25, // E5
    587.33, // D5
    523.25, // C5
    440.0,  // A4
    392.0,  // G4
    349.23, // F4
    440.0,  // A4
    523.25, // C5
    698.46, // F5
    659.25, // E5
    523.25, // C5
    440.0,  // A4
    392.0,  // G4
  ];

  async toggle(src: string): Promise<boolean> {
    if (this.isPlayingState) {
      this.pause();
      return false;
    }
    await this.play(src);
    return true;
  }

  async play(src: string): Promise<void> {
    if (this.isPlayingState) return;

    if (!this.useFallbackSynth && src) {
      try {
        if (!this.audioEl || this.audioEl.dataset.src !== src) {
          this.audioEl = new Audio(src);
          this.audioEl.loop = true;
          this.audioEl.volume = 0.35;
          this.audioEl.dataset.src = src;
        }
        await this.audioEl.play();
        this.isPlayingState = true;
        return;
      } catch {
        // Local audio file missing or unsupported — seamlessly fall back to soft ambient synth
        this.useFallbackSynth = true;
        this.audioEl = null;
      }
    }

    this.startFallbackSynth();
    this.isPlayingState = true;
  }

  pause(): void {
    this.isPlayingState = false;
    if (this.audioEl) {
      this.audioEl.pause();
    }
    if (this.loopTimer !== null) {
      window.clearInterval(this.loopTimer);
      this.loopTimer = null;
    }
  }

  playSoftChime(): void {
    if (!this.isPlayingState) return;
    try {
      const ctx = this.ensureAudioContext();
      const chimeFreqs = [523.25, 659.25, 783.99, 1046.5];
      chimeFreqs.forEach((freq, idx) => {
        this.triggerSoftTone(ctx, freq, ctx.currentTime + idx * 0.14, 1.4, 0.035);
      });
    } catch {
      // Ignore if AudioContext is blocked
    }
  }

  private ensureAudioContext(): AudioContext {
    if (!this.audioCtx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.audioCtx = new AudioCtx();
    }
    if (this.audioCtx.state === 'suspended') {
      void this.audioCtx.resume();
    }
    return this.audioCtx;
  }

  private startFallbackSynth(): void {
    try {
      const ctx = this.ensureAudioContext();
      const playNextNote = () => {
        if (!this.isPlayingState) return;
        const freq = this.melodyNotes[this.noteIndex % this.melodyNotes.length];
        this.triggerSoftTone(ctx, freq, ctx.currentTime, 1.8, 0.04);
        this.noteIndex += 1;
      };
      playNextNote();
      this.loopTimer = window.setInterval(playNextNote, 950);
    } catch {
      // Gracefully no-op if browser audio is unavailable
    }
  }

  private triggerSoftTone(
    ctx: AudioContext,
    frequency: number,
    startTime: number,
    duration: number,
    peakGain: number
  ): void {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(frequency, startTime);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1400, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.exponentialRampToValueAtTime(peakGain, startTime + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.05);
  }
}

export const musicController = new AmbientMusicController();
