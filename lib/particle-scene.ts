import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  Group,
  PerspectiveCamera,
  Points,
  Scene,
  ShaderMaterial,
  Vector3,
  WebGLRenderer,
} from "three";
import { CAMERA_Z, FOV, HOME_LOOK, SPHERE_RADIUS } from "@/lib/scene-layout";

/* Shapes ------------------------------------------------------------------ */

type ShapeFn = (count: number, rand: () => number) => Float32Array;

function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function gaussian(rand: () => number) {
  return Math.sqrt(-2 * Math.log(rand() + 1e-9)) * Math.cos(2 * Math.PI * rand());
}

const sphere: ShapeFn = (count, rand) => {
  const out = new Float32Array(count * 3);
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const dust = rand() < 0.14;
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = golden * i;
    const radius = dust ? 1.75 + rand() * 0.9 : SPHERE_RADIUS + gaussian(rand) * 0.025;
    out[i * 3] = Math.cos(theta) * r * radius;
    out[i * 3 + 1] = y * radius;
    out[i * 3 + 2] = Math.sin(theta) * r * radius;
  }
  return out;
};

const rings: ShapeFn = (count, rand) => {
  const out = new Float32Array(count * 3);
  const defs = [
    { r: 0.95, tiltX: 1.15, tiltZ: 0.25 },
    { r: 1.55, tiltX: 1.35, tiltZ: -0.35 },
    { r: 2.15, tiltX: 1.05, tiltZ: 0.6 },
  ];
  const total = defs.reduce((s, d) => s + d.r, 0);
  for (let i = 0; i < count; i++) {
    let pick = rand() * total;
    let d = defs[0];
    for (const def of defs) {
      if (pick < def.r) { d = def; break; }
      pick -= def.r;
    }
    const a = rand() * Math.PI * 2;
    const rr = d.r + gaussian(rand) * 0.03;
    let x = Math.cos(a) * rr;
    let y = Math.sin(a) * rr;
    let z = gaussian(rand) * 0.03;
    // tilt around X, then Z
    const cy = Math.cos(d.tiltX), sy = Math.sin(d.tiltX);
    [y, z] = [y * cy - z * sy, y * sy + z * cy];
    const cz = Math.cos(d.tiltZ), sz = Math.sin(d.tiltZ);
    [x, y] = [x * cz - y * sz, x * sz + y * cz];
    out[i * 3] = x;
    out[i * 3 + 1] = y;
    out[i * 3 + 2] = z;
  }
  return out;
};

const wave: ShapeFn = (count, rand) => {
  const out = new Float32Array(count * 3);
  const cols = Math.ceil(Math.sqrt(count * 1.8));
  const rows = Math.ceil(count / cols);
  for (let i = 0; i < count; i++) {
    const cx = (i % cols) / (cols - 1);
    const cz = Math.floor(i / cols) / Math.max(rows - 1, 1);
    const x = (cx - 0.5) * 8 + (rand() - 0.5) * 0.02;
    const z = (cz - 0.5) * 4.4 + (rand() - 0.5) * 0.02;
    out[i * 3] = x;
    out[i * 3 + 1] = Math.sin(x * 0.9) * Math.cos(z * 1.1) * 0.25;
    out[i * 3 + 2] = z;
  }
  return out;
};

const galaxy: ShapeFn = (count, rand) => {
  const out = new Float32Array(count * 3);
  const arms = 3;
  for (let i = 0; i < count; i++) {
    const r = Math.pow(rand(), 0.7) * 2.5;
    const arm = (i % arms) / arms * Math.PI * 2;
    const spin = r * 1.9;
    const spread = gaussian(rand) * 0.22 * (0.4 + r * 0.35);
    const a = arm + spin + spread;
    out[i * 3] = Math.cos(a) * r;
    out[i * 3 + 1] = gaussian(rand) * 0.08 * (1.2 - r / 2.5);
    out[i * 3 + 2] = Math.sin(a) * r;
  }
  return out;
};

