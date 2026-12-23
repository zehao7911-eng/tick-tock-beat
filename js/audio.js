// 1960s 007 Spy-Jazz Big Band & Mechanical Bomb Foley Engine (100% Vintage Acoustic/Brass, Zero Cyber!)

function midiToFreq(m) {
  return 440 * Math.pow(2, (m - 69) / 12);
}

// 3 Escalating 1960s Spy Defusal Missions (~42s each):
// Actions:
//  - type: 'switch' (TAP -> Flip Bakelite Toggle Switch idx 0..3)
//  - type: 'wire'   (SWIPE -> Snip Braided Copper Wire idx 0..3 with Forged Steel Cutters!)
//  - type: 'steam'  (HOLD -> Press Brass Steam Valve for dur beats, sweeping pressure gauge needle!)
//  - type: 'master' (FINAL SWIPE at 00:01 -> Snip the Master Gold-Crimson Core Detonator Wire!)
export const SPY_MISSIONS = [
  {
    id: 'paris',
    name: 'PARIS BRIEFCASE',
    shortName: 'PARIS',
    subtitle: 'Spy Swing · 108 BPM',
    bpm: 108,
    rootMidi: 52, // E minor (classic 007 James Bond key!)
    totalBeats: 76,
    layer2Beat: 26, // Outer Brass Hatch swings open!
    layer3Beat: 52, // Inner Blast Shields open exposing Glowing Vacuum-Tube Core!
    events: [
      // LAYER 1: OUTER CIRCUIT BOARD
      { beat: 6, type: 'switch', target: 0, label: 'TAP · FLIP SWITCH' },
      { beat: 10, type: 'wire', target: 0, label: 'SWIPE · CUT WIRE' },
      { beat: 14, type: 'steam', dur: 2, label: 'HOLD · VENT STEAM' },
      { beat: 19, type: 'switch', target: 1 },
      { beat: 21, type: 'switch', target: 2 },
      { beat: 24, type: 'wire', target: 1 },
      // LAYER 2: CLOCKWORK PRESSURE CORE (Hatch Unlatches at Beat 26!)
      { beat: 29, type: 'switch', target: 3 },
      { beat: 31, type: 'wire', target: 2 },
      { beat: 34, type: 'steam', dur: 2.5 },
      { beat: 39, type: 'switch', target: 0 },
      { beat: 41, type: 'switch', target: 1 },
      { beat: 43, type: 'wire', target: 3 },
      { beat: 46, type: 'steam', dur: 2 },
      { beat: 50, type: 'switch', target: 2 },
      // LAYER 3: MASTER VACUUM-TUBE CORE & 00:01 FINAL CUT! (Blast Shields open at Beat 52!)
      { beat: 55, type: 'switch', target: 3, label: 'TAP · CORE PIN I' },
      { beat: 57, type: 'switch', target: 0, label: 'TAP · CORE PIN II' },
      { beat: 59, type: 'switch', target: 1, label: 'TAP · CORE PIN III' },
      { beat: 62, type: 'steam', dur: 2.5, label: 'HOLD · COOL CORE!' },
      { beat: 67, type: 'switch', target: 2 },
      { beat: 69, type: 'switch', target: 3 },
      { beat: 72, type: 'master', label: 'SWIPE · CUT MASTER WIRE!' },
    ],
  },
  {
    id: 'vienna',
    name: 'VIENNA EXPRESS',
    shortName: 'VIENNA',
    subtitle: 'Big Band · 118 BPM',
    bpm: 118,
    rootMidi: 50, // D minor
    totalBeats: 84,
    layer2Beat: 28,
    layer3Beat: 56,
    events: [
      { beat: 6, type: 'switch', target: 0, label: 'TAP · FLIP SWITCH' },
      { beat: 9, type: 'wire', target: 0, label: 'SWIPE · CUT WIRE' },
      { beat: 12, type: 'steam', dur: 2, label: 'HOLD · VENT STEAM' },
      { beat: 17, type: 'switch', target: 1 },
      { beat: 19, type: 'switch', target: 2 },
      { beat: 21, type: 'wire', target: 1 },
      { beat: 24, type: 'switch', target: 3 },
      { beat: 26, type: 'switch', target: 0 },
      // LAYER 2
      { beat: 31, type: 'wire', target: 2 },
      { beat: 34, type: 'steam', dur: 2.5 },
      { beat: 39, type: 'switch', target: 1 },
      { beat: 40.5, type: 'switch', target: 2 },
      { beat: 43, type: 'wire', target: 3 },
      { beat: 46, type: 'switch', target: 3 },
      { beat: 48, type: 'steam', dur: 2 },
      { beat: 52, type: 'switch', target: 0 },
      { beat: 54, type: 'switch', target: 1 },
      // LAYER 3
      { beat: 59, type: 'switch', target: 2, label: 'TAP · CORE PIN I' },
      { beat: 61, type: 'switch', target: 3, label: 'TAP · CORE PIN II' },
      { beat: 63, type: 'switch', target: 0, label: 'TAP · CORE PIN III' },
      { beat: 66, type: 'steam', dur: 2.5, label: 'HOLD · COOL CORE!' },
      { beat: 71, type: 'switch', target: 1 },
      { beat: 73, type: 'switch', target: 2 },
      { beat: 75, type: 'switch', target: 3 },
      { beat: 79, type: 'master', label: 'SWIPE · CUT MASTER WIRE!' },
    ],
  },
  {
    id: 'monte',
    name: 'MONTE CARLO',
    shortName: 'MONTE',
    subtitle: '007 Chase · 128 BPM',
    bpm: 128,
    rootMidi: 55, // G minor
    totalBeats: 92,
    layer2Beat: 30,
    layer3Beat: 62,
    events: [
      { beat: 6, type: 'switch', target: 0, label: 'TAP · FLIP SWITCH' },
      { beat: 8.5, type: 'wire', target: 0, label: 'SWIPE · CUT WIRE' },
      { beat: 11, type: 'steam', dur: 2, label: 'HOLD · VENT STEAM' },
      { beat: 16, type: 'switch', target: 1 },
      { beat: 17.5, type: 'switch', target: 2 },
      { beat: 19.5, type: 'wire', target: 1 },
      { beat: 22, type: 'switch', target: 3 },
      { beat: 24, type: 'switch', target: 0 },
      { beat: 26, type: 'steam', dur: 2 },
      // LAYER 2
      { beat: 33, type: 'switch', target: 1 },
      { beat: 35, type: 'wire', target: 2 },
      { beat: 37.5, type: 'switch', target: 2 },
      { beat: 39, type: 'switch', target: 3 },
      { beat: 41, type: 'steam', dur: 2.5 },
      { beat: 46, type: 'wire', target: 3 },
      { beat: 48.5, type: 'switch', target: 0 },
      { beat: 50, type: 'switch', target: 1 },
      { beat: 52, type: 'switch', target: 2 },
      { beat: 55, type: 'steam', dur: 2 },
      { beat: 59, type: 'switch', target: 3 },
      // LAYER 3
      { beat: 65, type: 'switch', target: 0, label: 'TAP · CORE PIN I' },
      { beat: 66.5, type: 'switch', target: 1, label: 'TAP · CORE PIN II' },
      { beat: 68, type: 'switch', target: 2, label: 'TAP · CORE PIN III' },
      { beat: 71, type: 'steam', dur: 2.5, label: 'HOLD · COOL CORE!' },
      { beat: 76, type: 'switch', target: 3 },
      { beat: 77.5, type: 'switch', target: 0 },
      { beat: 79.5, type: 'switch', target: 1 },
      { beat: 81.5, type: 'switch', target: 2 },
      { beat: 86, type: 'master', label: 'SWIPE · CUT MASTER WIRE!' },
    ],
  },
];

