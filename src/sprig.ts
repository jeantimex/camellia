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

  // For a circular arc of unit length, radius is the reciprocal of bend. Resolve
  // the arc into horizontal reach and vertical rise. Near zero bend use the flat
  // limit to avoid division by zero and cancellation in 1 - cos(angle).
  const lateral = abs(bend) < 0.0001 ? u : sin(angle) / bend;
  const raised = abs(bend) < 0.0001 ? 0 : (1 - cos(angle)) / bend;

  // Only the last portion of the leaf lifts away from the midrib. Pull the tip
  // back along the axis for either sign of lift so a curled tip also looks
  // shorter in silhouette.
  const turn = Math.max(0, (t - 0.64) / 0.36);
  const tip = lift * turn * turn;
  const end = add(mul(normal, tip), mul(dir, -0.37 * abs(tip) * turn));

  return add(
    add(rib, end),
    add(mul(across, width * lateral), mul(normal, relief + width * raised)),
  );
}

// A single shared boundary separates water and glass. Rings run up the
// outside, over the lip and back down the inside, preserving orientation.
export function bottle(sheet: Sheet) {
  // The three profiles correspond to air/glass (11), water/glass (12) and
  // air/water (13). They meet at the same contact ring. Keep these IDs and
  // orientations synchronized with nextMedium in the shader.
  const cx = -1.88,
    cz = -0.34;

  // Each profile point is a radius and a world-space height. Sweep the segment
  // between adjacent points around Y. The winding of the profile determines which
  // side of the mesh a refracted ray is entering.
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
  // Trace the outer shoulder upward, then reverse the inset shoulder for the
  // inner wall. The vertical offset near the steepest part helps maintain
  // separation between the two surfaces.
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
