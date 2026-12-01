export type SoundTrackId = 'off' | 'tape' | 'pulse';

export const SOUND_TRACKS: { id: SoundTrackId; label: string }[] = [
  { id: 'off', label: 'Sound Off' },
  { id: 'tape', label: 'Warm Tape' },
  { id: 'pulse', label: 'Analog Pulse' },
];

export class AmbientSynth {
  private ctx: AudioContext | null = null;
  private timer: number | null = null;
  private step = 0;
  private track: SoundTrackId = 'off';

  setTrack(next: SoundTrackId): void {
    this.stop();
    this.track = next;
    if (next === 'off') return;

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => undefined);
    }

    const chords =
      next === 'tape'
        ? [
            [220, 261.63, 329.63, 392.0],
            [174.61, 220, 261.63, 349.23],
            [196.0, 246.94, 293.66, 392.0],
            [164.81, 246.94, 293.66, 329.63],
          ]
        : [
            [146.83, 220, 293.66, 349.23],
            [130.81, 196.0, 261.63, 329.63],
            [116.54, 174.61, 233.08, 293.66],
            [130.81, 196.0, 261.63, 392.0],
          ];

    const playChord = () => {
      if (!this.ctx || this.track === 'off' || this.ctx.state !== 'running') return;
      const now = this.ctx.currentTime;
      const freqs = chords[this.step % chords.length];
      this.step += 1;

      freqs.forEach((freq, idx) => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        const filter = this.ctx.createBiquadFilter();

        osc.type = next === 'tape' ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(freq, now);
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(next === 'tape' ? 920 : 1280, now);

        const peak = next === 'tape' ? 0.022 : 0.018;
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(peak, now + 0.35 + idx * 0.05);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.35);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(now);
        osc.stop(now + 2.45);
      });
    };

    playChord();
    this.timer = window.setInterval(playChord, next === 'tape' ? 2400 : 1850);
  }

  resumeIfNeeded(): void {
    if (!this.ctx || this.track === 'off') return;
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => undefined);
    }
  }

  stop(): void {
    if (this.timer !== null) {
      window.clearInterval(this.timer);
      this.timer = null;
    }
    this.track = 'off';
  }
}
