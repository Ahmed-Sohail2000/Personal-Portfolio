/* Point clouds for the stage. Every builder fills n points as [x, y, z, heat].
   heat 0..1 maps onto the thermal colour ramp in the shader. */

const TAU = Math.PI * 2;

const cloud = (n) => {
  const data = new Float32Array(n * 4);
  let i = 0;
  return {
    data,
    get left() {
      return n - i;
    },
    add(x, y, z, w) {
      if (i < n) data.set([x, y, z, w], i++ * 4);
    },
  };
};

const mix = (a, b, t) => a + (b - a) * t;

/** Even lattice over the parallelogram at o with sides u and v. */
const sheet = (c, count, o, u, v, heat) => {
  const lu = Math.hypot(...u);
  const lv = Math.hypot(...v);
  const cols = Math.max(2, Math.round(Math.sqrt((count * lu) / lv)));
  const rows = Math.max(2, Math.floor(count / cols));
  for (let r = 0; r < rows; r++) {
    for (let k = 0; k < cols; k++) {
      const a = k / (cols - 1);
      const b = r / (rows - 1);
      const w = typeof heat === "function" ? heat(a, b) : heat;
      if (w === null) continue;
      c.add(o[0] + u[0] * a + v[0] * b, o[1] + u[1] * a + v[1] * b, o[2] + u[2] * a + v[2] * b, w);
    }
  }
};

const line = (c, count, a, b, heat) => {
  for (let i = 0; i < count; i++) {
    const t = i / (count - 1);
    c.add(mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t), heat);
  }
};

/** Leftover points ring the object as faint dust, never in front of it. */
const dust = (c) => {
  while (c.left > 0) {
    const a = Math.random() * TAU;
    const r = 2.3 + Math.random() * 2;
    c.add(Math.cos(a) * r, Math.sin(a) * r, (Math.random() - 0.5) * 2, Math.random() * 0.03);
  }
  return c.data;
};

export const scatter = (n) => {
  const c = cloud(n);
  for (let i = 0; i < n; i++) {
    c.add((Math.random() - 0.5) * 9, (Math.random() - 0.5) * 6, (Math.random() - 0.5) * 6, Math.random() * 0.3);
  }
  return c.data;
};

/** The portrait, built from a prepared heat map (brightness = heat).
    The bust dissolves into loose points instead of ending in a hard edge. */
export const portrait = (n, image) => {
  const W = image.naturalWidth;
  const H = image.naturalHeight;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  ctx.drawImage(image, 0, 0);
  const { data } = ctx.getImageData(0, 0, W, H);

  // Share of points kept at each spot: all of the face, fewer further down.
  const keep = (x, y) => {
    const down = Math.min(1, Math.max(0, (y / H - 0.66) / 0.34));
    const side = Math.min(1, Math.max(0, (Math.abs(x / W - 0.5) - 0.3) / 0.2));
    return (1 - down ** 1.3) * (1 - 0.75 * side * side);
  };
  let weight = 0;
  for (let y = 0; y < H; y += 4) {
    for (let x = 0; x < W; x += 4) {
      if (data[(y * W + x) * 4 + 3] > 140) weight += 16 * keep(x, y);
    }
  }
  const step = Math.sqrt(weight / (n * 0.95));
  const c = cloud(n);
  const scale = 3.25 / H;
  for (let y = 0; y < H; y += step) {
    for (let x = 0; x < W; x += step) {
      const i = ((y | 0) * W + (x | 0)) * 4;
      const k = keep(x, y);
      if (data[i + 3] <= 140 || Math.random() > k) continue;
      const heat = data[i] / 255;
      const px = (x - W * 0.5) * scale;
      const py = (H * 0.5 - y) * scale;
      const head = Math.max(0, 1 - ((px / 0.72) ** 2 + ((py - 0.55) / 1.1) ** 2));
      const loose = (1 - k) * 0.28;
      c.add(
        px + (Math.random() - 0.5) * loose,
        py - Math.random() * loose,
        Math.sqrt(head) * 0.26 + heat * 0.05 - 0.15 + (Math.random() - 0.5) * loose * 2,
        0.08 + heat * 0.9
      );
    }
  }
  return dust(c);
};

