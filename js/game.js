import * as THREE from '../vendor/three.module.min.js';
import { createSpyTextures } from './textures.js';
import { TickTockAudio, SPY_MISSIONS } from './audio.js';
import { SpyPostFX } from './postfx.js';
import { SpySuitcaseScene } from './suitcase.js';

const IS_MOBILE = /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || window.innerWidth <= 500;
const MAX_DPR = IS_MOBILE ? 1.35 : 1.75;

const PERFECT_WINDOW = 0.22;
const GOOD_WINDOW = 0.48;

const stageEl = document.getElementById('portrait-stage');
const canvas = document.getElementById('game-canvas');
const fxCanvas = document.getElementById('fx-canvas');
const fxCtx = fxCanvas.getContext('2d');

const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: !IS_MOBILE,
  powerPreference: 'high-performance',
  alpha: false,
});
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.shadowMap.autoUpdate = false;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const camera = new THREE.PerspectiveCamera(46, 9 / 16, 0.15, 40);

const textures = createSpyTextures(renderer);
const suitcase = new SpySuitcaseScene(textures);
const audio = new TickTockAudio();
const postfx = new SpyPostFX(renderer, 390, 844);

// Declare adaptive performance state BEFORE handleResize()!
let adaptiveReduced = false;
let frameCounter = 0;
let fpsSamples = [];
let currentFps = 60;
let stageW = 390;
let stageH = 844;

function handleResize() {
  const rect = stageEl.getBoundingClientRect();
  stageW = Math.max(240, Math.round(rect.width));
  stageH = Math.max(360, Math.round(rect.height));
  const dpr = Math.min(window.devicePixelRatio || 1, adaptiveReduced ? 1.0 : MAX_DPR);

  renderer.setPixelRatio(dpr);
  renderer.setSize(stageW, stageH, false);
  fxCanvas.width = stageW;
  fxCanvas.height = stageH;

  camera.aspect = stageW / stageH;
  camera.fov = stageW / stageH < 0.56 ? 48 : 44;
  camera.updateProjectionMatrix();
  postfx.resize(Math.max(2, Math.floor(stageW * dpr)), Math.max(2, Math.floor(stageH * dpr)));
}
window.addEventListener('resize', handleResize);
handleResize();

// ---- UI ELEMENTS ----
const hudScore = document.getElementById('hud-score');
const hudStreak = document.getElementById('hud-streak');
const streakCount = document.getElementById('streak-count');
const streakMult = document.getElementById('streak-mult');
const hudLayerTag = document.getElementById('hud-layer-tag');
const hudProgressFill = document.getElementById('hud-progress-fill');
const btnSound = document.getElementById('btn-sound');
const iconSoundOn = document.getElementById('icon-sound-on');
const iconSoundOff = document.getElementById('icon-sound-off');

const cueBanner = document.getElementById('cue-banner');
const cueIcon = document.getElementById('cue-icon');
const cueTitle = document.getElementById('cue-title');
const cueSub = document.getElementById('cue-sub');
const beatGaugeFill = document.getElementById('beat-gauge-fill');
const judgePop = document.getElementById('judge-pop');

const layerToast = document.getElementById('layer-toast');
const layerToastEyebrow = document.getElementById('layer-toast-eyebrow');
const layerToastName = document.getElementById('layer-toast-name');

const thumbBar = document.getElementById('thumb-bar');
const padSwitch = document.getElementById('pad-switch');
const padWire = document.getElementById('pad-wire');
const padSteam = document.getElementById('pad-steam');

const missionPills = Array.from(document.querySelectorAll('.mission-pill'));
const btnStart = document.getElementById('btn-start');
const revealOverlay = document.getElementById('reveal-overlay');
const resRankBadge = document.getElementById('res-rank-badge');
const resVerdict = document.getElementById('res-verdict');
const resQuip = document.getElementById('res-quip');
const resScore = document.getElementById('res-score');
const resAcc = document.getElementById('res-acc');
const resCombo = document.getElementById('res-combo');
const btnReplay = document.getElementById('btn-replay');
const btnNextMission = document.getElementById('btn-next-mission');

