export type Point = [number, number, number];
export type Sheet = (
  nx: number,
  ny: number,
  material: number,
  point: (u: number, v: number) => Point,
) => void;
const { sin, cos, PI, hypot, abs } = Math;
export const mul = (p: Point, s: number): Point => [
  p[0] * s,
  p[1] * s,
  p[2] * s,
];
export const add = (a: Point, b: Point): Point => [
  a[0] + b[0],
  a[1] + b[1],
  a[2] + b[2],
];
export const delta = (a: Point, b: Point) => add(a, mul(b, -1));
export const unit = (a: Point) => mul(a, 1 / (hypot(...a) || 1));
export const cross = (a: Point, b: Point): Point => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
];
export const blend = (a: Point, b: Point, t: number) =>
  add(mul(a, 1 - t), mul(b, t));

// Bend the two blade halves along circular arcs. Width is arc length,
// so a tightly cupped edge also rolls inward instead of stretching.
export function bladePoint(
  rib: Point,
  dir: Point,
  across: Point,
  normal: Point,
  t: number,
  u: number,
  width: number,
  relief: number,
  curl: number,
  lift: number,
  phase: number,
): Point {
  const bend =
    curl * (0.33 + 0.67 * sin(PI * t)) * (1 + 0.26 * u * sin(5 * t + phase));
  const angle = u * bend;
  const lateral = abs(bend) < 0.0001 ? u : sin(angle) / bend;
  const raised = abs(bend) < 0.0001 ? 0 : (1 - cos(angle)) / bend;
  const turn = Math.max(0, (t - 0.64) / 0.36);
  const tip = lift * turn * turn;
  const end = add(mul(normal, tip), mul(dir, -0.37 * abs(tip) * turn));
  return add(
    add(rib, end),
    add(mul(across, width * lateral), mul(normal, relief + width * raised)),
  );
}

