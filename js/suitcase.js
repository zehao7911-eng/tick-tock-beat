import * as THREE from '../vendor/three.module.min.js';

// Sculpted Toothed Clockwork Brass Gear (Real Beveled Extruded Teeth!)
function createToothedGearGeometry(outerR, innerR, teeth, depth = 0.06) {
  const shape = new THREE.Shape();
  const step = (Math.PI * 2) / teeth;
  const rootR = outerR * 0.84;
  for (let i = 0; i < teeth; i++) {
    const a0 = i * step;
    const a1 = a0 + step * 0.18;
    const a2 = a0 + step * 0.34;
    const a3 = a0 + step * 0.66;
    const a4 = a0 + step * 0.82;
    const p0x = Math.cos(a0) * rootR;
    const p0y = Math.sin(a0) * rootR;
    if (i === 0) shape.moveTo(p0x, p0y);
    else shape.lineTo(p0x, p0y);
    shape.lineTo(Math.cos(a1) * rootR, Math.sin(a1) * rootR);
    shape.lineTo(Math.cos(a2) * outerR, Math.sin(a2) * outerR);
    shape.lineTo(Math.cos(a3) * outerR, Math.sin(a3) * outerR);
    shape.lineTo(Math.cos(a4) * rootR, Math.sin(a4) * rootR);
  }
  shape.closePath();

  const hole = new THREE.Path();
  hole.absarc(0, 0, innerR, 0, Math.PI * 2, true);
  shape.holes.push(hole);

  return new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelSize: 0.01,
    bevelThickness: 0.01,
    bevelSegments: 2,
  });
}

// Custom GLSL Volumetric Steam Plume rising from the Copper Exhaust Pipe!
function createSteamPlumeMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uIntensity: { value: 0 },
      uCalm: { value: 0 },
    },
    vertexShader: `
      varying vec2 vUv;
      varying vec3 vNorm;
      varying vec3 vView;
      void main() {
        vUv = uv;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vNorm = normalize(normalMatrix * normal);
        vView = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform float uIntensity;
      uniform float uCalm;
      varying vec2 vUv;
      varying vec3 vNorm;
      varying vec3 vView;
      void main() {
        float edge = pow(abs(dot(normalize(vNorm), normalize(vView))), 1.35);
        float vertical = smoothstep(0.0, 0.20, vUv.y) * smoothstep(1.0, 0.05, vUv.y);
        float swirl = 0.65 + 0.35 * sin(vUv.y * 16.0 - uTime * 7.5 + sin(vUv.x * 12.0));
        vec3 col = mix(vec3(0.98, 0.94, 0.88), vec3(1.0, 0.86, 0.56), uCalm);
        float a = edge * vertical * swirl * uIntensity * 0.65;
        gl_FragColor = vec4(col, a);
      }
    `,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
}

// Sculpted 1960s Emerald-Glass & Brushed-Brass Banker's Desk Lamp!
function buildBankersLamp(brassMat) {
  const lamp = new THREE.Group();

  // Tiered LatheGeometry Brass Base
  const basePts = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.54, 0.0),
    new THREE.Vector2(0.52, 0.07),
    new THREE.Vector2(0.42, 0.12),
    new THREE.Vector2(0.36, 0.22),
    new THREE.Vector2(0.14, 0.30),
    new THREE.Vector2(0.07, 0.34),
    new THREE.Vector2(0.0, 0.34),
  ];
  const base = new THREE.Mesh(new THREE.LatheGeometry(basePts, 24), brassMat);
  base.castShadow = true;
  lamp.add(base);

  // Curved Brass Swan-Neck Arm
  const armCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.30, 0),
    new THREE.Vector3(-0.08, 1.15, -0.10),
    new THREE.Vector3(0.18, 1.85, 0.14),
    new THREE.Vector3(0.48, 1.82, 0.38),
  ]);
  const arm = new THREE.Mesh(new THREE.TubeGeometry(armCurve, 18, 0.048, 10, false), brassMat);
  arm.castShadow = true;
  lamp.add(arm);

  // Classic Iconic Cased-Emerald-Green Glass Shade (Closed curved dome on TOP — ZERO exposed white dot from above!)
  const shadeGroup = new THREE.Group();
  shadeGroup.position.set(0.52, 1.76, 0.42);
  shadeGroup.rotation.set(0.18, -0.52, -0.14);
  lamp.add(shadeGroup);

  const emeraldGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0x0b7344,
    emissive: 0x095c34,
    emissiveIntensity: 0.65,
    roughness: 0.14,
    metalness: 0.08,
    clearcoat: 1.0,
    side: THREE.DoubleSide,
  });
  // Half-cylinder arched hood curved smoothly over the TOP (+Y) shielding the bulb completely!
  const shadeGeo = new THREE.CylinderGeometry(0.34, 0.36, 0.94, 20, 1, false, -Math.PI * 0.5, Math.PI);
  const shade = new THREE.Mesh(shadeGeo, emeraldGlassMat);
  shade.rotation.z = Math.PI / 2;
  shade.castShadow = true;
  shadeGroup.add(shade);

  // Brass saddle trim bars & ornate brass end caps along the emerald shade!
  [-0.47, 0.47].forEach((x) => {
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.36, 0.04, 18, 1, false, -Math.PI * 0.5, Math.PI), brassMat);
    cap.rotation.z = Math.PI / 2;
    cap.position.x = x;
    shadeGroup.add(cap);

    const nut = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 8), brassMat);
    nut.position.set(x > 0 ? x + 0.03 : x - 0.03, 0.06, 0);
    shadeGroup.add(nut);
  });

  // Subtle brass ridge spine along top of shade
  const spine = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.035, 0.055), brassMat);
  spine.position.set(0, 0.345, 0);
  shadeGroup.add(spine);

  // Little brass pull-chain hanging gracefully below shade
  const chain = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.34, 6), brassMat);
  chain.position.set(0.20, -0.18, 0.04);
  shadeGroup.add(chain);
  const acorn = new THREE.Mesh(new THREE.SphereGeometry(0.032, 8, 8), brassMat);
  acorn.position.set(0.20, -0.36, 0.04);
  shadeGroup.add(acorn);

  return lamp;
}

// Sculpted Grounded Forged-Steel & Mahogany-Grip Spy Wire-Cutters!
function buildSpyWireCutters(brassMat) {
  const cutters = new THREE.Group();
  const steelMat = new THREE.MeshStandardMaterial({
    color: 0xd0d6de,
    metalness: 0.92,
    roughness: 0.22,
  });
  const gripMat = new THREE.MeshStandardMaterial({
    color: 0x7c1422,
    roughness: 0.45,
    metalness: 0.08,
  });

  // Left & Right Pivoting Jaw + Handle Blades
  const buildHalf = (side) => {
    const piv = new THREE.Group();

    // Beveled Forged-Steel Shear Jaw extending toward -Z (cutting tip!)
    const jawShape = new THREE.Shape();
    jawShape.moveTo(0, 0);
    jawShape.lineTo(side * 0.09, 0.02);
    jawShape.quadraticCurveTo(side * 0.11, 0.26, side * 0.015, 0.42);
    jawShape.lineTo(0, 0.38);
    jawShape.closePath();
    const jaw = new THREE.Mesh(
      new THREE.ExtrudeGeometry(jawShape, { depth: 0.04, bevelEnabled: true, bevelSize: 0.008, bevelThickness: 0.008 }),
      steelMat
    );
    jaw.rotation.x = -Math.PI / 2;
    jaw.position.y = -0.02;
    jaw.castShadow = true;
    piv.add(jaw);

    // Ergonomic Curved Crimson-Grip Handle extending toward +Z
    const handleCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0.02),
      new THREE.Vector3(side * 0.12, 0.01, 0.34),
      new THREE.Vector3(side * 0.16, 0.01, 0.72),
      new THREE.Vector3(side * 0.12, 0.01, 1.02),
    ]);
    const handle = new THREE.Mesh(new THREE.TubeGeometry(handleCurve, 14, 0.044, 10, false), gripMat);
    handle.castShadow = true;
    piv.add(handle);

    return piv;
  };

  const halfL = buildHalf(-1);
  const halfR = buildHalf(1);
  cutters.add(halfL);
  cutters.add(halfR);

  // Central Brass Rivet Pivot Bolt
  const bolt = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.075, 14), brassMat);
  cutters.add(bolt);

  cutters.userData = { halfL, halfR };
  return cutters;
}

