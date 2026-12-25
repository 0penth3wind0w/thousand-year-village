/**
 * Sound, made here out of noise and a few sine waves, so there is no file to load. It is off until the reader asks for
 * it, and off again on the next visit. It says nothing that is not on the page: the sea and the wind follow the voice
 * of the paper, which the reader can see.
 */
import type { PlaceKind } from '../engine/types.ts';
import type { Voice } from '../news/types.ts';

export type Mood = Voice | 'truth';
interface Air { sea: number; wash: number; wind: number; /** Seconds between two strokes of a far bell, and its pitch. */ bell?: [every: number, pitch: number] }
export const AIR: Readonly<Record<Mood, Air>> = {
  plain: { sea: 0.5, wash: 0.5, wind: 0.12 }, legal: { sea: 0.4, wash: 0.35, wind: 0.08 }, festive: { sea: 0.45, wash: 0.7, wind: 0 }, pious: { sea: 0.45, wash: 0.4, wind: 0.1, bell: [38, 392] },
  mourning: { sea: 0.55, wash: 0.2, wind: 0.25, bell: [21, 196] }, feuding: { sea: 0.75, wash: 0.55, wind: 0.4 }, fearful: { sea: 0.6, wash: 0.25, wind: 0.85 }, hungry: { sea: 0.25, wash: 0.15, wind: 0.6 }, truth: { sea: 0.55, wash: 0.3, wind: 0 },
};

/** Noise that is the same every time. `dark` keeps the low part of it. The end runs into the beginning, so it can go round. */
function noise(c: BaseAudioContext, seconds: number, dark: boolean): AudioBuffer {
  const n = Math.floor(seconds * c.sampleRate), over = Math.floor(n / 8), b = c.createBuffer(1, n, c.sampleRate), out = b.getChannelData(0), raw = new Float32Array(n + over);
  let a = 20260001, low = 0;
  for (let i = 0; i < raw.length; i++) {
    a = (Math.imul(a, 1664525) + 1013904223) >>> 0;
    const white = a / 2147483648 - 1;
    raw[i] = dark ? (low = (low + 0.03 * white) / 1.03) * 5 : white * 0.6;
  }
  for (let i = 0; i < n; i++) { const t = i / over; out[i] = i < over ? raw[i]! * Math.sqrt(t) + raw[n + i]! * Math.sqrt(1 - t) : raw[i]!; }
  return b;
}
function filter(c: BaseAudioContext, type: BiquadFilterType, hz: number, q = 0.7): BiquadFilterNode {
  const f = c.createBiquadFilter();
  f.type = type; f.frequency.value = hz; f.Q.value = q;
  return f;
}
function level(c: BaseAudioContext, value: number): GainNode { const g = c.createGain(); g.gain.value = value; return g; }
/** Something slowly going up and down around the value it has. */
function sway(c: BaseAudioContext, to: AudioParam, hz: number, by: number): void {
  const o = c.createOscillator();
  o.frequency.value = hz;
  o.connect(level(c, by)).connect(to);
  o.start();
}
function roll(c: BaseAudioContext, b: AudioBuffer, from = 0): AudioBufferSourceNode { const s = c.createBufferSource(); s.buffer = b; s.loop = true; s.start(0, from); return s; }

/** The sea and the wind, going on for as long as the sound is on. The three levels can be turned. */
export function weather(c: BaseAudioContext, out: AudioNode): { sea: AudioParam; wash: AudioParam; wind: AudioParam } {
  // Well below everything else: it should be missed when it stops, and not noticed before.
  const quiet = level(c, 0.16);
  quiet.connect(out);
  const dark = noise(c, 13, true), light = noise(c, 9, false), sea = level(c, 0), wash = level(c, 0), wind = level(c, 0);
  const swell = level(c, 0.6), break_ = level(c, 0.075), gust = level(c, 0.5), body = filter(c, 'bandpass', 430, 2.5);
  roll(c, dark).connect(filter(c, 'lowpass', 650)).connect(swell).connect(sea).connect(quiet);
  roll(c, light).connect(filter(c, 'bandpass', 1500, 0.5)).connect(break_).connect(wash).connect(quiet);
  roll(c, dark, 5).connect(body).connect(gust).connect(wind).connect(quiet);
  // Two waves of different length, so that it takes minutes before it sounds the same again.
  sway(c, swell.gain, 0.09, 0.25); sway(c, swell.gain, 0.067, 0.12); sway(c, break_.gain, 0.09, 0.048); sway(c, break_.gain, 0.067, 0.02); sway(c, gust.gain, 0.053, 0.3); sway(c, body.frequency, 0.031, 150);
  return { sea: sea.gain, wash: wash.gain, wind: wind.gain };
}

