import * as THREE from '../vendor/three.module.min.js';

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function createNoise(seed = 1964) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

// Rich 1960s Polished Mahogany Spy Briefing Desk Wood (Diffuse + Bump)
function createMahoganyTextures() {
  const size = 512;
  const diff = makeCanvas(size, size);
  const ctx = diff.getContext('2d');
  const bump = makeCanvas(size, size);
  const bctx = bump.getContext('2d');
  const rng = createNoise(1962);

  const grad = ctx.createLinearGradient(0, 0, size, 0);
  grad.addColorStop(0, '#2d140c');
  grad.addColorStop(0.35, '#3d1c10');
  grad.addColorStop(0.7, '#34160d');
  grad.addColorStop(1, '#261009');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  bctx.fillStyle = '#808080';
  bctx.fillRect(0, 0, size, size);

  // Flowing dark mahogany grain fibers
  for (let i = 0; i < 420; i++) {
    const y = rng() * size;
    const h = 1 + rng() * 3.2;
    const light = rng() > 0.45;
    ctx.strokeStyle = light ? 'rgba(98, 48, 24, 0.24)' : 'rgba(14, 5, 2, 0.34)';
    ctx.lineWidth = h;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(size * 0.33, y + (rng() - 0.5) * 14, size * 0.66, y + (rng() - 0.5) * 14, size, y + (rng() - 0.5) * 8);
    ctx.stroke();

    bctx.strokeStyle = light ? 'rgba(155,155,155,0.22)' : 'rgba(95,95,95,0.25)';
    bctx.lineWidth = h;
    bctx.beginPath();
    bctx.moveTo(0, y);
    bctx.lineTo(size, y);
    bctx.stroke();
  }

  const map = new THREE.CanvasTexture(diff);
  const bumpMap = new THREE.CanvasTexture(bump);
  [map, bumpMap].forEach((t) => {
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.RepeatWrapping;
    t.anisotropy = 4;
  });
  map.colorSpace = THREE.SRGBColorSpace;
  return { map, bumpMap };
}