// Sculpted Golden 007 Martini-Coupe Trophy + "00:01" Silk Flag (Defused Victory Diorama!)
function buildDefusedTrophy(brassMat, flagTex) {
  const group = new THREE.Group();
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xf7d57a,
    metalness: 0.94,
    roughness: 0.16,
    emissive: 0x3b2606,
    emissiveIntensity: 0.35,
  });

  // Classic 007 Stemmed Golden Martini Coupe placed cleanly on RIGHT side (+0.26)
  const cupGroup = new THREE.Group();
  cupGroup.position.set(0.28, 0, 0.04);
  group.add(cupGroup);

  const cupPts = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.30, 0.0),
    new THREE.Vector2(0.28, 0.045),
    new THREE.Vector2(0.10, 0.095),
    new THREE.Vector2(0.04, 0.15),
    new THREE.Vector2(0.034, 0.54),
    new THREE.Vector2(0.075, 0.60),
    new THREE.Vector2(0.42, 0.94),
    new THREE.Vector2(0.38, 0.97),
    new THREE.Vector2(0.06, 0.66),
    new THREE.Vector2(0.0, 0.64),
  ];
  const cup = new THREE.Mesh(new THREE.LatheGeometry(cupPts, 32), goldMat);
  cup.castShadow = true;
  cupGroup.add(cup);

  // Golden Cocktail Pick & Emerald Olive inside the coupe!
  const pick = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.58, 8), goldMat);
  pick.position.set(0.06, 0.94, 0);
  pick.rotation.z = -0.45;
  cupGroup.add(pick);

  const olive = new THREE.Mesh(
    new THREE.SphereGeometry(0.082, 14, 12),
    new THREE.MeshStandardMaterial({ color: 0x2f7a44, roughness: 0.24, metalness: 0.1 })
  );
  olive.scale.set(1.2, 0.9, 0.9);
  olive.position.set(0.04, 0.92, 0);
  olive.rotation.z = -0.45;
  cupGroup.add(olive);

  // Miniature Brass Flagpole & Silk "00:01" Banner placed cleanly to the LEFT (ZERO overlap with Martini Coupe!)
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 1.24, 8), brassMat);
  pole.position.set(-0.84, 0.62, -0.08);
  group.add(pole);
  const finial = new THREE.Mesh(new THREE.SphereGeometry(0.04, 10, 10), goldMat);
  finial.position.set(-0.84, 1.26, -0.08);
  group.add(finial);
  const flag = new THREE.Mesh(
    new THREE.PlaneGeometry(0.72, 0.36),
    new THREE.MeshStandardMaterial({ map: flagTex, roughness: 0.52, side: THREE.DoubleSide })
  );
  flag.position.set(-0.48, 1.04, -0.08);
  group.add(flag);

  return group;
}

// Hilarious "BANG!" Cloth Flag + 3 Wobbly Coiled Brass Springs (Exploded Ending Diorama!)
function buildExplodedComedyProps(brassMat, bangTex) {
  const group = new THREE.Group();

  // 3 Helical Coiled Brass Springs bouncing lazily out of the charred bomb core!
  const springs = [];
  const offsets = [
    { x: -0.42, z: 0.12, h: 0.85, r: 0.14, phase: 0.0 },
    { x: 0.44, z: -0.08, h: 0.96, r: 0.13, phase: 2.1 },
    { x: 0.08, z: 0.34, h: 0.72, r: 0.12, phase: 4.2 },
  ];
  offsets.forEach((sp) => {
    const pts = [];
    const turns = 4.5;
    const steps = 36;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const a = t * turns * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(a) * sp.r, t * sp.h, Math.sin(a) * sp.r));
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    const mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 44, 0.018, 6, false), brassMat);
    mesh.position.set(sp.x, 0, sp.z);
    mesh.userData = { phase: sp.phase };
    group.add(mesh);
    springs.push(mesh);
  });

  // Wooden Stick popping straight up with the classic "BANG!" cloth flag!
  const pole = new THREE.Mesh(
    new THREE.CylinderGeometry(0.022, 0.024, 1.48, 8),
    new THREE.MeshStandardMaterial({ color: 0xc29356, roughness: 0.7 })
  );
  pole.position.set(-0.34, 0.74, 0.0);
  group.add(pole);

  const flag = new THREE.Mesh(
    new THREE.PlaneGeometry(0.96, 0.48),
    new THREE.MeshStandardMaterial({ map: bangTex, roughness: 0.65, side: THREE.DoubleSide })
  );
  flag.position.set(0.14, 1.18, 0.0);
  group.add(flag);

  group.userData = { springs, flag };
  return group;
}

