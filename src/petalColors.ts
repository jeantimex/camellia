// Transfer front-view calibration to the individual sheets. Reject any
// sample whose footprint straddles two petals, then extend the colour
// of the visible tissue into the occluded part of the same mesh.
export function petalColors(
  vertices: Float32Array,
  indices: Uint32Array,
  grid: number[],
) {
  const size = 192,
    scale = 0.397 * size,
    center = (size - 1) / 2;
  const front = new Uint32Array(size * size);
  const z = new Float32Array(front.length).fill(-Infinity);
  const x = (i: number) => vertices[i * 9] * scale + center;
  const y = (i: number) => center - vertices[i * 9 + 1] * scale;
  for (let n = 0; n < indices.length; n += 3) {
    const a = indices[n],
      b = indices[n + 1],
      c = indices[n + 2];
    const ax = x(a),
      ay = y(a),
      bx = x(b),
      by = y(b),
      cx = x(c),
      cy = y(c);
    const det = (bx - ax) * (cy - ay) - (cx - ax) * (by - ay);
    if (Math.abs(det) < 1e-9) continue;
    const right = Math.min(size - 1, Math.max(ax, bx, cx));
    const bottom = Math.min(size - 1, Math.max(ay, by, cy));
    for (let j = Math.max(0, Math.ceil(Math.min(ay, by, cy))); j <= bottom; j++)
      for (
        let i = Math.max(0, Math.ceil(Math.min(ax, bx, cx)));
        i <= right;
        i++
      ) {
        const u = ((i - ax) * (cy - ay) - (j - ay) * (cx - ax)) / det;
        const v = ((bx - ax) * (j - ay) - (by - ay) * (i - ax)) / det;
        if (u < 0 || v < 0 || u + v > 1) continue;
        const h =
          vertices[a * 9 + 2] * (1 - u - v) +
          vertices[b * 9 + 2] * u +
          vertices[c * 9 + 2] * v;
        const k = j * size + i;
        if (h > z[k]) {
          z[k] = h;
          front[k] = a + 1;
        }
      }
  }
  const result = new Float32Array((vertices.length / 9) * 4);
  const material = (k: number) =>
    front[k] ? vertices[(front[k] - 1) * 9 + 8] : -1;
  // Distance to the nearest different sheet, in calibration texels.
  // Erode both sides of every seam: even a fully covered sample can
  // contain a photographed rim or a shadow from its former neighbour.
  let distance = new Uint8Array(front.length);
  for (let step = 1; step <= 7; step++) {
    const next = distance.slice();
    for (let k = 0; k < front.length; k++) {
      const id = material(k);
      if (id < 0 || id >= 1.5 || distance[k] !== step - 1) continue;
      let inner = true;
      for (const d of [-1, 1, -size, size]) {
        if (material(k + d) !== id || distance[k + d] < step - 1) {
          inner = false;
          break;
        }
      }
      if (inner) next[k] = step;
    }
    distance = next;
  }
  const smooth = (v: number) => {
    const t = Math.max(0, Math.min(1, v));
    return t * t * (3 - 2 * t);
  };
  for (let i = 0; i < vertices.length / 9; i++) {
    const id = vertices[i * 9 + 8];
    if (id >= 1.5) continue;
    const px = x(i),
      py = y(i),
      ix = Math.round(px),
      iy = Math.round(py);
    const sample = iy * size + ix;
    const depth = material(sample) === id ? distance[sample] : 0;
    const range = depth >= 3 ? 2 : 8;
    let sum = 0,
      closest = Infinity,
      confidence = 0;
    for (let dy = -range; dy <= range; dy++)
      for (let dx = -range; dx <= range; dx++) {
        const k = (iy + dy) * size + ix + dx;
        if (material(k) !== id) continue;
        const r2 = (ix + dx - px) ** 2 + (iy + dy - py) ** 2;
        const safe = smooth(distance[k] / 3);
        const w = (0.002 + 0.998 * safe) / (0.6 + r2) ** 2;
        if (distance[k] >= 2) closest = Math.min(closest, r2);
        const bilinear =
          Math.max(0, 1 - Math.abs(ix + dx - px)) *
          Math.max(0, 1 - Math.abs(iy + dy - py));
        confidence += bilinear * smooth((distance[k] - 0.65) / 3.35);
        sum += w;
        for (let c = 0; c < 3; c++) result[i * 4 + c] += grid[k * 4 + c] * w;
      }
    if (sum > 0) {
      const weight = smooth((10 - Math.sqrt(closest)) / 8);
      for (let c = 0; c < 3; c++) result[i * 4 + c] *= weight / sum;
      result[i * 4 + 3] = confidence;
    }
  }
  return result;
}
