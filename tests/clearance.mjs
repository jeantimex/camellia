import { createServer } from "vite";
import assert from "node:assert/strict";

// Decode the same packed records as the WGSL traversal. A bad escape link can
// hide an entire branch at just one camera angle, even if the front view passes.
function checkHierarchy({ nodes, faces }, vertices, indices) {
  const links = new Uint32Array(nodes.buffer, nodes.byteOffset, nodes.length);
  const ids = new Uint32Array(faces.buffer, faces.byteOffset, faces.length);
  let nextFace = 0;

  function visit(index, parent) {
    const offset = 8 * index;
    assert(offset < nodes.length);
    const link = links[offset + 3];
    const count = links[offset + 7];
    for (let axis = 0; axis < 3; axis++) {
      assert(nodes[offset + axis] >= nodes[parent + axis]);
      assert(nodes[offset + 4 + axis] <= nodes[parent + 4 + axis]);
    }

    if (count === 0) {
      const right = visit(index + 1, offset);
      const after = visit(right, offset);
      assert.equal(link, after);
      return after;
    }

    assert(count <= 3);
    assert.equal(link, nextFace);
    nextFace += count;
    for (let i = link * 12; i < nextFace * 12; i += 4) {
      const vertex = ids[i + 3] * 9;
      for (let axis = 0; axis < 3; axis++) {
        const p = vertices[vertex + axis];
        assert(nodes[offset + axis] <= p && p <= nodes[offset + 4 + axis]);
      }
    }
    return index + 1;
  }

  assert.equal(visit(0, 0), nodes.length / 8);
  assert.equal(nextFace, indices.length / 3);
}

const server = await createServer({
  server: { middlewareMode: true },
  appType: "custom",
  logLevel: "error",
});
try {
  const { model } = await server.ssrLoadModule("/src/model.ts");
  const fit = (await server.ssrLoadModule("/src/fit.json")).default;
  const { vertices: v, indices: idx } = model(fit);
  const { buildBVH } = await server.ssrLoadModule("/src/bvh.ts");
  checkHierarchy(buildBVH(v, idx), v, idx);
  console.log("BVH bounds, leaf ranges and escape links passed");

  const lowest = new Map();
  for (let k = 0; k < v.length; k += 9) {
    const material = v[k + 8];
    if (material <= 1.3 || material >= 1.5) continue;
    lowest.set(material, Math.min(lowest.get(material) ?? Infinity, v[k + 1]));
    assert(
      Math.hypot(v[k] - 0.6, v[k + 2] + 0.34) > 0.765,
      "Fallen petal overlaps the vase",
    );
  }
  assert.equal(lowest.size, 4);
  for (const y of lowest.values())
    assert(y >= -4.55 && y < -4.549, "Petal must rest on the wood");
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const cross = (a, b) => [
    a[1] * b[2] - a[2] * b[1],
    a[2] * b[0] - a[0] * b[2],
    a[0] * b[1] - a[1] * b[0],
  ];
  function pierces([a, b, c], p, q) {
    const e = sub(b, a),
      f = sub(c, a),
      d = sub(q, p),
      h = cross(d, f),
      det = dot(h, e);
    if (Math.abs(det) < 1e-14) return false;
    const s = sub(p, a),
      u = dot(h, s) / det;
    if (u < 0 || u > 1) return false;
    const w = cross(s, e),
      v = dot(d, w) / det,
      t = dot(f, w) / det;
    return v >= 0 && u + v <= 1 && t >= 0 && t <= 1;
  }
  const grid = new Map();
  function cells(t, fn) {
    const bounds = [0, 1, 2].map((k) => t.map((p) => Math.floor(p[k] * 12)));
    const [x, y, z] = bounds;
    for (let i = Math.min(...x); i <= Math.max(...x); i++)
      for (let j = Math.min(...y); j <= Math.max(...y); j++)
        for (let k = Math.min(...z); k <= Math.max(...z); k++)
          fn(i * 65536 + j * 256 + k);
  }
  const hits = new Set();
  for (const leaves of [true, false]) {
    for (let i = 0; i < idx.length; i += 3) {
      const m = v[idx[i] * 9 + 8];
      if (leaves ? m < 2 || m >= 3 : m >= 3) continue;
      const tri = [0, 1, 2].map((j) => {
        const k = idx[i + j] * 9;
        return [v[k], v[k + 1], v[k + 2]];
      });
      cells(tri, (key) => {
        if (leaves) {
          if (!grid.has(key)) grid.set(key, []);
          grid.get(key).push({ tri, m });
        } else
          for (const leaf of grid.get(key) ?? []) {
            if (m >= leaf.m) continue;
            const pair = leaf.m + "-" + m;
            if (hits.has(pair)) continue;
            for (let j = 0; j < 3; j++) {
              if (
                pierces(leaf.tri, tri[j], tri[(j + 1) % 3]) ||
                pierces(tri, leaf.tri[j], leaf.tri[(j + 1) % 3])
              ) {
                console.log("Contact", leaf.m, tri[0], m);
                hits.add(pair);
                break;
              }
            }
          }
      });
    }
  }
  assert.equal(hits.size, 0, "Leaf intersects another leaf, petal or sepal");
  console.log("Vase, petal and leaf clearance passed");
} finally {
  await server.close();
}
