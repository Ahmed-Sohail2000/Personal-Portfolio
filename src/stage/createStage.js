import * as THREE from "three";
import { SHAPES, portrait, scatter } from "./shapes";

const TRAIL = 14;
const MORPH = 1.5;
/** Height of the visible area at the shapes' distance, in scene units. */
const VIEW_H = 2 * 7 * Math.tan((17.5 * Math.PI) / 180);

const vertexShader = /* glsl */ `
  attribute vec4 aFrom;
  attribute vec4 aTo;
  attribute float aSeed;
  uniform float uMix, uTime, uKindA, uKindB, uAspect, uSize, uLift, uSolid, uStir;
  uniform vec3 uTrail[${TRAIL}];
  uniform vec3 uPulse;
  varying float vHeat, vStir;

  vec4 live(vec4 p, float kind) {
    float t = uTime;
    if (kind < 0.5) {
      p.z += 0.025 * sin(t * 0.9 + p.y * 2.5);
    } else if (kind < 1.5) {
      if (p.y < -1.29) {
        float r = length(p.xz);
        float w = sin(r * 7.0 - t * 3.0) * exp(-r * 0.6);
        p.y += 0.13 * w;
        p.w = 0.12 + 0.75 * max(w, 0.0) * smoothstep(2.3, 1.2, r);
      }
    } else if (kind < 2.5) {
      float y = mod(t * 0.55, 3.4) - 1.7;
      p.w += 0.55 * smoothstep(0.1, 0.0, abs(p.y - y));
    } else if (kind < 3.5) {
      float s = smoothstep(-0.5, 0.7, sin(t * 0.75 + p.z * 0.5));
      p.y = mix(p.y, -0.28 + (p.y + 0.28) * 0.14, s);
      p.w = clamp(0.1 + (p.y + 0.85) * 0.55, 0.0, 1.0);
    } else if (kind < 4.5) {
      if (length(p.xyz) < 1.5) {
        float n = sin(p.x * 3.2 + t * 1.7) * sin(p.y * 4.1 - t * 2.3) * sin(p.z * 3.6 + t * 1.3);
        float talk = 0.55 + 0.45 * sin(t * 2.1) * sin(t * 0.7);
        p.xyz *= 1.0 + n * 0.34 * talk;
        p.w = clamp(0.34 + n * 0.95, 0.06, 1.0);
      }
    } else if (kind < 5.5) {
      float y = mod(t * 0.7, 5.0) - 2.5;
      p.w += 0.3 * smoothstep(0.16, 0.0, abs(p.y - y));
    } else if (kind < 6.5) {
      if (p.y > 0.05 && length(p.xyz - vec3(0.0, 0.78, 0.0)) < 0.75) {
        float n = sin(p.x * 9.0 + t) * sin(p.y * 8.0 - t * 1.3) * sin(p.z * 9.0 + t * 0.8);
        p.w = 0.8 + 0.28 * n;
      } else {
        p.w += 0.12 * sin(p.x * 3.0 - t * 1.5);
      }
    } else {
      float h = sin(p.x * 0.9 + t * 0.5) * 0.22 + sin(p.z * 1.6 - t * 0.35 + p.x * 0.4) * 0.2;
      p.y += h;
      p.w = 0.26 + h * 0.9;
    }
    return p;
  }

  void main() {
    float m = clamp(uMix * 1.5 - aSeed * 0.5, 0.0, 1.0);
    m = m * m * (3.0 - 2.0 * m);
    vec4 p = mix(live(aFrom, uKindA), live(aTo, uKindB), m);
    float flight = sin(m * 3.14159);
    float a = aSeed * 43.0;
    p.xyz += flight * 0.55 * vec3(sin(a), cos(a * 1.7), sin(a * 2.3));

    vec4 view = modelViewMatrix * vec4(p.xyz, 1.0);
    vec4 clip = projectionMatrix * view;
    vec2 s = clip.xy / clip.w * vec2(uAspect, 1.0);

    // The pointer is a heat source: points warm up, lift, then cool.
    float warm = 0.0;
    vec2 push = vec2(0.0);
    for (int i = 0; i < ${TRAIL}; i++) {
      vec2 d = s - uTrail[i].xy * vec2(uAspect, 1.0);
      float g = uTrail[i].z * exp(-dot(d, d) * 42.0);
      warm = max(warm, g);
      push += d * g;
    }
    vec2 q = s - uPulse.xy * vec2(uAspect, 1.0);
    float dist = length(q);
    float ring = exp(-pow((dist - uPulse.z * 1.5) * 7.0, 2.0)) * exp(-uPulse.z * 1.6);
    view.xy += (push * 0.55 + normalize(q + 1e-4) * ring * 0.28) * uLift;
    view.z += (warm * 0.22 + ring * 0.3) * uLift;

    // Shapes break into loose pixels around the pointer, then re-form.
    float stir = uStir * (smoothstep(0.12, 0.85, warm) + ring * 0.8);
    float drift = a + uTime * (0.8 + aSeed * 1.6);
    vec2 away = push / max(length(push), 0.02) + normalize(q + 1e-4) * ring;
    // Uneven throw: most pixels stay near their place, a few fly far, so it reads as spray.
    float fling = fract(a * 7.3);
    float reach = mix(0.03 + 0.5 * fling * fling * fling, 0.02 + 0.13 * fling, uSolid);
    float orbit = mix(0.03 + 0.12 * fract(a * 11.9), 0.1, uSolid);
    view.xy += stir * (away * reach + vec2(cos(drift), sin(drift * 1.3)) * orbit);
    view.z += stir * 0.5 * fract(a * 3.7);

    vHeat = clamp(p.w + (warm * 0.5 + ring * 0.7) * 0.3 + flight * 0.12, 0.0, 1.0);
    gl_Position = projectionMatrix * view;
    // Portrait points are evenly sized so dark areas close up instead of gapping.
    gl_PointSize = uSize * mix(0.62 + vHeat * 0.75, mix(0.5, 1.1, smoothstep(0.035, 0.07, p.w)), uSolid)
      * (1.0 + 0.25 * stir * (1.0 - uSolid)) / -view.z;
    vStir = stir;
  }
`;