// Classic British Emerald Green Felt Desk Blotter with Gold-Tooled Leather Border!
function createDeskBlotterTexture() {
  const w = 512;
  const h = 512;
  const c = makeCanvas(w, h);
  const ctx = c.getContext('2d');
  const rng = createNoise(7007);

  const g = ctx.createRadialGradient(w * 0.45, h * 0.42, 30, w * 0.5, h * 0.5, 340);
  g.addColorStop(0, '#184434');
  g.addColorStop(0.65, '#113327');
  g.addColorStop(1, '#0b221a');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  // Fine woven baize felt texture
  for (let i = 0; i < 4800; i++) {
    ctx.fillStyle = rng() > 0.5 ? 'rgba(210, 240, 215, 0.032)' : 'rgba(4, 14, 10, 0.065)';
    ctx.fillRect(rng() * w, rng() * h, 2, 2);
  }

  // Gold-leaf tooled double border framing the desk mat
  ctx.strokeStyle = 'rgba(214, 174, 92, 0.65)';
  ctx.lineWidth = 4;
  ctx.strokeRect(18, 18, w - 36, h - 36);
  ctx.strokeStyle = 'rgba(214, 174, 92, 0.35)';
  ctx.lineWidth = 1.6;
  ctx.strokeRect(28, 28, w - 56, h - 56);

  // Corner Art-Deco filigree flourishes
  [[28, 28], [w - 28, 28], [28, h - 28], [w - 28, h - 28]].forEach(([x, y]) => {
    ctx.fillStyle = 'rgba(224, 184, 98, 0.62)';
    ctx.beginPath();
    ctx.arc(x, y, 5, 0, Math.PI * 2);
    ctx.fill();
  });

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

// Vintage Stitched Dark Espresso Suitcase Leather (Diffuse + Bump)
function createLeatherTextures() {
  const size = 512;
  const diff = makeCanvas(size, size);
  const ctx = diff.getContext('2d');
  const bump = makeCanvas(size, size);
  const bctx = bump.getContext('2d');
  const rng = createNoise(5501);

  ctx.fillStyle = '#261812';
  ctx.fillRect(0, 0, size, size);
  bctx.fillStyle = '#787878';
  bctx.fillRect(0, 0, size, size);

  // Fine pebbled calfskin leather grain
  for (let i = 0; i < 6500; i++) {
    const x = rng() * size;
    const y = rng() * size;
    const r = 1.2 + rng() * 2.2;
    ctx.fillStyle = rng() > 0.45 ? 'rgba(62, 40, 28, 0.38)' : 'rgba(14, 8, 5, 0.42)';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();

    const bv = Math.floor(95 + rng() * 68);
    bctx.fillStyle = `rgb(${bv},${bv},${bv})`;
    bctx.beginPath();
    bctx.arc(x, y, r, 0, Math.PI * 2);
    bctx.fill();
  }

  // Saddle-stitched warm tan thread border
  ctx.strokeStyle = '#b98d52';
  ctx.lineWidth = 3;
  ctx.setLineDash([9, 6]);
  ctx.strokeRect(20, 20, size - 40, size - 40);
  ctx.setLineDash([]);

  const map = new THREE.CanvasTexture(diff);
  const bumpMap = new THREE.CanvasTexture(bump);
  [map, bumpMap].forEach((t) => {
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.RepeatWrapping;
    t.anisotropy = 4;
  });
  map.colorSpace = THREE.SRGBColorSpace;
  return { map, bumpMap };
}

// Brushed Antique Champagne Brass & Machined Gunmetal Panel
function createMetalTextures() {
  const rng = createNoise(3882);

  const makeBrushed = (c0, c1, c2, streakLight, streakDark) => {
    const c = makeCanvas(256, 256);
    const ctx = c.getContext('2d');
    const g = ctx.createLinearGradient(0, 0, 256, 256);
    g.addColorStop(0, c0);
    g.addColorStop(0.5, c1);
    g.addColorStop(1, c2);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 2) {
      ctx.fillStyle = rng() > 0.5 ? streakLight : streakDark;
      ctx.fillRect(0, y, 256, 1.4);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  };

  const brass = makeBrushed('#e5c16c', '#bf913a', '#ecd188', 'rgba(255,244,205,0.1)', 'rgba(65,42,10,0.12)');
  const gunmetal = makeBrushed('#2e333c', '#20242c', '#353a45', 'rgba(220,230,245,0.06)', 'rgba(8,10,14,0.14)');
  return { brass, gunmetal };
}

// Braided Cloth-Insulated Vintage Wire Texture (with classic diagonal herringbone weave!)
function createBraidedWireTexture(baseHex, stripeHex) {
  const c = makeCanvas(128, 128);
  const ctx = c.getContext('2d');
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 128, 128);

  ctx.strokeStyle = stripeHex;
  ctx.lineWidth = 5;
  for (let i = -128; i < 256; i += 16) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + 128, 128);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(0,0,0,0.22)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(i + 8, 128);
    ctx.lineTo(i + 136, 0);
    ctx.stroke();
    ctx.strokeStyle = stripeHex;
    ctx.lineWidth = 5;
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(8, 1);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Authentic 1960s Brass Analog Steam Pressure Gauge Dial Face!
function createPressureGaugeTexture() {
  const size = 512;
  const c = makeCanvas(size, size);
  const ctx = c.getContext('2d');
  const cx = 256;
  const cy = 256;

  // Vintage aged ivory enamel dial face
  const g = ctx.createRadialGradient(cx, cy, 18, cx, cy, 248);
  g.addColorStop(0, '#fbf3e0');
  g.addColorStop(0.75, '#ebe0c4');
  g.addColorStop(1, '#c8b692');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);

  // Safe golden-emerald arc & Danger crimson redline arc
  ctx.lineWidth = 24;
  ctx.beginPath();
  ctx.arc(cx, cy, 188, Math.PI * 0.78, Math.PI * 1.65);
  ctx.strokeStyle = '#2d6b4c';
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(cx, cy, 188, Math.PI * 1.65, Math.PI * 2.22);
  ctx.strokeStyle = '#c41e2e';
  ctx.stroke();

  // Crisp graduated ticks & numbers
  ctx.save();
  ctx.translate(cx, cy);
  for (let i = 0; i <= 24; i++) {
    const a = Math.PI * 0.78 + (i / 24) * (Math.PI * 1.44);
    const major = i % 4 === 0;
    ctx.strokeStyle = i >= 16 ? '#9c1422' : '#241b12';
    ctx.lineWidth = major ? 5 : 2.5;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * (major ? 148 : 164), Math.sin(a) * (major ? 148 : 164));
    ctx.lineTo(Math.cos(a) * 204, Math.sin(a) * 204);
    ctx.stroke();
  }
  ctx.restore();

  ctx.fillStyle = '#241b12';
  ctx.font = 'bold 28px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('PRESSURE', cx, cy + 78);
  ctx.font = 'bold 20px system-ui, sans-serif';
  ctx.fillStyle = '#9c1422';
  ctx.fillText('BAR · MAX', cx, cy + 108);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