export function sprig(sheet: Sheet) {
  // Sweep a tapering cross section in the plane normal to the twig.
  function stem(
    path: (v: number) => Point,
    radius: (v: number) => number,
    id: number,
    segments: number,
  ) {
    const axis: Point = id === 9.9 ? [1, 0, 0] : [0, 0, 1];
    function surface(u: number, v: number, scale = 1) {
      const d = unit(delta(path(v + 0.0001), path(v - 0.0001)));
      const x = unit(cross(d, axis)),
        y = cross(d, x);
      const a = PI * u;
      const along = v * (id === 8 ? 5.83 : 0.84);
      const rough =
        id < 9
          ? 1 +
            0.042 * sin(6 * a + 4 * v) +
            0.022 * sin(13 * a - v * 5) +
            0.023 * cos(27 * a + 18 * along) +
            0.045 * sin(3 * a + 21 * along + sin(37 * along)) +
            0.029 * sin(9 * a - 53 * along) * sin(79 * along) -
            0.075 * Math.max(0, cos(11 * a + 1.6 * sin(8 * along))) ** 6
          : 1;
      return add(
        path(v),
        mul(add(mul(x, cos(a)), mul(y, sin(a))), scale * radius(v) * rough),
      );
    }
    sheet(id < 9 ? 64 : 20, segments, id, (u, v) => surface(u, v));
    if (id === 8) sheet(64, 6, 10, (u, v) => surface(u, 0, v));
  }
  const nodes: Point[] = [
    [-2.21, -4.41, -0.25],
    [-1.95, -3.52, -0.31],
    [-1.86, -2.73, -0.34],
    [-1.815, -2.28, -0.37],
    [-1.62, -1.98, -0.39],
    [-1.23, -1.55, -0.36],
    [-0.91, -1.27, -0.4],
    [-0.64, -0.86, -0.46],
    [-0.26, -0.54, -0.48],
    [-0.05, -0.19, -0.545],
  ];
  function branch(v: number): Point {
    const f = v * (nodes.length - 1),
      i = Math.max(0, Math.min(nodes.length - 2, Math.floor(f))),
      t = f - i;
    const a = nodes[Math.max(0, i - 1)],
      b = nodes[i],
      c = nodes[i + 1],
      d = nodes[Math.min(nodes.length - 1, i + 2)];
    const p = blend(b, c, t * t * (3 - 2 * t));
    return add(
      p,
      add(
        mul(delta(c, a), 0.5 * t * (1 - t) ** 2),
        mul(delta(d, b), -0.5 * t * t * (1 - t)),
      ),
    );
  }
  stem(
    branch,
    (v) =>
      0.054 - 0.024 * v + 0.009 * Math.exp(-(Math.sin(v * 9 * PI) ** 2) * 10),
    8,
    432,
  );
  stem(
    (t) => blend(nodes[9], [0, -0.066, -0.112], t),
    (t) => 0.032 + 0.082 * sin(PI * t) ** 2,
    9.9,
    22,
  );
  // Rounded woody collar over the bend into the receptacle.
  sheet(36, 20, 8.8, (u, v) => {
    const a = PI * u,
      b = PI * v;
    return add(nodes[9], [
      0.045 * cos(a) * sin(b),
      0.054 * cos(b),
      0.045 * sin(a) * sin(b),
    ]);
  });
  // A spiral of cupped sepals wraps the receptacle on the reverse side.
  for (let i = 0; i < 9; i++) {
    sheet(36, 24, 1.84 + 0.01 * i, (u, v) => {
      const a = i * 2.4 + 0.87 * u + 0.17 * v;
      const t = v * (1 - 0.37 * u * u);
      const r = 0.035 + (0.323 - 0.026 * i) * t;
      const z = -0.429 + 0.12 * t * t + 0.016 * u * u * v - i * 0.009;
      return [r * cos(a) - 0.046 * (1 - t), r * sin(a) - 0.096, z];
    });
  }
  function shoot(from: Point, to: Point, bow: Point, r: number, id: number) {
    stem(
      (t) => add(blend(from, to, t), mul(bow, 4 * t * (1 - t))),
      (t) => r * (1 - 0.35 * t + 0.24 * t ** 12),
      id,
      32,
    );
  }
  const side: Point = [-1.94, -1.29, -0.58];
  // Axillary buds sit against collars where the petioles leave the wood.
  for (const [p, vector, r] of [
    [nodes[4], [-0.025, 0.104, 0.048], 0.027],
    [nodes[5], [0.111, 0.004, 0.037], 0.026],
    [side, [-0.072, 0.123, 0.05], 0.023],
    [nodes[7], [0.108, 0.018, 0.022], 0.021],
  ] as [Point, Point, number][]) {
    stem(
      (t) => add(p, mul(vector, t)),
      (t) => r * (0.6 + 0.6 * sin(PI * t)),
      8.7,
      14,
    );
    stem(
      (t) => add(p, mul(vector, 0.63 + 0.49 * t)),
      (t) => r * (1.12 - 0.99 * t),
      9.4,
      10,
    );
  }
  // Each petiole starts at a node and ends on the midrib of its blade.
  function leaf(
    node: Point,
    base: Point,
    tip: Point,
    w: number,
    roll: number,
    twist: number,
    bow: number,
    sag: number,
    seed: number,
  ) {
    const dir = unit(delta(tip, base)),
      transverse = unit(cross([0, 0, 1], dir)),
      up = cross(dir, transverse);
    shoot(node, base, [0, 0.023, 0.016], 0.021, 9 + seed * 0.7);
    sheet(54, 230, 2 + seed, (u, t) => {
      const a = roll + 0.58 * twist * (t - 0.5) + 0.05 * sin(6 * t + seed * 9);
      const x = add(mul(transverse, cos(a)), mul(up, sin(a)));
      const n = cross(dir, x);
      const arc = Math.max(0, sin(t * PI));
      const rib = add(
        blend(base, tip, t),
        mul(
          add(
            mul(transverse, 0.55 * bow + 0.023 * sin(5 * t + seed * 8)),
            mul(up, sag),
          ),
          arc,
        ),
      );
      const s = Math.abs(u);
      // Broad shoulders taper to a short, slightly blunted drip tip.
      const taper = Math.min(1, Math.max(0, (t - 0.79) / 0.19));
      const width =
        w *
        arc ** (0.57 + 0.08 * seed) *
        (1.025 - 0.08 * t) *
        (1 - 0.48 * taper * taper * (3 - 2 * taper));
      const tooth = (t * 38 + 0.18 * sin(19 * t + seed * 41) + 0.3 * u) % 1;
      const edge =
        1 - 0.022 * tooth * s ** 9 + 0.017 * sin(23 * t + seed * 5) * u;
      const fold =
        0.146 * s -
        0.215 * u * u +
        0.033 * sin(14 * t + seed * 9) * s +
        0.021 * sin(23 * t + u * 4) * s * s;
      const ridge = 0.007 * Math.exp(-s * 44) * (1 - t);
      return bladePoint(
        rib,
        dir,
        x,
        n,
        t,
        u,
        width * edge,
        width * fold + ridge,
        0.18 + 0.28 * sin(seed * 15),
        0.073 * sin(seed * 21),
        seed * 6,
      );
    });
  }

  // The lateral shoot bends at a dormant node, then turns toward the light.
  const lateral = (t: number) => {
    const bend = sin(PI * t);
    return add(blend(nodes[4], side, t), [
      -0.117 * bend + 0.025 * sin(2 * PI * t),
      -0.068 * bend + 0.015 * sin(3 * PI * t),
      0.095 * bend - 0.044 * sin(2 * PI * t),
    ]);
  };
  stem(
    lateral,
    (t) =>
      0.039 -
      0.015 * t +
      0.009 * Math.exp(-(((t - 0.53) / 0.046) ** 2)) +
      0.012 * t ** 12,
    8.4,
    88,
  );
  stem(
    (t) => add(lateral(0.53), mul([-0.073, 0.043, 0.024], t)),
    (t) => 0.024 * (1 - 0.91 * t ** 2),
    8.7,
    14,
  );
  // A short pedicel grows from the middle node of the main branch.
  const base: Point = [-1.01, -1.115, -0.33];
  shoot(nodes[6], base, [-0.024, 0.012, 0], 0.026, 9.5);
  const axis = unit([-0.46, 0.87, 0.24]);
  const across = unit(cross(axis, [0, 0, 1]));
  const forward = cross(across, axis);
  function bud(t: number, angle: number, radius: number): Point {
    const radial = add(mul(across, cos(angle)), mul(forward, sin(angle)));
    return add(add(base, mul(axis, 0.59 * t)), mul(radial, radius));
  }
  const fullness = (t: number) =>
    0.225 * Math.max(0, sin(PI * t)) ** 0.61 * (1.09 - 0.24 * t);
  sheet(48, 32, 1.52, (u, v) => bud(v, PI * u, fullness(v) * 0.94));
  // Overlapping petals twist into the tip, with shorter sepals cupping the base.
  for (let i = 0; i < 9; i++) {
    const sepal = i >= 4;
    const phase = 2.4 * i + 0.7;
    sheet(40, 28, sepal ? 1.82 + i * 0.012 : 1.55 + i * 0.04, (u, v) => {
      const apex = sepal ? 0.61 - 0.043 * (i - 4) : 1.03 - 0.046 * i;
      const t = v * (apex - (sepal ? 0.22 : 0.29) * u * u);
      const angle =
        phase + u * (sepal ? 0.95 : 1.19) + t * (sepal ? 0.22 : 1.18);
      const overlap = (sepal ? 0.026 : 0.003) + 0.002 * i + 0.012 * u;
      const r =
        fullness(Math.min(t, 0.994)) +
        overlap * v +
        0.003 * sin(8 * u + phase) * v;
      return bud(t, angle, r);
    });
  }
  leaf(
    side,
    [-2.09, -1.18, -0.56],
    [-3.31, -0.67, -0.27],
    0.36,
    0.36,
    1.04,
    0.12,
    0.11,
    0.14,
  );
  leaf(
    side,
    [-1.98, -1.1, -0.6],
    [-2.45, 0.38, -0.9],
    0.39,
    -0.3,
    -0.78,
    -0.163,
    0.24,
    0.44,
  );
  leaf(
    nodes[5],
    [-1.02, -1.62, -0.33],
    [0.53, -2.35, 0.06],
    0.435,
    0.25,
    -1.06,
    0.19,
    0.21,
    0.72,
  );
  leaf(
    nodes[7],
    [-0.46, -0.93, -0.46],
    [1.28, -1.11, -0.63],
    0.45,
    -0.47,
    1.1,
    0.13,
    0.035,
    0.26,
  );
  leaf(
    nodes[8],
    [-0.47, -0.41, -0.48],
    [-1.5, 0.99, -0.42],
    0.47,
    0.36,
    1.08,
    0.26,
    0.085,
    0.89,
  );
  leaf(
    nodes[9],
    [0.158, -0.234, -0.585],
    [1.46, 0.65, -0.62],
    0.36,
    0.75,
    -1.01,
    0.22,
    0.06,
    0.53,
  );
}

