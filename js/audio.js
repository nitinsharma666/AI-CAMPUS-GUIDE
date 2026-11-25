/**
 * Web Audio API Synthesizer for AI Campus Buddy
 * Generates futuristic audio fx with zero external MP3 dependencies
 * Enabled by default for rich cinematic opening and interactive feedback
 */

class AudioSynthesizer {
  constructor() {
    this.ctx = null;
    this.enabled = true; // Sound enabled by default as requested
    this.hasUnlocked = false;
  }

  init() {
    try {
      if (!this.ctx) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (AudioContextClass) {
          this.ctx = new AudioContextClass();
        }
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
    } catch (e) {
      console.warn('AudioContext init notice:', e);
    }
  }

  toggle(forceState) {
    this.init();
    if (forceState !== undefined) {
      this.enabled = forceState;
    } else {
      this.enabled = !this.enabled;
    }
    return this.enabled;
  }

  toggleSound(forceState) {
    return this.toggle(forceState);
  }

  // Smooth, resonant keystroke chime for typing "jklu" in the opening animation
  playKeyStroke(index = 0) {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    try {
      const t = this.ctx.currentTime;

      // 1. Soft mechanical transient
      const clickOsc = this.ctx.createOscillator();
      const clickGain = this.ctx.createGain();
      clickOsc.type = 'triangle';
      clickOsc.frequency.setValueAtTime(1100 + index * 100, t);
      clickOsc.frequency.exponentialRampToValueAtTime(280, t + 0.045);

      clickGain.gain.setValueAtTime(0.05, t);
      clickGain.gain.exponentialRampToValueAtTime(0.001, t + 0.045);

      clickOsc.connect(clickGain);
      clickGain.connect(this.ctx.destination);
      clickOsc.start(t);
      clickOsc.stop(t + 0.05);

      // 2. Fundamental chime: C5 (523.25) -> E5 (659.25) -> G5 (783.99) -> C6 (1046.50)
      const freqs = [523.25, 659.25, 783.99, 1046.50];
      const freq = freqs[index % freqs.length] || 523.25;

      const toneOsc = this.ctx.createOscillator();
      const toneGain = this.ctx.createGain();
      toneOsc.type = 'sine';
      toneOsc.frequency.setValueAtTime(freq, t);

      // Silky attack and longer, richer resonant tail
      toneGain.gain.setValueAtTime(0.0001, t);
      toneGain.gain.linearRampToValueAtTime(0.13, t + 0.025);
      toneGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.65);

      toneOsc.connect(toneGain);
      toneGain.connect(this.ctx.destination);
      toneOsc.start(t);
      toneOsc.stop(t + 0.68);

      // 3. Subtle harmonic shimmer layer an octave higher
      const shimmerOsc = this.ctx.createOscillator();
      const shimmerGain = this.ctx.createGain();
      shimmerOsc.type = 'sine';
      shimmerOsc.frequency.setValueAtTime(freq * 2, t);

      shimmerGain.gain.setValueAtTime(0.0001, t);
      shimmerGain.gain.linearRampToValueAtTime(0.035, t + 0.03);
      shimmerGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.45);