// Golden Wire-Snip Swipe Trail State (2D overlay canvas)
const slashPoints = [];
function addSlashPoint(clientX, clientY) {
  const r = stageEl.getBoundingClientRect();
  slashPoints.push({ x: clientX - r.left, y: clientY - r.top, life: 0.24 });
}
function spawnDefaultSlash() {
  const y = stageH * 0.56;
  for (let i = 0; i < 8; i++) {
    slashPoints.push({ x: stageW * (0.24 + i * 0.075), y: y + (i - 3.5) * 8, life: 0.24 - i * 0.01 });
  }
}

// ---- STATE ----
let mode = 'ready';
let missionIndex = 0;
let currentMission = SPY_MISSIONS[0];
let eventsState = [];
let currentBeat = 0;
let currentLayer = 1;
let score = 0;
let combo = 0;
let maxCombo = 0;
let perfects = 0;
let goods = 0;
let misses = 0;
let finalRank = 'S';
let isExploded = false;

let dangerAmount = 0;
let tempDanger = 0;
let flashAmount = 0;
let judgeTimer = 0;
let layerToastTimer = 0;

let activeSteamEv = null;
let pointerDown = false;
let pointerStartX = 0;
let pointerStartY = 0;
let pointerConsumed = false;
let keyHoldActive = false;

suitcase.resetBriefcase(Math.floor((currentMission.totalBeats * 60) / currentMission.bpm));

function setBodyMode(newMode) {
  mode = newMode;
  document.body.classList.remove('state-ready', 'state-playing', 'state-reveal');
  document.body.classList.add(`state-${newMode}`);
  if (newMode !== 'reveal') revealOverlay.classList.add('hidden');
  thumbBar.classList.toggle('hidden', newMode !== 'playing');
  if (newMode !== 'playing') {
    cueBanner.classList.add('hidden');
    layerToast.classList.add('hidden');
  }
}

function showJudge(text, cls = '') {
  judgePop.textContent = text;
  judgePop.className = cls || '';
  judgePop.classList.remove('hidden');
  judgePop.style.opacity = '1';
  judgePop.style.transform = 'translate(-50%, -50%) scale(1.14)';
  judgeTimer = 0.62;
  requestAnimationFrame(() => {
    judgePop.style.transform = 'translate(-50%, -56%) scale(1.0)';
  });
}

function showLayerToast(eyebrow, name) {
  layerToastEyebrow.textContent = eyebrow;
  layerToastName.textContent = name;
  layerToast.classList.remove('hidden');
  layerToast.style.opacity = '1';
  layerToastTimer = 1.45;
}

function updateHud() {
  hudScore.textContent = score.toLocaleString();
  const mult = combo >= 12 ? 4 : combo >= 6 ? 3 : combo >= 3 ? 2 : 1;
  if (combo >= 2) {
    hudStreak.classList.remove('hidden');
    streakCount.textContent = String(combo);
    streakMult.textContent = `x${mult}`;
  } else {
    hudStreak.classList.add('hidden');
  }
}

function addScore(basePoints, isPerfect) {
  combo++;
  if (combo > maxCombo) maxCombo = combo;
  if (isPerfect) perfects++;
  else goods++;
  const mult = combo >= 12 ? 4 : combo >= 6 ? 3 : combo >= 3 ? 2 : 1;
  score += basePoints * mult;
  updateHud();
}

function registerMiss(ev, reasonText = 'SHORT CIRCUIT!') {
  combo = 0;
  misses++;
  tempDanger = Math.max(tempDanger, 0.85);
  suitcase.triggerMissSpark(ev);
  audio.playMissBuzz();
  showJudge(reasonText, 'pop-miss');
  updateHud();
}

function selectMission(idx) {
  missionIndex = ((idx % SPY_MISSIONS.length) + SPY_MISSIONS.length) % SPY_MISSIONS.length;
  currentMission = SPY_MISSIONS[missionIndex];
  audio.selectMission(missionIndex);
  missionPills.forEach((p, i) => p.classList.toggle('active', i === missionIndex));
  suitcase.resetBriefcase(Math.floor((currentMission.totalBeats * 60) / currentMission.bpm));
}