const helix: ShapeFn = (count, rand) => {
  const out = new Float32Array(count * 3);
  const height = 4.6;
  const turns = 2.6;
  for (let i = 0; i < count; i++) {
    const t = rand();
    const y = (t - 0.5) * height;
    const a = t * turns * Math.PI * 2;
    const rung = rand() < 0.16;
    if (rung) {
      // bars between the two strands, like rungs on a ladder
      const step = Math.round(t * 22) / 22;
      const ra = step * turns * Math.PI * 2;
      const k = rand() * 2 - 1;
      out[i * 3] = Math.cos(ra) * 0.9 * k;
      out[i * 3 + 1] = (step - 0.5) * height;
      out[i * 3 + 2] = Math.sin(ra) * 0.9 * k;
    } else {
      const side = rand() < 0.5 ? 0 : Math.PI;
      out[i * 3] = Math.cos(a + side) * 0.9 + gaussian(rand) * 0.035;
      out[i * 3 + 1] = y;
      out[i * 3 + 2] = Math.sin(a + side) * 0.9 + gaussian(rand) * 0.035;
    }
  }
  return out;
};

const shell: ShapeFn = (count, rand) => {
  const out = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const u = rand() * 2 - 1;
    const phi = rand() * Math.PI * 2;
    const r = Math.sqrt(1 - u * u);
    const radius = 2.2 + gaussian(rand) * 0.12;
    out[i * 3] = Math.cos(phi) * r * radius;
    out[i * 3 + 1] = u * radius;
    out[i * 3 + 2] = Math.sin(phi) * r * radius;
  }
  return out;
};

/* Section layout ---------------------------------------------------------- */

interface SectionLook {
  id: string;
  shape: number;
  x: number;
  y: number;
  scale: number;
  alpha: number;
  tiltX: number;
  wave: number;
}

// One look per page section, in page order. x/y are world units (visible height is about 5).
const DESKTOP: SectionLook[] = [
  { id: "home",       shape: 0, ...HOME_LOOK,                  alpha: 1.0,  tiltX: 0,    wave: 0 },
  { id: "about",      shape: 1, x: 2.1,  y: 0,     scale: 0.78, alpha: 0.7,  tiltX: 0.2,  wave: 0 },
  { id: "projects",   shape: 2, x: 0,    y: -1.35, scale: 1.15, alpha: 0.5,  tiltX: 0.45, wave: 0.22 },
  { id: "skills",     shape: 3, x: 0,    y: 0,     scale: 1.15, alpha: 0.5,  tiltX: 1.05, wave: 0 },
  { id: "experience", shape: 4, x: 3.0,  y: 0,     scale: 0.95, alpha: 0.38, tiltX: 0.1,  wave: 0 },
  { id: "contact",    shape: 5, x: 0,    y: 0,     scale: 1.15, alpha: 0.38, tiltX: 0,    wave: 0 },
];

// Below the lg breakpoint text fills the width, so the hero sphere hangs half off the right edge.
// Here x is a share of the visible half-width, not world units.
const COMPACT: SectionLook[] = DESKTOP.map((s) => ({
  ...s,
  x: s.id === "home" ? 0.92 : 0,
  y: s.id === "home" ? 0.55 : s.y * 0.6,
  scale: s.scale * (s.id === "home" ? 0.85 : 0.6),
  // About is bright on desktop because it fills the empty column; here it sits under the paragraph.
  alpha: s.id === "about" ? 0.3 : s.alpha * (s.id === "home" ? 0.6 : 0.75),
}));

/* Shaders ----------------------------------------------------------------- */

