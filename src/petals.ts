// Petal margins in the 500 x 490 calibration crop, clockwise from one
// buried shoulder to the other. A spline keeps the rolled rim continuous.
type Rim = [number, number][];

const margins: Rim[] = [
  [
    [110, 194],
    [75, 139],
    [82, 111],
    [112, 85],
    [148, 63],
    [216, 54],
    [244, 159],
  ],
  [
    [121, 321],
    [60, 298],
    [25, 279],
    [17, 237],
    [19, 211],
    [23, 170],
    [36, 140],
    [65, 119],
    [106, 114],
    [183, 151],
  ],
  [
    [200, 374],
    [169, 390],
    [126, 402],
    [101, 416],
    [72, 409],
    [44, 385],
    [25, 352],
    [8, 311],
    [14, 268],
    [50, 215],
  ],
  [
    [454, 292],
    [410, 396],
    [373, 444],
    [315, 460],
    [279, 475],
    [274, 471],
    [265, 477],
    [222, 478],
    [193, 466],
    [171, 432],
    [143, 350],
  ],
  [
    [449, 273],
    [442, 332],
    [444, 354],
    [428, 396],
    [403, 421],
    [377, 441],
    [335, 443],
    [285, 418],
    [230, 379],
  ],
  [
    [345, 94],
    [401, 113],
    [439, 140],
    [474, 185],
    [484, 226],
    [485, 261],
    [476, 285],
    [449, 320],
    [420, 331],
    [373, 345],
  ],
  [
    [182, 111],
    [248, 35],
    [287, 27],
    [304, 24],
    [340, 37],
    [383, 56],
    [406, 75],
    [421, 109],
    [419, 164],
  ],
  [
    [144, 161],
    [123, 124],
    [121, 74],
    [135, 37],
    [165, 16],
    [199, 11],
    [210, 18],
    [221, 7],
    [253, 11],
    [278, 22],
    [298, 67],
    [315, 150],
  ],
  [
    [178, 216],
    [195, 179],
    [256, 108],
    [281, 87],
    [302, 80],
    [321, 74],
    [355, 72],
    [381, 79],
    [408, 84],
    [433, 108],
    [444, 138],
    [438, 151],
    [423, 165],
    [423, 180],
    [417, 194],
    [398, 207],
    [377, 212],
    [356, 223],
    [342, 230],
    [314, 231],
    [288, 239],
  ],
  [
    [295, 183],
    [370, 182],
    [406, 201],
    [427, 214],
    [448, 243],
    [455, 268],
    [449, 302],
    [438, 319],
    [424, 324],
    [417, 338],
    [392, 365],
    [358, 378],
    [325, 376],
    [306, 369],
    [275, 343],
    [249, 335],
    [226, 306],
  ],
  [
    [281, 278],
    [272, 331],
    [260, 366],
    [246, 389],
    [213, 416],
    [185, 421],
    [165, 416],
    [139, 407],
    [119, 395],
    [99, 374],
    [92, 363],
    [83, 348],
    [87, 312],
    [103, 280],
    [131, 251],
    [171, 232],
  ],
  [
    [221, 245],
    [195, 246],
    [178, 257],
    [155, 265],
    [129, 264],
    [98, 255],
    [83, 235],
    [82, 209],
    [92, 183],
    [111, 168],
    [121, 154],
    [150, 147],
    [167, 150],
    [183, 170],
    [191, 207],
    [213, 225],
  ],
  [
    [258, 264],
    [270, 272],
    [285, 275],
    [299, 289],
    [300, 309],
    [292, 330],
    [270, 340],
    [248, 347],
    [220, 339],
    [201, 326],
    [195, 304],
    [201, 274],
    [215, 270],
    [233, 278],
    [245, 268],
  ],
];

const lift = [
  0.17, 0.25, 0.16, 0.14, 0.22, 0.27, 0.19, 0.32, 0.46, 0.38, 0.365, 0.47, 0.51,
];

const root = [
  [249, 246],
  [246, 248],
  [246, 247],
  [250, 245],
  [250, 245],
  [250, 245],
  [251, 244],
  [248, 244],
  [252, 243],
  [254, 246],
  [248, 247],
  [239, 244],
  [249, 259],
];

