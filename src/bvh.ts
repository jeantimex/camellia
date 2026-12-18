// Depth-first layout: a miss jumps to the first node outside the subtree.
// Leaves store contiguous triangles, so the GPU needs no traversal stack.
export function buildBVH(vertices: Float32Array, indices: Uint32Array) {
  const count = indices.length / 3;
  const bounds = new Float32Array(count * 6);
  const order = new Uint32Array(count);
  for (let i = 0; i < count; i++) {
    order[i] = i;
    for (let k = 0; k < 3; k++) {
      const a = vertices[9 * indices[i * 3] + k],
        b = vertices[9 * indices[i * 3 + 1] + k],
        c = vertices[9 * indices[i * 3 + 2] + k];
      bounds[6 * i + k] = Math.min(a, b, c);
      bounds[6 * i + k + 3] = Math.max(a, b, c);
    }
  }
  const nodes = new Float32Array(16 * count);
  // WGSL packs each node into two vec3f/u32 pairs. Write the link and
  // triangle count through an integer view so their bit patterns survive.
  const bits = new Uint32Array(nodes.buffer);
  let cursor = 0;
  function split(first: number, end: number, depth: number) {
    const offset = cursor++ * 8;
    let widest = -1,
      axis = 0,
      mid = 0;
    for (let k = 0; k < 3; k++) {
      let lo = Infinity,
        hi = -Infinity;
      for (let j = first; j < end; j++) {
        const t = 6 * order[j] + k;
        lo = Math.min(lo, bounds[t]);
        hi = Math.max(hi, bounds[t + 3]);
      }
      nodes[offset + k] = lo - 0.000002;
      nodes[offset + k + 4] = hi + 0.000002;
      if (hi - lo > widest) {
        widest = hi - lo;
        axis = k;
        mid = hi + lo;
      }
    }
    if (end - first <= 5) {
      bits[offset + 3] = first;
      bits[offset + 7] = end - first;
      return;
    }
    let pivot = first;
    for (let i = first; i < end; i++) {
      const t = 6 * order[i] + axis;
      if (bounds[t] + bounds[t + 3] < mid) {
        const tmp = order[i];
        order[i] = order[pivot];
        order[pivot++] = tmp;
      }
    }
    if (pivot === first || pivot === end || depth > 34)
      pivot = (first + end) >>> 1;
    split(first, pivot, depth + 1);
    split(pivot, end, depth + 1);
    bits[offset + 3] = cursor;
  }
  split(0, count, 0);
  // Store triangle edges alongside the vertex indices for Moller-Trumbore.
  const faces = new Float32Array(count * 12);
  const ids = new Uint32Array(faces.buffer);
  for (let i = 0; i < count; i++) {
    const base = order[i] * 3;
    for (let k = 0; k < 3; k++) {
      const v = indices[base + k],
        dst = i * 12 + k * 4;
      ids[dst + 3] = v;
      for (let j = 0; j < 3; j++)
        faces[dst + j] =
          vertices[v * 9 + j] - (k ? vertices[indices[base] * 9 + j] : 0);
    }
  }
  return { nodes: nodes.subarray(0, cursor * 8), faces };
}
