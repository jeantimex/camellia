// Depth-first layout: a miss jumps to the first node outside the subtree.
// Leaves store contiguous triangles, so the GPU needs no traversal stack.
export function buildBVH(vertices: Float32Array, indices: Uint32Array) {
  const count = indices.length / 3;
  // Small leaves reduce triangle tests where several curved petals overlap.
  // Two faces per leaf gave little further gain for the extra node storage.
  const leafSize = 3;
  const padding = 0.000002;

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

  // A binary tree with N triangles has at most 2N - 1 nodes. Reserving two
  // eight-word records per triangle gives split a stable backing store. Only the
  // used prefix is uploaded.
  const nodes = new Float32Array(16 * count);

  // WGSL packs each node into two vec3f/u32 pairs. Write the link and
  // triangle count through an integer view so their bit patterns survive.
  const bits = new Uint32Array(nodes.buffer);
  let cursor = 0;

  function split(first: number, end: number, depth: number) {
    const offset = cursor++ * 8;

    // Visit each triangle once per level. Reading the six adjacent bounds
    // together avoids three passes over a progressively less ordered range.
    let x0 = Infinity,
      y0 = Infinity,
      z0 = Infinity;
    let x1 = -Infinity,
      y1 = -Infinity,
      z1 = -Infinity;

    for (let j = first; j < end; j++) {
      const t = order[j] * 6;
      x0 = Math.min(x0, bounds[t]);
      y0 = Math.min(y0, bounds[t + 1]);
      z0 = Math.min(z0, bounds[t + 2]);
      x1 = Math.max(x1, bounds[t + 3]);
      y1 = Math.max(y1, bounds[t + 4]);
      z1 = Math.max(z1, bounds[t + 5]);
    }

    // Expand the box slightly so rounding a bound to f32 cannot clip a
    // grazing ray along a petal edge.
    nodes[offset] = x0 - padding;
    nodes[offset + 1] = y0 - padding;
    nodes[offset + 2] = z0 - padding;
    nodes[offset + 4] = x1 + padding;
    nodes[offset + 5] = y1 + padding;
    nodes[offset + 6] = z1 + padding;

    if (end - first <= leafSize) {
      bits[offset + 3] = first;
      bits[offset + 7] = end - first;
      return;
    }

    const dx = x1 - x0,
      dy = y1 - y0,
      dz = z1 - z0;
    const axis = dx >= dy && dx >= dz ? 0 : dy >= dz ? 1 : 2;
    const mid = axis === 0 ? x0 + x1 : axis === 1 ? y0 + y1 : z0 + z1;

    // The default and macro cameras look from +Z. Store the high-Z child
    // first so an early hit can prune deeper boxes. This only changes visit
    // order. Rays from the back still test every box closer than their hit.
    const highFirst = axis === 2;

    // Partition the triangle index permutation, keeping the original vertices in
    // place. The sum of a box's two bounds is twice its centre, so both sides of
    // the midpoint test use the same factor of two.
    let pivot = first;
    for (let i = first; i < end; i++) {
      const t = 6 * order[i] + axis;
      const belowMidpoint = bounds[t] + bounds[t + 3] < mid;
      if (belowMidpoint !== highFirst) {
        const tmp = order[i];
        order[i] = order[pivot];
        order[pivot++] = tmp;
      }
    }

    // Coincident centres can put the whole range on one side. Bisect the index
    // range in that case, or after a long chain of uneven splits, to guarantee
    // that recursion makes progress.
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
    // Each GPU face stores A, B - A and C - A alongside three original vertex
    // indices. Intersection uses the precomputed edges. Only a successful hit
    // needs the original normals and material coordinates.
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