const fragmentShader = /* glsl */ `
  uniform float uDim, uLight, uSolid;
  varying float vHeat, vStir;
  vec3 ramp(float h) {
    vec3 c = mix(vec3(0.13, 0.10, 0.36), vec3(0.40, 0.14, 0.62), smoothstep(0.0, 0.25, h));
    c = mix(c, vec3(0.82, 0.19, 0.48), smoothstep(0.2, 0.48, h));
    c = mix(c, vec3(1.0, 0.49, 0.18), smoothstep(0.45, 0.7, h));
    c = mix(c, vec3(1.0, 0.82, 0.42), smoothstep(0.68, 0.88, h));
    return mix(c, vec3(1.0, 0.97, 0.88), smoothstep(0.86, 1.0, h));
  }
  void main() {
    float d = length(gl_PointCoord - 0.5);
    // Round points draw the shapes; the portrait and anything loose is square pixels.
    float edge = mix(smoothstep(0.5, 0.32, d), 1.0, step(0.5, max(uSolid, vStir * 2.0)));
    if (edge < 0.02) discard;
    // On a light page the coolest points must recede, so they go transparent
    // and the hottest stop at amber rather than white. The portrait stays solid.
    vec3 color = ramp(mix(vHeat, min(vHeat * 0.9, 0.78), uLight * (1.0 - uSolid)));
    color = mix(color, color * vec3(0.96, 0.82, 0.86), uLight * (1.0 - uSolid));
    float dark = 0.55 + 0.45 * vHeat;
    float light = mix(0.16 + 0.95 * smoothstep(0.08, 0.5, vHeat), mix(0.12, 1.0, smoothstep(0.035, 0.07, vHeat)), uSolid);
    gl_FragColor = vec4(color, edge * uDim * mix(dark, light, uLight));
  }
`;

