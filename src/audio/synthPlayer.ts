import { PLAYLIST_TRACKS } from '../data/musicData';

/**
 * Polyphonic Web Audio ambient synthesizer for real audio playback
 * across all five personalized playlists without requiring external audio files.
 */
class AmbientSynthEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private loopTimer: number | null = null;
  private currentTrackIndex = 4;
  private chordStep = 0;
  private isRunning = false;
  private volume = 0.75;
  private muted = false;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.muted ? 0 : this.volume * 0.18;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public setVolume(vol: number, isMuted = false): void {
    this.volume = Math.max(0, Math.min(1, vol));
    this.muted = isMuted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(
        this.muted ? 0 : this.volume * 0.18,
        this.ctx.currentTime,
        0.08
      );
    }
  }

  public start(trackIndex: number): void {
    this.currentTrackIndex = trackIndex;
    const ctx = this.ensureContext();
    if (!ctx) return;

    this.stopLoopOnly();
    this.isRunning = true;
    this.chordStep = 0;
    this.playNextChord();
  }

  public pause(): void {
    this.isRunning = false;
    this.stopLoopOnly();
  }

  private stopLoopOnly(): void {
    if (this.loopTimer !== null) {
      window.clearTimeout(this.loopTimer);
      this.loopTimer = null;
    }
  }

  private playNextChord(): void {
    if (!this.isRunning) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const track = PLAYLIST_TRACKS[this.currentTrackIndex] ?? PLAYLIST_TRACKS[4];
    const chord = track.chords[this.chordStep % track.chords.length];
    const durationSec = track.tempoMs / 1000;
    const now = ctx.currentTime;

    chord.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const noteGain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc.type = idx === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.09);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1200, now);

      const startAt = now + idx * 0.09;
      noteGain.gain.setValueAtTime(0.0001, startAt);
      noteGain.gain.exponentialRampToValueAtTime(idx === 0 ? 0.24 : 0.14, startAt + 0.35);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, startAt + durationSec + 0.45);

      osc.connect(filter);
      filter.connect(noteGain);
      noteGain.connect(this.masterGain!);

      osc.start(startAt);
      osc.stop(startAt + durationSec + 0.55);
    });

    this.chordStep = (this.chordStep + 1) % track.chords.length;
    this.loopTimer = window.setTimeout(() => this.playNextChord(), track.tempoMs);
  }
}

export const synthPlayer = new AmbientSynthEngine();