function startDefusal() {
  score = 0;
  combo = 0;
  maxCombo = 0;
  perfects = 0;
  goods = 0;
  misses = 0;
  currentBeat = 0;
  currentLayer = 1;
  activeSteamEv = null;
  pointerDown = false;
  pointerConsumed = false;
  dangerAmount = 0;
  tempDanger = 0;
  flashAmount = 0;

  eventsState = currentMission.events.map((ev) => ({
    ...ev,
    resolved: false,
    startPerfect: false,
  }));

  suitcase.resetBriefcase(Math.floor((currentMission.totalBeats * 60) / currentMission.bpm));
  audio.startMission(missionIndex);
  audio.playSuitcaseLatch();
  setBodyMode('playing');
  hudLayerTag.textContent = 'LAYER I · CIRCUIT BOARD';
  hudLayerTag.classList.remove('danger');
  hudProgressFill.style.width = '0%';
  updateHud();
  showJudge('CLOCK RUNNING!', '');
}

function finishDefusal() {
  audio.stopMission();
  activeSteamEv = null;
  judgeTimer = 0;
  judgePop.classList.add('hidden');
  layerToastTimer = 0;
  layerToast.classList.add('hidden');

  const total = Math.max(1, perfects + goods + misses);
  const acc = Math.round(((perfects + goods * 0.72) / total) * 100);

  if (acc >= 88) {
    finalRank = 'S';
    isExploded = false;
    resVerdict.textContent = 'AGENT 007';
    resQuip.textContent = 'Stopped dead at 00:01. Shaken, not stirred.';
  } else if (acc >= 72) {
    finalRank = 'A';
    isExploded = false;
    resVerdict.textContent = 'ICE COLD';
    resQuip.textContent = 'Steady nerves under a 1960s brass ticking clock.';
  } else if (acc >= 50) {
    finalRank = 'B';
    isExploded = false;
    resVerdict.textContent = 'SWEATY PALMS';
    resQuip.textContent = 'Defused at 00:01 — though one copper wire is still smoking!';
  } else {
    finalRank = 'C';
    isExploded = true;
    resVerdict.textContent = 'BANG!!';
    resQuip.textContent = 'Good news: it was a gag bomb. Bad news: your eyebrows.';
    flashAmount = 1.0;
  }

  resRankBadge.textContent = finalRank;
  resRankBadge.classList.toggle('exploded', isExploded);
  resScore.textContent = score.toLocaleString();
  resAcc.textContent = `${acc}%`;
  resCombo.textContent = String(maxCombo);

  suitcase.enterEnding(isExploded, finalRank);
  audio.playEndingFanfare(isExploded);
  setBodyMode('reveal');
  revealOverlay.classList.remove('hidden');
}

function findCandidate(types) {
  let best = null;
  let bestAbs = Infinity;
  for (let i = 0; i < eventsState.length; i++) {
    const ev = eventsState[i];
    if (ev.resolved) continue;
    if (types && !types.includes(ev.type)) continue;
    const diff = ev.beat - currentBeat;
    const absDiff = Math.abs(diff);
    const earlyWin = ev.type === 'steam' ? 0.80 : GOOD_WINDOW + 0.14;
    if (diff >= -GOOD_WINDOW && diff <= earlyWin && absDiff < bestAbs) {
      bestAbs = absDiff;
      best = { ev, diff, absDiff };
    }
  }
  return best;
}

function handleTapAction() {
  if (mode !== 'playing') return;
  const cand = findCandidate(['switch', 'master']);
  if (!cand) {
    audio.playSwitchFlip(false, 0);
    return;
  }

  const perfect = cand.absDiff <= PERFECT_WINDOW;
  cand.ev.resolved = true;
  if (cand.ev.type === 'master') {
    suitcase.triggerWireCut(0, true, true);
    audio.playWireSnip(true, true);
    spawnDefaultSlash();
    addScore(1000, true);
    const estAcc = (perfects + goods * 0.72) / Math.max(1, perfects + goods + misses);
    showJudge(estAcc >= 0.5 ? 'DEFUSED AT 00:01!' : 'WIRE CUT... WAIT—', estAcc >= 0.5 ? 'pop-master' : 'pop-good');
    return;
  }

  suitcase.triggerSwitch(cand.ev.target || 0, perfect);
  audio.playSwitchFlip(perfect, cand.ev.target || 0);
  addScore(perfect ? 300 : 150, perfect);
  showJudge(perfect ? 'PRECISION!' : 'CLICK!', perfect ? '' : 'pop-good');
}