const vertexShader = /* glsl */ `
  attribute vec3 aFrom;
  attribute vec3 aTo;
  attribute vec4 aRand;
  uniform float uTime;
  uniform float uMix;
  uniform float uSize;
  uniform float uPixelRatio;
  uniform float uWave;
  uniform vec3 uMouse;
  uniform float uMouseStrength;
  uniform float uMouseRadius;
  uniform vec3 uShock;
  uniform float uShockAge;
  varying float vAlpha;
  varying float vHeat;

  void main() {
    // Each particle starts its morph at a slightly different moment.
    float m = smoothstep(aRand.x * 0.35, 0.65 + aRand.x * 0.35, uMix);
    vec3 p = mix(aFrom, aTo, m);
    p += (aRand.yzw - 0.5) * sin(m * 3.14159) * 1.1;

    float t = uTime;
    p += vec3(
      sin(t * 0.6 + aRand.x * 6.2831),
      cos(t * 0.5 + aRand.y * 6.2831),
      sin(t * 0.4 + aRand.z * 6.2831)
    ) * 0.025;
    p.y += uWave * sin(p.x * 1.4 + t * 1.1) * cos(p.z * 1.2 + t * 0.8);

    vec4 world = modelMatrix * vec4(p, 1.0);

    vec2 md = world.xy - uMouse.xy;
    float push = (1.0 - smoothstep(0.0, uMouseRadius, length(md))) * uMouseStrength;
    world.xy += normalize(md + 1e-5) * push * (0.6 + aRand.w * 0.6);
    world.z += push * 0.8;

    vec2 sd = world.xy - uShock.xy;
    float ring = uShockAge * 3.6;
    float band = exp(-pow((length(sd) - ring) * 2.6, 2.0)) * exp(-uShockAge * 1.4);
    world.xy += normalize(sd + 1e-5) * band * 0.5;
    world.z += band * 0.6;

    vec4 mv = viewMatrix * world;
    gl_Position = projectionMatrix * mv;

    float heat = clamp(push * 2.2 + band * 1.6, 0.0, 1.0);
    gl_PointSize = uSize * (0.55 + aRand.w * 0.9) * (1.0 + heat) * uPixelRatio * (6.0 / -mv.z);
    vAlpha = 0.35 + 0.65 * aRand.z;
    vHeat = heat;
  }
`;

const fragmentShader = /* glsl */ `
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uColorHot;
  uniform float uAlpha;
  varying float vAlpha;
  varying float vHeat;

  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.0, d);
    a *= a;
    vec3 col = mix(uColorA, uColorB, vAlpha);
    col = mix(col, uColorHot, vHeat);
    gl_FragColor = vec4(col, a * vAlpha * uAlpha);
  }
`;

/* Scene ------------------------------------------------------------------- */

export interface ParticleScene {
  setPaused(paused: boolean): void;
  dispose(): void;
}

interface Options {
  paused: boolean;
  onReady?: () => void;
}

const SHAPES: ShapeFn[] = [sphere, rings, wave, galaxy, helix, shell];
const PULSE_EVENT = "particles:pulse";
const INTERACTIVE = "a, button, input, textarea, select, label, [role='button']";

const rgb = (hex: number) => new Vector3(((hex >> 16) & 255) / 255, ((hex >> 8) & 255) / 255, (hex & 255) / 255);
const smoothstep = (a: number, b: number, x: number) => {
  const t = Math.min(Math.max((x - a) / (b - a), 0), 1);
  return t * t * (3 - 2 * t);
};