/** Nomos: a grid pylon sending voice out over the ground. */
const pylon = (n) => {
  const c = cloud(n);
  const levels = [[-1.3, 0.56], [-0.45, 0.34], [0.35, 0.2], [1.05, 0.12], [1.6, 0.02]];
  const corner = (k, [y, r]) => [r * [1, 1, -1, -1][k % 4], y, r * [1, -1, -1, 1][k % 4]];
  const strut = Math.floor((n * 0.38) / 70);
  for (let l = 0; l < levels.length - 1; l++) {
    for (let k = 0; k < 4; k++) {
      const heat = 0.5 + l * 0.12;
      line(c, strut * 2, corner(k, levels[l]), corner(k, levels[l + 1]), heat);
      line(c, strut, corner(k, levels[l]), corner(k + 1, levels[l + 1]), heat - 0.15);
      line(c, strut, corner(k + 1, levels[l]), corner(k, levels[l + 1]), heat - 0.15);
    }
  }
  for (const [y, half] of [[0.35, 0.95], [0.78, 0.75], [1.15, 0.55]]) {
    for (const s of [-1, 1]) {
      line(c, strut, [0, y + 0.14, 0], [s * half, y, 0], 0.72);
      line(c, strut, [0, y - 0.02, 0], [s * half, y, 0], 0.72);
      line(c, 30, [s * half, y, 0], [s * half, y - 0.16, 0], 1);
    }
  }
  const floor = c.left;
  for (let i = 0; i < floor; i++) {
    const r = 2.3 * Math.sqrt((i + 0.5) / floor);
    const a = i * 2.39996;
    c.add(Math.cos(a) * r, -1.3, Math.sin(a) * r, 0.2);
  }
  return c.data;
};

/** Solar Verdict: a house measured for its roof. */
const house = (n) => {
  const c = cloud(n);
  const [w, d, h, top] = [1.25, 0.95, -0.05, 0.95];
  const low = -1.1;
  const P = {
    a: [-w, low, d], b: [w, low, d], c: [w, low, -d], d: [-w, low, -d],
    e: [-w, h, d], f: [w, h, d], g: [w, h, -d], h: [-w, h, -d],
    i: [-w, top, 0], j: [w, top, 0],
  };
  const edge = Math.floor((n * 0.2) / 17);
  for (const e of ["ab", "bc", "cd", "da", "ae", "bf", "cg", "dh", "ef", "gh", "ei", "hi", "fj", "gj", "ij", "fg", "eh"]) {
    line(c, edge, P[e[0]], P[e[1]], 0.62);
  }
  // Front roof slope: modules in a 6 x 3 array with gaps between them
  const gap = (v, k) => {
    const f = (v * k) % 1;
    return f < 0.07 || f > 0.93;
  };
  sheet(c, n * 0.42, P.e, [2 * w, 0, 0], [0, top - h, -d], (a, b) => {
    if (a < 0.06 || a > 0.94 || b < 0.1 || b > 0.9) return 0.3;
    return gap((a - 0.06) / 0.88, 6) || gap((b - 0.1) / 0.8, 3) ? 0.22 : 0.84;
  });
  sheet(c, n * 0.1, P.h, [2 * w, 0, 0], [0, top - h, d], 0.2);
  const wall = (a, b) => {
    const window = (a > 0.12 && a < 0.3) || (a > 0.7 && a < 0.88);
    const door = a > 0.43 && a < 0.57 && b < 0.72;
    return (window && b > 0.35 && b < 0.75) || door ? 0.95 : 0.2;
  };
  sheet(c, n * 0.13, P.a, [2 * w, 0, 0], [0, h - low, 0], wall);
  sheet(c, n * 0.06, P.b, [0, 0, -2 * d], [0, h - low, 0], 0.2);
  sheet(c, n * 0.06, P.a, [0, 0, -2 * d], [0, h - low, 0], 0.2);
  return dust(c);
};

/** Demand-side response: a fortnight of daily load curves, peaks and all. */
const load = (n) => {
  const c = cloud(n);
  const days = 34;
  const per = Math.floor(n / days);
  for (let d = 0; d < days; d++) {
    for (let i = 0; i < per; i++) {
      const t = i / (per - 1);
      const jitter = 0.84 + 0.16 * Math.sin(d * 1.7) + 0.08 * Math.sin(d * 0.6 + 1);
      const morning = 0.75 * Math.exp(-(((t - 0.33) / 0.075) ** 2));
      const evening = 1.25 * Math.exp(-(((t - 0.78) / 0.085) ** 2));
      const y = -0.85 + (0.18 + (morning + evening) * jitter + 0.1 * Math.sin(t * 9 + d * 0.4)) * 1.15;
      c.add(mix(-1.75, 1.75, t), y, mix(-1.25, 1.25, d / (days - 1)), 0.5);
    }
  }
  return dust(c);
};