export class SpySuitcaseScene {
  constructor(textures) {
    this.textures = textures;
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color('#0c0a0d');
    this.scene.fog = new THREE.FogExp2('#0c0a0d', 0.032);
    this.scene.environment = textures.envMap;

    // 1. Chiaroscuro 1960s Spy Desk Lighting (Emerald Banker's Lamp + Warm Key + Crisp Rim!)
    this.hemi = new THREE.HemisphereLight(0xffe7c2, 0x1a1210, 0.75);
    this.scene.add(this.hemi);

    this.keyLight = new THREE.DirectionalLight(0xffdfa8, 2.05);
    this.keyLight.position.set(-2.8, 7.6, 3.2);
    this.keyLight.castShadow = true;
    this.keyLight.shadow.mapSize.set(1024, 1024);
    this.keyLight.shadow.camera.near = 1;
    this.keyLight.shadow.camera.far = 16;
    this.keyLight.shadow.camera.left = -4.2;
    this.keyLight.shadow.camera.right = 4.2;
    this.keyLight.shadow.camera.top = 4.2;
    this.keyLight.shadow.camera.bottom = -4.2;
    this.keyLight.shadow.bias = -0.0005;
    this.scene.add(this.keyLight);

    // Subtle cool silver-blue moonlight rim on right edge for crisp brass separation
    this.rimLight = new THREE.DirectionalLight(0x8aa8d6, 0.68);
    this.rimLight.position.set(4.5, 4.2, -3.5);
    this.scene.add(this.rimLight);

    // Soft Warm Tungsten Point Light right underneath the Emerald Banker's Lamp (smooth glow, zero yellow hot-spot!)
    this.lampLight = new THREE.PointLight(0xffd282, 1.85, 11.5);
    this.lampLight.position.set(-1.95, 2.65, -1.85);
    this.scene.add(this.lampLight);

    // Dynamic Vacuum-Tube Core / Danger Warning Light
    this.coreLight = new THREE.PointLight(0xff9838, 1.4, 5.5);
    this.coreLight.position.set(0, 1.05, -0.35);
    this.scene.add(this.coreLight);

    // Shared High-Craft PBR Materials
    this.brassMat = new THREE.MeshStandardMaterial({
      color: 0xe8c36c,
      map: textures.brass,
      metalness: 0.9,
      roughness: 0.24,
    });
    this.gunmetalMat = new THREE.MeshStandardMaterial({
      color: 0x353b46,
      map: textures.gunmetal,
      metalness: 0.74,
      roughness: 0.34,
    });
    this.charredMat = new THREE.MeshStandardMaterial({
      color: 0x121110,
      roughness: 0.95,
      metalness: 0.05,
    });

    // 2. Build Mahogany Briefing Desk + Emerald Desk Blotter + Banker's Lamp + Spy Dossier
    this._buildSpyDesk();

    // 3. Build The Hero 1960s Spy Briefcase Bomb & All Physical Mechanisms!
    this._buildBriefcaseBomb();

    // 4. Grounded Forged-Steel Spy Wire-Cutters VISIBLY resting on the emerald desk blotter right in front-right of briefcase!
    this.cutters = buildSpyWireCutters(this.brassMat);
    this.cuttersRestPos = new THREE.Vector3(1.18, 0.08, 2.52);
    this.cutters.position.copy(this.cuttersRestPos);
    this.cutters.rotation.set(0, 0.62, 0);
    this.cutters.scale.setScalar(0.86);
    this.scene.add(this.cutters);

    // 5. Diegetic Inlaid Brass Timing Ring (contracts onto the EXACT active switch / wire / valve!)
    this.targetHalo = new THREE.Group();
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xffe48c,
      transparent: true,
      opacity: 0.92,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    this.outerCueRing = new THREE.Mesh(new THREE.RingGeometry(0.28, 0.34, 36), ringMat);
    this.outerCueRing.rotation.x = -Math.PI / 2;
    this.targetHalo.add(this.outerCueRing);

    this.innerCueRing = new THREE.Mesh(
      new THREE.RingGeometry(0.14, 0.175, 32),
      new THREE.MeshBasicMaterial({
        color: 0xfff6d4,
        transparent: true,
        opacity: 0.85,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    this.innerCueRing.rotation.x = -Math.PI / 2;
    this.targetHalo.add(this.innerCueRing);
    this.targetHalo.visible = false;
    this.scene.add(this.targetHalo);

    // 6. Spark, Confetti & Soot-Smoke Particle Pool
    this._buildParticles();

    // Runtime animation state
    this.layerOpen = 1; // 1 -> 2 (Outer Hatch opens) -> 3 (Blast Shields open)
    this.hatchAngle = 0;
    this.shieldSlide = 0;
    this.gaugeNeedleVal = 0.22; // 0 = safe, 1 = redline
    this.steamIntensity = 0;
    this.steamCalm = 0;
    this.valveHold = false;
    this.cuttersAnim = 0;
    this.cuttersTarget = new THREE.Vector3(0, 0.85, 0.8);
    this.shake = 0;
    this.endingMode = 'none'; // 'none' | 'defused' | 'exploded'
    this.endingPop = 0;
    this.lidAngle = 1.82; // Open proudly on ready so player immediately sees the stunning horology!
  }

  _buildSpyDesk() {
    const t = this.textures;
    const desk = new THREE.Mesh(
      new THREE.PlaneGeometry(16, 16),
      new THREE.MeshStandardMaterial({
        map: t.mahogany.map,
        bumpMap: t.mahogany.bumpMap,
        bumpScale: 0.025,
        roughness: 0.38,
        metalness: 0.06,
      })
    );
    t.mahogany.map.repeat.set(3, 3);
    t.mahogany.bumpMap.repeat.set(3, 3);
    desk.rotation.x = -Math.PI / 2;
    desk.receiveShadow = true;
    this.scene.add(desk);

    // British Emerald Felt & Gold-Bordered Desk Blotter Pad
    const blotter = new THREE.Mesh(
      new THREE.BoxGeometry(5.6, 0.03, 5.2),
      new THREE.MeshStandardMaterial({ map: t.blotter, roughness: 0.88, metalness: 0.02 })
    );
    blotter.position.set(0, 0.015, 0.15);
    blotter.receiveShadow = true;
    this.scene.add(blotter);

    // Sculpted 1960s Emerald-Glass Banker's Lamp positioned cleanly inside upper-left portrait margin!
    const lamp = buildBankersLamp(this.brassMat);
    lamp.position.set(-1.72, 0.02, -2.28);
    lamp.rotation.y = 0.42;
    this.scene.add(lamp);

    // Vintage "TOP SECRET" Manila Dossier + Brass Fountain Pen cleanly peeking on upper-right!
    const dossier = new THREE.Mesh(
      new THREE.BoxGeometry(1.12, 0.024, 1.38),
      new THREE.MeshStandardMaterial({ map: t.dossier, roughness: 0.72 })
    );
    dossier.position.set(1.75, 0.035, -2.22);
    dossier.rotation.y = -0.26;
    dossier.receiveShadow = true;
    this.scene.add(dossier);

    const pen = new THREE.Mesh(
      new THREE.CylinderGeometry(0.03, 0.02, 0.86, 10),
      new THREE.MeshStandardMaterial({ color: 0x161414, roughness: 0.2, metalness: 0.3 })
    );
    pen.rotation.x = Math.PI / 2;
    pen.rotation.z = 0.36;
    pen.position.set(1.52, 0.072, -1.96);
    this.scene.add(pen);
    const penNib = new THREE.Mesh(new THREE.ConeGeometry(0.024, 0.13, 8), this.brassMat);
    penNib.rotation.x = -Math.PI / 2;
    penNib.position.set(1.36, 0.072, -2.38);
    this.scene.add(penNib);
  }

  _buildBriefcaseBomb() {
    const t = this.textures;
    this.briefcase = new THREE.Group();
    this.briefcase.position.set(0, 0.03, 0.20);
    this.scene.add(this.briefcase);

    const W = 3.16;
    const D = 3.84;
    const H = 0.58;

    const leatherMat = new THREE.MeshStandardMaterial({
      map: t.leather.map,
      bumpMap: t.leather.bumpMap,
      bumpScale: 0.02,
      roughness: 0.62,
      metalness: 0.08,
    });
    const velvetMat = new THREE.MeshStandardMaterial({ color: 0x5c0c18, roughness: 0.88 });

    // Lower Stitched Espresso-Leather Suitcase Shell + Beveled Brass Rim & Corner Guards!
    const lowerBox = new THREE.Mesh(new THREE.BoxGeometry(W, H, D), leatherMat);
    lowerBox.position.y = H * 0.5;
    lowerBox.castShadow = true;
    lowerBox.receiveShadow = true;
    this.briefcase.add(lowerBox);

    // Brass Frame Rim & 4 Riveted Brass Corner Protectors
    const rim = new THREE.Mesh(new THREE.BoxGeometry(W + 0.06, 0.07, D + 0.06), this.brassMat);
    rim.position.y = H - 0.02;
    this.briefcase.add(rim);

    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => {
      const guard = new THREE.Mesh(new THREE.BoxGeometry(0.26, H + 0.04, 0.26), this.brassMat);
      guard.position.set(sx * (W * 0.5 - 0.08), H * 0.5, sz * (D * 0.5 - 0.08));
      this.briefcase.add(guard);
    });

    // Front Briefcase Leather Handle & Twin Gleaming Brass Locking Clasps (`z = +D/2`)
    const handleCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.46, H * 0.48, D * 0.5),
      new THREE.Vector3(-0.42, H * 0.48, D * 0.5 + 0.24),
      new THREE.Vector3(0.42, H * 0.48, D * 0.5 + 0.24),
      new THREE.Vector3(0.46, H * 0.48, D * 0.5),
    ]);
    this.briefcase.add(new THREE.Mesh(new THREE.TubeGeometry(handleCurve, 16, 0.055, 8, false), leatherMat));
    [-0.95, 0.95].forEach((cx) => {
      const clasp = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.20, 0.08), this.brassMat);
      clasp.position.set(cx, H * 0.72, D * 0.5 + 0.04);
      this.briefcase.add(clasp);
    });

    // Hinged Upper Suitcase Lid (Swung open at 105 deg with Crimson Velvet Interior Lining!)
    this.lidPivot = new THREE.Group();
    this.lidPivot.position.set(0, H, -D * 0.5);
    this.briefcase.add(this.lidPivot);

    const lidOuter = new THREE.Mesh(new THREE.BoxGeometry(W, 0.20, D * 0.55), leatherMat);
    lidOuter.position.set(0, 0.10, D * 0.275);
    this.lidPivot.add(lidOuter);
    const lidLining = new THREE.Mesh(new THREE.PlaneGeometry(W - 0.18, D * 0.50), velvetMat);
    lidLining.rotation.x = Math.PI / 2;
    lidLining.position.set(0, -0.004, D * 0.275);
    this.lidPivot.add(lidLining);
    const lidRim = new THREE.Mesh(new THREE.BoxGeometry(W + 0.04, 0.05, D * 0.56), this.brassMat);
    lidRim.position.set(0, 0.01, D * 0.275);
    this.lidPivot.add(lidRim);
    this.lidPivot.rotation.x = -this.lidAngle;

    // Brushed Gunmetal Inner Instrument Faceplate (chars matte black on Exploded ending!)
    this.faceplate = new THREE.Mesh(new THREE.BoxGeometry(W - 0.16, 0.06, D - 0.16), this.gunmetalMat);
    this.faceplate.position.y = H + 0.01;
    this.faceplate.receiveShadow = true;
    this.briefcase.add(this.faceplate);

    // 12 Recessed Brass Perimeter Rivets around the Instrument Faceplate
    for (let i = 0; i < 6; i++) {
      const rz = -1.65 + i * 0.66;
      [-1.42, 1.42].forEach((rx) => {
        const riv = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.042, 0.04, 8), this.brassMat);
        riv.position.set(rx, H + 0.05, rz);
        this.briefcase.add(riv);
      });
    }

    // ---- ZONE 1: LIVE MECHANICAL SPLIT-FLAP COUNTDOWN CLOCK (`z = -1.32`) ----
    const clockGroup = new THREE.Group();
    clockGroup.position.set(0, H + 0.18, -1.34);
    clockGroup.rotation.x = 0.24; // Tilted warmly toward the portrait camera!
    this.briefcase.add(clockGroup);

    const clockBody = new THREE.Mesh(new THREE.BoxGeometry(2.12, 0.52, 0.72), this.brassMat);
    clockBody.castShadow = true;
    clockGroup.add(clockBody);

    const clockRecess = new THREE.Mesh(new THREE.BoxGeometry(1.94, 0.42, 0.64), this.gunmetalMat);
    clockRecess.position.y = 0.06;
    clockGroup.add(clockRecess);

    const clockScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(1.78, 0.60),
      new THREE.MeshBasicMaterial({ map: t.clockDisplay.texture })
    );
    clockScreen.rotation.x = -Math.PI / 2;
    clockScreen.position.y = 0.275;
    clockGroup.add(clockScreen);

    // Twin Ruby Warning Lamps flanking the Countdown Clock
    this.warnLamps = [];
    [-1.22, 1.22].forEach((wx) => {
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 0.10, 14), this.brassMat);
      base.position.set(wx, H + 0.08, -1.32);
      this.briefcase.add(base);
      const domeMat = new THREE.MeshStandardMaterial({
        color: 0xb81424,
        emissive: 0xff1e34,
        emissiveIntensity: 0.45,
        roughness: 0.15,
      });
      const dome = new THREE.Mesh(new THREE.SphereGeometry(0.095, 14, 10), domeMat);
      dome.position.set(wx, H + 0.16, -1.32);
      this.briefcase.add(dome);
      this.warnLamps.push(domeMat);
    });

    // ---- ZONE 2: TRANSFORMING 3-LAYER CLOCKWORK & VACUUM-TUBE CORE (`z = -0.32`) ----
    this.coreGroup = new THREE.Group();
    this.coreGroup.position.set(0, H + 0.04, -0.32);
    this.briefcase.add(this.coreGroup);

    // Recessed Brass Core Cavity Frame
    const cavityRim = new THREE.Mesh(new THREE.BoxGeometry(2.44, 0.12, 1.08), this.brassMat);
    cavityRim.position.y = 0.04;
    this.coreGroup.add(cavityRim);
    const cavityWell = new THREE.Mesh(
      new THREE.BoxGeometry(2.26, 0.13, 0.92),
      new THREE.MeshStandardMaterial({ color: 0x100e10, roughness: 0.65 })
    );
    cavityWell.position.y = 0.045;
    this.coreGroup.add(cavityWell);

    // 3 Interlocking Beveled Toothed Brass Clockwork Gears spinning inside Layer 2!
    this.coreGears = [];
    [
      { x: -0.74, z: 0.02, r: 0.34, inR: 0.14, teeth: 14, dir: 1 },
      { x: 0.0, z: -0.02, r: 0.40, inR: 0.22, teeth: 16, dir: -1 },
      { x: 0.74, z: 0.02, r: 0.34, inR: 0.14, teeth: 14, dir: 1 },
    ].forEach((gs) => {
      const g = new THREE.Mesh(createToothedGearGeometry(gs.r, gs.inR, gs.teeth, 0.05), this.brassMat);
      g.rotation.x = Math.PI / 2;
      g.position.set(gs.x, 0.12, gs.z);
      g.userData = { dir: gs.dir };
      this.coreGroup.add(g);
      this.coreGears.push(g);
    });

    // Layer 3 Centerpiece: Hydraulic Elevating Glowing Vintage Borosilicate Vacuum Tube + Master Wire!
    // Retracted cleanly inside core during Layers 1 & 2 (ZERO poking through closed brass doors!)
    this.coreLiftGroup = new THREE.Group();
    this.coreLiftGroup.position.set(0, -0.58, 0);
    this.coreLiftGroup.visible = false;
    this.coreGroup.add(this.coreLiftGroup);

    this.vacuumTube = new THREE.Group();
    this.vacuumTube.position.set(0, 0.12, 0);
    this.coreLiftGroup.add(this.vacuumTube);

    const tubeBase = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.27, 0.14, 18), this.brassMat);
    tubeBase.position.y = 0.07;
    this.vacuumTube.add(tubeBase);

    // Sculpted Glowing Amber Tungsten Filament Coil inside crisp transparent radio-tube glass!
    this.filamentMat = new THREE.MeshBasicMaterial({ color: 0xffb848 });
    const filPts = [];
    for (let i = 0; i <= 28; i++) {
      const k = i / 28;
      const a = k * 5.0 * Math.PI * 2;
      filPts.push(new THREE.Vector3(Math.cos(a) * 0.065, 0.16 + k * 0.34, Math.sin(a) * 0.065));
    }
    const filCoil = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(filPts), 36, 0.015, 6, false), this.filamentMat);
    this.vacuumTube.add(filCoil);

    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xfff4df,
      transparent: true,
      opacity: 0.19,
      roughness: 0.04,
      metalness: 0.05,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
    });
    const glassDome = new THREE.Mesh(new THREE.CylinderGeometry(0.20, 0.20, 0.44, 22), glassMat);
    glassDome.position.y = 0.36;
    this.vacuumTube.add(glassDome);
    const glassCap = new THREE.Mesh(
      new THREE.SphereGeometry(0.20, 22, 10, 0, Math.PI * 2, 0, Math.PI * 0.5),
      glassMat
    );
    glassCap.position.y = 0.58;
    this.vacuumTube.add(glassCap);

    // Master Detonator Wire arching right over the Elevated Vacuum Tube!
    this.masterWire = this._createCuttableWire(-0.92, 0.92, 0.36, 0.24, t.wires.master, 0.044);
    this.coreLiftGroup.add(this.masterWire.group);

    // Layer 1 Outer Twin Sliding Brushed-Brass Wing Armor Doors with Engraved "MK-IV · 1964" Serial Plaque!
    this.blastShieldL = new THREE.Group();
    this.blastShieldL.position.set(-0.59, 0.24, 0);
    this.coreGroup.add(this.blastShieldL);
    const plateL = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.07, 0.96), this.brassMat);
    plateL.castShadow = true;
    this.blastShieldL.add(plateL);
    // Corner brass bolts on Left Wing Door
    [[-0.48, -0.38], [-0.48, 0.38], [0.44, -0.38], [0.44, 0.38]].forEach(([bx, bz]) => {
      const bolt = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.036, 0.04, 6), this.gunmetalMat);
      bolt.position.set(bx, 0.045, bz);
      this.blastShieldL.add(bolt);
    });

    this.blastShieldR = new THREE.Group();
    this.blastShieldR.position.set(0.59, 0.24, 0);
    this.coreGroup.add(this.blastShieldR);
    const plateR = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.07, 0.96), this.brassMat);
    plateR.castShadow = true;
    this.blastShieldR.add(plateR);
    [[-0.44, -0.38], [-0.44, 0.38], [0.48, -0.38], [0.48, 0.38]].forEach(([bx, bz]) => {
      const bolt = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.036, 0.04, 6), this.gunmetalMat);
      bolt.position.set(bx, 0.045, bz);
      this.blastShieldR.add(bolt);
    });

    // Engraved Brass "MK-IV · 1964" Caution Plaque spanning cleanly over the closed door seam!
    this.serialPlaque = new THREE.Mesh(
      new THREE.BoxGeometry(1.36, 0.03, 0.44),
      new THREE.MeshStandardMaterial({ map: t.serialPlate, metalness: 0.65, roughness: 0.28 })
    );
    this.serialPlaque.position.set(0, 0.285, 0);
    this.coreGroup.add(this.serialPlaque);

    // Recessed Brass Piano-Hinge & Twin Scissor-Stays supporting the open suitcase lid!
    const hinge = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, W - 0.36, 10), this.brassMat);
    hinge.rotation.z = Math.PI / 2;
    hinge.position.set(0, H + 0.03, -D * 0.5 + 0.04);
    this.briefcase.add(hinge);

    // Dummy hatchPivot reference kept cleanly zeroed
    this.hatchPivot = new THREE.Group();
    this.coreGroup.add(this.hatchPivot);

    // ---- ZONE 3A: 4 TAUT BRAIDED COPPER WIRES (LEFT MIDDLE, `x = -1.25 .. +0.08`) ----
    this.wires = [];
    const wireSpecs = [
      { z: 0.48, tex: t.wires.red },
      { z: 0.74, tex: t.wires.gold },
      { z: 1.00, tex: t.wires.emerald },
      { z: 1.26, tex: t.wires.slate },
    ];
    wireSpecs.forEach((ws) => {
      const wObj = this._createCuttableWire(-1.26, 0.06, H + 0.07, ws.z, ws.tex, 0.036);
      this.briefcase.add(wObj.group);
      this.wires.push(wObj);
    });

    // Electric Pulse Bead that visibly races along the active wire into its center clamp!
    this.pulseOrb = new THREE.Mesh(
      new THREE.SphereGeometry(0.068, 12, 12),
      new THREE.MeshBasicMaterial({ color: 0xffe488 })
    );
    this.pulseOrb.visible = false;
    this.briefcase.add(this.pulseOrb);

    // ---- ZONE 3B: ORNATE BRASS ANALOG STEAM PRESSURE GAUGE & VALVE (RIGHT MIDDLE, `x = +0.84, z = +0.84`) ----
    this.gaugeGroup = new THREE.Group();
    this.gaugeGroup.position.set(0.84, H + 0.14, 0.84);
    this.briefcase.add(this.gaugeGroup);

    const dialTilted = new THREE.Group();
    dialTilted.rotation.x = 0.34;
    this.gaugeGroup.add(dialTilted);

    const gaugeCasing = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.50, 0.18, 28), this.brassMat);
    gaugeCasing.castShadow = true;
    dialTilted.add(gaugeCasing);

    const dialFace = new THREE.Mesh(
      new THREE.CircleGeometry(0.41, 28),
      new THREE.MeshStandardMaterial({ map: t.gaugeDial, roughness: 0.4 })
    );
    dialFace.rotation.x = -Math.PI / 2;
    dialFace.position.y = 0.095;
    dialTilted.add(dialFace);

    // Real 3D Pivoting Crimson Needle inside the Glass-Domed Gauge!
    this.needlePivot = new THREE.Group();
    this.needlePivot.position.y = 0.11;
    dialTilted.add(this.needlePivot);
    const needle = new THREE.Mesh(
      new THREE.BoxGeometry(0.028, 0.018, 0.31),
      new THREE.MeshStandardMaterial({ color: 0xc91826, roughness: 0.3 })
    );
    needle.position.z = -0.11;
    this.needlePivot.add(needle);
    const needlePin = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.03, 12), this.brassMat);
    this.needlePivot.add(needlePin);

    // Clearcoat Glass Dome over Dial
    const dialGlass = new THREE.Mesh(
      new THREE.SphereGeometry(0.42, 24, 10, 0, Math.PI * 2, 0, Math.PI * 0.32),
      new THREE.MeshPhysicalMaterial({
        color: 0xfffaf0,
        transparent: true,
        opacity: 0.24,
        roughness: 0.05,
        clearcoat: 1.0,
      })
    );
    dialGlass.position.y = -0.14;
    dialTilted.add(dialGlass);

    // Sculpted 4-Spoke Brass Hydraulic Valve Wheel tucked cleanly upper-right of Gauge (ZERO overlap with Switch 4!)
    this.valveWheel = new THREE.Group();
    this.valveWheel.position.set(0.40, 0.14, -0.34);
    this.gaugeGroup.add(this.valveWheel);
    const wheelStem = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 0.22, 10), this.brassMat);
    wheelStem.position.y = -0.09;
    this.valveWheel.add(wheelStem);
    const wheelRim = new THREE.Mesh(
      new THREE.TorusGeometry(0.19, 0.028, 10, 22),
      new THREE.MeshStandardMaterial({ color: 0xb81a28, roughness: 0.35, metalness: 0.2 })
    );
    wheelRim.rotation.x = Math.PI / 2;
    this.valveWheel.add(wheelRim);
    for (let s = 0; s < 2; s++) {
      const spoke = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.36, 6), this.brassMat);
      spoke.rotation.z = Math.PI / 2;
      spoke.rotation.y = s * (Math.PI / 2);
      this.valveWheel.add(spoke);
    }

    // Copper Exhaust Vent Pipe + Volumetric GLSL Steam Plume neatly beside left upper shoulder of Gauge!
    const ventPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.075, 0.30, 12), this.brassMat);
    ventPipe.position.set(-0.44, 0.08, -0.36);
    this.gaugeGroup.add(ventPipe);

    this.steamMat = createSteamPlumeMaterial();
    this.steamPlume = new THREE.Mesh(new THREE.ConeGeometry(0.38, 1.38, 18, 1, true), this.steamMat);
    this.steamPlume.position.set(-0.44, 0.88, -0.36);
    this.steamPlume.rotation.x = Math.PI;
    this.gaugeGroup.add(this.steamPlume);

    // ---- ZONE 4: 4 SWISS-HOROLOGY BEVELED BRASS & CRIMSON BAKELITE TOGGLE SWITCHES (`z = +1.56`) ----
    this.switches = [];
    const switchXs = [-1.05, -0.35, 0.35, 1.05];
    switchXs.forEach((sx) => {
      const swGroup = new THREE.Group();
      swGroup.position.set(sx, H + 0.06, 1.56);
      this.briefcase.add(swGroup);

      // Stepped beveled dark-gunmetal base + inset brushed-brass faceplate with 4 corner screws!
      const baseBezel = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.055, 0.46), this.gunmetalMat);
      swGroup.add(baseBezel);
      const plate = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.032, 0.38), this.brassMat);
      plate.position.y = 0.034;
      swGroup.add(plate);
      [[-0.17, -0.14], [0.17, -0.14], [-0.17, 0.14], [0.17, 0.14]].forEach(([rx, rz]) => {
        const screw = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.02, 6), this.gunmetalMat);
        screw.position.set(rx, 0.052, rz);
        swGroup.add(screw);
      });

      // Hexagonal machined brass lock-nut collar
      const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.095, 0.065, 6), this.gunmetalMat);
      collar.position.y = 0.068;
      swGroup.add(collar);
      const bushing = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.056, 0.05, 12), this.brassMat);
      bushing.position.y = 0.095;
      swGroup.add(bushing);

      // Pivoting Sculpted Chrome-Brass & Crimson Bakelite Toggle Bat Handle!
      const leverPivot = new THREE.Group();
      leverPivot.position.y = 0.085;
      leverPivot.rotation.x = -0.58; // Armed UP
      swGroup.add(leverPivot);

      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.030, 0.020, 0.22, 10), this.brassMat);
      shaft.position.y = 0.11;
      leverPivot.add(shaft);

      const knob = new THREE.Mesh(
        new THREE.SphereGeometry(0.066, 14, 12),
        new THREE.MeshPhysicalMaterial({ color: 0xc21928, roughness: 0.16, metalness: 0.1, clearcoat: 0.9 })
      );
      knob.position.y = 0.23;
      knob.castShadow = true;
      leverPivot.add(knob);

      // Ornate Brass-Rimmed Glass Indicator Jewel Lamp directly behind each toggle switch
      const jewelBezel = new THREE.Mesh(new THREE.TorusGeometry(0.052, 0.014, 8, 16), this.brassMat);
      jewelBezel.rotation.x = Math.PI / 2;
      jewelBezel.position.set(0, 0.058, -0.145);
      swGroup.add(jewelBezel);

      const jewelMat = new THREE.MeshStandardMaterial({
        color: 0xd99028,
        emissive: 0xffa828,
        emissiveIntensity: 0.35,
        roughness: 0.14,
      });
      const jewel = new THREE.Mesh(new THREE.SphereGeometry(0.046, 12, 10), jewelMat);
      jewel.position.set(0, 0.062, -0.145);
      swGroup.add(jewel);

      this.switches.push({
        group: swGroup,
        leverPivot,
        jewelMat,
        flipped: false,
        targetAngle: -0.58,
      });
    });

    // ---- COMEDIC 3D ENDING DIORAMA PROPS (Positioned cleanly forward of Flip-Clock!) ----
    this.defusedTrophy = buildDefusedTrophy(this.brassMat, t.flagDefused);
    this.defusedTrophy.position.set(0, 0.14, 0.32);
    this.defusedTrophy.scale.set(0.001, 0.001, 0.001);
    this.defusedTrophy.visible = false;
    this.coreGroup.add(this.defusedTrophy);

    this.explodedProps = buildExplodedComedyProps(this.brassMat, t.flagBang);
    this.explodedProps.position.set(0, 0.12, 0.24);
    this.explodedProps.scale.set(0.001, 0.001, 0.001);
    this.explodedProps.visible = false;
    this.coreGroup.add(this.explodedProps);
  }

  // Builds a physical 2-half braided 3D copper wire that SNAPS & RECOILS cleanly when cut!
  _createCuttableWire(x0, x1, y, z, wireTex, radius = 0.036) {
    const group = new THREE.Group();
    const midX = (x0 + x1) * 0.5;

    // Left & Right Knurled Brass Binding Terminals + Precision Machined Brass Cutting Anvil Bridge!
    [x0, x1].forEach((tx) => {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.074, 0.11, 14), this.brassMat);
      post.position.set(tx, y + 0.04, z);
      group.add(post);
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.03, 6), this.gunmetalMat);
      cap.position.set(tx, y + 0.105, z);
      group.add(cap);
    });
    const clampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.088, 0.05, 12), this.brassMat);
    clampBase.position.set(midX, y + 0.025, z);
    group.add(clampBase);
    const clampCollar = new THREE.Mesh(new THREE.TorusGeometry(0.052, 0.012, 8, 16), this.brassMat);
    clampCollar.rotation.y = Math.PI / 2;
    clampCollar.position.set(midX, y + 0.085, z);
    group.add(clampCollar);

    const wireMat = new THREE.MeshStandardMaterial({
      map: wireTex,
      roughness: 0.62,
      metalness: 0.18,
    });
    const copperTipMat = new THREE.MeshStandardMaterial({
      color: 0xe89c54,
      metalness: 0.92,
      roughness: 0.25,
    });

    // Left Wire Half (pivots cleanly at x0 to recoil upward when snipped!)
    const leftPivot = new THREE.Group();
    leftPivot.position.set(x0, y + 0.08, z);
    group.add(leftPivot);
    const halfLen = (x1 - x0) * 0.5;
    const lCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(halfLen * 0.48, 0.09, 0.02),
      new THREE.Vector3(halfLen, 0.07, 0),
    ]);
    const lMesh = new THREE.Mesh(new THREE.TubeGeometry(lCurve, 12, radius, 8, false), wireMat);
    lMesh.castShadow = true;
    leftPivot.add(lMesh);
    const lTip = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.72, radius * 0.72, 0.05, 8), copperTipMat);
    lTip.rotation.z = Math.PI / 2;
    lTip.position.set(halfLen + 0.01, 0.07, 0);
    leftPivot.add(lTip);

    // Right Wire Half (pivots cleanly at x1 to recoil upward when snipped!)
    const rightPivot = new THREE.Group();
    rightPivot.position.set(x1, y + 0.08, z);
    group.add(rightPivot);
    const rCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(-halfLen * 0.48, 0.09, -0.02),
      new THREE.Vector3(-halfLen, 0.07, 0),
    ]);
    const rMesh = new THREE.Mesh(new THREE.TubeGeometry(rCurve, 12, radius, 8, false), wireMat);
    rMesh.castShadow = true;
    rightPivot.add(rMesh);
    const rTip = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.72, radius * 0.72, 0.05, 8), copperTipMat);
    rTip.rotation.z = Math.PI / 2;
    rTip.position.set(-halfLen - 0.01, 0.07, 0);
    rightPivot.add(rTip);

    return {
      group,
      leftPivot,
      rightPivot,
      x0,
      x1,
      midX,
      y: y + 0.14,
      z,
      cut: false,
      recoil: 0,
    };
  }

  _buildParticles() {
    this.particles = [];
    const geo = new THREE.PlaneGeometry(0.14, 0.14);
    for (let i = 0; i < 96; i++) {
      const mat = new THREE.MeshBasicMaterial({
        map: this.textures.spark,
        color: 0xffe28c,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      });
      const m = new THREE.Mesh(geo, mat);
      m.visible = false;
      this.scene.add(m);
      this.particles.push({ mesh: m, vx: 0, vy: 0, vz: 0, life: 0, maxLife: 1, spin: 0, isSmoke: false, gravity: 4.5 });
    }
  }

  spawnBurst(x, y, z, colorHex = 0xffe084, count = 18, speed = 2.8, isSmoke = false) {
    let spawned = 0;
    for (let i = 0; i < this.particles.length && spawned < count; i++) {
      const p = this.particles[i];
      if (p.life <= 0) {
        p.life = isSmoke ? (1.1 + Math.random() * 0.7) : (0.42 + Math.random() * 0.36);
        p.maxLife = p.life;
        p.isSmoke = isSmoke;
        p.gravity = isSmoke ? -0.9 : 4.8;
        p.mesh.position.set(x + (Math.random() - 0.5) * 0.25, y, z + (Math.random() - 0.5) * 0.25);
        const a = Math.random() * Math.PI * 2;
        const sp = speed * (0.35 + Math.random() * 0.8);
        p.vx = Math.cos(a) * sp;
        p.vy = isSmoke ? (0.45 + Math.random() * 0.65) : (1.1 + Math.random() * speed * 0.85);
        p.vz = Math.sin(a) * sp;
        p.spin = (Math.random() - 0.5) * (isSmoke ? 1.8 : 9.0);
        p.mesh.material.map = isSmoke ? this.textures.smoke : this.textures.spark;
        p.mesh.material.blending = isSmoke ? THREE.NormalBlending : THREE.AdditiveBlending;
        p.mesh.material.color.setHex(colorHex);
        p.mesh.material.opacity = isSmoke ? 0.62 : 1.0;
        p.mesh.scale.setScalar(isSmoke ? (2.2 + Math.random() * 1.4) : (0.55 + Math.random() * 0.65));
        p.mesh.visible = true;
        spawned++;
      }
    }
  }

  resetBriefcase(totalSec = 42) {
    this.layerOpen = 1;
    this.hatchAngle = 0;
    this.shieldSlide = 0;
    this.blastShieldL.position.x = -0.59;
    this.blastShieldR.position.x = 0.59;
    this.blastShieldL.visible = true;
    this.blastShieldR.visible = true;
    this.serialPlaque.visible = true;
    this.cutters.rotation.set(0, 0.62, 0);

    this.faceplate.material = this.gunmetalMat;
    this.coreLiftGroup.visible = false;
    this.coreLiftGroup.position.y = -0.58;
    this.vacuumTube.visible = true;
    this.masterWire.group.visible = true;
    this.defusedTrophy.visible = false;
    this.defusedTrophy.scale.set(0.001, 0.001, 0.001);
    this.explodedProps.visible = false;
    this.explodedProps.scale.set(0.001, 0.001, 0.001);

    this.endingMode = 'none';
    this.endingPop = 0;
    this.gaugeNeedleVal = 0.22;
    this.steamIntensity = 0;
    this.steamCalm = 0;
    this.valveHold = false;
    this.cuttersAnim = 0;
    this.cutters.position.copy(this.cuttersRestPos);
    this.cutters.rotation.set(0, 0.35, 0);
    this.shake = 0;
    this.targetHalo.visible = false;
    this.pulseOrb.visible = false;

    this.switches.forEach((sw) => {
      sw.flipped = false;
      sw.targetAngle = -0.58;
      sw.leverPivot.rotation.x = -0.58;
      sw.jewelMat.color.setHex(0xd99028);
      sw.jewelMat.emissive.setHex(0xffa828);
      sw.jewelMat.emissiveIntensity = 0.35;
    });

    [...this.wires, this.masterWire].forEach((w) => {
      w.cut = false;
      w.recoil = 0;
      w.leftPivot.rotation.set(0, 0, 0);
      w.rightPivot.rotation.set(0, 0, 0);
    });

    const sec = Math.max(0, Math.floor(totalSec));
    this.textures.clockDisplay.update(`00:${String(sec).padStart(2, '0')}`, false, false);
  }

  openLayer(layerNum) {
    if (layerNum <= this.layerOpen) return;
    this.layerOpen = layerNum;
    this.shake = 0.12;
    this.spawnBurst(0, 0.92, -0.12, 0xffe494, 20, 2.8, false);
    this.spawnBurst(0, 0.85, -0.12, 0xf2ebe0, 8, 1.2, true);
  }

  getEventWorldPos(ev) {
    const baseZ = this.briefcase.position.z;
    const baseY = this.briefcase.position.y + 0.72;
    if (ev.type === 'switch') {
      const sw = this.switches[ev.target % this.switches.length];
      return new THREE.Vector3(sw.group.position.x, baseY + 0.04, sw.group.position.z + baseZ);
    }
    if (ev.type === 'wire') {
      const w = this.wires[ev.target % this.wires.length];
      return new THREE.Vector3(w.midX, baseY + 0.04, w.z + baseZ);
    }
    if (ev.type === 'steam') {
      return new THREE.Vector3(this.gaugeGroup.position.x, baseY + 0.25, this.gaugeGroup.position.z + baseZ);
    }
    // Master Detonator Wire inside the Vacuum-Tube Core!
    return new THREE.Vector3(0, baseY + 0.42, -0.32 + baseZ);
  }

  triggerSwitch(idx, perfect = true) {
    const sw = this.switches[idx % this.switches.length];
    sw.flipped = !sw.flipped;
    sw.targetAngle = sw.flipped ? 0.58 : -0.58;
    sw.jewelMat.color.setHex(0x28b86a);
    sw.jewelMat.emissive.setHex(0x42e88a);
    sw.jewelMat.emissiveIntensity = 0.95;
    const p = this.getEventWorldPos({ type: 'switch', target: idx });
    this.spawnBurst(p.x, p.y, p.z, perfect ? 0xffe48c : 0xfff4d4, perfect ? 16 : 9, 2.4);
  }

  triggerWireCut(idx, isMaster = false, perfect = true) {
    const w = isMaster ? this.masterWire : this.wires[idx % this.wires.length];
    w.cut = true;
    const p = this.getEventWorldPos({ type: isMaster ? 'master' : 'wire', target: idx });
    this.cuttersTarget.copy(p);
    this.cuttersAnim = 0.001;
    this.shake = isMaster ? 0.16 : 0.07;
    this.spawnBurst(p.x, p.y + 0.05, p.z, 0xffe484, isMaster ? 32 : 20, isMaster ? 3.8 : 2.8);
    if (isMaster) {
      this.spawnBurst(p.x, p.y + 0.05, p.z, 0xff3b4e, 14, 3.0);
    }
  }

  setSteamHold(active) {
    this.valveHold = active;
    if (active) {
      const p = this.getEventWorldPos({ type: 'steam' });
      this.spawnBurst(p.x, p.y, p.z, 0xffe494, 10, 1.8);
    }
  }

  triggerMissSpark(ev) {
    this.shake = 0.18;
    const p = ev ? this.getEventWorldPos(ev) : new THREE.Vector3(0, 0.9, 0.2);
    this.spawnBurst(p.x, p.y, p.z, 0xff283e, 18, 3.2);
    this.spawnBurst(p.x, p.y + 0.1, p.z, 0x3b3532, 6, 1.1, true);
  }

  enterEnding(exploded, rank) {
    this.targetHalo.visible = false;
    this.pulseOrb.visible = false;
    this.valveHold = false;
    this.steamIntensity = 0;
    this.layerOpen = 3;
    this.endingMode = exploded ? 'exploded' : 'defused';
    this.endingPop = 0.001;

    // Retract wire-cutters cleanly back to desk & hide master wire/tube so Trophy/BANG diorama is 100% spotless!
    this.cuttersAnim = 0;
    this.cutters.position.copy(this.cuttersRestPos);
    this.cutters.rotation.set(0, 0.35, 0);
    this.coreLiftGroup.visible = false;
    this.masterWire.group.visible = false;
    this.vacuumTube.visible = false;

    if (exploded) {
      this.textures.clockDisplay.update('00:00', true, false);
      this.faceplate.material = this.charredMat;
      this.explodedProps.visible = true;
      this.shake = 0.32;
      this.spawnBurst(0, 1.0, -0.1, 0xff7c2e, 24, 3.8, false);
      this.spawnBurst(0, 1.05, -0.1, 0x4a4440, 18, 1.5, true);
    } else {
      this.textures.clockDisplay.update('00:01', false, true);
      this.defusedTrophy.visible = true;
      this.spawnBurst(0, 1.45, -0.1, 0xffe488, 30, 3.6, false);
      this.spawnBurst(0, 1.35, -0.1, 0xd81c36, 12, 3.0, false);
      if (rank === 'B') {
        this.spawnBurst(-0.6, 0.9, 0.6, 0x807872, 6, 0.8, true);
      }
    }
  }

  update(dt, time, beat, mode, nextCue, alarmLevel, remSeconds) {
    this.shake = Math.max(0, this.shake - dt * 1.4);

    // 1. Update Live Split-Flap Countdown Clock Display
    if (mode === 'playing') {
      const sec = Math.max(1, Math.ceil(remSeconds));
      this.textures.clockDisplay.update(`00:${String(sec).padStart(2, '0')}`, sec <= 10, false);
    }

    // 2. Smoothly Slide Brass Wing Armor Doors open at Layer 2 (revealing ALL 3 spinning gears cleanly!)
    //    and hydraulically elevate the Glowing Vacuum Tube + Master Detonator Wire at Layer 3!
    const targetShield = this.layerOpen >= 2 ? 1.18 : 0.0;
    this.shieldSlide = THREE.MathUtils.lerp(this.shieldSlide, targetShield, Math.min(1, dt * 6.5));
    this.blastShieldL.position.x = -0.59 - this.shieldSlide;
    this.blastShieldR.position.x = 0.59 + this.shieldSlide;
    const hideDoors = this.shieldSlide > 1.05;
    this.blastShieldL.visible = !hideDoors;
    this.blastShieldR.visible = !hideDoors;
    this.serialPlaque.visible = this.layerOpen < 2;

    if (this.layerOpen >= 3 && this.endingMode === 'none') {
      this.coreLiftGroup.visible = true;
      this.coreLiftGroup.position.y = THREE.MathUtils.lerp(this.coreLiftGroup.position.y, 0.0, Math.min(1, dt * 7.5));
    }

    // 3. Spin Meshing Brass Clockwork Gears synced to Beat & Tension!
    const gearSpeed = mode === 'playing' ? (this.layerOpen === 3 ? 2.4 : 1.35) : 0.35;
    this.coreGears.forEach((g) => {
      g.rotation.z += dt * gearSpeed * g.userData.dir;
    });

    // 4. Animate Vacuum-Tube Filament & Warning Lamps on Beat (Core light stays dark under sealed Layer 1 doors -> dramatic Layer 2 ignition!)
    const beatFrac = beat - Math.floor(beat);
    const beatPulse = Math.pow(Math.max(0, 1 - beatFrac * 2.5), 2);
    const dangerPulse = mode === 'playing' && remSeconds <= 10 ? 1.0 : 0.35;
    this.warnLamps.forEach((m, i) => {
      const blink = Math.floor(beat) % 2 === i ? 1.0 : 0.25;
      m.emissiveIntensity = mode === 'playing' ? (0.35 + blink * 0.95 * dangerPulse) : (0.3 + Math.sin(time * 2.5 + i) * 0.2);
    });
    const coreOpenFactor = this.layerOpen >= 2 ? 1.0 : 0.06;
    this.coreLight.intensity = (1.15 + beatPulse * 1.15 + alarmLevel * 1.4) * coreOpenFactor;
    this.coreLight.color.setHex(alarmLevel > 0.35 ? 0xff2838 : 0xffaa44);

    // 5. Animate Bakelite Toggle Switches & Recoiling Snipped 3D Copper Wires!
    this.switches.forEach((sw) => {
      sw.leverPivot.rotation.x = THREE.MathUtils.lerp(sw.leverPivot.rotation.x, sw.targetAngle, Math.min(1, dt * 18));
    });

    [...this.wires, this.masterWire].forEach((w) => {
      if (w.cut) {
        w.recoil = THREE.MathUtils.lerp(w.recoil, 1.0, Math.min(1, dt * 14));
        const wobble = Math.sin(time * 12 + w.z * 5) * 0.04 * (1 - Math.min(1, w.recoil * 0.6));
        w.leftPivot.rotation.z = w.recoil * 0.62 + wobble;
        w.leftPivot.rotation.y = w.recoil * 0.28;
        w.rightPivot.rotation.z = -w.recoil * 0.62 - wobble;
        w.rightPivot.rotation.y = -w.recoil * 0.28;
      }
    });

    // 6. Animate Analog Pressure Gauge Needle, Brass Valve Wheel & GLSL Steam Plume!
    const steamCueActive = nextCue && nextCue.type === 'steam';
    const targetNeedle = this.valveHold ? 0.16 : (steamCueActive ? 0.94 : 0.26 + Math.sin(time * 3.2) * 0.05);
    this.gaugeNeedleVal = THREE.MathUtils.lerp(this.gaugeNeedleVal, targetNeedle, Math.min(1, dt * (this.valveHold ? 6 : 8)));
    const tremble = steamCueActive && !this.valveHold ? Math.sin(time * 42) * 0.06 : 0;
    // Map [0..1] across dial arc (+1.95 rad safe left -> -1.95 rad crimson redline right)
    this.needlePivot.rotation.y = THREE.MathUtils.lerp(1.95, -1.95, this.gaugeNeedleVal) + tremble;

    const targetSteam = steamCueActive ? (this.valveHold ? 0.45 : 1.0) : 0.0;
    this.steamIntensity = THREE.MathUtils.lerp(this.steamIntensity, targetSteam, Math.min(1, dt * 8));
    this.steamCalm = THREE.MathUtils.lerp(this.steamCalm, this.valveHold ? 1.0 : 0.0, Math.min(1, dt * 8));
    this.steamMat.uniforms.uTime.value = time;
    this.steamMat.uniforms.uIntensity.value = this.steamIntensity;
    this.steamMat.uniforms.uCalm.value = this.steamCalm;
    this.steamPlume.visible = this.steamIntensity > 0.02;

    if (this.valveHold) {
      this.valveWheel.rotation.y += dt * 5.2;
      this.valveWheel.position.y = THREE.MathUtils.lerp(this.valveWheel.position.y, 0.10, dt * 12);
    } else {
      this.valveWheel.position.y = THREE.MathUtils.lerp(this.valveWheel.position.y, 0.16, dt * 12);
    }

    // 7. Animate Diegetic Target Halo & Racing Electric Pulse Bead on Active Wire!
    if (mode === 'playing' && nextCue) {
      const diff = nextCue.beat - beat;
      if (diff <= 1.85 && diff >= -0.45) {
        const pos = this.getEventWorldPos(nextCue);
        this.targetHalo.visible = true;
        this.targetHalo.position.set(pos.x, pos.y + 0.06, pos.z);
        const norm = THREE.MathUtils.clamp(diff / 1.85, 0, 1);
        const scale = 0.56 + norm * 1.45;
        this.outerCueRing.scale.setScalar(scale);
        this.outerCueRing.material.color.setHex(diff <= 0.24 ? 0xfff5c4 : 0xffd268);

        // Highlight active switch jewel brightly
        if (nextCue.type === 'switch') {
          const sw = this.switches[nextCue.target % this.switches.length];
          sw.jewelMat.emissive.setHex(0xffe070);
          sw.jewelMat.emissiveIntensity = 1.2 + beatPulse * 0.8;
        }

        // Race Electric Current Pulse Orb along active wire right to center clamp on Beat!
        if (nextCue.type === 'wire' || nextCue.type === 'master') {
          const w = nextCue.type === 'master' ? this.masterWire : this.wires[nextCue.target % this.wires.length];
          if (!w.cut) {
            this.pulseOrb.visible = true;
            const travel = THREE.MathUtils.clamp(1 - diff / 1.65, 0, 1);
            const px = THREE.MathUtils.lerp(w.x0, w.midX, travel);
            const py = nextCue.type === 'master' ? (this.coreGroup.position.y + 0.44) : (w.y + 0.02);
            const pz = nextCue.type === 'master' ? this.coreGroup.position.z + 0.24 : w.z;
            this.pulseOrb.position.set(px, py, pz);
          } else {
            this.pulseOrb.visible = false;
          }
        } else {
          this.pulseOrb.visible = false;
        }
      } else {
        this.targetHalo.visible = false;
        this.pulseOrb.visible = false;
      }
    } else {
      this.targetHalo.visible = false;
      this.pulseOrb.visible = false;
    }

    // 8. Animate Grounded Forged-Steel Spy Wire-Cutters Swoop & Jaw-Snip!
    if (this.cuttersAnim > 0) {
      this.cuttersAnim += dt * 2.6;
      const a = this.cuttersAnim;
      if (a < 0.42) {
        // Swoop straight onto the target wire clamp with jaws open!
        const k = a / 0.42;
        const ease = 1 - Math.pow(1 - k, 3);
        this.cutters.position.lerpVectors(this.cuttersRestPos, new THREE.Vector3(this.cuttersTarget.x, this.cuttersTarget.y + 0.14, this.cuttersTarget.z + 0.36), ease);
        this.cutters.rotation.set(-0.28 * ease, THREE.MathUtils.lerp(0.35, 0.0, ease), 0);
        this.cutters.userData.halfL.rotation.y = 0.28 * ease;
        this.cutters.userData.halfR.rotation.y = -0.28 * ease;
      } else if (a < 0.62) {
        // Crisp SNIP closure!
        const k = (a - 0.42) / 0.20;
        const jaw = THREE.MathUtils.lerp(0.28, -0.04, k);
        this.cutters.userData.halfL.rotation.y = jaw;
        this.cutters.userData.halfR.rotation.y = -jaw;
      } else if (a < 1.15) {
        // Glide cleanly back onto the emerald desk mat!
        const k = (a - 0.62) / 0.53;
        const ease = k * k * (3 - 2 * k);
        this.cutters.position.lerpVectors(new THREE.Vector3(this.cuttersTarget.x, this.cuttersTarget.y + 0.14, this.cuttersTarget.z + 0.36), this.cuttersRestPos, ease);
        this.cutters.rotation.set(-0.28 * (1 - ease), THREE.MathUtils.lerp(0.0, 0.62, ease), 0);
        this.cutters.userData.halfL.rotation.y = 0;
        this.cutters.userData.halfR.rotation.y = 0;
      } else {
        this.cuttersAnim = 0;
        this.cutters.position.copy(this.cuttersRestPos);
        this.cutters.rotation.set(0, 0.62, 0);
      }
    }

    // 9. Animate Comedic 3D Ending Dioramas (Springy Pop-Up!)
    if (this.endingMode !== 'none') {
      this.endingPop = Math.min(1, this.endingPop + dt * 2.4);
      const bounce = this.endingPop < 1
        ? 1 - Math.pow(1 - this.endingPop, 3) + Math.sin(this.endingPop * Math.PI * 2.2) * 0.14 * (1 - this.endingPop)
        : 1.0;

      if (this.endingMode === 'defused') {
        this.defusedTrophy.scale.setScalar(Math.max(0.01, bounce * 0.84));
        this.defusedTrophy.rotation.y = Math.sin(time * 1.4) * 0.18;
      } else {
        this.explodedProps.scale.setScalar(Math.max(0.01, bounce));
        this.explodedProps.userData.springs.forEach((sp) => {
          sp.rotation.z = Math.sin(time * 5.4 + sp.userData.phase) * 0.22;
          sp.rotation.x = Math.cos(time * 4.2 + sp.userData.phase) * 0.18;
        });
        this.explodedProps.userData.flag.rotation.y = Math.sin(time * 3.0) * 0.16;
        // Occasional lazy soot smoke puff!
        if (Math.random() < dt * 2.2) {
          this.spawnBurst((Math.random() - 0.5) * 0.6, 0.9, -0.1, 0x524c48, 1, 0.5, true);
        }
      }
    }

    // 10. Update Spark, Confetti & Smoke Particles
    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];
      if (p.life > 0) {
        p.life -= dt;
        if (p.life <= 0) {
          p.mesh.visible = false;
          continue;
        }
        p.vy -= p.gravity * dt;
        p.mesh.position.x += p.vx * dt;
        p.mesh.position.y += p.vy * dt;
        p.mesh.position.z += p.vz * dt;
        p.mesh.rotation.z += p.spin * dt;
        const frac = p.life / p.maxLife;
        p.mesh.material.opacity = frac * (p.isSmoke ? 0.55 : 0.95);
        if (p.isSmoke) {
          p.mesh.scale.multiplyScalar(1 + dt * 0.55);
        } else {
          p.mesh.scale.setScalar(0.3 + frac * 0.7);
        }
      }
    }
  }
}
