import { petalPoint } from "./petals";
import {
  bladePoint,
  type Sheet,
  type Point,
  add,
  blend,
  cross,
  delta,
  mul,
  unit,
} from "./sprig";

const { PI, sin, cos, abs } = Math;

export const petalGrid = { nx: 94, ny: 44 };

export function buildArrangement(
  sheet: Sheet,
  vertices: number[],
  indices: number[],
  calibration: Float32Array,
  petalStarts: number[],
) {
  let seed = 709;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  // Build a pair of perpendicular directions around the axis. Switch the helper
  // axis near vertical so the cross product stays long enough to normalize
  // reliably.
  function basis(axis: Point) {
    const x = unit(cross(axis, abs(axis[1]) > 0.95 ? [1, 0, 0] : [0, 1, 0]));
    const y = cross(axis, x);

    return (a: number) => add(mul(x, cos(a)), mul(y, sin(a)));
  }

  function twig(
    a: Point,
    b: Point,
    r: number,
    bow: Point = [0, 0, 0],
    id = 8.5,
  ) {
    const radial = basis(unit(delta(b, a)));
    sheet(r < 0.01 ? 6 : 14, r < 0.01 ? 6 : 20, id, (u, t) =>
      add(
        add(blend(a, b, t), mul(bow, sin(PI * t))),
        mul(
          radial(PI * u),
          r *
            (1.05 -
              0.18 * t +
              0.09 * cos(6.28 * t) +
              0.042 * sin(21 * u + t * 5) +
              0.032 * sin(13 * u - 17 * t)),
        ),
      ),
    );
  }

  function branch(nodes: Point[], r: number) {
    const n = nodes.length - 1;

    // Interpolate each branch segment with cubic Hermite basis functions.
    // Differences between neighbouring nodes set the endpoint tangents, so a fork
    // stays anchored at its node while the bark bends smoothly through it.
    const curve = (v: number) => {
      const i = Math.max(0, Math.min(n - 1, Math.floor(v * n))),
        t = v * n - i;
      const a = nodes[Math.max(0, i - 1)],
        b = nodes[i],
        c = nodes[i + 1],
        d = nodes[Math.min(n, i + 2)];

      return add(
        blend(b, c, t * t * (3 - 2 * t)),
        add(
          mul(delta(c, a), 0.38 * t * (1 - t) ** 2),
          mul(delta(d, b), -0.38 * t * t * (1 - t)),
        ),
      );
    };
    sheet(32, n * 32, n > 6 ? 8 : 8.5, (u, v) => {
      const tangent = unit(delta(curve(v + 0.0001), curve(v - 0.0001)));
      const x = unit(cross(tangent, [0, 0, 1])),
        y = cross(tangent, x);
      const theta = PI * u;

      // At each integer value of n*v the sine vanishes, swelling the stem around
      // a branch node. The angular waves below deform the actual silhouette, so
      // bark irregularities remain visible in a cast shadow.
      const knot = 0.19 * Math.exp(-24 * sin(PI * n * v) ** 2);
      const radius =
        r *
        (0.98 -
          0.36 * v +
          knot +
          0.045 * sin(7 * theta + 23 * v) +
          0.039 * cos(11 * theta - v * n * 11) +
          0.032 * sin(52 * n * v + theta * 3));

      return add(
        curve(v),
        add(mul(x, radius * cos(theta)), mul(y, radius * sin(theta))),
      );
    });

    return nodes;
  }

  function leaf(
    node: Point,
    tip: Point,
    w: number,
    roll: number,
    arch: number,
    twist: number,
    curl: number,
    lift: number,
  ) {
    const dir = unit(delta(tip, node)),
      side = unit(cross([0, 0, 1], dir)),
      up = cross(dir, side);
    const base = blend(node, tip, 0.112);
    twig(node, base, 0.014, [0, 0.016, 0], 9.6);

    const phase = rand() * 6;
    sheet(42, 136, 2 + rand(), (u, t) => {
      const arc = Math.max(0, sin(PI * t));

      // Rotate the cross-section about the midrib. Roll sets the overall facing,
      // twist changes it along the length, and the small phase offset gives each
      // leaf a slightly different bend.
      const a = roll + 0.48 * twist * (t - 0.44) + 0.059 * sin(6 * t + phase);
      const across = add(mul(side, cos(a)), mul(up, sin(a)));
      const normal = cross(dir, across);
      const rib = add(
        blend(base, tip, t),
        mul(add([0, arch, 0], mul(up, 0.13 * sin(phase))), arc),
      );

      const tipStart = 0.76 + 0.076 * sin(phase);
      const taper = Math.min(1, Math.max(0, (t - tipStart) / (1 - tipStart)));
      const width =
        w *
        (1.055 + 0.1 * cos(phase)) *
        arc ** (0.52 + 0.057 * sin(phase)) *
        (1.02 + 0.11 * sin(phase + 0.8) * (2 * t - 1)) *
        (1 - 0.58 * taper * taper * (3 - 2 * taper));
      const tooth = (t * 31 + 0.23 * sin(13 * t + phase) + 0.31 * u + 1) % 1;
      const edge =
        1 +
        0.021 * sin(16 * t + phase) * u +
        0.035 * sin(phase + 5 * t) * u -
        0.033 * tooth * abs(u) ** 9;
      const s = abs(u);
      const veins =
        2 *
        PI *
        (7.6 * t -
          1.18 * s +
          0.51 * s * s +
          0.2 * u +
          0.08 * sin(15 * t + phase));
      const fold =
        (0.185 + 0.102 * sin(phase)) * s -
        0.239 * u * u +
        0.054 * sin(13 * t + phase + u) * u * u +
        0.031 * sin(22 * t + u * 4) * s ** 3 -
        0.024 * cos(veins) * s * (1 - s) +
        0.032 * Math.exp(-28 * s);

      return bladePoint(
        rib,
        dir,
        across,
        normal,
        t,
        u,
        width * edge,
        width * fold,
        curl,
        lift,
        phase,
      );
    });
  }

  // Instance the calibrated corolla, including individual anthers and grains.
  const coords = new Map<number, number>();

  // Snapshot the source mesh before appending any copies or sepals. A loop
  // bounded by the growing vertex array would duplicate the copies as well as the
  // original.
  const stride = 9,
    count = vertices.length,
    indexCount = indices.length;

  function flower(
    center: Point,
    dir: Point,
    size: number,
    roll: number,
    original = false,
  ) {
    const axis = unit(dir),
      ray = basis(axis),
      x = ray(PI + roll),
      y = cross(axis, x);

    // The source flower faces +Z. Map that axis to the new stem direction and
    // rotate the other two axes by the requested roll. Translate and scale
    // positions only. Normals need just the rotation.
    const orient = (k: number) =>
      add(
        add(mul(x, vertices[k]), mul(y, vertices[k + 1])),
        mul(axis, vertices[k + 2]),
      );

    if (!original) {
      const offset = vertices.length / stride;
      coords.set(offset, count / stride);
      for (let k = 0; k < count; k += stride) {
        vertices.push(
          ...add(center, mul(orient(k), size)),
          ...orient(k + 3),
          vertices[k + 6],
          vertices[k + 7],
          vertices[k + 8] < 1.5
            ? vertices[k + 8] + (roll > 0 ? 0.117 : 0.239)
            : vertices[k + 8],
        );
      }
      for (let i = 0; i < indexCount; i++) indices.push(offset + indices[i]);
    }

    const base = add(center, mul(axis, -0.39 * size));
    twig(
      base,
      add(center, mul(axis, -0.27 * size)),
      0.063 * size,
      [0, 0, 0],
      9.6,
    );
    for (let i = 0; i < 8; i++)
      sheet(22, 14, 1.88, (u, v) => {
        const t = v * (1 - 0.45 * u * u);
        return add(
          base,
          mul(
            add(
              mul(ray(i * 2.4 + u * 0.83), 0.032 + (0.31 - i * 0.022) * t),
              mul(axis, 0.14 * t * t - 0.009 * i),
            ),
            size,
          ),
        );
      });

    return base;
  }

  function bud(node: Point, dir: Point, size: number) {
    const axis = unit(dir),
      ray = basis(axis);
    sheet(28, 18, 1.63, (u, v) =>
      add(
        node,
        mul(
          add(
            mul(axis, v),
            mul(ray(PI * u), 0.373 * Math.max(0, sin(PI * v)) ** 0.69),
          ),
          size,
        ),
      ),
    );
    for (let i = 0; i < 10; i++) {
      const green = i >= 5;
      sheet(28, 22, green ? 1.89 : 1.62, (u, v) => {
        const t =
          (green ? 0.59 - 0.16 * u * u : 1.008 - 0.16 * u * u - 0.014 * i) * v;
        const angle = 2.4 * i + u * 1.03 + t * (green ? 0.1 : 0.98);
        const r =
          0.38 * Math.max(0, sin(PI * t)) ** 0.69 +
          v * (0.018 + 0.009 * u + (green ? 0.05 : 0.004 * i));

        return add(node, mul(add(mul(axis, t), mul(ray(angle), r)), size));
      });
    }
  }
  const left = flower([-1.36, 1.04, -0.51], [-0.58, 0.68, 0.62], 0.87, 0.96);
  const right = flower([1.66, -0.18, -0.24], [0.68, 0.43, 0.59], 0.71, -1.2);
  const center = flower([0, 0, 0], [0, 0, 1], 1, 0, true);
  const a = branch(
    [
      [0.96, -4.35, -0.3],
      [0.72, -3.52, -0.32],
      [0.63, -2.84, -0.35],
      [0.56, -2.24, -0.36],
      [0.42, -1.87, -0.35],
      [0.13, -1.47, -0.39],
      [-0.09, -0.97, -0.44],
      [-0.56, -0.45, -0.5],
      [-0.95, 0.06, -0.61],
      left,
    ],
    0.069,
  );
  const b = branch(
    [
      a[5],
      [0.81, -1.19, -0.53],
      [1.05, -1.03, -0.59],
      [1.28, -0.77, -0.69],
      right,
    ],
    0.045,
  );
  branch([a[7], [-0.23, -0.22, -0.45], center], 0.041);
  const c = branch([a[6], [-0.62, -1.01, -0.29], [-1.1, -0.86, -0.18]], 0.028);

  // Offset the axillary buds from the leaf bases on short pedicels.
  const budLeft = add(c[2], [0.006, 0.126, 0.079]);
  const budRight = add(b[2], [0.08, 0.072, 0.122]);
  twig(c[2], budLeft, 0.021, [0, 0, 0], 9.4);
  twig(b[2], budRight, 0.018, [0, 0, 0], 9.4);
  bud(budLeft, [-0.75, 0.61, 0.46], 0.6);
  bud(budRight, [0.83, 0.06, 0.42], 0.4);
  const upperBud = add(a[8], [-0.07, 0.096, 0.087]);
  twig(a[8], upperBud, 0.014, [0, 0, 0], 9.6);
  bud(upperBud, [-0.89, 0.28, 0.49], 0.32);
  leaf(left, [-2.66, 0.12, -1.29], 0.265, 0.42, 0.22, -1.38, 0.17, 0.035);
  leaf(a[8], [-2.12, -0.51, -1.34], 0.278, -0.6, 0.02, 1.15, 0.46, -0.05);
  leaf(a[8], [-0.42, 1.47, -0.8], 0.32, 0.54, 0.11, 1.16, 0.19, 0.065);
  leaf(a[7], [0.88, 1.29, -0.93], 0.33, -0.78, 0.34, -1.72, -0.12, -0.018);
  leaf(c[2], [-2.42, -1.44, -0.48], 0.27, 0.92, 0.15, 1.29, 0.75, 0.153);
  leaf(c[1], [-1.65, -1.94, 0.08], 0.33, -0.41, 0.13, -1.3, 0.085, -0.052);
  leaf(a[5], [-0.58, -2.62, -0.02], 0.31, 0.72, 0.19, 1.37, 0.32, -0.08);
  leaf(b[1], [2.22, -1.99, -0.19], 0.3, -0.81, 0.16, -1.37, -0.04, -0.067);
  leaf(b[2], [2.65, -1.21, -1.08], 0.34, 0.73, 0.07, 1.18, 0.17, 0.043);
  leaf(b[3], [0.76, 0.89, -1.15], 0.31, -1.02, 0.19, -1.2, 0.56, 0.135);
  leaf(right, [2.33, 1.03, -1.02], 0.38, 0.88, 0.2, 1.35, 0.12, -0.026);

  leaf(b[1], [0.916, -2.43, -0.89], 0.252, -0.63, 0.05, 1.31, 0.14, 0.032);

  // Unfold individual photographed petals into a local frame on the table.
  // The broad end retains its scalloped outline, with the heel facing the stem.
  const drops: { start: number; source: number; length: number }[] = [];

  function fallen(
    index: number,
    x: number,
    z: number,
    angle: number,
    scale: number,
    cup: number,
    turn: number,
    lip: number,
  ) {
    const [bx, by] = petalPoint(index, 0, 0);
    const [tx, ty] = petalPoint(index, 0, 1);
    const heading = Math.atan2(ty - by, tx - bx);
    const reach = Math.hypot(tx - bx, ty - by);
    const { nx, ny } = petalGrid;

    function surface(u: number, v: number): Point {
      const [px, py] = petalPoint(index, u, v);
      const rawRun = (px - bx) * cos(heading) + (py - by) * sin(heading);
      const rawSpan = (py - by) * cos(heading) - (px - bx) * sin(heading);

      // On the bloom the neighbouring petals hide two straight seams at the
      // base. Continue the rim around those seams with an oval arc. Both sides
      // meet with a horizontal tangent at the heel, even on a curled petal.
      const radius = 0.5 * reach;
      const width = 0.38 + 0.02 * sin(index);
      const r = 0.008 + 0.992 * v;
      const arc = 2.1;
      const heel = (PI - arc) * r;
      const ovalRun = radius * (1 - cos(heel) + r * (cos(arc * u) - cos(arc)));
      const ovalSpan =
        -width * (u * sin(heel) + r * (sin(arc * u) - u * sin(arc)));

      // Fade back into the photographed scallops without a kink at either
      // shoulder. The original grid still carries the vein texture.
      const weight = Math.min(1, (1 - abs(u)) / 0.48);
      const shape = 0.78 * v * weight * weight * (3 - 2 * weight);
      const run = ovalRun + shape * (rawRun - ovalRun);
      // Narrow the attachment end while keeping the upper blade broad.
      const taper = Math.max(0, 1 - run / (0.66 * reach));
      const span =
        (ovalSpan + shape * (rawSpan - ovalSpan)) *
        (1 - (0.45 + 0.08 * cos(index)) * taper ** 2);
      const along = run - 0.47 * reach;
      const s = span / 0.41;
      const t = run / reach;
      const edge = Math.max(0, (t - 0.59) / 0.41);
      // A detached petal relaxes across the midrib. Let one shoulder keep
      // its curl, but let the same edge sag again toward the free end.
      const flank = Math.max(0, Math.sign(turn) * s - 0.08);
      const shoulder = 0.48 + 0.17 * sin(index);
      const fold = abs(turn) * flank ** 2 * Math.exp(-12 * (t - shoulder) ** 2);
      const twist = 0.58 * turn * s * (t - 0.43);
      // A loose diagonal pleat breaks up the silhouette of the overturned
      // petal as well as the highlight along the face-up ones.
      const pleat = sin(5 * s + 3 * t + index);
      const ripple =
        0.018 * sin(7 * s + index + 3 * t) +
        0.009 * sin(14 * s - 2 * t) +
        0.004 * cos(29 * u);
      const height =
        cup * (s * s + 0.9 * (t - 0.43) ** 2) +
        fold +
        twist +
        lip * edge ** 2 * (0.7 + 0.3 * pleat) +
        0.032 * pleat * sin(PI * t) +
        ripple * v * v +
        0.023 * sin(index + 4 * t) * s +
        0.042 * Math.max(0, 1 - 3 * t) ** 2;
      const side = span * 1.12 - 0.34 * abs(fold) * Math.sign(s);
      const long = along - 0.4 * abs(lip) * edge ** 3;

      return [
        x + scale * (long * cos(angle) - side * sin(angle)),
        scale * height,
        z + scale * (long * sin(angle) + side * cos(angle)),
      ];
    }
    let low = Infinity;
    for (let i = 0; i <= nx; i++)
      for (let j = 0; j <= ny; j++)
        low = Math.min(low, surface((2 * i) / nx - 1, j / ny)[1]);
    drops.push({
      start: vertices.length / stride,
      source: petalStarts[index],
      length: (nx + 1) * (ny + 1),
    });
    sheet(nx, ny, 1.31 + index * 0.013, (u, v) => {
      const p = surface(u, v);
      const h = p[1] - low;
      p[1] = -4.5498 + (h * h) / (h + 0.029);

      return p;
    });
  }

  fallen(7, -1.87, 0.03, -2.68, 1.13, 0.044, -0.16, 0.098);
  fallen(10, -1.06, 1.05, -1.94, 1.21, 0.062, 0.22, 0.031);
  fallen(9, -0.05, 2.14, 2.52, 1.16, -0.069, 0.09, -0.036);
  fallen(1, 2.12, -0.02, -2.17, 0.985, 0.055, -0.13, 0.086);

  // Keep the reference veins in local petal coordinates on each copy.
  coords.set(0, count / stride);

  // Each vec4 becomes correction in flower.wgsl. XY addresses the source bloom
  // before rotation, Z blends between measured and local relief, and W adds a
  // small brightness variation independent of the chosen flower colour.
  const uv = new Float32Array((vertices.length / stride) * 4);
  for (const [offset, length] of coords) {
    for (let i = 0; i < length; i++) {
      uv[4 * (offset + i)] = vertices[stride * i];
      uv[4 * (offset + i) + 1] = vertices[stride * i + 1];
      uv[4 * (offset + i) + 2] = calibration[i * 4 + 3];
      uv[4 * (offset + i) + 3] =
        calibration[i * 4 + 1] + 0.5 * calibration[i * 4 + 2];
    }
  }

  for (const { start, source, length } of drops) {
    // A fallen petal has the same row and column order as its source grid.
    // Copying by vertex index preserves the veins even after flattening and
    // rotating the sheet onto the table.
    uv.copyWithin(start * 4, source * 4, (source + length) * 4);
  }

  return uv;
}