/** Reservation agent: a voice. The shader makes it speak. */
const voice = (n) => {
  const c = cloud(n);
  const shell = Math.floor(n * 0.86);
  for (let i = 0; i < shell; i++) {
    const y = 1 - (2 * (i + 0.5)) / shell;
    const r = Math.sqrt(1 - y * y);
    const a = i * 2.39996;
    c.add(Math.cos(a) * r * 1.22, y * 1.22, Math.sin(a) * r * 1.22, 0.4);
  }
  const ring = c.left;
  for (let i = 0; i < ring; i++) {
    const a = (i / ring) * TAU * 3;
    const r = 1.68 + Math.floor((i / ring) * 3) * 0.14;
    c.add(Math.cos(a) * r, 0, Math.sin(a) * r, 0.24);
  }
  return c.data;
};

/** Solar Eye: a module from the drone's view, with the faulty cells glowing. */
const module = (n) => {
  const c = cloud(n);
  const [cols, rows] = [6, 9];
  const hot = { "4,6": 1, "4,5": 0.78, "1,2": 0.88 };
  const per = Math.floor((n * 0.93) / (cols * rows));
  for (let i = 0; i < cols; i++) {
    for (let j = 0; j < rows; j++) {
      const s = 0.37;
      const x = (i - cols / 2) * 0.41 + 0.02;
      const y = (j - rows / 2) * 0.41 + 0.02;
      const fault = hot[`${i},${j}`];
      const base = 0.25 + 0.1 * Math.sin(i * 2.1 + j * 1.3);
      sheet(c, per, [x, y, fault ? 0.06 : 0], [s, 0, 0], [0, s, 0], (a, b) => {
        if (!fault) return Math.abs(a - 0.33) < 0.03 || Math.abs(a - 0.67) < 0.03 ? base + 0.22 : base;
        return Math.max(base, fault - Math.hypot(a - 0.5, b - 0.5) * 0.55);
      });
    }
  }
  return dust(c);
};

/** Sun Sense: the sun over the yield it will produce. */
const sun = (n) => {
  const c = cloud(n);
  const ball = Math.floor(n * 0.45);
  for (let i = 0; i < ball; i++) {
    const y = 1 - (2 * (i + 0.5)) / ball;
    const r = Math.sqrt(1 - y * y);
    const a = i * 2.39996;
    c.add(Math.cos(a) * r * 0.72, 0.78 + y * 0.72, Math.sin(a) * r * 0.72, 0.85);
  }
  const lanes = 22;
  const per = Math.floor((n * 0.53) / lanes);
  for (let l = 0; l < lanes; l++) {
    const amp = 0.45 + 0.4 * Math.abs(Math.sin(l * 1.37));
    for (let i = 0; i < per; i++) {
      const t = i / (per - 1);
      const y = amp * Math.exp(-(((t - 0.5) / 0.17) ** 2));
      c.add(mix(-1.9, 1.9, t), -1.25 + y, mix(-1.2, 1.2, l / (lanes - 1)), 0.16 + y * 0.75);
    }
  }
  return dust(c);
};

/** Resting state behind the reading sections: a slow swell. */
const field = (n) => {
  const c = cloud(n);
  const cols = Math.round(Math.sqrt(n * 2.2));
  const rows = Math.floor(n / cols);
  sheet(c, cols * rows, [-7, -1.7, -6], [14, 0, 0], [0, 0, 7.5], 0.3);
  return dust(c);
};

/** kind: which live motion the shader applies. wide: fills the page width. */
export const SHAPES = {
  // calm: a face should warm under the pointer, not bend.
  "portrait": { kind: 0, yaw: -0.1, pitch: 0, calm: 0.12 },
  "nomos": { build: pylon, kind: 1, yaw: 0.5, pitch: 0.22, spin: 0.12 },
  "solar-verdict": { build: house, kind: 2, yaw: -0.6, pitch: 0.4 },
  "demand-side-response": { build: load, kind: 3, yaw: -0.5, pitch: 0.5 },
  "reservation-voice-agent": { build: voice, kind: 4, yaw: 0, pitch: 0.3, spin: 0.15 },
  "solar-eye": { build: module, kind: 5, yaw: -0.5, pitch: -0.28 },
  "sun-sense": { build: sun, kind: 6, yaw: -0.35, pitch: 0.28 },
  "field": { build: field, kind: 7, yaw: 0, pitch: 0.16, wide: true, dim: 0.42 },
};