// Iconic 1960s 007 Spy Chromatic Line-Cliché Riff (Em -> Em(#5) -> Em6 -> Em(#5)!)
const SPY_VAMP = [0, 7, 8, 7, 9, 7, 8, 7];
const SPY_GUITAR_RIFF = [0, 2, 2, 2, 3, 0, 0, 0, 0, 2, 2, 2, 3, 2, 0, -1];

export class TickTockAudio {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.musicBus = null;
    this.sfxBus = null;
    this.noiseBuf = null;
    this.muted = false;

    this.missionIndex = 0;
    this.mission = SPY_MISSIONS[0];
    this.playing = false;
    this.startTime = 0;
    this.nextStepIndex = 0;
    this.comboHeat = 0;
    this.steamNode = null;
    this.steamGain = null;
  }

  ensureContext() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AC();

      this.master = this.ctx.createGain();
      this.master.gain.value = this.muted ? 0 : 0.9;

      const comp = this.ctx.createDynamicsCompressor();
      comp.threshold.value = -13;
      comp.knee.value = 16;
      comp.ratio.value = 4;
      comp.attack.value = 0.004;
      comp.release.value = 0.14;

      this.musicBus = this.ctx.createGain();
      this.musicBus.gain.value = 0.72;
      this.sfxBus = this.ctx.createGain();
      this.sfxBus.gain.value = 0.95;

      this.musicBus.connect(comp);
      this.sfxBus.connect(comp);
      comp.connect(this.master);
      this.master.connect(this.ctx.destination);

      const len = Math.floor(this.ctx.sampleRate * 1.4);
      this.noiseBuf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const data = this.noiseBuf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  setMuted(m) {
    this.muted = !!m;
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(this.muted ? 0 : 0.9, this.ctx.currentTime, 0.02);
    }
  }

  toggleMute() {
    this.setMuted(!this.muted);
    return this.muted;
  }

  selectMission(idx) {
    this.missionIndex = ((idx % SPY_MISSIONS.length) + SPY_MISSIONS.length) % SPY_MISSIONS.length;
    this.mission = SPY_MISSIONS[this.missionIndex];
  }

  startMission(idx = this.missionIndex) {
    this.ensureContext();
    this.selectMission(idx);
    this.playing = true;
    this.startTime = this.ctx.currentTime + 0.06;
    this.nextStepIndex = 0;
    this.comboHeat = 0;
    this.stopSteamLoop();
  }

  stopMission() {
    this.playing = false;
    this.stopSteamLoop();
  }

  getBeat() {
    if (!this.playing || !this.ctx) return 0;
    const elapsed = Math.max(0, this.ctx.currentTime - this.startTime);
    return elapsed * (this.mission.bpm / 60);
  }

  getRemainingSeconds() {
    if (!this.playing || !this.ctx) return Math.ceil((this.mission.totalBeats * 60) / this.mission.bpm);
    const totalSec = (this.mission.totalBeats * 60) / this.mission.bpm;
    const elapsed = Math.max(0, this.ctx.currentTime - this.startTime);
    return Math.max(0, totalSec - elapsed);
  }

  update(comboHeat = 0) {
    if (!this.playing || !this.ctx) return;
    this.comboHeat = comboHeat;

    const spb = 60 / this.mission.bpm;
    const lookahead = 0.14;
    const now = this.ctx.currentTime;

    while (true) {
      const beatWhole = Math.floor(this.nextStepIndex / 2);
      const isOffbeat = this.nextStepIndex % 2 === 1;
      const swing = isOffbeat ? 0.56 : 0.0;
      const stepBeat = beatWhole + swing;
      if (stepBeat > this.mission.totalBeats + 1) break;

      const stepTime = this.startTime + stepBeat * spb;
      if (stepTime > now + lookahead) break;

      if (stepTime >= now - 0.03) {
        this._scheduleSpyStep(beatWhole, isOffbeat, stepTime, spb);
      }
      this.nextStepIndex++;
    }
  }

  _scheduleSpyStep(beat, isOffbeat, time, spb) {
    const m = this.mission;
    const barBeat = beat % 4;
    const root = m.rootMidi;
    const inLayer2 = beat >= m.layer2Beat && beat < m.layer3Beat;
    const inLayer3 = beat >= m.layer3Beat;
    const isFinalCountdown = beat >= m.totalBeats - 12;

    // 1. Signature Mechanical Clockwork Tick-Tock Pulse (ALWAYS audible & musical!)
    if (!isOffbeat) {
      this._playClockTick(time, barBeat % 2 === 0 ? 1850 : 1420, isFinalCountdown ? 0.17 : 0.11);
    }

    // 2. Classic 1960s Spy Chromatic Upright Bass + Electric Bass Vamp!
    if (!isOffbeat) {
      const vampSemi = SPY_VAMP[beat % SPY_VAMP.length];
      this._playSpyBass(time, midiToFreq(root - 12 + (barBeat === 0 ? 0 : vampSemi - 7)), spb * 0.85, inLayer3 ? 0.34 : 0.28);
    } else if (inLayer2 || inLayer3) {
      if (barBeat === 1 || barBeat === 3) {
        this._playSpyBass(time, midiToFreq(root - 12), spb * 0.35, 0.15);
      }
    }

    // 3. Acoustic Spy Jazz Drums (Crisp Brushed Snare, Tight Kick & Ride Cymbal!)
    if (!isOffbeat) {
      if (barBeat === 0 || (inLayer3 && barBeat === 2)) this._playKick(time, inLayer3 ? 0.34 : 0.25);
      if (barBeat === 1 || barBeat === 3) this._playSnare(time, inLayer3 ? 0.25 : 0.17);
      this._playRide(time, barBeat === 1 || barBeat === 3 ? 0.12 : 0.075);
    } else if (barBeat === 1 || barBeat === 3 || inLayer3) {
      this._playRide(time, 0.07);
    }

    // 4. Twangy Vintage 007 Spy Guitar Motif (clean metallic spring-reverb pluck!)
    if (beat >= 4) {
      const gIdx = (beat * 2 + (isOffbeat ? 1 : 0)) % SPY_GUITAR_RIFF.length;
      const gSemi = SPY_GUITAR_RIFF[gIdx];
      if (!isOffbeat || (inLayer2 && barBeat === 2) || inLayer3) {
        this._playSpyGuitar(time, midiToFreq(root + gSemi), spb * 0.65, 0.13 + this.comboHeat * 0.04);
      }
    }

    // 5. Dramatic Big Band Muted Brass Stabs (Bond-style minor-major9 hits!)
    if (!isOffbeat && barBeat === 0) {
      const brassChord = inLayer3 ? [0, 3, 7, 11, 14] : [0, 3, 7, 10];
      const vol = inLayer3 ? 0.13 : 0.085;
      brassChord.forEach((semi) => {
        this._playBrassStab(time, midiToFreq(root + 12 + semi), spb * (inLayer3 ? 0.65 : 0.95), vol / brassChord.length);
      });
    }
    if (inLayer3 && !isOffbeat && barBeat === 2) {
      this._playBrassStab(time, midiToFreq(root + 19), spb * 0.45, 0.12);
    }
  }

  _playClockTick(time, freq, vol) {
    const ctx = this.ctx;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, time);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.55, time + 0.022);
    g.gain.setValueAtTime(0.0001, time);
    g.gain.linearRampToValueAtTime(vol, time + 0.002);
    g.gain.exponentialRampToValueAtTime(0.0008, time + 0.032);
    osc.connect(g);
    g.connect(this.musicBus);
    osc.start(time);
    osc.stop(time + 0.04);
  }

  _playSpyBass(time, freq, dur, vol) {
    const ctx = this.ctx;
    const osc = ctx.createOscillator();
    const sub = ctx.createOscillator();
    const flt = ctx.createBiquadFilter();
    const g = ctx.createGain();

    osc.type = 'triangle';
    sub.type = 'sine';
    osc.frequency.setValueAtTime(freq * 1.03, time);
    osc.frequency.exponentialRampToValueAtTime(freq, time + 0.028);
    sub.frequency.setValueAtTime(freq * 0.5, time);

    flt.type = 'lowpass';
    flt.frequency.setValueAtTime(720, time);
    flt.frequency.exponentialRampToValueAtTime(220, time + dur * 0.72);
    flt.Q.value = 1.6;

    g.gain.setValueAtTime(0.0001, time);
    g.gain.linearRampToValueAtTime(vol, time + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0008, time + dur);

    osc.connect(flt);
    sub.connect(flt);
    flt.connect(g);
    g.connect(this.musicBus);
    osc.start(time);
    sub.start(time);
    osc.stop(time + dur + 0.03);
    sub.stop(time + dur + 0.03);
  }

  _playSpyGuitar(time, freq, dur, vol) {
    const ctx = this.ctx;
    const osc = ctx.createOscillator();
    const flt = ctx.createBiquadFilter();
    const g = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(freq, time);
    flt.type = 'bandpass';
    flt.frequency.setValueAtTime(1450, time);
    flt.frequency.exponentialRampToValueAtTime(620, time + dur);
    flt.Q.value = 2.6;
    g.gain.setValueAtTime(0.0001, time);
    g.gain.linearRampToValueAtTime(vol, time + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0008, time + dur);
    osc.connect(flt);
    flt.connect(g);
    g.connect(this.musicBus);
    osc.start(time);
    osc.stop(time + dur + 0.03);
  }

  _playKick(time, vol) {
    const ctx = this.ctx;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(122, time);
    osc.frequency.exponentialRampToValueAtTime(44, time + 0.085);
    g.gain.setValueAtTime(0.0001, time);
    g.gain.linearRampToValueAtTime(vol, time + 0.005);
    g.gain.exponentialRampToValueAtTime(0.0008, time + 0.16);
    osc.connect(g);
    g.connect(this.musicBus);
    osc.start(time);
    osc.stop(time + 0.18);
  }

  _playSnare(time, vol) {
    const ctx = this.ctx;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 2500;
    bp.Q.value = 1.2;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, time);
    g.gain.linearRampToValueAtTime(vol, time + 0.006);
    g.gain.exponentialRampToValueAtTime(0.001, time + 0.11);
    src.connect(bp);
    bp.connect(g);
    g.connect(this.musicBus);
    src.start(time);
    src.stop(time + 0.13);
  }

  _playRide(time, vol) {
    const ctx = this.ctx;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 6600;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, time);
    g.gain.linearRampToValueAtTime(vol, time + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0008, time + 0.085);
    src.connect(hp);
    hp.connect(g);
    g.connect(this.musicBus);
    src.start(time);
    src.stop(time + 0.1);
  }

  _playBrassStab(time, freq, dur, vol, bus = null) {
    const ctx = this.ctx;
    const osc = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const flt = ctx.createBiquadFilter();
    const g = ctx.createGain();
    osc.type = 'sawtooth';
    osc2.type = 'triangle';
    osc.frequency.setValueAtTime(freq * 0.985, time);
    osc.frequency.exponentialRampToValueAtTime(freq, time + 0.022);
    osc2.frequency.setValueAtTime(freq * 1.004, time);
    flt.type = 'lowpass';
    flt.frequency.setValueAtTime(520, time);
    flt.frequency.exponentialRampToValueAtTime(2200, time + 0.04);
    flt.frequency.exponentialRampToValueAtTime(700, time + dur);
    flt.Q.value = 2.4;
    g.gain.setValueAtTime(0.0001, time);
    g.gain.linearRampToValueAtTime(vol, time + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0008, time + dur);
    osc.connect(flt);
    osc2.connect(flt);
    flt.connect(g);
    g.connect(bus || this.musicBus);
    osc.start(time);
    osc2.start(time);
    osc.stop(time + dur + 0.04);
    osc2.stop(time + dur + 0.04);
  }

  // ---- TACTILE SPY HARDWARE FOLEY ----

  playSuitcaseLatch() {
    this.ensureContext();
    const t = this.ctx.currentTime;
    [0, 0.085].forEach((off, i) => {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(i === 0 ? 740 : 980, t + off);
      osc.frequency.exponentialRampToValueAtTime(220, t + off + 0.055);
      g.gain.setValueAtTime(0.24, t + off);
      g.gain.exponentialRampToValueAtTime(0.001, t + off + 0.065);
      osc.connect(g);
      g.connect(this.sfxBus);
      osc.start(t + off);
      osc.stop(t + off + 0.075);
    });
  }

  // Heavy Bakelite Toggle Switch CLACK + Brass Harmonic Chime!
  playSwitchFlip(perfect = true, idx = 0) {
    this.ensureContext();
    const t = this.ctx.currentTime;
    const clack = this.ctx.createOscillator();
    const cg = this.ctx.createGain();
    clack.type = 'square';
    clack.frequency.setValueAtTime(620 + idx * 60, t);
    clack.frequency.exponentialRampToValueAtTime(160, t + 0.04);
    cg.gain.setValueAtTime(0.18, t);
    cg.gain.exponentialRampToValueAtTime(0.001, t + 0.048);
    clack.connect(cg);
    cg.connect(this.sfxBus);
    clack.start(t);
    clack.stop(t + 0.055);

    const root = this.mission.rootMidi + 12 + idx * 2;
    [0, 7].forEach((semi, i) => {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(midiToFreq(root + semi), t + i * 0.02);
      g.gain.setValueAtTime(0.0001, t + i * 0.02);
      g.gain.linearRampToValueAtTime(perfect ? 0.2 : 0.13, t + i * 0.02 + 0.008);
      g.gain.exponentialRampToValueAtTime(0.001, t + i * 0.02 + 0.24);
      osc.connect(g);
      g.connect(this.sfxBus);
      osc.start(t + i * 0.02);
      osc.stop(t + i * 0.02 + 0.26);
    });
  }

  // Forged Steel Wire-Cutter SNIP + Electric Copper Spark!
  playWireSnip(perfect = true, isMaster = false) {
    this.ensureContext();
    const t = this.ctx.currentTime;
    // Metallic shear SNIP
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    const hp = this.ctx.createBiquadFilter();
    hp.type = 'bandpass';
    hp.frequency.setValueAtTime(4200, t);
    hp.Q.value = 2.4;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.32, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.085);
    src.connect(hp);
    hp.connect(g);
    g.connect(this.sfxBus);
    src.start(t);
    src.stop(t + 0.1);

    // Musical brass/spark confirm chord
    const root = this.mission.rootMidi + 12;
    const notes = isMaster ? [0, 4, 7, 11, 14, 19] : (perfect ? [0, 7, 12] : [0, 7]);
    notes.forEach((semi, i) => {
      const osc = this.ctx.createOscillator();
      const og = this.ctx.createGain();
      osc.type = isMaster ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(midiToFreq(root + semi), t + 0.015 + i * 0.026);
      og.gain.setValueAtTime(0.0001, t + 0.015 + i * 0.026);
      og.gain.linearRampToValueAtTime(isMaster ? 0.2 : 0.17, t + 0.025 + i * 0.026);
      og.gain.exponentialRampToValueAtTime(0.001, t + (isMaster ? 0.65 : 0.28) + i * 0.026);
      osc.connect(og);
      og.connect(this.sfxBus);
      osc.start(t + 0.015 + i * 0.026);
      osc.stop(t + (isMaster ? 0.7 : 0.32) + i * 0.026);
    });
  }

  startSteamLoop() {
    this.ensureContext();
    this.stopSteamLoop();
    const t = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    src.loop = true;
    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(2200, t);
    bp.frequency.exponentialRampToValueAtTime(950, t + 1.2);
    bp.Q.value = 1.4;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.18, t + 0.06);
    src.connect(bp);
    bp.connect(g);
    g.connect(this.sfxBus);
    src.start(t);
    this.steamNode = src;
    this.steamGain = g;
  }

  stopSteamLoop() {
    if (this.steamNode && this.ctx) {
      const t = this.ctx.currentTime;
      try {
        this.steamGain.gain.setTargetAtTime(0.0001, t, 0.03);
        this.steamNode.stop(t + 0.08);
      } catch {}
    }
    this.steamNode = null;
    this.steamGain = null;
  }

  playSteamComplete(perfect = true) {
    this.stopSteamLoop();
    this.ensureContext();
    const t = this.ctx.currentTime;
    const root = this.mission.rootMidi + 24;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(midiToFreq(root), t);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(perfect ? 0.24 : 0.16, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.36);
    osc.connect(g);
    g.connect(this.sfxBus);
    osc.start(t);
    osc.stop(t + 0.38);
  }

  // Heavy Hydraulic Brass Armor Hatch Opening CLUNK-WHOOSH!
  playArmorHatchOpen() {
    this.ensureContext();
    const t = this.ctx.currentTime;
    const thud = this.ctx.createOscillator();
    const tg = this.ctx.createGain();
    thud.type = 'sine';
    thud.frequency.setValueAtTime(145, t);
    thud.frequency.exponentialRampToValueAtTime(48, t + 0.18);
    tg.gain.setValueAtTime(0.32, t);
    tg.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
    thud.connect(tg);
    tg.connect(this.sfxBus);
    thud.start(t);
    thud.stop(t + 0.24);

    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(1800, t + 0.05);
    bp.frequency.exponentialRampToValueAtTime(650, t + 0.42);
    const ng = this.ctx.createGain();
    ng.gain.setValueAtTime(0.0001, t + 0.05);
    ng.gain.linearRampToValueAtTime(0.18, t + 0.09);
    ng.gain.exponentialRampToValueAtTime(0.001, t + 0.45);
    src.connect(bp);
    bp.connect(ng);
    ng.connect(this.sfxBus);
    src.start(t + 0.05);
    src.stop(t + 0.48);
  }

  playMissBuzz() {
    this.stopSteamLoop();
    this.ensureContext();
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const flt = ctxFilter(this.ctx, 'lowpass', 620);
    const g = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(175, t);
    osc.frequency.exponentialRampToValueAtTime(112, t + 0.24);
    g.gain.setValueAtTime(0.22, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.26);
    osc.connect(flt);
    flt.connect(g);
    g.connect(this.sfxBus);
    osc.start(t);
    osc.stop(t + 0.28);
  }

  playEndingFanfare(exploded = false) {
    this.ensureContext();
    const t = this.ctx.currentTime;
    const root = this.mission.rootMidi + 12;
    if (exploded) {
      // Cartoon BOOM + Spring BOING + Muted Trombone "WAH-WAAAH!"
      const boom = this.ctx.createOscillator();
      const bg = this.ctx.createGain();
      boom.type = 'sine';
      boom.frequency.setValueAtTime(125, t);
      boom.frequency.exponentialRampToValueAtTime(28, t + 0.48);
      bg.gain.setValueAtTime(0.45, t);
      bg.gain.exponentialRampToValueAtTime(0.001, t + 0.55);
      boom.connect(bg);
      bg.connect(this.sfxBus);
      boom.start(t);
      boom.stop(t + 0.58);

      const boing = this.ctx.createOscillator();
      const sg = this.ctx.createGain();
      boing.type = 'triangle';
      boing.frequency.setValueAtTime(220, t + 0.32);
      boing.frequency.exponentialRampToValueAtTime(480, t + 0.48);
      boing.frequency.exponentialRampToValueAtTime(260, t + 0.65);
      boing.frequency.exponentialRampToValueAtTime(410, t + 0.8);
      sg.gain.setValueAtTime(0.22, t + 0.32);
      sg.gain.exponentialRampToValueAtTime(0.001, t + 0.85);
      boing.connect(sg);
      sg.connect(this.sfxBus);
      boing.start(t + 0.32);
      boing.stop(t + 0.88);
    } else {
      // Iconic 007 Spy-Jazz Victory Minor-Major9 Brass Fanfare!
      [0, 3, 7, 11, 14].forEach((semi, i) => {
        this._playBrassStab(t + i * 0.065, midiToFreq(root + semi), 0.92, 0.16, this.sfxBus);
      });
      this._playRide(t + 0.32, 0.24);
    }
  }
}

function ctxFilter(ctx, type, freq) {
  const f = ctx.createBiquadFilter();
  f.type = type;
  f.frequency.value = freq;
  return f;
}