// A single shared boundary separates water and glass. Rings run up the
// outside, over the lip and back down the inside, preserving orientation.
export function bottle(sheet: Sheet) {
  const cx = -1.88,
    cz = -0.34;
  function lathe(profile: number[][], id: number) {
    const N = profile.length - 1;
    for (let i = 0; i < N; i++) {
      const [r, y] = profile[i],
        [r1, y1] = profile[i + 1];
      sheet(160, 1, id, (u, t) => {
        const a = u * PI,
          radius = r + (r1 - r) * t;
        return [cx + radius * sin(a), y + (y1 - y) * t, cz + radius * cos(a)];
      });
    }
  }
  // Rounded shoulders and a rolled mouth.
  function shoulder(offset: number, reverse: boolean) {
    const rings = [];
    for (let i = 0; i <= 32; i++) {
      const t = i / 32;
      rings.push([
        0.765 - offset - 0.494 * t * t * (3 - 2 * t),
        -3.27 + 0.69 * t - ((0.029 * offset) / 0.026) * sin(t * PI),
      ]);
    }
    return reverse ? rings.reverse() : rings;
  }
  lathe(
    [
      [0.001, -4.526],
      [0.52, -4.54],
      [0.63, -4.55],
      [0.69, -4.55],
      [0.724, -4.537],
      [0.75, -4.51],
      [0.761, -4.48],
      [0.765, -4.42],
      ...shoulder(0, false),
      [0.271, -2.305],
      [0.282, -2.28],
      [0.294, -2.268],
      [0.294, -2.193],
      [0.29, -2.182],
      [0.278, -2.175],
      [0.244, -2.175],
      [0.235, -2.184],
      [0.235, -2.26],
      [0.244, -2.3],
      ...shoulder(0.027, true),
      [0.738, -3.53],
    ],
    11,
  );
  lathe(
    [
      [0.738, -3.53],
      [0.738, -4.354],
      [0.731, -4.392],
      [0.712, -4.421],
      [0.686, -4.435],
      [0.53, -4.439],
      [0.001, -4.434],
    ],
    12,
  );
  lathe(
    [
      [0.738, -3.53],
      [0.735, -3.545],
      [0.728, -3.557],
      [0.709, -3.563],
      [0.68, -3.564],
      [0.001, -3.564],
    ],
    13,
  );
}
