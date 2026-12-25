// Real-time 3D "Cairo window": a sill with a laptop, a glass of tea and a
// plant, and the city outside (Cairo Tower, mosques, palms, the Nile, a
// felucca, the pyramids in the haze). setProgress(0..1) goes day → night.
//
// Everything is built from primitives — there are no model files to download.
// Static pieces are merged per material, so the whole city is a few draw calls.

import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const C = {
  cream: 0xf4efe4,
  paper: 0xfaf6ec,
  sand: 0xeadfc8,
  stone: 0xd9c49b,
  clay: 0xc98d5f,
  wood: 0x8a5a36,
  ink: 0x1c1917,
  accent: 0xe8590c,
  green: 0x4f6b3a,
  leaf: 0x6d8a4a,
  tea: 0x9b3b10,
  teal: 0x2f5d62,
};

/* day → golden hour → dusk → night.
   key = soft light on the city, beam = sunlight through the window (shadows) */
const KEYS = [
  { at: 0.0, top: 0xb4d6e2, low: 0xf8e9ca, sun: 0xfff1d6, key: 1.9, hemi: 1.7, beam: 2.6, wall: 0xf4efe4 },
  { at: 0.38, top: 0xf1b27a, low: 0xfbd9a0, sun: 0xffb066, key: 1.8, hemi: 1.2, beam: 3.4, wall: 0xe6c7a6 },
  { at: 0.6, top: 0x3d3052, low: 0xd9663a, sun: 0xff7a3d, key: 0.9, hemi: 0.75, beam: 0.8, wall: 0x5b4039 },
  { at: 0.82, top: 0x0d1020, low: 0x2a2236, sun: 0x8fa6ff, key: 0.45, hemi: 0.45, beam: 0.3, wall: 0x1d1719 },
  { at: 1.0, top: 0x0d0c10, low: 0x141210, sun: 0x8fa6ff, key: 0.35, hemi: 0.4, beam: 0.3, wall: 0x141210 },
];

const SUN_Z = -60;
const GROUND = -5.2;

const { lerp } = THREE.MathUtils;
const clamp01 = (v) => Math.min(1, Math.max(0, v));
const smooth = (a, b, v) => {
  const x = clamp01((v - a) / (b - a));
  return x * x * (3 - 2 * x);
};

function rng(seed) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/* ---------- laptop screen: the code types itself ---------- */

const CODE = [
  [['const ', '#e8590c'], ['ahmed', '#f4efe4'], [' = {', '#9a8f7d']],
  [['  role: ', '#cfc6b8'], ["'Full-Stack',", '#fbbf24']],
  [['  city: ', '#cfc6b8'], ["'Egypt',", '#fbbf24']],
  [['  stack: ', '#cfc6b8'], ["['React',", '#7fb069']],
  [["    'Next', 'Node'],", '#7fb069']],
  [['  trains: ', '#cfc6b8'], ["'AI tools',", '#fbbf24']],
  [['};', '#9a8f7d']],
];
const CODE_LENGTH = CODE.flat().reduce((n, [text]) => n + text.length, 0);

function createScreen() {
  const canvas = document.createElement('canvas');
  canvas.width = 640;
  canvas.height = 400;
  const g = canvas.getContext('2d');
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  let last = '';

  const draw = (chars, cursor) => {
    const id = `${chars}${cursor}`;
    if (id === last) return;
    last = id;
    g.fillStyle = '#1c1917';
    g.fillRect(0, 0, 640, 400);
    ['#e8590c', '#fbbf24', '#7fb069'].forEach((color, i) => {
      g.fillStyle = color;
      g.beginPath();
      g.arc(28 + i * 26, 28, 8, 0, Math.PI * 2);
      g.fill();
    });
    g.font = '600 32px Consolas, Menlo, monospace';
    let left = chars;
    let cx = 34;
    let cy = 98;
    CODE.forEach((parts, row) => {
      if (left <= 0) return;
      let x = 34;
      cy = 98 + row * 45;
      parts.forEach(([text, color]) => {
        const part = text.slice(0, Math.max(0, left));
        left -= text.length;
        g.fillStyle = color;
        g.fillText(part, x, cy);
        x += g.measureText(part).width;
      });
      cx = x;
    });
    if (cursor) {
      g.fillStyle = '#f4efe4';
      g.fillRect(cx + 3, cy - 26, 14, 32);
    }
    texture.needsUpdate = true;
  };
  draw(CODE_LENGTH, false);
  return { texture, draw };
}

function glowTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 128;
  const g = canvas.getContext('2d');
  const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, 'rgba(255,255,255,0.9)');
  grad.addColorStop(0.35, 'rgba(255,255,255,0.32)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(canvas);
}

/* ---------- the Nile: flat colour, drifting dashes, sun path, city lights ---------- */

const WATER_VERTEX = `
  varying vec3 world;
  void main() {
    vec4 w = modelMatrix * vec4(position, 1.0);
    world = w.xyz;
    gl_Position = projectionMatrix * viewMatrix * w;
  }`;