function handleSwipeAction(fromKeyboard = false) {
  if (mode !== 'playing') return;
  if (fromKeyboard) spawnDefaultSlash();
  const cand = findCandidate(['wire', 'master']);
  if (!cand) {
    audio.playWireSnip(false, false);
    return;
  }

  const perfect = cand.absDiff <= PERFECT_WINDOW;
  cand.ev.resolved = true;
  const isMaster = cand.ev.type === 'master';
  suitcase.triggerWireCut(cand.ev.target || 0, isMaster, perfect);
  audio.playWireSnip(perfect, isMaster);
  addScore(isMaster ? 1000 : (perfect ? 350 : 180), isMaster || perfect);
  if (isMaster) {
    const estAcc = (perfects + goods * 0.72) / Math.max(1, perfects + goods + misses);
    showJudge(estAcc >= 0.5 ? 'DEFUSED AT 00:01!' : 'WIRE CUT... WAIT—', estAcc >= 0.5 ? 'pop-master' : 'pop-good');
  } else {
    showJudge(perfect ? 'CLEAN SNIP!' : 'CLOSE CUT!', perfect ? '' : 'pop-good');
  }
}

function engageSteamHold(cand) {
  activeSteamEv = cand.ev;
  activeSteamEv.startPerfect = cand.absDiff <= PERFECT_WINDOW + 0.12;
  suitcase.setSteamHold(true);
  audio.startSteamLoop();
  showJudge('VENTING STEAM!', '');
}

function releaseSteamHold(early = false) {
  if (!activeSteamEv) return;
  const ev = activeSteamEv;
  const endBeat = ev.beat + (ev.dur || 2);
  activeSteamEv = null;
  suitcase.setSteamHold(false);
  ev.resolved = true;

  if (early && currentBeat < endBeat - 0.55) {
    registerMiss(ev, 'PRESSURE SPIKE!');
  } else {
    const perfect = Math.abs(currentBeat - endBeat) <= 0.45 || ev.startPerfect;
    audio.playSteamComplete(perfect);
    addScore(perfect ? 450 : 250, perfect);
    showJudge(perfect ? 'PRESSURE ZERO!' : 'STABILIZED!', perfect ? '' : 'pop-good');
  }
}

// ---- DIRECT THUMB PAD BINDINGS (Ergonomic Mobile Controls + Anywhere-Touch!) ----
padSwitch.addEventListener('pointerdown', (e) => {
  e.stopPropagation();
  handleTapAction();
});
padWire.addEventListener('pointerdown', (e) => {
  e.stopPropagation();
  handleSwipeAction(true);
});
padSteam.addEventListener('pointerdown', (e) => {
  e.stopPropagation();
  const sc = findCandidate(['steam']);
  if (sc) engageSteamHold(sc);
});
padSteam.addEventListener('pointerup', (e) => {
  e.stopPropagation();
  if (activeSteamEv) releaseSteamHold(true);
});
padSteam.addEventListener('pointercancel', () => {
  if (activeSteamEv) releaseSteamHold(true);
});

// ---- FULL-STAGE ONE-THUMB POINTER & KEYBOARD INPUT ----
function onPointerDown(e) {
  if (e.target.closest('button')) return;
  if (mode === 'ready') {
    startDefusal();
    return;
  }
  if (mode !== 'playing') return;

  pointerDown = true;
  pointerConsumed = false;
  pointerStartX = e.clientX;
  pointerStartY = e.clientY;

  const steamCand = findCandidate(['steam']);
  if (steamCand) {
    engageSteamHold(steamCand);
    pointerConsumed = true;
    return;
  }

  const tapCand = findCandidate(['switch']);
  const swipeCand = findCandidate(['wire', 'master']);
  if (tapCand && (!swipeCand || tapCand.absDiff <= swipeCand.absDiff)) {
    handleTapAction();
    pointerConsumed = true;
  }
}

function onPointerMove(e) {
  if (!pointerDown || mode !== 'playing') return;
  if (!pointerConsumed) {
    if (Math.hypot(e.clientX - pointerStartX, e.clientY - pointerStartY) >= 20) {
      pointerConsumed = true;
      addSlashPoint(pointerStartX, pointerStartY);
      addSlashPoint(e.clientX, e.clientY);
      handleSwipeAction(false);
    }
  } else if (!activeSteamEv) {
    addSlashPoint(e.clientX, e.clientY);
  }
}

function onPointerUp() {
  if (mode !== 'playing') {
    pointerDown = false;
    return;
  }
  if (activeSteamEv && !keyHoldActive) {
    releaseSteamHold(true);
  } else if (pointerDown && !pointerConsumed) {
    handleTapAction();
  }
  pointerDown = false;
  pointerConsumed = false;
}