/** One page-wide particle stage. go(name) morphs it into another shape. */
export const createStage = (host, { image, reduced, light = false }) => {
  const renderer = new THREE.WebGLRenderer({ alpha: true, powerPreference: "high-performance" });
  const small = window.innerWidth < 768;
  const n = small ? 30000 : 72000;
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  host.append(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 40);
  camera.position.z = 7;

  const cache = {};
  const get = (name) =>
    (cache[name] ??= name === "portrait" ? portrait(n, image) : SHAPES[name].build(n));

  const geometry = new THREE.BufferGeometry();
  const from = new THREE.BufferAttribute(scatter(n), 4);
  const to = new THREE.BufferAttribute(new Float32Array(from.array), 4);
  const seeds = Float32Array.from({ length: n }, Math.random);
  geometry.setAttribute("position", new THREE.BufferAttribute(new Float32Array(n * 3), 3));
  geometry.setAttribute("aFrom", from);
  geometry.setAttribute("aTo", to);
  geometry.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 1));

  const uniforms = {
    uMix: { value: 1 },
    uTime: { value: 2 },
    uKindA: { value: 0 },
    uKindB: { value: 0 },
    uAspect: { value: 1 },
    uSize: { value: 1 },
    uLift: { value: 1 },
    uDim: { value: 1 },
    uLight: { value: light ? 1 : 0 },
    uSolid: { value: 0 },
    uStir: { value: 0 },
    uTrail: { value: Array.from({ length: TRAIL }, () => new THREE.Vector3(9, 9, 0)) },
    uPulse: { value: new THREE.Vector3(0, 0, 9) },
  };
  const material = new THREE.ShaderMaterial({
    vertexShader, fragmentShader, uniforms,
    transparent: true, depthTest: false, depthWrite: false,
  });
  const points = new THREE.Points(geometry, material);
  points.frustumCulled = false;
  const pivot = new THREE.Group();
  pivot.add(points);
  scene.add(pivot);

  let lightTarget = light ? 1 : 0;
  let idle = 0;
  let hover = null;
  const touch = window.matchMedia("(hover: none)").matches;
  let current = null;
  let slot = null;
  let slotY = null;
  let mixT = 1;
  let spin = 0;
  let dragYaw = 0;
  let dragTarget = 0;
  let raf = 0;
  let last = 0;
  let trailAt = 0;
  const pointer = { x: 0, y: 0 };
  const pose = { x: 0, y: 0, scale: 1, yaw: 0, pitch: 0, dim: 1 };
  const layout = { w: 1, h: 1, viewW: 1, narrow: false };

  const goal = () => {
    const s = SHAPES[current ?? "field"];
    if (slot?.isConnected) {
      const r = slot.getBoundingClientRect();
      const unit = VIEW_H / layout.h;
      return {
        x: (r.left + r.width / 2 - layout.w / 2) * unit,
        y: (layout.h / 2 - r.top - r.height / 2) * unit,
        scale: (r.height * unit) / 3.25,
        dim: 1, yaw: s.yaw, pitch: s.pitch,
      };
    }
    if (s.calm && !layout.narrow) {
      // Fit the portrait between the top bar and the facts row, level with the text.
      const unit = VIEW_H / layout.h;
      const top = 76;
      const bottom = layout.h - (layout.h < 520 ? 16 : 172);
      return {
        x: layout.viewW * 0.215,
        y: (layout.h / 2 - (top + bottom) / 2) * unit,
        scale: Math.min(((bottom - top) * unit) / 3.25, layout.viewW / 6.5),
        dim: 1, yaw: s.yaw, pitch: s.pitch,
      };
    }
    if (s.wide) return { x: 0, y: 0, scale: 1, dim: s.dim * (layout.narrow ? 0.6 : 1), yaw: s.yaw, pitch: s.pitch };
    return {
      x: layout.narrow ? 0 : layout.viewW * 0.23,
      // Projects sit lower and smaller to clear the tab bar.
      y: layout.narrow ? (s.calm ? 0.88 : 0.72) : -0.24,
      scale:
        (layout.narrow ? Math.min(0.62, layout.viewW / 3.6) : Math.min(1, layout.viewW / 7)) *
        (s.calm ? 1.08 : layout.narrow ? 0.76 : 0.86),
      dim: 1, yaw: s.yaw, pitch: s.pitch,
    };
  };

  const draw = (dt) => {
    const k = reduced ? 1e4 : 1;
    const g = goal();
    // Scrolling moves a pinned shape at once; only the way into the slot is eased.
    if (slot && slotY !== null) pose.y += g.y - slotY;
    slotY = slot ? g.y : null;
    for (const key of Object.keys(pose)) pose[key] = THREE.MathUtils.damp(pose[key], g[key], 3.4 * k, dt);
    dragYaw = THREE.MathUtils.damp(dragYaw, dragTarget, 7 * k, dt);
    if (!reduced) spin += dt * (SHAPES[current ?? "field"].spin ?? 0);
    pivot.position.set(pose.x, pose.y, 0);
    pivot.scale.setScalar(pose.scale);
    const { wide, calm = 1 } = SHAPES[current ?? "field"];
    const sway = wide ? 0.05 : calm < 1 ? 0.2 : 0.32;
    pivot.rotation.set(
      pose.pitch - pointer.y * sway * 0.45,
      pose.yaw + dragYaw + spin + pointer.x * sway,
      0
    );
    mixT = Math.min(1, mixT + (dt / MORPH) * k);
    uniforms.uMix.value = mixT;
    uniforms.uDim.value = pose.dim;
    uniforms.uLift.value = calm;
    uniforms.uLight.value = THREE.MathUtils.damp(uniforms.uLight.value, lightTarget, 9 * k, dt);
    uniforms.uSolid.value = THREE.MathUtils.damp(uniforms.uSolid.value, calm < 1 ? 1 : 0, 4 * k, dt);
    // Gentler behind the reading sections, so the text stays clear.
    uniforms.uStir.value = THREE.MathUtils.damp(uniforms.uStir.value, wide ? 0.5 : 1, 4 * k, dt);
    uniforms.uPulse.value.z += dt;
    uniforms.uTrail.value.forEach((v) => (v.z *= Math.exp(-dt * 2.1)));
    renderer.render(scene, camera);
  };

  const frame = (now) => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    uniforms.uTime.value += dt;
    // Touch screens have no hovering pointer, so a slow heat source drifts by.
    idle += dt;
    if (touch && idle > 2 && !SHAPES[current ?? "field"].wide) {
      const t = uniforms.uTime.value;
      const cx = (pose.x / layout.viewW) * 2;
      const cy = (pose.y / (layout.viewW / camera.aspect)) * 2;
      warm(cx + Math.sin(t * 0.7) * (layout.narrow ? 0.6 : 0.28), cy + Math.sin(t * 1.1) * 0.3, 0.3);
    }
    // A resting mouse keeps the shape stirred; it settles once the mouse leaves.
    if (hover && !SHAPES[current ?? "field"].wide) warm(...hover, 1);
    draw(dt);
    raf = requestAnimationFrame(frame);
  };
  const refresh = () => {
    cancelAnimationFrame(raf);
    if (document.hidden) return;
    if (reduced) return draw(1);
    last = performance.now();
    raf = requestAnimationFrame(frame);
  };

  const resize = () => {
    const w = host.clientWidth;
    const h = host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    Object.assign(layout, { w, h, viewW: VIEW_H * camera.aspect, narrow: w < 1024 && w / h < 1.25 });
    uniforms.uAspect.value = camera.aspect;
    uniforms.uSize.value = h * renderer.getPixelRatio() * 0.0185 * (small ? 1.25 : 1);
    if (reduced) draw(1);
  };
  const ro = new ResizeObserver(resize);
  ro.observe(host);

  const toNdc = (e) => [(e.clientX / layout.w) * 2 - 1, 1 - (e.clientY / layout.h) * 2];
  let lastX = 9;
  let lastY = 9;
  const warm = (x, y, strength) => {
    const trail = uniforms.uTrail.value;
    if (Math.hypot(x - lastX, y - lastY) > 0.035) {
      trailAt = (trailAt + 1) % TRAIL;
      lastX = x;
      lastY = y;
    }
    trail[trailAt].set(x, y, strength);
  };
  const onMove = (e) => {
    if (reduced) return;
    const [x, y] = toNdc(e);
    pointer.x = x;
    pointer.y = y;
    if (e.pointerType !== "mouse" && !drag) return;
    idle = 0;
    if (e.pointerType === "mouse") hover = [x, y];
    warm(x, y, 1);
  };
  const onLeave = () => (hover = null);
  // Areas marked data-grab turn the shape on drag and ripple on press.
  let drag = null;
  const onDown = (e) => {
    if (!e.target.closest?.("[data-grab]")) return;
    drag = { x: e.clientX, yaw: dragTarget };
    if (!reduced) uniforms.uPulse.value.set(...toNdc(e), 0);
  };
  const onDrag = (e) => {
    if (!drag) return;
    dragTarget = drag.yaw + (e.clientX - drag.x) * 0.007;
    if (SHAPES[current]?.calm) dragTarget = THREE.MathUtils.clamp(dragTarget, -0.45, 0.45);
    if (reduced) draw(1);
  };
  const onUp = () => (drag = null);
  window.addEventListener("pointermove", onMove, { passive: true });
  window.addEventListener("pointermove", onDrag, { passive: true });
  document.documentElement.addEventListener("pointerleave", onLeave);
  window.addEventListener("pointerdown", onDown);
  window.addEventListener("pointerup", onUp);
  window.addEventListener("pointercancel", onUp);
  document.addEventListener("visibilitychange", refresh);

  resize();
  refresh();

  return {
    setLight(on) {
      lightTarget = on ? 1 : 0;
      if (reduced) draw(1);
    },
    go(name, box = null) {
      if (box !== slot) {
        slot = box;
        slotY = null;
      }
      if (reduced && slot && name === current) draw(1);
      if (name === current || !SHAPES[name]) return;
      // Start from wherever the points are now, even halfway through a morph.
      const a = from.array;
      const b = to.array;
      for (let i = 0; i < n; i++) {
        let m = Math.min(1, Math.max(0, mixT * 1.5 - seeds[i] * 0.5));
        m = m * m * (3 - 2 * m);
        for (let j = i * 4; j < i * 4 + 4; j++) a[j] += (b[j] - a[j]) * m;
      }
      b.set(get(name));
      from.needsUpdate = true;
      to.needsUpdate = true;
      uniforms.uKindA.value = uniforms.uKindB.value;
      uniforms.uKindB.value = SHAPES[name].kind;
      current = name;
      mixT = 0;
      spin = 0;
      dragTarget = 0;
      if (reduced) draw(1);
    },
    dispose() {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointermove", onDrag);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      document.removeEventListener("visibilitychange", refresh);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
};
