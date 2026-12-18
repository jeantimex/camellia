import { petalColors } from "./petalColors";
import { buildArrangement, petalGrid } from "./arrangement";
import { bottle } from "./sprig";
import { petalPoint } from "./petals";

type Point = [number, number, number];
const { sin, cos, abs, pow } = Math;

// Build one bloom at the origin first. Both the outline fit and the visibility
// pass assume the flower faces +Z. Moving it into the arrangement before
// calibration would project the wrong surfaces into the pigment grid.
export function model(fit: { radius: number[]; pigment: number[] }) {
  let seed = 253;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const vertices: number[] = [],
    indices: number[] = [];

  // Scale depth about the attachment plane. Scaling about zero would also
  // translate the heel of every petal away from the stem. Apply the same
  // transform to the stamens so the pollen stays seated.
  const corollaScale = 1.21;
  const receptacle = -0.2;

  // Every surface writes the same nine floats per vertex: position,
  // unit normal, local (u,v), then material ID. Forward differences on
  // the deformed surface give the two tangents used for the normal.
  function sheet(
    nx: number,
    ny: number,
    id: number,
    shape: (u: number, v: number) => Point,
    fitOutline = false,
  ) {
    const surface = (u: number, v: number): Point => {
      const p = shape(u, v);

      // Apply before taking derivatives so the shading follows the new profile.
      if (id < 1.5 || (id >= 3 && id < 8))
        p[2] = receptacle + corollaScale * (p[2] - receptacle);

      // The radial fit stores one scale factor per angle around the flower. Y
      // points down in the calibration image. Wrapping the next bin joins the
      // last sector to the first without a visible step.
      if (fitOutline) {
        const a =
          (Math.atan2(-p[1], p[0]) / (2 * Math.PI) + 1) * fit.radius.length;
        const j = Math.floor(a);
        const scale =
          fit.radius[j % fit.radius.length] * (1 - a + j) +
          fit.radius[(j + 1) % fit.radius.length] * (a - j);
        const factor =
          1 +
          (scale - 1) *
            Math.min(1, Math.max(0, (Math.hypot(p[0], p[1]) - 0.66) * 6));
        p[0] *= factor;
        p[1] *= factor;
      }

      return p;
    };

    const start = vertices.length / 9;
    for (let j = 0; j <= ny; j++)
      for (let i = 0; i <= nx; i++) {
        const u = (2 * i) / nx - 1,
          v = j / ny;
        const p = surface(u, v);
        const a = surface(u + 0.0002, v),
          b = surface(u, v + 0.0002);
        for (let k = 0; k < 3; k++) {
          a[k] -= p[k];
          b[k] -= p[k];
        }

        const x = a[1] * b[2] - a[2] * b[1],
          y = a[2] * b[0] - a[0] * b[2],
          z = a[0] * b[1] - a[1] * b[0];
        const n = Math.hypot(x, y, z) || 1;
        vertices.push(...p, x / n, y / n, z / n, u, v, id);
        const t = start + j * (nx + 1) + i;
        if (i * j)
          indices.push(t - nx - 2, t - 1, t, t - nx - 2, t, t - nx - 1);
      }
  }

  // Store offsets in vertices, before appending each sheet. The fallen petals use
  // the same grid resolution and vertex order to recover the parent petal's
  // texture coordinates.
  const petalStarts: number[] = [];
  for (let i = 0; i < 13; i++) {
    petalStarts.push(vertices.length / 9);
    const tint = rand();

    sheet(
      petalGrid.nx,
      petalGrid.ny,
      tint,
      (u, v) => {
        const p = petalPoint(i, u, v);
        const edge = v ** 9;
        const notch = Math.exp(-(((u - 0.51 * sin(i * 9.13)) / 0.043) ** 2));

        // The ninth power confines damage to the free rim. A narrow Gaussian
        // makes one notch per petal. Moving the outline inward and lifting the
        // surface at the same location gives the notch a folded edge in profile.
        const wear =
          edge *
          (0.0024 * sin(46 * u + i) + 0.0017 * sin(87 * u - i) - 0.009 * notch);
        p[0] *= 1 + wear;
        p[1] *= 1 + wear;
        p[2] += edge * (0.003 * sin(39 * u + 2 * i) + 0.006 * notch);

        return p;
      },
      i !== 10,
    );
  }

  // Fused, fluted petal bases bridge the receptacle and filament tube.
  // The upper rim stays buried under the individual inner shoulders.
  sheet(120, 32, 0.58, (u, v) => {
    const a = u * Math.PI;
    const lobe = sin(5 * a + 0.36 * v);
    const r = 0.036 + 0.082 * v + 0.07 * v ** 3 + 0.008 * lobe * v;

    return [
      r * cos(a),
      -0.077 + r * sin(a),
      -0.286 + 0.35 * v + 0.024 * lobe * v * v,
    ];
  });

  // Cubic control points in the 440 x 560 macro crop (4x reference pixels).
  // Each row stores tip, pollen sac angle, then two points from base to tip.
  const filaments = [
    [128, 87, 103, 113, 369, 149, 96],
    [143, 100, 104, 136, 372, 154, 98],
    [177, 67, 47, 153, 301, 159, 53],
    [185, 94, 13, 166, 288, 159, 96],
    [167, 106, 43, 278, 327, 232, 112],
    [217, 121, 43, 286, 229, 216, 119],
    [168, 176, 32, 107, 357, 119, 161],
    [190, 156, 25, 115, 385, 113, 133],
    [213, 178, 128, 239, 366, 220, 177],
    [133, 196, 57, 49, 340, 116, 220],
    [144, 228, 86, 52, 349, 144, 193],
    [143, 288, 133, 95, 387, 67, 226],
    [185, 271, 51, 136, 397, 125, 175],
    [196, 253, 26, 144, 358, 76, 184],
    [336, 184, 57, 315, 295, 289, 267],
    [367, 198, 78, 394, 396, 358, 250],
    [378, 198, 102, 398, 396, 377, 189],
    [356, 242, 100, 350, 278, 398, 233],
    [320, 249, 18, 392, 281, 377, 267],
    [331, 348, 151, 320, 504, 390, 300],
    [357, 362, 169, 342, 515, 437, 350],
    [306, 366, 95, 254, 453, 303, 385],
    [324, 361, 67, 245, 484, 353, 363],
    [340, 366, 107, 265, 445, 349, 399],
    [356, 387, 32, 350, 516, 382, 399],
    [339, 418, 5, 321, 542, 346, 414],
    [79, 414, 70, 94, 452, 55, 486],
    [91, 440, 64, 90, 529, 115, 466],
    [113, 439, 36, 130, 525, 61, 461],
    [84, 465, 149, 81, 516, 109, 477],
    [157, 446, 45, 133, 528, 90, 503],
    [146, 500, 63, 102, 519, 122, 504],
  ];
  for (const [i, [px, py, degrees, bx, by, cx, cy]] of filaments.entries()) {
    const group = i < 14 ? 0 : i < 19 ? 1 : i < 26 ? 2 : 3;
    const startX = [172, 238, 261, 176][group] + (rand() - 0.5) * 31;
    const startY = [411, 420, 471, 464][group] + (rand() - 0.5) * 22;
    const lift = 0.337 + 0.06 * rand() + 0.002 * (i % 12);
    const width = 0.0046 + 0.0023 * rand();
    const curve = (a: number, b: number, c: number, d: number, t: number) =>
      (1 - t) ** 3 * a +
      3 * t * (1 - t) ** 2 * b +
      3 * t * t * (1 - t) * c +
      t ** 3 * d;

    // The projected curve passes from a clustered root to a measured anther tip.
    // The separate depth term rises quickly at the base and levels off near the
    // tip, so nearby filaments can overlap in projection without sharing a path.
    function center(t: number): Point {
      return [
        (curve(startX, bx, cx, px, t) - 220) / 1012,
        (354 - curve(startY, by, cy, py, t)) / 1012,
        0.01 + lift * (1 - Math.max(0, 1 - t) ** 1.6),
      ];
    }
    sheet(14, 36, 3 + rand(), (u, v) => {
      const [x, y, z] = center(v);
      const next = center(Math.min(1, v + 0.001)),
        prev = center(Math.max(0, v - 0.001));
      const dx = next[0] - prev[0],
        dy = next[1] - prev[1],
        dz = next[2] - prev[2];

      // Construct the filament tube in a plane perpendicular to its curve. One
      // radial direction lies in XY. The second tilts with the tangent, keeping a
      // circular section even where the filament rises steeply.
      const h = Math.hypot(dx, dy) || 1,
        l = Math.hypot(h, dz);
      const radius =
        width *
        ((0.7 + 0.3 * Math.min(1, (1 - v) * 9)) *
          (1 + 1.15 * (1 - v) ** 3 + 0.06 * sin(u * 16 + v * 5)));
      const s = radius * sin(u * Math.PI),
        c = radius * cos(u * Math.PI);

      return [
        x - (c * dy) / h - (s * dx * dz) / (h * l),
        y + (c * dx) / h - (s * dy * dz) / (h * l),
        z + (s * h) / l,
      ];
    });

    const [X, Y, Z] = center(1),
      angle = (-degrees * Math.PI) / 180;
    const length = 0.0158 + 0.004 * rand(),
      phase = rand() * 6.28;
    oval(4.15, [X, Y, Z + 0.004], 0.008, 0.008, 0.008, 12);

    for (const side of [-1, 1]) {
      sheet(20, 18, 4 + rand(), (u, v) => {
        const x = length * cos(Math.PI * v);
        const ridge =
          Math.max(0, sin(Math.PI * v)) ** 0.82 *
          (0.0063 +
            0.001 * sin(v * 14 + phase) +
            0.0007 * sin(u * 14 + v * 20));
        const y =
          side * (0.004 + 0.001 * v) +
          ridge * cos(Math.PI * u) +
          0.003 * sin(v * 3.14 + phase);

        return [
          X + x * cos(angle) - y * sin(angle),
          Y + x * sin(angle) + y * cos(angle),
          Z + 0.006 + ridge * sin(Math.PI * u) + 0.16 * x,
        ];
      });
    }
  }

  // Folded cup joining the filament bases, in the same macro coordinates.
  const macro = (x: number, y: number, z: number): Point => [
    (x - 220) / 1012,
    (354 - y) / 1012,
    z,
  ];
  sheet(144, 36, 6.1, (u, v) => {
    const a = u * Math.PI;
    const fold = 0.005 * sin(13 * a + v * 2) + 0.003 * sin(23 * a);
    const r = 0.014 + 0.064 * v + fold * v;

    return [
      r * cos(a),
      -0.078 + r * sin(a) * 0.85,
      0.011 + 0.055 * v + 0.016 * sin(5 * a) * v + fold - 0.038 * v ** 7,
    ];
  });

  function oval(
    id: number,
    center: Point,
    rx: number,
    ry: number,
    rz: number,
    n = 14,
  ) {
    sheet(n, Math.ceil(n * 0.7), id, (u, v) => {
      const a = Math.PI * u,
        b = Math.PI * v;

      return [
        center[0] + rx * sin(b) * cos(a),
        center[1] + ry * sin(b) * sin(a),
        center[2] + rz * cos(b),
      ];
    });
  }
  oval(6.4, macro(215, 424, 0.036), 0.034, 0.029, 0.036);

  // Overlapping folds behind the filaments. The upper margins taper into
  // the individual stalks, leaving the centre of the throat recessed.
  for (const [baseX, baseY, tipX, tipY, halfWidth, height] of [
    [178, 422, 176, 109, 39, 0.226],
    [190, 412, 214, 166, 30, 0.205],
    [260, 444, 336, 316, 34, 0.177],
    [305, 479, 353, 356, 30, 0.211],
    [192, 459, 151, 499, 18, 0.136],
    [238, 423, 297, 300, 29, 0.179],
  ]) {
    sheet(36, 38, 3.65, (u, v) => {
      const s = sin(u * 1.56),
        t = v * (0.54 + 0.46 * cos(u * 1.56));
      const width = halfWidth * (0.16 + 0.89 * sin(t * 2.4));

      return macro(
        baseX + (tipX - baseX) * t + width * s,
        baseY + (tipY - baseY) * t + 6 * sin(u * 3) * v,
        0.014 + height * t - 0.021 * s * s + 0.004 * sin(7 * u + t),
      );
    });
  }

  // The style has a flared, longitudinally ridged base and a lobed stigma.
  sheet(42, 52, 7.2, (u, t) => {
    const a = Math.PI * u;
    const r =
      (0.021 - 0.012 * t + 0.002 * sin(3 * a + t * 3)) *
      (1 + 0.032 * sin(13 * a));

    return macro(
      211 + 99 * t + 1012 * r * cos(a) - 8 * sin(6 * t),
      424 - 113 * t - 8 * sin(Math.PI * t) + 1012 * r * sin(a),
      0.082 + 0.289 * t,
    );
  });
  for (let i = 0; i < 3; i++) {
    const a = i * 2.094;
    oval(
      5.3,
      macro(310 + 5 * cos(a), 311 + 6 * sin(a), 0.371),
      0.0045,
      0.005,
      0.005,
    );
  }

  // Fine translucent lip where the filament tube meets the style.
  sheet(88, 12, 7.7, (u, v) => {
    const a = u * Math.PI,
      r = 0.022 + 0.007 * v + 0.004 * sin(5 * a);

    return [
      0.001 + r * cos(a),
      -0.061 + r * sin(a) * 0.84,
      0.098 + 0.022 * v + 0.013 * sin(2 * a + 0.4),
    ];
  });

  // Narrow folded strips at the throat and a partially hidden oblique filament.
  for (const [x, y, bx, by, ex, ey, z, thickness, kind] of [
    [206, 411, 197, 380, 149, 358, 0.15, 8, 4.1],
    [219, 432, 180, 372, 190, 403, 0.19, 4, 7.8],
    [225, 420, 276, 401, 258, 378, 0.115, 6, 7.8],
    [285, 335, 213, 370, 230, 236, 0.24, 5, 3.8],
    [221, 376, 246, 303, 308, 297, 0.23, 3, 3.7],
    [161, 402, 165, 310, 144, 274, 0.17, 7, 3.6],
    [258, 451, 285, 468, 319, 433, 0.174, 5, 3.6],
  ]) {
    oval(
      kind,
      macro(ex, ey, z + 0.016),
      thickness / 1012,
      thickness / 1012,
      thickness / 1012,
    );
    oval(
      kind,
      macro(x, y, z - 0.09),
      thickness / 1012,
      thickness / 1012,
      thickness / 1012,
    );
    sheet(14, 36, kind, (u, t) => {
      const a = u * Math.PI,
        r = thickness * (1 + 0.32 * sin(t * 4));
      const x1 = x * (1 - t) ** 2 + 2 * bx * t * (1 - t) + ex * t * t;
      const y1 = y * (1 - t) ** 2 + 2 * by * t * (1 - t) + ey * t * t;

      return macro(
        x1 + cos(a) * r,
        y1 + sin(a) * r,
        z - 0.09 * (1 - t) ** 2 + 0.016 * t,
      );
    });
  }

  // Seat grains on the nearest underlying tissue at their calibrated x,y.
  // Restrict the search to the flower centre and exclude previously added grains.
  const tissue: number[][] = [];
  for (let k = 0; k < indices.length; k += 3) {
    const a = indices[k] * 9,
      b = indices[k + 1] * 9,
      c = indices[k + 2] * 9;
    if (Math.abs(vertices[a]) < 0.16 && Math.abs(vertices[a + 1]) < 0.19)
      tissue.push([a, b, c]);
  }

  // Several folds may cover the same XY position. Interpolate depth in each
  // candidate triangle and choose the one closest to the intended grain depth.
  // Always taking the front surface would move grains off the inner folds.
  function seat([x, y, z]: Point): Point {
    let best = Infinity;
    let depth = z;
    for (const [a, b, c] of tissue) {
      const dx = x - vertices[a],
        dy = y - vertices[a + 1];
      const ux = vertices[b] - vertices[a],
        uy = vertices[b + 1] - vertices[a + 1];
      const vx = vertices[c] - vertices[a],
        vy = vertices[c + 1] - vertices[a + 1];
      const det = ux * vy - uy * vx;
      if (Math.abs(det) < 1e-12) continue;
      const u = (dx * vy - dy * vx) / det,
        v = (dy * ux - dx * uy) / det;
      if (u < 0 || v < 0 || u + v > 1) continue;
      const h =
        vertices[a + 2] * (1 - u - v) +
        vertices[b + 2] * u +
        vertices[c + 2] * v;
      const local = receptacle + (h - receptacle) / corollaScale;
      if (Math.abs(local - z) < best) {
        best = Math.abs(local - z);
        depth = local;
      }
    }

    return [x, y, depth];
  }

  for (const [x, y, z] of [
    [252, 441, 0.117],
    [238, 447, 0.106],
    [282, 404, 0.156],
    [187, 414, 0.12],
    [329, 420, 0.395],
    [143, 498, 0.413],
  ]) {
    for (let j = 0; j < 23; j++) {
      const a = rand() * 6.28,
        r = rand() ** 1.7 * 14,
        size = 0.00065 + 0.0013 * rand();
      oval(
        4.8,
        seat(macro(x + r * cos(a), y + r * sin(a), z + rand() * 0.004)),
        size,
        size * 0.84,
        size,
        6,
      );
    }
  }

  // Compute the visibility mask before rotating the two companion blooms.
  const calibration = petalColors(
    new Float32Array(vertices),
    new Uint32Array(indices),
    fit.pigment,
  );

  const localCoords = buildArrangement(
    sheet,
    vertices,
    indices,
    calibration,
    petalStarts,
  );

  bottle((nx, ny, id, shape) =>
    sheet(nx, ny, id, (u, v) => {
      const p = shape(u, v);
      p[0] += 2.48;

      return p;
    }),
  );

  return {
    localCoords,
    vertices: new Float32Array(vertices),
    indices: new Uint32Array(indices),
  };
}