// Evaluate a uniform Catmull-Rom segment. The middle two landmarks are its
// endpoints and the neighbours determine the tangents. Repeat end landmarks so
// both buried shoulders can be sampled without wrapping across the rim.
function spline(points: Rim, t: number) {
  const s = Math.min(0.999999, Math.max(0, t)) * (points.length - 1);
  const i = Math.floor(s),
    f = s - i;

  return [0, 1].map((axis) => {
    const a = points[Math.max(0, i - 1)][axis],
      b = points[i][axis],
      c = points[i + 1][axis],
      d = points[Math.min(points.length - 1, i + 2)][axis];

    return (
      b +
      0.5 *
        f *
        (c - a + f * (2 * a - 5 * b + 4 * c - d + f * (3 * (b - c) + d - a)))
    );
  });
}

// u traverses the rim from one shoulder (-1) to the other (+1).
// v advances from the attachment point (0) to the exposed lip (1).
// Leave a small width at the root to avoid degenerate normal estimates.
export function petalPoint(
  i: number,
  u: number,
  v: number,
): [number, number, number] {
  const [ex, ey] = spline(margins[i], (u + 1) / 2);
  const [bx, by] = root[i];
  const t = 0.008 + 0.992 * v;
  const x = bx + (ex - bx) * t,
    y = by + (ey - by) * t;
  const r = Math.hypot(x - 249, y - 248) / 253;

  const crease =
    0.009 * Math.sin(7 * u + 3 * t + i) +
    0.003 * Math.sin(19 * u + i) +
    0.001 * Math.sin(37 * u - t * 2 + i);

  // Normalize by the expected reach of this layer. The small front petal reaches
  // its rim much sooner than an outer petal. Giving it the same scale would
  // flatten its profile by sampling only the beginning of the opening arc.
  const outer = i < 8;
  const spread = r / (outer ? 0.96 : i === 12 ? 0.36 : 0.79);
  const arc = 0.72 * spread + 0.28 * t;

  // The inner five share the same throat before opening independently.
  const f = Math.min(1, r / 0.26);
  const open = f * f * (3 - 2 * f);
  const throat = -0.13 + 0.32 * (1 - Math.exp(-5 * r));

  // Short shoulders reach v=1 near the calyx too. Gate the rim by
  // physical radius so those edges stay inside the shared basal cup.
  const rim = Math.min(1, Math.max(0, (spread - 0.51) / 0.42));
  const free = rim * rim * (3 - 2 * rim);

  // Low frequencies sculpt broad folds, while crease adds finer ridges. Vary the
  // phase with the petal index so folds on adjacent layers do not line up into a
  // single radial groove.
  const fluting =
    0.022 * Math.sin(4.5 * u + 2.4 * i + t) +
    0.018 * Math.cos(2 * u - i) +
    crease;
  const edge = t * (fluting + 0.032 * u * Math.sin(i * 7.1) - 0.058 * u ** 4);

  // A rounded heel transitions into steep walls that wrap the inner whorl.
  const radius = Math.min(1, r / 0.99) ** 1.27;
  const cup = -0.285 + 0.13 * radius + 0.49 * radius ** 2 * (3 - 2 * radius);
  const flare = (lift[i] - 0.22) * (1 - Math.exp(-3 * r)) * 0.84;

  // The cup supplies a continuous underside. The free factor releases each petal
  // from that surface only near the exposed edge. The last term curls the lip
  // back without opening a gap at the root.
  const outerZ =
    cup +
    0.068 * Math.sin(Math.PI * radius) ** 2 +
    open * flare * (0.21 + 0.79 * free) +
    free * (edge - 0.071 * t ** 5);

  const blade =
    -0.112 +
    (0.084 + lift[i]) * (arc * (1.57 - 0.57 * arc)) +
    edge -
    0.063 * t ** 5;

  const z = outer ? outerZ : throat + open * (blade - throat);

  return [(x - 250) / 253, (228.5 - y) / 253, z];
}