stageEl.addEventListener('pointerdown', onPointerDown);
window.addEventListener('pointermove', onPointerMove);
window.addEventListener('pointerup', onPointerUp);
window.addEventListener('pointercancel', onPointerUp);

window.addEventListener('keydown', (e) => {
  if (e.repeat) return;
  if (mode === 'ready' && (e.code === 'Space' || e.code === 'Enter')) {
    startDefusal();
    return;
  }
  if (mode !== 'playing') return;

  if (e.code === 'ArrowDown' || e.code === 'KeyS' || e.code === 'ArrowLeft' || e.code === 'ArrowRight') {
    e.preventDefault();
    handleSwipeAction(true);
  } else if (e.code === 'ShiftLeft' || e.code === 'ShiftRight' || e.code === 'KeyF') {
    e.preventDefault();
    const sc = findCandidate(['steam']);
    if (sc) {
      keyHoldActive = true;
      engageSteamHold(sc);
    }
  } else if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') {
    e.preventDefault();
    const sc = findCandidate(['steam']);
    if (sc) {
      keyHoldActive = true;
      engageSteamHold(sc);
    } else {
      handleTapAction();
    }
  }
});

window.addEventListener('keyup', (e) => {
  if (e.code === 'Space' || e.code === 'ShiftLeft' || e.code === 'ShiftRight' || e.code === 'KeyF' || e.code === 'ArrowUp' || e.code === 'KeyW') {
    if (keyHoldActive && activeSteamEv) {
      keyHoldActive = false;
      releaseSteamHold(true);
    }
    keyHoldActive = false;
  }
});

btnSound.addEventListener('click', (e) => {
  e.stopPropagation();
  audio.ensureContext();
  const muted = audio.toggleMute();
  iconSoundOn.classList.toggle('hidden', muted);
  iconSoundOff.classList.toggle('hidden', !muted);
});

missionPills.forEach((pill) => {
  pill.addEventListener('click', (e) => {
    e.stopPropagation();
    selectMission(Number(pill.dataset.mission));
  });
});

btnStart.addEventListener('click', (e) => {
  e.stopPropagation();
  startDefusal();
});

btnReplay.addEventListener('click', (e) => {
  e.stopPropagation();
  startDefusal();
});

btnNextMission.addEventListener('click', (e) => {
  e.stopPropagation();
  selectMission(missionIndex + 1);
  startDefusal();
});

// ---- GAMEPLAY LOGIC & THUMB PAD SYNC ----
let activeNextCue = null;

