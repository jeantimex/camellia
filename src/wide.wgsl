// SceneTrees reports the original triangle index, so shading attributes
// stay in model order even after the GPU reorders its traversal records.
@group(0) @binding(8) var<storage, read> indices: array<u32>;

fn intersect(o: vec3f, d: vec3f) -> Hit {
  // The rest of the shader treats a distance of 10 as a miss. Preserve
  // both that convention and the minimum distance for secondary rays.
  let hit = bvhTraceClosest(BvhRay(o, .00006, d, 10.));
  if (hit.t < 0.) {
    return Hit(10., 0u, vec2f(0));
  }
  return Hit(hit.t, hit.triangle, hit.barycentrics);
}

// Only reconstruct the edges of the winning triangle. Storing a second
// set of expanded triangles just for shading would cost another 49 MiB.
fn fetchFace(index: u32) -> Face {
  let i = indices[index * 3u];
  let j = indices[index * 3u + 1u];
  let k = indices[index * 3u + 2u];
  let a = readVertex(i * 9u);
  return Face(a, i, readVertex(j * 9u) - a, j, readVertex(k * 9u) - a, k);
}