const WATER_FRAGMENT = `
  uniform float time;
  uniform float night;
  uniform float glow;
  uniform vec3 low;
  uniform vec3 top;
  uniform vec3 glowColor;
  uniform vec3 eye;
  uniform float glowX;
  varying vec3 world;

  float hash(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }

  // short horizontal dashes, one per cell, each row drifting at its own pace
  float dashes(vec2 p, vec2 size, float density) {
    float row = floor(p.y / size.y);
    float x = p.x / size.x + hash(vec2(row, 3.0)) * 20.0 + time * (0.05 + 0.08 * hash(vec2(row, 7.0)));
    float cell = floor(x);
    float on = step(1.0 - density, hash(vec2(cell, row)));
    float w = 0.2 + 0.28 * hash(vec2(row, cell));
    float inX = smoothstep(w, w - 0.06, abs(fract(x) - 0.5));
    float inY = smoothstep(0.3, 0.16, abs(fract(p.y / size.y) - 0.5));
    return on * inX * inY;
  }

  void main() {
    vec3 day = vec3(0.13, 0.32, 0.37);
    vec3 dark = vec3(0.012, 0.018, 0.035);
    float away = smoothstep(-2.0, -17.0, world.z);
    vec3 color = mix(day, dark, night);
    color = mix(color, mix(top, low, 0.45), 0.16 + 0.34 * away);

    color = mix(color, low, dashes(world.xz, vec2(1.7, 0.34), 0.3) * mix(0.55, 0.12, night));

    // path of light under the sun, later the moon
    float along = (world.z - eye.z) / (${SUN_Z.toFixed(1)} - eye.z);
    float center = mix(eye.x, glowX, along);
    float width = 0.35 + 1.1 * (1.0 - away);
    float path = smoothstep(width, 0.0, abs(world.x - center));
    color += glowColor * glow * path * (0.16 + dashes(world.xz + 9.0, vec2(0.6, 0.26), 0.75));

    // windows on the far bank stretch into the water at night
    float shoreX = eye.x + (world.x - eye.x) * (eye.z + 17.3) / (eye.z - world.z);
    float column = floor(shoreX / 0.42);
    float lamp = step(0.62, hash(vec2(column, 11.0)));
    float reach = smoothstep(-9.0 - 4.0 * hash(vec2(column, 5.0)), -17.3, world.z);
    float shimmer = 0.55 + 0.45 * sin(world.z * 9.0 + time * 1.6 + column * 2.4);
    float streak = smoothstep(0.42, 0.1, abs(fract(shoreX / 0.42) - 0.5));
    color += vec3(1.0, 0.5, 0.14) * lamp * reach * shimmer * streak * night * 0.55;

    gl_FragColor = vec4(color, 1.0);
    #include <colorspace_fragment>
  }`;