function updateGameplayLogic(dt) {
  currentBeat = audio.getBeat();
  const remSec = audio.getRemainingSeconds();
  const comboHeat = Math.min(1, combo / 10);
  audio.update(comboHeat);

  let targetLayer = 1;
  if (currentBeat >= currentMission.layer3Beat) targetLayer = 3;
  else if (currentBeat >= currentMission.layer2Beat) targetLayer = 2;

  if (targetLayer !== currentLayer) {
    currentLayer = targetLayer;
    suitcase.openLayer(currentLayer);
    audio.playArmorHatchOpen();
    if (currentLayer === 2) {
      hudLayerTag.textContent = 'LAYER II · CLOCKWORK CORE';
      hudLayerTag.classList.remove('danger');
      showLayerToast('ARMOR DOORS OPEN', 'CLOCKWORK PRESSURE CORE');
    } else if (currentLayer === 3) {
      hudLayerTag.textContent = 'FINAL LAYER · MASTER CORE!';
      hudLayerTag.classList.add('danger');
      showLayerToast('CORE ELEVATED', 'MASTER DETONATOR WIRE');
    }
  }

  const prog = Math.min(100, (currentBeat / currentMission.totalBeats) * 100);
  hudProgressFill.style.width = `${prog.toFixed(1)}%`;

  tempDanger = Math.max(0, tempDanger - dt * 1.15);
  dangerAmount = Math.max(remSec <= 10 ? 0.52 : 0, tempDanger);

  if (activeSteamEv) {
    const dur = activeSteamEv.dur || 2;
    const endBeat = activeSteamEv.beat + dur;
    const frac = THREE.MathUtils.clamp((currentBeat - activeSteamEv.beat) / dur, 0, 1);
    beatGaugeFill.style.width = `${(frac * 100).toFixed(0)}%`;
    if (currentBeat >= endBeat + 0.08) {
      releaseSteamHold(false);
    }
  }

  activeNextCue = null;
  for (let i = 0; i < eventsState.length; i++) {
    const ev = eventsState[i];
    if (ev.resolved) continue;
    if (ev === activeSteamEv) {
      activeNextCue = ev;
      continue;
    }

    const diff = ev.beat - currentBeat;
    if (diff < -GOOD_WINDOW) {
      ev.resolved = true;
      if (ev.type === 'master') registerMiss(ev, 'WIRE MISSED!');
      else if (ev.type === 'steam') registerMiss(ev, 'OVERPRESSURE!');
      else registerMiss(ev, ev.type === 'wire' ? 'LIVE WIRE SPARK!' : 'MISSED SWITCH!');
      continue;
    }

    if (!activeNextCue && diff <= 2.3 && diff >= -GOOD_WINDOW) {
      activeNextCue = ev;
    }
  }

  // Highlight matching ergonomic bottom thumb pad!
  padSwitch.classList.toggle('armed', !activeSteamEv && activeNextCue && activeNextCue.type === 'switch');
  padWire.classList.toggle('armed', !activeSteamEv && activeNextCue && (activeNextCue.type === 'wire' || activeNextCue.type === 'master'));
  padSteam.classList.toggle('armed-steam', Boolean(activeSteamEv || (activeNextCue && activeNextCue.type === 'steam')));

  if (activeSteamEv) {
    cueBanner.className = 'type-steam';
    cueIcon.textContent = '◆';
    cueTitle.textContent = 'HOLD · VENTING STEAM!';
    cueSub.textContent = 'Wait for pressure needle to drop';
  } else if (activeNextCue) {
    const diff = activeNextCue.beat - currentBeat;
    const fillPct = THREE.MathUtils.clamp((1 - diff / 2.3) * 90, 4, 100);
    beatGaugeFill.style.width = `${fillPct.toFixed(0)}%`;

    cueBanner.className = `type-${activeNextCue.type}`;
    if (activeNextCue.type === 'switch') {
      cueIcon.textContent = '●';
      cueTitle.textContent = activeNextCue.label || 'TAP · FLIP SWITCH';
      cueSub.textContent = 'Snap the glowing toggle on beat';
    } else if (activeNextCue.type === 'wire') {
      cueIcon.textContent = '✂';
      cueTitle.textContent = activeNextCue.label || 'SWIPE · CUT WIRE';
      cueSub.textContent = 'Snip when the spark hits center';
    } else if (activeNextCue.type === 'steam') {
      cueIcon.textContent = '◆';
      cueTitle.textContent = activeNextCue.label || 'HOLD · VENT STEAM';
      cueSub.textContent = 'Hold the brass pressure valve';
    } else if (activeNextCue.type === 'master') {
      cueIcon.textContent = '✂';
      cueTitle.textContent = 'SWIPE · CUT MASTER WIRE!';
      cueSub.textContent = 'Stop the clock at 00:01!';
    }
  } else {
    cueBanner.classList.add('hidden');
  }

  if (currentBeat >= currentMission.totalBeats + 1.0) {
    finishDefusal();
  }
}

// Render sleek golden metallic swipe trail on 2D overlay canvas
function renderSlashFX(dt) {
  fxCtx.clearRect(0, 0, stageW, stageH);
  for (let i = slashPoints.length - 1; i >= 0; i--) {
    slashPoints[i].life -= dt;
    if (slashPoints[i].life <= 0) slashPoints.splice(i, 1);
  }
  if (slashPoints.length >= 2) {
    fxCtx.save();
    fxCtx.lineCap = 'round';
    fxCtx.lineJoin = 'round';
    for (let i = 1; i < slashPoints.length; i++) {
      const a = slashPoints[i - 1];
      const b = slashPoints[i];
      const alpha = Math.min(1, b.life / 0.22);
      fxCtx.strokeStyle = `rgba(255, 232, 152, ${alpha * 0.9})`;
      fxCtx.lineWidth = 3 + alpha * 6;
      fxCtx.beginPath();
      fxCtx.moveTo(a.x, a.y);
      fxCtx.lineTo(b.x, b.y);
      fxCtx.stroke();
    }
    fxCtx.restore();
  }
}