// Live Dynamic 1960s Mechanical Split-Flap / Amber-Tube Countdown Clock Texture!
function createLiveClockDisplay() {
  const w = 512;
  const h = 192;
  const c = makeCanvas(w, h);
  const ctx = c.getContext('2d');
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;

  let lastText = '';
  let lastDanger = false;

  const update = (text, danger = false, defused = false) => {
    if (text === lastText && danger === lastDanger && !defused) return;
    lastText = text;
    lastDanger = danger;

    // Deep dark bakelite clock housing interior
    ctx.fillStyle = '#0e0c0b';
    ctx.fillRect(0, 0, w, h);

    // 4 mechanical split-flap tile recesses
    const slots = [34, 146, 276, 388];
    slots.forEach((sx) => {
      const grad = ctx.createLinearGradient(sx, 22, sx, h - 22);
      grad.addColorStop(0, '#221e1b');
      grad.addColorStop(0.49, '#171412');
      grad.addColorStop(0.51, '#26211e');
      grad.addColorStop(1, '#14110f');
      ctx.fillStyle = grad;
      ctx.fillRect(sx, 22, 92, h - 44);
      ctx.strokeStyle = 'rgba(214, 174, 92, 0.35)';
      ctx.lineWidth = 2;
      ctx.strokeRect(sx, 22, 92, h - 44);
    });

    // Glowing vintage amber-ivory digits (crimson when <10s, emerald-gold when DEFUSED!)
    const color = defused ? '#7df2a8' : (danger ? '#ff4655' : '#ffcf70');
    ctx.fillStyle = color;
    ctx.shadowColor = color;
    ctx.shadowBlur = 18;
    ctx.font = 'bold 104px "Courier New", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    const clean = text.padEnd(5, ' ');
    ctx.fillText(clean[0], slots[0] + 46, h * 0.52);
    ctx.fillText(clean[1], slots[1] + 46, h * 0.52);
    ctx.fillText(clean[2], w * 0.5, h * 0.48);
    ctx.fillText(clean[3], slots[2] + 46, h * 0.52);
    ctx.fillText(clean[4], slots[3] + 46, h * 0.52);
    ctx.shadowBlur = 0;

    // Classic split-flap horizontal center hinge seam across all digits!
    ctx.fillStyle = 'rgba(6, 5, 4, 0.85)';
    ctx.fillRect(26, h * 0.5 - 2, w - 52, 4);

    tex.needsUpdate = true;
  };

  update('00:42', false, false);
  return { texture: tex, update };
}

