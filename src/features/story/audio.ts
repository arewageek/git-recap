export type SoundTrackId = 'off' | 'pop' | 'disco' | 'vibe';

export interface SoundTrack {
  id: SoundTrackId;
  label: string;
  src: string | null;
}

const BASE = import.meta.env.BASE_URL;

export const SOUND_TRACKS: SoundTrack[] = [
  { id: 'off', label: 'Off', src: null },
  { id: 'pop', label: 'Pop', src: `${BASE}audio/pop.mp3` },
  { id: 'disco', label: 'Disco', src: `${BASE}audio/disco.mp3` },
  { id: 'vibe', label: 'Vibe', src: `${BASE}audio/vibe.mp3` },
];

const TARGET_VOLUME = 0.42;
const FADE_MS = 360;

let sharedAudio: HTMLAudioElement | null = null;
let sharedTrack: SoundTrackId | null = null;
let fadeFrame: number | null = null;

function cancelFade(): void {
  if (fadeFrame !== null) {
    window.cancelAnimationFrame(fadeFrame);
    fadeFrame = null;
  }
}

function getSharedAudio(): HTMLAudioElement | null {
  if (typeof window === 'undefined') return null;
  if (!sharedAudio) {
    const audio = new Audio();
    audio.loop = true;
    audio.preload = 'none';
    audio.volume = 0;
    sharedAudio = audio;
  }
  return sharedAudio;
}

function findTrack(id: SoundTrackId): SoundTrack | undefined {
  return SOUND_TRACKS.find((t) => t.id === id);
}

function fadeIn(audio: HTMLAudioElement): void {
  cancelFade();
  const start = performance.now();
  audio.volume = 0;

  const tick = (now: number) => {
    const progress = Math.min(1, (now - start) / FADE_MS);
    audio.volume = progress * TARGET_VOLUME;
    if (progress < 1) {
      fadeFrame = window.requestAnimationFrame(tick);
    } else {
      fadeFrame = null;
    }
  };

  fadeFrame = window.requestAnimationFrame(tick);
}

export function primeAudio(trackId: SoundTrackId = 'pop'): void {
  const track = findTrack(trackId);
  const audio = getSharedAudio();
  if (!track?.src || !audio) return;

  cancelFade();
  if (sharedTrack !== trackId) {
    audio.src = track.src;
    sharedTrack = trackId;
  }
  audio.currentTime = 0;
  audio.muted = true;
  audio.volume = 0;
  audio.play().catch(() => undefined);
}

export function stopAudio(): void {
  cancelFade();
  if (!sharedAudio) return;
  sharedAudio.pause();
  sharedAudio.muted = false;
  sharedAudio.volume = 0;
}

export class StoryAudioPlayer {
  private track: SoundTrackId = 'off';
  private hiddenPaused = false;

  setTrack(next: SoundTrackId): void {
    this.track = next;
    this.hiddenPaused = false;

    const audio = getSharedAudio();
    if (!audio) return;

    if (next === 'off') {
      stopAudio();
      return;
    }

    const def = findTrack(next);
    if (!def?.src) return;

    cancelFade();
    if (sharedTrack !== next) {
      audio.src = def.src;
      sharedTrack = next;
    }
    audio.currentTime = 0;
    audio.muted = false;
    audio.volume = 0;

    if (document.hidden) {
      this.hiddenPaused = true;
      audio.pause();
      return;
    }

    audio
      .play()
      .then(() => {
        if (this.track === next && !this.hiddenPaused) {
          fadeIn(audio);
        }
      })
      .catch(() => undefined);
  }

  resumeIfNeeded(): void {
    if (this.track === 'off' || this.hiddenPaused || document.hidden) return;
    const audio = getSharedAudio();
    if (!audio) return;

    if (!audio.paused && !audio.muted) return;
    audio.muted = false;

    const active = this.track;
    audio
      .play()
      .then(() => {
        if (this.track === active && !this.hiddenPaused) {
          fadeIn(audio);
        }
      })
      .catch(() => undefined);
  }

  setDocumentHidden(hidden: boolean): void {
    const audio = getSharedAudio();
    if (!audio) return;

    if (hidden) {
      if (this.track !== 'off' && !audio.paused) {
        this.hiddenPaused = true;
        cancelFade();
        audio.pause();
      }
      return;
    }

    if (this.hiddenPaused && this.track !== 'off') {
      this.hiddenPaused = false;
      const active = this.track;
      audio.muted = false;
      audio
        .play()
        .then(() => {
          if (this.track === active && !this.hiddenPaused) {
            fadeIn(audio);
          }
        })
        .catch(() => undefined);
    }
  }

  stop(): void {
    this.track = 'off';
    this.hiddenPaused = false;
    stopAudio();
  }
}