/** A short piece of noise that rises and falls. */
function brush(c: BaseAudioContext, out: AudioNode, at: number, long: number, loud: number, type: BiquadFilterType, from: number, to: number): void {
  const s = c.createBufferSource(), f = filter(c, type, from, 0.8), g = level(c, 0);
  s.buffer = noise(c, Math.max(0.1, long + 0.05), false);
  f.frequency.setValueAtTime(from, at); f.frequency.exponentialRampToValueAtTime(to, at + long);
  g.gain.setValueAtTime(0.0001, at); g.gain.exponentialRampToValueAtTime(loud, at + Math.min(0.03, long * 0.25)); g.gain.exponentialRampToValueAtTime(0.0001, at + long);
  s.connect(f).connect(g).connect(out);
  s.start(at); s.stop(at + long + 0.05);
}
/** A sine wave that falls, in pitch and in strength. */
function knock(c: BaseAudioContext, out: AudioNode, at: number, long: number, loud: number, from: number, to: number): void {
  const o = c.createOscillator(), g = level(c, 0);
  o.frequency.setValueAtTime(from, at); o.frequency.exponentialRampToValueAtTime(to, at + long);
  g.gain.setValueAtTime(0.0001, at); g.gain.exponentialRampToValueAtTime(loud, at + 0.006); g.gain.exponentialRampToValueAtTime(0.0001, at + long);
  o.connect(g).connect(out);
  o.start(at); o.stop(at + long + 0.05);
}
export const NOISES = {
  /** A page turning. */
  turn: (c: BaseAudioContext, out: AudioNode, at: number): void => { brush(c, out, at, 0.16, 0.2, 'bandpass', 1800, 4200); brush(c, out, at + 0.12, 0.26, 0.26, 'bandpass', 4600, 1500); },
  /** The press comes down on a new number, and lets go of it. */
  press: (c: BaseAudioContext, out: AudioNode, at: number): void => { knock(c, out, at, 0.22, 0.3, 95, 48); brush(c, out, at, 0.05, 0.12, 'bandpass', 1400, 700); knock(c, out, at + 0.34, 0.09, 0.07, 240, 150); brush(c, out, at + 0.34, 0.04, 0.06, 'highpass', 2200, 1800); },
  /** Something is put down in the grass. */
  land: (c: BaseAudioContext, out: AudioNode, at: number): void => { knock(c, out, at + 0.05, 0.17, 0.28, 120, 60); brush(c, out, at, 0.3, 0.05, 'bandpass', 3200, 2000); },
  /** Something goes into the water. */
  water: (c: BaseAudioContext, out: AudioNode, at: number): void => { knock(c, out, at, 0.12, 0.24, 520, 190); knock(c, out, at + 0.15, 0.1, 0.1, 340, 620); brush(c, out, at + 0.03, 0.55, 0.09, 'bandpass', 1500, 500); },
  /** A small bell, far off. */
  bell: (c: BaseAudioContext, out: AudioNode, at: number, pitch = 392): void => { for (const [k, loud, long] of [[0.5, 0.2, 5], [1, 0.3, 4], [1.19, 0.16, 2.6], [1.5, 0.1, 2], [2, 0.12, 1.6], [2.67, 0.05, 0.9]] as const) knock(c, out, at, long, loud * 0.16, pitch * k, pitch * k * 0.999); },
};
export type NoiseName = Exclude<keyof typeof NOISES, 'bell'>;
/** What it sounds like to leave something there. */
export const setDown = (k: PlaceKind | undefined): NoiseName => (k === 'cove' || k === 'reef' || k === 'spring' || k === 'marsh' ? 'water' : 'land');

const KEEP = 'village:sound';
export class Sound {
  readonly possible = typeof AudioContext !== 'undefined';
  /** It has been asked for. Whether anything can be heard is up to the browser as well: see `sounding`. */
  on = false;
  /** Called when it starts or stops being heard. */
  changed: () => void = () => {};
  private c: AudioContext | null = null;
  private out!: GainNode;
  private air!: ReturnType<typeof weather>;
  private mood: Mood = 'plain';
  private stroke = 0;
  /** The mood that can be heard. */
  private heard: Mood | null = null;

  constructor() {
    if (!this.possible) return;
    // Opening another village loads the page again. That is still the same visit. A browser wants to be touched first.
    try { this.on = sessionStorage.getItem(KEEP) === 'on'; } catch { /* then it is off */ }
    // The button itself is left out: it says what it wants with its click.
    const wake = (e: Event): void => { if (this.on && !this.sounding && !(e.target instanceof Element && e.target.closest('#sound'))) this.start(); };
    for (const what of ['pointerup', 'keydown']) addEventListener(what, wake);
    document.addEventListener('visibilitychange', () => { if (document.hidden) void this.c?.suspend(); else if (this.on && this.c) this.start(); });
  }
  get sounding(): boolean { return this.on && this.c?.state === 'running'; }
  turnOn(on: boolean): void {
    this.on = on;
    try { if (on) sessionStorage.setItem(KEEP, 'on'); else sessionStorage.removeItem(KEEP); } catch { /* it is forgotten with the page */ }
    if (on) this.start();
    else if (this.c) { this.fade(this.out.gain, 0, 0.12); const c = this.c; setTimeout(() => { if (!this.on) void c.suspend(); }, 500); }
  }
  /** The voice of the paper on the page. */
  follow(mood: Mood): void {
    this.mood = mood;
    if (!this.c || this.heard === mood) return;
    this.heard = mood;
    const air = AIR[mood];
    this.fade(this.air.sea, air.sea, 1.2); this.fade(this.air.wash, air.wash, 1.2); this.fade(this.air.wind, air.wind, 1.2);
    clearInterval(this.stroke);
    if (air.bell) this.stroke = window.setInterval(() => { if (this.on && this.c?.state === 'running') NOISES.bell(this.c, this.out, this.c.currentTime + 0.05, air.bell![1]); }, air.bell[0] * 1000);
  }
  play(name: NoiseName): void {
    if (this.on && this.c?.state === 'running') NOISES[name](this.c, this.out, this.c.currentTime + 0.01);
  }
  private start(): void {
    if (!this.c) {
      try {
        const c = new AudioContext();
        this.out = level(c, 0);
        this.out.connect(c.destination);
        this.air = weather(c, this.out);
        c.addEventListener('statechange', () => this.changed());
        this.c = c;
      } catch { this.on = false; return; } // Then there is no sound here, and nothing is lost.
      this.follow(this.mood);
    }
    void this.c.resume().catch(() => { /* the next touch tries again */ });
    this.fade(this.out.gain, 0.8, 0.4);
  }
  private fade(p: AudioParam, to: number, slow: number): void { const t = this.c!.currentTime; p.cancelScheduledValues(t); p.setTargetAtTime(to, t, slow); }
}