export function createParticleScene(canvas: HTMLCanvasElement, options: Options): ParticleScene | null {
  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: "default" });
  } catch {
    return null;
  }

  const compactQuery = window.matchMedia("(max-width: 1023px)");
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  const count = window.innerWidth < 768 || coarse ? 6500 : 14000;
  const rand = mulberry32(7);
  // Shuffle particle order once so that drawing only the first half (slow devices) thins
  // every shape evenly instead of cutting it in half.
  const order = Array.from({ length: count }, (_, i) => i);
  for (let i = count - 1; i > 0; i--) {
    const k = Math.floor(rand() * (i + 1));
    [order[i], order[k]] = [order[k], order[i]];
  }
  const shapes = SHAPES.map((fn) => {
    const src = fn(count, rand);
    const dst = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      dst[i * 3] = src[order[i] * 3];
      dst[i * 3 + 1] = src[order[i] * 3 + 1];
      dst[i * 3 + 2] = src[order[i] * 3 + 2];
    }
    return new BufferAttribute(dst, 3);
  });

  const randoms = new Float32Array(count * 4);
  for (let i = 0; i < randoms.length; i++) randoms[i] = rand();

  const geometry = new BufferGeometry();
  // three.js needs a "position" attribute for bounds; the shader reads aFrom/aTo instead.
  geometry.setAttribute("position", shapes[0]);
  geometry.setAttribute("aFrom", shapes[0]);
  geometry.setAttribute("aTo", shapes[1]);
  geometry.setAttribute("aRand", new BufferAttribute(randoms, 4));

  const uniforms = {
    uTime: { value: 0 },
    uMix: { value: 0 },
    uSize: { value: coarse ? 3.4 : 3.0 },
    uPixelRatio: { value: 1 },
    uWave: { value: 0 },
    uMouse: { value: new Vector3(99, 99, 0) },
    uMouseStrength: { value: 0 },
    uMouseRadius: { value: 1.1 },
    uShock: { value: new Vector3(99, 99, 0) },
    uShockAge: { value: 10 },
    uColorA: { value: rgb(0x0891b2) },
    uColorB: { value: rgb(0x22d3ee) },
    uColorHot: { value: rgb(0xe0f2fe) },
    uAlpha: { value: 0 },
  };

  const material = new ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms,
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
  });

  const points = new Points(geometry, material);
  points.frustumCulled = false;
  const group = new Group();
  group.add(points);
  const scene = new Scene();
  scene.add(group);
  const camera = new PerspectiveCamera(FOV, 1, 0.1, 50);
  camera.position.set(0, 0, CAMERA_Z);

  let halfH = 1;
  let halfW = 1;
  function resize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, coarse ? 1.5 : 1.75);
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    uniforms.uPixelRatio.value = dpr;
    halfH = Math.tan((FOV * Math.PI) / 360) * CAMERA_Z;
    halfW = halfH * camera.aspect;
    measureSections();
  }

  let mids: number[] = [];
  function measureSections() {
    mids = DESKTOP.map(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return NaN;
      const rect = el.getBoundingClientRect();
      return rect.top + window.scrollY + rect.height / 2;
    });
  }

  /** Scroll position as a float section index: 1.5 means halfway between About and Projects. */
  function sectionIndex(): number {
    const center = window.scrollY + window.innerHeight / 2;
    const valid = mids.map((m, i) => [m, i] as const).filter(([m]) => !Number.isNaN(m));
    if (valid.length === 0) return 0;
    if (center <= valid[0][0]) return valid[0][1];
    for (let k = 0; k < valid.length - 1; k++) {
      const [a, ia] = valid[k];
      const [b, ib] = valid[k + 1];
      if (center < b) return ia + ((center - a) / (b - a)) * (ib - ia);
    }
    return valid[valid.length - 1][1];
  }

  let paused = options.paused;
  const pointer = { x: 99, y: 99, active: false };
  const smoothMouse = new Vector3(99, 99, 0);

  function toWorld(clientX: number, clientY: number) {
    return {
      x: ((clientX / window.innerWidth) * 2 - 1) * halfW,
      y: (-(clientY / window.innerHeight) * 2 + 1) * halfH,
    };
  }

  function onPointerMove(e: PointerEvent) {
    const w = toWorld(e.clientX, e.clientY);
    pointer.x = w.x;
    pointer.y = w.y;
    pointer.active = true;
  }
  function onPointerLeave() {
    pointer.active = false;
  }
  function onPointerDown(e: PointerEvent) {
    if (paused) return;
    const target = e.target as Element | null;
    if (target?.closest(INTERACTIVE)) return;
    const w = toWorld(e.clientX, e.clientY);
    uniforms.uShock.value.set(w.x, w.y, 0);
    uniforms.uShockAge.value = 0;
    if (e.pointerType !== "mouse") {
      pointer.x = w.x;
      pointer.y = w.y;
      pointer.active = true;
      window.setTimeout(() => { pointer.active = false; }, 600);
    }
  }

  // Lets the page fire a pulse from a screen point, e.g. when the contact form is sent.
  function onPulseEvent(e: Event) {
    const detail = (e as CustomEvent<{ x: number; y: number }>).detail;
    if (paused || !detail) return;
    const w = toWorld(detail.x, detail.y);
    uniforms.uShock.value.set(w.x, w.y, 0);
    uniforms.uShockAge.value = 0;
  }

  const ro = new ResizeObserver(() => measureSections());
  window.addEventListener(PULSE_EVENT, onPulseEvent);
  ro.observe(document.body);
  window.addEventListener("resize", resize);
  window.addEventListener("pointermove", onPointerMove, { passive: true });
  window.addEventListener("pointerdown", onPointerDown, { passive: true });
  document.documentElement.addEventListener("pointerleave", onPointerLeave);
  resize();

  let current = sectionIndex();
  let fromIdx = -1;
  let toIdx = -1;
  let spin = 0;
  let last = performance.now();
  let frame = 0;
  let slowFrames = 0;
  let sampled = 0;
  let readyCalled = false;
  let raf = 0;
  let lost = false;

  function setPair(a: number, b: number) {
    if (a === fromIdx && b === toIdx) return;
    fromIdx = a;
    toIdx = b;
    geometry.setAttribute("aFrom", shapes[a]);
    geometry.setAttribute("aTo", shapes[b]);
  }

  function tick(now: number) {
    raf = requestAnimationFrame(tick);
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;

    // Drop to half the particles if the first ~2 seconds run slowly.
    if (sampled < 120) {
      sampled++;
      if (dt > 1 / 40) slowFrames++;
      if (sampled === 120 && slowFrames > 60) geometry.setDrawRange(0, Math.floor(count / 2));
    }

    const compact = compactQuery.matches;
    const looks = compact ? COMPACT : DESKTOP;
    const target = sectionIndex();
    current += (target - current) * Math.min(1, dt * (paused ? 12 : 3.5));
    const i = Math.min(Math.floor(current), looks.length - 1);
    const j = Math.min(i + 1, looks.length - 1);
    const raw = current - i;
    const eased = smoothstep(0.15, 0.85, raw);
    const A = looks[i];
    const B = looks[j];
    const lerp = (key: keyof Omit<SectionLook, "id" | "shape">) => A[key] + (B[key] - A[key]) * eased;

    setPair(A.shape, B.shape);

    let fade = 1;
    if (paused) {
      // No morphing while paused: cross-fade between shapes instead.
      uniforms.uMix.value = eased < 0.5 ? 0 : 1;
      fade = Math.min(Math.abs(eased - 0.5) * 4, 1);
    } else {
      uniforms.uMix.value = eased;
      uniforms.uTime.value += dt;
      spin += dt * 0.07;
    }

    const follow = !paused && pointer.active ? 1 : 0;
    smoothMouse.x += (pointer.x - smoothMouse.x) * Math.min(1, dt * 6);
    smoothMouse.y += (pointer.y - smoothMouse.y) * Math.min(1, dt * 6);
    uniforms.uMouse.value.copy(smoothMouse);
    uniforms.uMouseStrength.value += (follow * 0.42 - uniforms.uMouseStrength.value) * Math.min(1, dt * 4);
    uniforms.uShockAge.value = paused ? 10 : uniforms.uShockAge.value + dt;

    const tiltY = follow ? (smoothMouse.x / halfW) * 0.35 : 0;
    const tiltX = follow ? (-smoothMouse.y / halfH) * 0.2 : 0;
    group.position.set(lerp("x") * (compact ? halfW : 1), lerp("y"), 0);
    group.scale.setScalar(lerp("scale"));
    group.rotation.x += (lerp("tiltX") + tiltX - group.rotation.x) * Math.min(1, dt * 3);
    group.rotation.y += (spin + tiltY - group.rotation.y) * Math.min(1, dt * 3);
    uniforms.uWave.value = lerp("wave");

    const intro = Math.min(frame / 50, 1);
    uniforms.uAlpha.value = lerp("alpha") * fade * intro;

    renderer.render(scene, camera);
    frame++;
    if (!readyCalled) {
      readyCalled = true;
      options.onReady?.();
    }
  }

  function onContextLost(e: Event) {
    e.preventDefault();
    lost = true;
    cancelAnimationFrame(raf);
  }
  canvas.addEventListener("webglcontextlost", onContextLost);

  raf = requestAnimationFrame(tick);

  return {
    setPaused(value: boolean) {
      paused = value;
    },
    dispose() {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener(PULSE_EVENT, onPulseEvent);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      geometry.dispose();
      material.dispose();
      if (!lost) renderer.dispose();
    },
  };
}