export function createCairoScene(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  let pixelRatio = Math.min(window.devicePixelRatio || 1, 1.75);
  renderer.setPixelRatio(pixelRatio);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0xffffff, 24, 82);
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 300);

  const disposables = new Set();
  const track = (x) => {
    disposables.add(x);
    return x;
  };

  const materials = new Map();
  const mat = (color, extra = {}) => {
    const id = color + JSON.stringify(extra);
    if (!materials.has(id)) {
      materials.set(id, track(new THREE.MeshStandardMaterial({ color, roughness: 0.9, flatShading: true, ...extra })));
    }
    return materials.get(id);
  };
  const flat = (color, extra = {}) => track(new THREE.MeshBasicMaterial({ color, fog: false, ...extra }));

  const geo = {
    box: track(new THREE.BoxGeometry(1, 1, 1)),
    cyl: track(new THREE.CylinderGeometry(1, 1, 1, 14)),
    dome: track(new THREE.SphereGeometry(1, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2)),
    ball: track(new THREE.SphereGeometry(1, 14, 10)),
    cone: track(new THREE.ConeGeometry(1, 1, 10)),
    pyramid: track(new THREE.ConeGeometry(1, 1, 4)),
    puff: track(new THREE.IcosahedronGeometry(1, 1)),
    plane: track(new THREE.PlaneGeometry(1, 1)),
    disc: track(new THREE.SphereGeometry(1, 40, 24)),
  };
  const add = (parent, geometry, material, [x, y, z], [sx, sy, sz] = [1, 1, 1]) => {
    const m = new THREE.Mesh(geometry, material);
    m.position.set(x, y, z);
    m.scale.set(sx, sy, sz);
    parent.add(m);
    return m;
  };

  /* Merge every mesh under `source` into one mesh per material. */
  const bake = (source, shadows = false) => {
    source.updateMatrixWorld(true);
    const inverse = source.matrixWorld.clone().invert();
    const buckets = new Map();
    source.traverse((o) => {
      if (!o.isMesh) return;
      const g = o.geometry.clone().applyMatrix4(inverse.clone().multiply(o.matrixWorld));
      g.morphAttributes = {};
      if (!buckets.has(o.material)) buckets.set(o.material, []);
      buckets.get(o.material).push(g);
    });
    const out = new THREE.Group();
    out.position.copy(source.position);
    out.scale.copy(source.scale);
    buckets.forEach((parts, material) => {
      const mesh = new THREE.Mesh(track(mergeGeometries(parts)), material);
      parts.forEach((p) => p.dispose());
      mesh.castShadow = shadows && !material.transparent;
      mesh.receiveShadow = shadows;
      out.add(mesh);
    });
    return out;
  };

  /* ---------- sky ---------- */
  const skyTop = new THREE.Color();
  const skyLow = new THREE.Color();
  scene.add(
    new THREE.Mesh(
      track(new THREE.SphereGeometry(140, 24, 16)),
      track(
        new THREE.ShaderMaterial({
          side: THREE.BackSide,
          depthWrite: false,
          uniforms: { top: { value: skyTop }, low: { value: skyLow } },
          vertexShader:
            'varying float h; void main(){ h = normalize(position).y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
          fragmentShader:
            'uniform vec3 top; uniform vec3 low; varying float h; void main(){ gl_FragColor = vec4(mix(low, top, smoothstep(-0.02, 0.32, h)), 1.0); \n#include <colorspace_fragment>\n }',
        }),
      ),
    ),
  );

  const starRand = rng(99);
  const starPos = [];
  for (let i = 0; i < 320; i++) starPos.push((starRand() - 0.5) * 170, 1 + starRand() * 58, -90 - starRand() * 20);
  const starGeo = track(new THREE.BufferGeometry());
  starGeo.setAttribute('position', new THREE.Float32BufferAttribute(starPos, 3));
  const starMat = track(new THREE.PointsMaterial({ color: C.cream, size: 0.34, transparent: true, opacity: 0, fog: false }));
  scene.add(new THREE.Points(starGeo, starMat));

  const glowTex = track(glowTexture());
  const halo = (color) => {
    const material = track(
      new THREE.SpriteMaterial({ map: glowTex, color, transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending }),
    );
    const sprite = new THREE.Sprite(material);
    scene.add(sprite);
    return sprite;
  };
  const sun = add(scene, geo.disc, flat(C.accent), [9, 8, SUN_Z], [3, 3, 3]);
  const sunHalo = halo(0xffa35c);
  sunHalo.scale.setScalar(17);
  const moonMat = flat(C.cream, { transparent: true, opacity: 0 });
  const moon = add(scene, geo.disc, moonMat, [8, -6, SUN_Z], [2, 2, 2]);
  const moonHalo = halo(0x9fb2ff);
  moonHalo.scale.setScalar(13);

  const cloudMat = flat(0xffffff, { transparent: true });
  const clouds = [
    [-15, 11, -56, 1.5],
    [3, 14, -58, 1.15],
    [19, 9.5, -54, 1.3],
  ].map(([x, y, z, s]) => {
    const g = new THREE.Group();
    [[0, 0, 1.4], [1.5, -0.15, 1], [-1.6, -0.2, 0.95], [0.6, 0.55, 0.95], [2.7, -0.4, 0.6], [-2.7, -0.4, 0.55]].forEach(
      ([px, py, r]) => add(g, geo.puff, cloudMat, [px, py, 0], [r * 1.2, r * 0.72, r * 0.6]),
    );
    const cloud = bake(g);
    cloud.position.set(x, y, z);
    cloud.scale.setScalar(s);
    scene.add(cloud);
    return { cloud, x };
  });

  /* ---------- lights ---------- */
  const hemi = new THREE.HemisphereLight(0xfff6e5, 0x8d7a62, 1.4);
  const key = new THREE.DirectionalLight(0xffffff, 2);
  key.position.set(6, 7, 6);
  const beam = new THREE.DirectionalLight(0xffffff, 2);
  beam.castShadow = true;
  beam.shadow.mapSize.set(1024, 1024);
  beam.shadow.bias = -0.0006;
  beam.shadow.normalBias = 0.02;
  beam.shadow.radius = 3;
  scene.add(hemi, key, beam, beam.target);

  /* ---------- city (static, merged) ---------- */
  const winMat = flat(0xffc56b, { transparent: true, opacity: 0 });
  const city = new THREE.Group();
  const rand = rng(7);
  const tones = [mat(C.sand), mat(C.stone), mat(C.clay), mat(0xe3cfa6), mat(0xb9a27c)];
  const winSpots = [];

  const building = (x, z, w, h, d) => {
    const tone = tones[Math.floor(rand() * tones.length)];
    const roof = GROUND + h;
    add(city, geo.box, tone, [x, GROUND + h / 2, z], [w, h, d]);
    add(city, geo.box, tone, [x, roof + 0.08, z], [w * 1.08, 0.16, d * 1.08]);
    const extra = rand();
    if (extra > 0.62) {
      add(city, geo.cyl, tones[4], [x + w * 0.2, roof + 0.45, z], [0.22, 0.5, 0.22]);
    } else if (extra > 0.3) {
      // satellite dish, the real Cairo skyline
      const dish = add(city, geo.dome, mat(C.paper), [x - w * 0.2, roof + 0.42, z + 0.3], [0.24, 0.1, 0.24]);
      dish.rotation.set(-2.1, 0, 0.5);
      add(city, geo.box, mat(C.wood), [x - w * 0.2, roof + 0.26, z + 0.25], [0.04, 0.3, 0.04]);
    }
    for (let wy = GROUND + 0.6; wy < roof - 0.3; wy += 0.62) {
      for (let wx = x - w / 2 + 0.34; wx < x + w / 2 - 0.2; wx += 0.52) {
        winSpots.push([wx, wy, z + d / 2 + 0.012]);
      }
    }
  };

  [
    { z: -34, min: 2.2, max: 5.2, gap: 2.3 },
    { z: -27, min: 1.6, max: 4.2, gap: 2.5 },
    { z: -21, min: 1.1, max: 2.8, gap: 2.4 },
  ].forEach((row) => {
    for (let x = -32; x <= 32; x += row.gap) {
      building(x + rand() * 0.6, row.z + rand() * 1.5, 1.4 + rand() * 0.9, row.min + rand() * (row.max - row.min), 1.5);
    }
  });

  // the pyramids, far off in the haze
  [
    [-19, 9.6, 6.6],
    [-27.5, 8.2, 5.8],
    [-13.6, 5, 3.6],
  ].forEach(([x, h, r]) => {
    const p = add(city, geo.pyramid, mat(C.stone), [x, GROUND + h / 2, -56], [r, h, r]);
    p.rotation.y = 0.5;
  });

  // corniche: embankment, railing, palms, street lamps
  add(city, geo.box, mat(C.stone), [0, GROUND - 0.05, -17.6], [90, 0.5, 0.7]);
  add(city, geo.box, mat(C.paper), [0, GROUND + 0.42, -17.35], [90, 0.05, 0.05]);
  const palm = (x, h) => {
    const g = new THREE.Group();
    const trunk = add(g, geo.cyl, mat(C.wood), [0, h / 2, 0], [0.07, h, 0.07]);
    trunk.rotation.z = 0.04;
    for (let i = 0; i < 9; i++) {
      const holder = new THREE.Group();
      holder.position.y = h;
      holder.rotation.y = (i / 9) * Math.PI * 2;
      const frond = add(holder, geo.cone, mat(i % 2 ? C.green : C.leaf), [0.42, -0.08, 0], [0.09, 1, 0.03]);
      frond.rotation.z = -1.95;
      g.add(holder);
    }
    g.position.set(x, GROUND + 0.1, -17.9);
    city.add(g);
  };
  const palmRand = rng(21);
  for (let x = -24; x <= 24; x += 3.1) palm(x + palmRand() * 1.2, 1.3 + palmRand() * 0.7);
  for (let x = -23; x <= 23; x += 1.9) {
    add(city, geo.box, mat(C.ink), [x, GROUND + 0.5, -17.4], [0.03, 0.8, 0.03]);
    add(city, geo.ball, winMat, [x, GROUND + 0.95, -17.4], [0.07, 0.07, 0.07]);
  }
  scene.add(bake(city));

  const windows = (spots, material, lift) => {
    const mesh = new THREE.InstancedMesh(geo.plane, material, spots.length);
    const m = new THREE.Matrix4();
    spots.forEach(([x, y, z], i) => mesh.setMatrixAt(i, m.makeScale(0.2, 0.3, 1).setPosition(x, y, z + lift)));
    mesh.frustumCulled = false;
    scene.add(track(mesh));
  };
  windows(winSpots, mat(0x6d5844), 0);
  windows(winSpots.filter(() => rand() > 0.55), winMat, 0.006);

  /* ---------- landmarks (moved closer together on phones) ---------- */
  const towerParts = new THREE.Group();
  const towerMat = mat(C.clay);
  add(towerParts, track(new THREE.CylinderGeometry(0.42, 0.72, 8.4, 16)), towerMat, [0, 4.2, 0]);
  add(
    towerParts,
    track(new THREE.CylinderGeometry(0.45, 0.76, 8.4, 12, 14, true)),
    flat(C.wood, { wireframe: true, fog: true }),
    [0, 4.2, 0],
  );
  add(towerParts, track(new THREE.CylinderGeometry(1.0, 0.45, 1.1, 16)), mat(C.sand), [0, 8.9, 0]);
  add(towerParts, geo.cyl, towerMat, [0, 9.7, 0], [0.55, 0.55, 0.55]);
  add(towerParts, geo.cone, towerMat, [0, 10.6, 0], [0.45, 1.3, 0.45]);
  add(towerParts, geo.cyl, towerMat, [0, 11.6, 0], [0.04, 1.2, 0.04]);
  add(towerParts, track(new THREE.TorusGeometry(0.98, 0.05, 6, 32)), winMat, [0, 9.42, 0]).rotation.x = Math.PI / 2;
  const tower = bake(towerParts);
  tower.scale.setScalar(0.82);
  const beacon = add(tower, geo.ball, flat(C.accent), [0, 12.25, 0], [0.13, 0.13, 0.13]);
  scene.add(tower);

  const minaret = (parent, x, z, h) => {
    const g = new THREE.Group();
    add(g, geo.cyl, mat(C.stone), [0, h / 2, 0], [0.24, h, 0.24]);
    [0.6, 0.86].forEach((f) => {
      add(g, geo.cyl, mat(C.sand), [0, h * f, 0], [0.42, 0.16, 0.42]);
      add(g, geo.cyl, winMat, [0, h * f + 0.12, 0], [0.3, 0.07, 0.3]);
    });
    add(g, geo.cyl, mat(C.stone), [0, h + 0.3, 0], [0.17, 0.6, 0.17]);
    add(g, geo.dome, mat(C.clay), [0, h + 0.6, 0], [0.26, 0.42, 0.26]);
    add(g, geo.cyl, mat(C.wood), [0, h + 1.15, 0], [0.025, 0.35, 0.025]);
    g.position.set(x, GROUND, z);
    parent.add(g);
  };
  const mosque = (parent, x, z, s) => {
    const g = new THREE.Group();
    add(g, geo.box, mat(C.stone), [0, 1.1, 0], [3.4, 2.2, 2.4]);
    add(g, geo.box, mat(C.sand), [0, 2.24, 0], [3.52, 0.12, 2.52]);
    add(g, geo.cyl, mat(C.sand), [0, 2.5, 0], [1.15, 0.6, 1.15]);
    add(g, geo.dome, mat(C.clay), [0, 2.8, 0], [1.15, 1.35, 1.15]);
    add(g, geo.cyl, mat(C.wood), [0, 4.35, 0], [0.04, 0.5, 0.04]);
    [-1.3, 1.3].forEach((dx) => add(g, geo.dome, mat(C.clay), [dx, 2.28, 0.6], [0.42, 0.55, 0.42]));
    // arched openings: dark by day, lit at night
    [-1.15, -0.4, 0.4, 1.15].forEach((dx) => {
      [mat(0x6d5844), winMat].forEach((m, i) => {
        add(g, geo.box, m, [dx, 0.75, 1.2 + i * 0.012], [0.42, 1, 0.04]);
        add(g, geo.cyl, m, [dx, 1.25, 1.2 + i * 0.012], [0.21, 0.04, 0.21]).rotation.x = Math.PI / 2;
      });
    });
    g.position.set(x, GROUND, z);
    g.scale.setScalar(s);
    parent.add(g);
  };
  const nearMosque = new THREE.Group();
  mosque(nearMosque, 0, -18.9, 1);
  minaret(nearMosque, -2.2, -18.6, 5.4);
  minaret(nearMosque, 2.3, -18.8, 4.6);
  const landmark = bake(nearMosque);
  scene.add(landmark);
  const farMosque = new THREE.Group();
  mosque(farMosque, -12, -23, 0.8);
  minaret(farMosque, -10.2, -22.5, 5);
  minaret(farMosque, 13, -20, 5.8);
  scene.add(bake(farMosque));

  /* ---------- the Nile and its boats ---------- */
  const water = {
    time: { value: 0 },
    night: { value: 0 },
    glow: { value: 0 },
    glowX: { value: 9 },
    glowColor: { value: new THREE.Color() },
    low: { value: skyLow },
    top: { value: skyTop },
    eye: { value: camera.position },
  };
  const river = add(
    scene,
    geo.plane,
    track(new THREE.ShaderMaterial({ uniforms: water, vertexShader: WATER_VERTEX, fragmentShader: WATER_FRAGMENT })),
    [0, GROUND - 0.12, -8],
    [90, 20, 1],
  );
  river.rotation.x = -Math.PI / 2;

  const feluccaParts = new THREE.Group();
  add(feluccaParts, geo.cone, mat(C.wood), [0, 0, 0], [0.34, 2.6, 0.34]).rotation.z = Math.PI / 2;
  add(feluccaParts, geo.cyl, mat(C.ink), [0.1, 1.45, 0], [0.035, 2.8, 0.035]);
  const sail = (points, color) => {
    const shape = new THREE.Shape(points.map(([x, y]) => new THREE.Vector2(x, y)));
    add(feluccaParts, track(new THREE.ShapeGeometry(shape)), mat(color, { side: THREE.DoubleSide }), [0, 0, 0]);
  };
  sail([[0.16, 0.35], [1.35, 0.45], [0.16, 2.85]], C.accent);
  sail([[0.02, 0.45], [-1.15, 0.4], [0.02, 2.4]], C.paper);
  const boats = [
    { z: -9.5, speed: 0.22, start: 15, scale: 1 },
    { z: -14.5, speed: -0.13, start: 7, scale: 0.72 },
  ].map((b) => {
    const boat = bake(feluccaParts);
    boat.scale.set(b.scale * Math.sign(b.speed), b.scale, b.scale);
    scene.add(boat);
    return { ...b, boat };
  });

  const birds = new THREE.Group();
  const birdMat = track(new THREE.LineBasicMaterial({ color: C.ink, transparent: true, fog: false }));
  const birdGeo = track(
    new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(-0.3, 0.12, 0),
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0.3, 0.12, 0),
    ]),
  );
  [[0, 0], [1.1, 0.5], [2.2, 0.1], [0.7, -0.6]].forEach(([x, y]) => {
    const bird = new THREE.Line(birdGeo, birdMat);
    bird.position.set(x, y, 0);
    birds.add(bird);
  });
  birds.position.set(-2, 1.6, -16);
  scene.add(birds);

  /* ---------- the room: wall, window, sill ---------- */
  const screen = createScreen();
  track(screen.texture);
  const screenMat = flat(0xffffff, { map: screen.texture });
  // unlit on purpose: by day the wall is exactly the page's cream
  const wallMat = flat(C.cream);
  const glassMat = mat(0xffffff, { transparent: true, opacity: 0.28, roughness: 0.15, side: THREE.DoubleSide });
  let room = null;
  let steam = [];
  let narrow = null;
  let openW = 8.4;
  let openH = 5;

  function layout() {
    if (room) {
      scene.remove(room);
      steam.forEach((s) => scene.remove(s.puff));
    }
    openW = narrow ? 4 : 8.4;
    openH = narrow ? 6.4 : 5;
    const half = openW / 2;
    const top = openH / 2;
    const sillY = -top - 0.12;
    const parts = new THREE.Group();

    tower.position.set(narrow ? -2.9 : -5.4, GROUND, -18.4);
    landmark.position.x = narrow ? 1.4 : 4.6;
    sun.position.x = sunHalo.position.x = narrow ? 3.4 : 9;
    moon.position.x = moonHalo.position.x = narrow ? 2.4 : 8;

    // wall around the opening
    [-1, 1].forEach((side) => add(parts, geo.box, wallMat, [side * (half + 8), 0, 0], [16, 24, 0.5]));
    add(parts, geo.box, wallMat, [0, top + 6, 0], [openW, 12, 0.5]);
    add(parts, geo.box, wallMat, [0, -top - 6, 0], [openW, 12, 0.5]);

    // the thickness of the wall, seen inside the opening
    const reveal = mat(0xc9b186);
    [-1, 1].forEach((side) => add(parts, geo.box, reveal, [side * (half - 0.02), 0, -0.01], [0.06, openH, 0.53]));
    [-1, 1].forEach((side) => add(parts, geo.box, reveal, [0, side * (top - 0.02), -0.01], [openW, 0.06, 0.53]));

    // frame
    const frame = mat(C.ink);
    add(parts, geo.box, frame, [0, top, 0.22], [openW + 0.24, 0.16, 0.24]);
    [-1, 1].forEach((side) => add(parts, geo.box, frame, [side * half, 0, 0.22], [0.16, openH, 0.24]));

    // shutters, folded back toward the city
    [-1, 1].forEach((side) => {
      const w = narrow ? 1 : 1.7;
      const hinge = new THREE.Group();
      hinge.position.set(side * half, 0, -0.27);
      hinge.rotation.y = -side * 1.5;
      const at = (-side * w) / 2;
      [[at, top - 0.1, w, 0.16], [at, -top + 0.1, w, 0.16], [at, 0, w, 0.16]].forEach(([x, y, sx, sy]) =>
        add(hinge, geo.box, mat(C.teal), [x, y, 0], [sx, sy, 0.1]),
      );
      [0.06, w - 0.06].forEach((d) => add(hinge, geo.box, mat(C.teal), [-side * d, 0, 0], [0.12, openH - 0.04, 0.1]));
      for (let y = -top + 0.3; y < top - 0.2; y += 0.2) {
        const slat = add(hinge, geo.box, mat(0x3f747a), [at, y, 0], [w - 0.2, 0.15, 0.03]);
        slat.rotation.x = 0.6;
      }
      parts.add(hinge);
    });

    // sill
    add(parts, geo.box, mat(C.wood), [0, sillY, 0.75], [openW + 1.2, 0.24, 1.9]);
    add(parts, geo.box, mat(0x74492b), [0, sillY - 0.2, 0.62], [openW + 0.9, 0.2, 1.5]);

    // laptop
    const laptop = new THREE.Group();
    const body = mat(0x4a433d, { roughness: 0.55 });
    add(laptop, geo.box, body, [0, 0.05, 0], [2.1, 0.09, 1.3]);
    for (let r = 0; r < 4; r++) {
      for (let k = 0; k < 11; k++) {
        add(laptop, geo.box, mat(C.ink), [-0.82 + k * 0.164, 0.1, -0.38 + r * 0.16], [0.13, 0.03, 0.125]);
      }
    }
    add(laptop, geo.box, mat(0x3a3430), [0, 0.097, 0.42], [0.62, 0.01, 0.34]);
    const lid = new THREE.Group();
    lid.position.set(0, 0.09, -0.62);
    lid.rotation.x = -0.18;
    add(lid, geo.box, body, [0, 0.66, -0.03], [2.1, 1.32, 0.06]);
    add(lid, geo.plane, screenMat, [0, 0.66, 0.004], [1.98, 1.22, 1]);
    laptop.add(lid);
    laptop.position.set(narrow ? 0.45 : 2.35, sillY + 0.12, 0.95);
    laptop.rotation.y = narrow ? -0.18 : -0.35;
    laptop.scale.setScalar(narrow ? 0.86 : 1.08);
    parts.add(laptop);

    // glass of tea with mint, on a saucer
    const tea = new THREE.Group();
    add(tea, geo.cyl, mat(C.paper), [0, 0.03, 0], [0.42, 0.05, 0.42]);
    add(tea, geo.cyl, mat(C.sand), [0, 0.06, 0], [0.28, 0.02, 0.28]);
    add(tea, track(new THREE.CylinderGeometry(0.2, 0.16, 0.42, 18)), mat(C.tea, { roughness: 0.3 }), [0, 0.29, 0]);
    add(tea, track(new THREE.CylinderGeometry(0.23, 0.18, 0.6, 18, 1, true)), glassMat, [0, 0.38, 0]);
    add(tea, geo.ball, mat(C.leaf), [0.07, 0.52, 0], [0.13, 0.04, 0.08]);
    add(tea, geo.ball, mat(C.green), [-0.06, 0.54, 0.05], [0.11, 0.05, 0.07]);
    // spoon and two sugar cubes on the saucer
    add(tea, geo.box, mat(0xb8b2a6, { roughness: 0.35 }), [0.02, 0.08, 0.32], [0.42, 0.02, 0.04]);
    [[0.3, 0.12], [0.31, -0.02]].forEach(([x, z]) => add(tea, geo.box, mat(0xffffff), [x, 0.1, z], [0.09, 0.08, 0.09]));
    tea.position.set(narrow ? -1.05 : 0.2, sillY + 0.12, narrow ? 1.2 : 1.05);
    parts.add(tea);

    // potted plant
    const plant = new THREE.Group();
    add(plant, track(new THREE.CylinderGeometry(0.36, 0.26, 0.5, 14)), mat(C.accent), [0, 0.25, 0]);
    add(plant, geo.cyl, mat(C.accent), [0, 0.51, 0], [0.4, 0.09, 0.4]);
    add(plant, geo.cyl, mat(0x3b2a1e), [0, 0.555, 0], [0.34, 0.02, 0.34]);
    const leafRand = rng(3);
    for (let i = 0; i < 26; i++) {
      const a = leafRand() * Math.PI * 2;
      const r = leafRand() * 0.44;
      const leaf = add(
        plant,
        geo.ball,
        mat(i % 3 ? C.green : C.leaf),
        [Math.cos(a) * r, 0.72 + leafRand() * 0.8, Math.sin(a) * r],
        [0.11, 0.28, 0.05],
      );
      leaf.rotation.set(Math.sin(a) * 0.7, a, -Math.cos(a) * 0.7);
    }
    plant.position.set(narrow ? -1.7 : -3.3, sillY + 0.12, 0.75);
    plant.scale.setScalar(narrow ? 0.7 : 1);
    parts.add(plant);

    room = bake(parts, true);
    scene.add(room);

    steam = [0, 1, 2].map((i) => {
      const puff = add(scene, geo.ball, flat(0xffffff, { transparent: true, depthWrite: false }), [0, 0, 0], [0.06, 0.1, 0.06]);
      return { puff, offset: i / 3, x: tea.position.x, y: sillY + 0.85, z: tea.position.z };
    });

    beam.target.position.set(0, -top + 0.6, 0.6);
    const cam = beam.shadow.camera;
    cam.left = -half - 1.6;
    cam.right = half + 1.6;
    cam.top = openH * 0.75;
    cam.bottom = -openH * 0.6;
    cam.near = 1;
    cam.far = 26;
    cam.updateProjectionMatrix();
  }

  /* ---------- state ---------- */
  let progress = 0;
  let shadowAt = -1;
  let pointer = { x: 0, y: 0 };
  const eased = { x: 0, y: 0 };
  let baseZ = 12;
  let baseY = 0.25;
  let topPx = 0;
  let raf = 0;
  let running = false;
  let typingFrom = null;
  const clock = new THREE.Timer();
  const a = new THREE.Color();
  const b = new THREE.Color();
  const mix = (target, from, to, k) => target.copy(a.setHex(from)).lerp(b.setHex(to), k);
  const white = new THREE.Color(0xffffff);

  function paint(time) {
    let i = 0;
    while (i < KEYS.length - 2 && progress > KEYS[i + 1].at) i++;
    const k0 = KEYS[i];
    const k1 = KEYS[i + 1];
    const k = clamp01((progress - k0.at) / (k1.at - k0.at));

    mix(skyTop, k0.top, k1.top, k);
    mix(skyLow, k0.low, k1.low, k);
    scene.fog.color.copy(skyLow);
    mix(key.color, k0.sun, k1.sun, k);
    beam.color.copy(key.color);
    key.intensity = lerp(k0.key, k1.key, k);
    hemi.intensity = lerp(k0.hemi, k1.hemi, k);
    beam.intensity = lerp(k0.beam, k1.beam, k);
    mix(wallMat.color, k0.wall, k1.wall, k);

    const night = smooth(0.5, 0.8, progress);
    const set = smooth(0.05, 0.68, progress);
    sun.position.y = sunHalo.position.y = 8 - set * 17;
    sunHalo.position.z = SUN_Z - 4;
    sunHalo.material.opacity = 0.5 * (1 - smooth(0.55, 0.7, progress));
    moon.position.y = moonHalo.position.y = -6 + night * 14;
    moonHalo.position.z = SUN_Z - 4;
    moonMat.opacity = night;
    moonHalo.material.opacity = night * 0.32;
    starMat.opacity = night;
    winMat.opacity = smooth(0.42, 0.7, progress);
    birdMat.opacity = 1 - night;
    cloudMat.color.copy(skyLow).lerp(white, 0.55 * (1 - night));
    cloudMat.opacity = 1 - night;

    water.time.value = time;
    water.night.value = night;
    water.glowX.value = night > 0.5 ? moon.position.x : sun.position.x;
    water.glowColor.value.copy(night > 0.5 ? moonMat.color : key.color);
    // fades out as the sun drops behind the city, back in with the moon
    water.glow.value = night > 0.5 ? (night - 0.5) * 0.7 : 0.9 * (1 - smooth(0.42, 0.6, progress));

    // the sun sinks, so the shadows on the sill stretch into the room
    if (Math.abs(progress - shadowAt) > 0.004) {
      const t = beam.target.position;
      beam.position.set(t.x + 3.2, t.y + lerp(8, 3, smooth(0, 0.45, progress)), t.z - 9);
      renderer.shadowMap.needsUpdate = true;
      shadowAt = progress;
    }

    // camera: stand in the room, then lean out through the window
    const lean = smooth(0.28, 0.96, progress);
    eased.x += (pointer.x - eased.x) * 0.06;
    eased.y += (pointer.y - eased.y) * 0.06;
    const drift = narrow ? 0.5 : 1;
    camera.position.set(
      eased.x * 0.9 * drift - lean * 1.2 * drift,
      lerp(baseY, 0.6, lean) - eased.y * 0.5,
      baseZ - lean * (baseZ - 0.6),
    );
    camera.lookAt(eased.x * 0.2 - lean * 2 * drift, lerp(baseY, -0.65, lean), -12);

    boats.forEach(({ boat, z, speed, start }, n) => {
      const x = (((time * speed + start) % 28) + 28) % 28;
      boat.position.set(x - 14, GROUND + 0.05 + Math.sin(time * 1.1 + n) * 0.03, z);
      boat.rotation.z = Math.sin(time * 1.3 + n * 2) * 0.025;
    });
    birds.position.x = ((time * 0.5 + 8) % 30) - 15;
    birds.children.forEach((bird, n) => {
      bird.scale.y = 0.4 + Math.abs(Math.sin(time * 4 + n));
    });
    clouds.forEach(({ cloud, x }, n) => {
      cloud.position.x = x + Math.sin(time * 0.04 + n * 2) * 3;
    });
    steam.forEach((s) => {
      const t = (time * 0.3 + s.offset) % 1;
      s.puff.position.set(s.x + Math.sin(t * 6 + s.offset * 9) * 0.07, s.y + t * 0.8, s.z);
      s.puff.scale.set(0.04 + t * 0.06, 0.08 + t * 0.08, 0.04 + t * 0.06);
      s.puff.material.opacity = Math.sin(t * Math.PI) * 0.3;
    });
    beacon.visible = night < 0.5 || Math.sin(time * 3) > -0.3;

    if (running) {
      typingFrom ??= time + 0.6;
      const chars = Math.min(CODE_LENGTH, Math.max(0, Math.floor((time - typingFrom) * 24)));
      screen.draw(chars, chars < CODE_LENGTH || Math.floor(time * 1.8) % 2 === 0);
    }

    renderer.render(scene, camera);
  }

  /* Slow device? Drop the resolution a step instead of dropping frames. */
  let slow = 0;
  function watchSpeed(delta) {
    if (delta > 0.25) return; // tab was in the background
    slow = delta > 0.045 ? slow + 1 : Math.max(0, slow - 1);
    if (slow > 40 && pixelRatio > 1) {
      slow = 0;
      pixelRatio = Math.max(1, pixelRatio - 0.35);
      renderer.setPixelRatio(pixelRatio);
    }
  }

  function loop() {
    clock.update();
    watchSpeed(clock.getDelta());
    paint(clock.getElapsed());
    raf = requestAnimationFrame(loop);
  }

  function resize() {
    const w = canvas.clientWidth || 1;
    const h = canvas.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    if (camera.aspect < 0.95 !== narrow) {
      narrow = camera.aspect < 0.95;
      layout();
    }
    // back up until the whole window (plus a little wall) is in view, with the
    // frame's top below the heading and the sill above the bottom edge
    const tanV = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const fitW = (openW / 2 + 0.55) / (tanV * camera.aspect);
    const frameTop = openH / 2 + 0.1;
    const sillBottom = -openH / 2 - 0.8;
    const topNdc = 1 - (2 * (topPx + 14)) / h;
    const fitH = (frameTop - sillBottom) / (topNdc + 0.94) / tanV;
    baseZ = Math.max(fitW, fitH) + 0.3;
    const halfH = (baseZ - 0.3) * tanV;
    baseY = (frameTop - topNdc * halfH + (sillBottom + 0.94 * halfH)) / 2;
    camera.updateProjectionMatrix();
    shadowAt = -1;
    paint(clock.getElapsed());
  }

  return {
    resize(headingBottom) {
      if (headingBottom != null) topPx = headingBottom;
      resize();
    },
    setProgress(p) {
      progress = clamp01(p);
      if (!running) paint(clock.getElapsed());
    },
    setPointer(x, y) {
      pointer = { x, y };
    },
    setRunning(on) {
      if (on === running) return;
      running = on;
      if (on) raf = requestAnimationFrame(loop);
      else cancelAnimationFrame(raf);
    },
    stats: () => ({ calls: renderer.info.render.calls, triangles: renderer.info.render.triangles, pixelRatio }),
    dispose() {
      running = false;
      cancelAnimationFrame(raf);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
    },
  };
}