// Vintage Manila "TOP SECRET" Dossier Paper Texture for Desk Prop!
function createDossierTexture() {
  const c = makeCanvas(256, 320);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#e5d4b1';
  ctx.fillRect(0, 0, 256, 320);
  ctx.strokeStyle = '#9e8862';
  ctx.lineWidth = 4;
  ctx.strokeRect(12, 12, 232, 296);

  // Red rubber stamp "TOP SECRET"
  ctx.save();
  ctx.translate(128, 92);
  ctx.rotate(-0.14);
  ctx.strokeStyle = '#a81c28';
  ctx.lineWidth = 4;
  ctx.strokeRect(-86, -24, 172, 48);
  ctx.fillStyle = '#a81c28';
  ctx.font = 'bold 24px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('TOP SECRET', 0, 2);
  ctx.restore();

  // Typewriter dossier lines
  ctx.fillStyle = 'rgba(38, 28, 20, 0.55)';
  for (let y = 152; y < 280; y += 18) {
    ctx.fillRect(28, y, 140 + ((y * 13) % 62), 5);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Cloth Flag Textures for Comedic Endings ("00:01" Victory Flag & "BANG!" Exploded Flag!)
function createFlagTexture(text, bgColor, fgColor, borderColor) {
  const c = makeCanvas(512, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = bgColor;
  ctx.fillRect(0, 0, 512, 256);
  ctx.strokeStyle = borderColor;
  ctx.lineWidth = 14;
  ctx.strokeRect(14, 14, 484, 228);

  ctx.fillStyle = fgColor;
  ctx.font = 'bold 104px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 256, 134);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createSparkTexture() {
  const c = makeCanvas(64, 64);
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 0.5, 32, 32, 30);
  g.addColorStop(0, 'rgba(255,253,240,1)');
  g.addColorStop(0.32, 'rgba(255,214,122,0.88)');
  g.addColorStop(0.7, 'rgba(255,154,48,0.22)');
  g.addColorStop(1, 'rgba(255,120,20,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createSmokeTexture() {
  const c = makeCanvas(128, 128);
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(64, 64, 6, 64, 64, 60);
  g.addColorStop(0, 'rgba(245,240,232,0.85)');
  g.addColorStop(0.55, 'rgba(205,198,190,0.45)');
  g.addColorStop(1, 'rgba(180,175,170,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Warm 1960s Spy Study Desk PMREM Reflection Map (Emerald Banker's Lamp + Amber Tungsten Glow!)
function createSpyDeskEnvMap(renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const s = new THREE.Scene();
  s.background = new THREE.Color('#0c0b0e');

  // Warm tungsten pool from Banker's Lamp (upper left)
  const lampGlow = new THREE.Mesh(
    new THREE.PlaneGeometry(8, 8),
    new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffd38a').multiplyScalar(2.8), side: THREE.DoubleSide })
  );
  lampGlow.position.set(-5, 6.5, -2.5);
  lampGlow.lookAt(0, 0, 0);
  s.add(lampGlow);

  // Subtle emerald glass reflection kiss from lamp shade
  const greenShade = new THREE.Mesh(
    new THREE.PlaneGeometry(5, 4),
    new THREE.MeshBasicMaterial({ color: new THREE.Color('#1d8a5a').multiplyScalar(1.5), side: THREE.DoubleSide })
  );
  greenShade.position.set(-6.5, 4.5, -3.5);
  greenShade.lookAt(0, 0, 0);
  s.add(greenShade);

  // Soft warm study rim on right
  const rightRim = new THREE.Mesh(
    new THREE.PlaneGeometry(7, 6),
    new THREE.MeshBasicMaterial({ color: new THREE.Color('#e8b572').multiplyScalar(1.3), side: THREE.DoubleSide })
  );
  rightRim.position.set(7, 3.5, 3);
  rightRim.lookAt(0, 0, 0);
  s.add(rightRim);

  // Dark mahogany floor bounce
  const baseBounce = new THREE.Mesh(
    new THREE.PlaneGeometry(14, 14),
    new THREE.MeshBasicMaterial({ color: new THREE.Color('#2a150e'), side: THREE.DoubleSide })
  );
  baseBounce.rotation.x = -Math.PI / 2;
  baseBounce.position.y = -4;
  s.add(baseBounce);

  const rt = pmrem.fromScene(s, 0.04);
  pmrem.dispose();
  return rt.texture;
}

function createBrassPlateTexture(line1, line2) {
  const c = makeCanvas(512, 160);
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 512, 160);
  g.addColorStop(0, '#e3be68');
  g.addColorStop(0.5, '#c1923a');
  g.addColorStop(1, '#e8c97a');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 160);
  ctx.strokeStyle = '#3d280b';
  ctx.lineWidth = 8;
  ctx.strokeRect(12, 12, 488, 136);
  ctx.strokeStyle = 'rgba(255,244,205,0.45)';
  ctx.lineWidth = 2;
  ctx.strokeRect(20, 20, 472, 120);
  ctx.fillStyle = '#1d1306';
  ctx.font = 'bold 46px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(line1, 256, 78);
  ctx.font = 'bold 24px system-ui, sans-serif';
  ctx.fillText(line2, 256, 122);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createSpyTextures(renderer) {
  const metals = createMetalTextures();
  return {
    mahogany: createMahoganyTextures(),
    blotter: createDeskBlotterTexture(),
    leather: createLeatherTextures(),
    brass: metals.brass,
    gunmetal: metals.gunmetal,
    wires: {
      red: createBraidedWireTexture('#a81624', '#e3b058'),
      gold: createBraidedWireTexture('#c4902c', '#4a3210'),
      emerald: createBraidedWireTexture('#186646', '#d8b460'),
      slate: createBraidedWireTexture('#243854', '#c9a664'),
      master: createBraidedWireTexture('#cf1b2c', '#ffe284'),
    },
    gaugeDial: createPressureGaugeTexture(),
    clockDisplay: createLiveClockDisplay(),
    dossier: createDossierTexture(),
    serialPlate: createBrassPlateTexture('MK-IV · 1964', 'CAUTION · HIGH PRESSURE'),
    flagDefused: createFlagTexture('00:01', '#7d1020', '#fae19c', '#e5c16a'),
    flagBang: createFlagTexture('BANG!', '#f6eedc', '#b81826', '#261d18'),
    spark: createSparkTexture(),
    smoke: createSmokeTexture(),
    envMap: createSpyDeskEnvMap(renderer),
  };
}