      shimmerOsc.connect(shimmerGain);
      shimmerGain.connect(this.ctx.destination);
      shimmerOsc.start(t);
      shimmerOsc.stop(t + 0.48);
    } catch (e) {}
  }

  // Harmonic chord bloom when "jklu" is fully written
  playJKLUChord() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    try {
      const t = this.ctx.currentTime;

      // Warm Sub Bass Foundation (C3)
      const subOsc = this.ctx.createOscillator();
      const subGain = this.ctx.createGain();
      subOsc.type = 'sine';
      subOsc.frequency.setValueAtTime(130.81, t);
      subGain.gain.setValueAtTime(0.0001, t);
      subGain.gain.linearRampToValueAtTime(0.18, t + 0.15);
      subGain.gain.exponentialRampToValueAtTime(0.0001, t + 2.2);

      subOsc.connect(subGain);
      subGain.connect(this.ctx.destination);
      subOsc.start(t);
      subOsc.stop(t + 2.25);

      // Luminous Harmonic Chords (C4, G4, C5, E5, G5, B5, C6)
      const chord = [261.63, 392.00, 523.25, 659.25, 783.99, 987.77, 1046.50];
      chord.forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        const noteStart = t + idx * 0.045;

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, noteStart);

        gain.gain.setValueAtTime(0.0001, noteStart);
        gain.gain.linearRampToValueAtTime(0.055, noteStart + 0.08);
        gain.gain.exponentialRampToValueAtTime(0.0001, noteStart + 1.8);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(noteStart);
        osc.stop(noteStart + 1.85);
      });
    } catch (e) {}
  }

  // Cinematic Intro Swell / Quantum Shimmer
  playIntroSwell() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;
    try {
      const t = this.ctx.currentTime;
      
      const osc1 = this.ctx.createOscillator();
      const gain1 = this.ctx.createGain();
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(65.41, t); // C2
      osc1.frequency.exponentialRampToValueAtTime(130.81, t + 2.5); // C3
      gain1.gain.setValueAtTime(0.001, t);
      gain1.gain.linearRampToValueAtTime(0.16, t + 1.5);
      gain1.gain.exponentialRampToValueAtTime(0.001, t + 3.2);

      osc1.connect(gain1);
      gain1.connect(this.ctx.destination);
      osc1.start(t);
      osc1.stop(t + 3.3);

      const notes = [523.25, 659.25, 783.99, 1046.50, 1318.51];
      notes.forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        const startTime = t + 0.3 + idx * 0.22;

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, startTime);
        gain.gain.setValueAtTime(0.001, startTime);
        gain.gain.linearRampToValueAtTime(0.04, startTime + 0.06);
        gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 1.3);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(startTime);
        osc.stop(startTime + 1.35);
      });
    } catch (e) {}
  }

  // Transition Warp Dissolve Whoosh when opening into main page
  playTransitionWarp() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;
    try {
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(110, t);
      osc.frequency.exponentialRampToValueAtTime(460, t + 0.45);
      osc.frequency.exponentialRampToValueAtTime(70, t + 1.1);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(320, t);
      filter.frequency.linearRampToValueAtTime(2200, t + 0.55);
      filter.frequency.linearRampToValueAtTime(180, t + 1.1);

      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.12, t + 0.4);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 1.1);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(t);
      osc.stop(t + 1.15);
    } catch (e) {}
  }

  // Warm, cinematic scene harmonic chords for campus film introduction
  playSceneHarmonies(sceneIndex = 0) {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    try {
      const t = this.ctx.currentTime;
      
      // Chords designed for emotional university nostalgia:
      // Scene 0 (Dawn): C Major 9 (Warm, fresh, hopeful)
      // Scene 1 (LRC Library): F Major 7 (Calm, thoughtful, collaborative)
      // Scene 2 (Sports): A minor 9 (Active, passionate, energetic)
      // Scene 3 (Sabrang Fest): G Major with high shimmer (Festive, star night, celebration)
      // Scene 4 (Hostels): E minor 7 into C (Cozy, home-like, belonging)
      const chordMap = [
        [130.81, 261.63, 329.63, 392.00, 493.88, 587.33], // C Maj9
        [174.61, 261.63, 349.23, 440.00, 523.25, 659.25], // F Maj7
        [220.00, 329.63, 440.00, 523.25, 659.25, 880.00], // Am9
        [196.00, 293.66, 392.00, 493.88, 587.33, 783.99, 987.77], // G Maj Shimmer
        [164.81, 246.94, 329.63, 392.00, 493.88, 659.25]  // Em7
      ];

      const frequencies = chordMap[sceneIndex % chordMap.length] || chordMap[0];

      // Subtle warm sub-bass pad
      const bassOsc = this.ctx.createOscillator();
      const bassGain = this.ctx.createGain();
      bassOsc.type = 'sine';
      bassOsc.frequency.setValueAtTime(frequencies[0], t);
      bassGain.gain.setValueAtTime(0.0001, t);
      bassGain.gain.linearRampToValueAtTime(0.09, t + 0.3);
      bassGain.gain.exponentialRampToValueAtTime(0.0001, t + 3.2);

      bassOsc.connect(bassGain);
      bassGain.connect(this.ctx.destination);
      bassOsc.start(t);
      bassOsc.stop(t + 3.3);

      // Warm acoustic harmonics
      frequencies.slice(1).forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        const noteStart = t + 0.04 * idx;

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, noteStart);

        gain.gain.setValueAtTime(0.0001, noteStart);
        gain.gain.linearRampToValueAtTime(0.045, noteStart + 0.15);
        gain.gain.exponentialRampToValueAtTime(0.0001, noteStart + 2.8);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(noteStart);
        osc.stop(noteStart + 2.85);
      });
    } catch (e) {}
  }

  // Futuristic message pop / blip
  playMessageReceived() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;
    try {
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, t); // A5
      osc.frequency.exponentialRampToValueAtTime(1318.51, t + 0.08); // E6

      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.08, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.25);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(t);
      osc.stop(t + 0.26);
    } catch (e) {}
  }

  // Message sent sound
  playMessageSent() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;
    try {
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, t); // D5
      osc.frequency.exponentialRampToValueAtTime(880, t + 0.09); // A5

      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.07, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.2);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(t);
      osc.stop(t + 0.22);
    } catch (e) {}
  }

  // Immediately cut off any lingering background chords, swells or oscillator tails
  stopAllAudio() {
    try {
      if (this.ctx && this.ctx.state === 'running') {
        this.ctx.suspend().then(() => {
          if (this.ctx && this.enabled) {
            this.ctx.resume();
          }
        });
      }
    } catch (e) {}
  }

  // Subtle tap / click
  playClick() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;
    try {
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(1400, t);
      osc.frequency.exponentialRampToValueAtTime(350, t + 0.035);

      gain.gain.setValueAtTime(0.06, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.035);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(t);
      osc.stop(t + 0.04);
    } catch (e) {}
  }

  // Soft, refined UI Tap sound for clicks, buttons, cursor taps (organic, smooth, not harsh)
  playTap() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;
    try {
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      // Gentle organic membrane tap: starts at 750 Hz, drops smoothly to 260 Hz
      osc.type = 'sine';
      osc.frequency.setValueAtTime(750, t);
      osc.frequency.exponentialRampToValueAtTime(260, t + 0.032);

      gain.gain.setValueAtTime(0.06, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.032);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(t);
      osc.stop(t + 0.035);
    } catch (e) {}
  }

  // Instantaneous Entering Sound on Enter keypress (0ms delay, punchy & clean)
  playEnterSound() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;
    try {
      const t = this.ctx.currentTime;

      // 1. Instant punchy attack
      const popOsc = this.ctx.createOscillator();
      const popGain = this.ctx.createGain();
      popOsc.type = 'triangle';
      popOsc.frequency.setValueAtTime(950, t);
      popOsc.frequency.exponentialRampToValueAtTime(280, t + 0.03);

      popGain.gain.setValueAtTime(0.08, t);
      popGain.gain.exponentialRampToValueAtTime(0.001, t + 0.03);

      popOsc.connect(popGain);
      popGain.connect(this.ctx.destination);
      popOsc.start(t);
      popOsc.stop(t + 0.032);

      // 2. High-speed smooth entering tone
      const toneOsc = this.ctx.createOscillator();
      const toneGain = this.ctx.createGain();
      toneOsc.type = 'sine';
      toneOsc.frequency.setValueAtTime(523.25, t); // C5
      toneOsc.frequency.exponentialRampToValueAtTime(1046.50, t + 0.07); // C6 glide

      toneGain.gain.setValueAtTime(0.001, t);
      toneGain.gain.linearRampToValueAtTime(0.09, t + 0.015);
      toneGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);

      toneOsc.connect(toneGain);
      toneGain.connect(this.ctx.destination);
      toneOsc.start(t);
      toneOsc.stop(t + 0.13);
    } catch (e) {}
  }

  // Tactile Mechanical Keyboard Click
  playKeyClick() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;
    try {
      const t = this.ctx.currentTime;
      
      // 1. Crisp high transient click
      const clickOsc = this.ctx.createOscillator();
      const clickGain = this.ctx.createGain();
      clickOsc.type = 'triangle';
      const pitch = 2200 + Math.random() * 400;
      clickOsc.frequency.setValueAtTime(pitch, t);
      clickOsc.frequency.exponentialRampToValueAtTime(500, t + 0.018);

      clickGain.gain.setValueAtTime(0.07, t);
      clickGain.gain.exponentialRampToValueAtTime(0.001, t + 0.018);

      clickOsc.connect(clickGain);
      clickGain.connect(this.ctx.destination);
      clickOsc.start(t);
      clickOsc.stop(t + 0.02);

      // 2. Body switch bottom-out tap
      const tapOsc = this.ctx.createOscillator();
      const tapGain = this.ctx.createGain();
      tapOsc.type = 'sine';
      tapOsc.frequency.setValueAtTime(420 + Math.random() * 50, t + 0.005);
      tapOsc.frequency.exponentialRampToValueAtTime(120, t + 0.035);

      tapGain.gain.setValueAtTime(0.04, t + 0.005);
      tapGain.gain.exponentialRampToValueAtTime(0.001, t + 0.035);

      tapOsc.connect(tapGain);
      tapGain.connect(this.ctx.destination);
      tapOsc.start(t + 0.005);
      tapOsc.stop(t + 0.038);
    } catch (e) {}
  }
}

window.soundEngine = new AudioSynthesizer();

// Autoplay unlock helper: automatically unlocks audio context on first user interaction
const unlockAudioEngine = () => {
  if (window.soundEngine) {
    window.soundEngine.init();
  }
  ['pointerdown', 'keydown', 'touchstart', 'click'].forEach(evt => {
    window.removeEventListener(evt, unlockAudioEngine);
  });
};

['pointerdown', 'keydown', 'touchstart', 'click'].forEach(evt => {
  window.addEventListener(evt, unlockAudioEngine, { passive: true });
});