// ---- MAIN RENDER & STRICT MOBILE PORTRAIT CAMERA ----
const camTargetPos = new THREE.Vector3(0, 7.6, 5.2);
const camTargetLook = new THREE.Vector3(0, 0.34, 0.16);
const camCurrentLook = new THREE.Vector3(0, 0.34, 0.16);
let lastTime = performance.now();

function animate(now) {
  requestAnimationFrame(animate);
  const rawDt = (now - lastTime) / 1000;
  lastTime = now;
  const dt = Math.min(0.05, Math.max(0.001, rawDt));
  const time = now * 0.001;

  fpsSamples.push(1 / Math.max(0.004, rawDt));
  if (fpsSamples.length > 45) {
    fpsSamples.shift();
    let sum = 0;
    for (let i = 0; i < fpsSamples.length; i++) sum += fpsSamples[i];
    currentFps = sum / fpsSamples.length;
    if (!adaptiveReduced && currentFps < 26 && frameCounter > 140) {
      adaptiveReduced = true;
      handleResize();
    }
  }

  if (mode === 'playing') {
    updateGameplayLogic(dt);
  } else {
    dangerAmount = Math.max(0, dangerAmount - dt * 1.6);
  }

  flashAmount = Math.max(0, flashAmount - dt * 1.8);
  if (judgeTimer > 0) {
    judgeTimer -= dt;
    if (judgeTimer <= 0.18) judgePop.style.opacity = String(Math.max(0, judgeTimer / 0.18));
    if (judgeTimer <= 0) judgePop.classList.add('hidden');
  }
  if (layerToastTimer > 0) {
    layerToastTimer -= dt;
    if (layerToastTimer <= 0.35) layerToast.style.opacity = String(Math.max(0, layerToastTimer / 0.35));
    if (layerToastTimer <= 0) layerToast.classList.add('hidden');
  }

  const remSec = audio.getRemainingSeconds();
  suitcase.update(dt, time, currentBeat, mode, activeNextCue, dangerAmount, remSec);

  // Calibrated cleanly for the 9:16 portrait stage (leaves crisp breathing room above bottom thumb bar & below top HUD!)
  const narrowBoost = camera.aspect < 0.52 ? 1.04 : 0.96;

  if (mode === 'ready') {
    const sway = Math.sin(time * 0.55) * 0.22;
    camTargetPos.set(sway, 7.65 * narrowBoost, 5.25 * narrowBoost);
    camTargetLook.set(0, 0.30, 0.22);
  } else if (mode === 'playing') {
    const beatPulse = Math.pow(Math.max(0, 1 - (currentBeat - Math.floor(currentBeat)) * 2.5), 2);
    const sx = suitcase.shake > 0 ? (Math.random() - 0.5) * suitcase.shake : 0;
    const sy = suitcase.shake > 0 ? (Math.random() - 0.5) * suitcase.shake : 0;
    const layerZoom = currentLayer === 3 ? 0.32 : 0;
    camTargetPos.set(
      sx,
      (7.55 - layerZoom * 0.65 - beatPulse * 0.06) * narrowBoost + sy,
      (5.15 - layerZoom * 0.45) * narrowBoost
    );
    camTargetLook.set(0, 0.34, 0.24);
  } else {
    const orbit = Math.sin(time * 0.55) * 0.32;
    camTargetPos.set(orbit, 7.15 * narrowBoost, 4.95 * narrowBoost);
    camTargetLook.set(0, 0.44, -0.05);
  }

  camera.position.lerp(camTargetPos, Math.min(1, dt * (mode === 'playing' ? 8.5 : 4.5)));
  camCurrentLook.lerp(camTargetLook, Math.min(1, dt * 6.5));
  camera.lookAt(camCurrentLook);

  frameCounter++;
  if (frameCounter % 2 === 1) {
    renderer.shadowMap.needsUpdate = true;
  }

  postfx.render(suitcase.scene, camera, dangerAmount, flashAmount, adaptiveReduced);
  renderSlashFX(dt);
}

window.__TICK_TOCK__ = {
  getState: () => ({
    mode,
    missionIndex,
    missionName: currentMission.name,
    beat: Number(currentBeat.toFixed(2)),
    layer: currentLayer,
    score,
    combo,
    maxCombo,
    perfects,
    goods,
    misses,
    rank: finalRank,
    exploded: isExploded,
    fps: Math.round(currentFps),
    useHDR: postfx.useHDR,
  }),
};

requestAnimationFrame(animate);
