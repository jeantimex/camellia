struct Node {
  lo: vec3f,
  link: u32,
  hi: vec3f,
  count: u32,
}

@group(0) @binding(1) var<storage, read> nodes: array<Node>;
@group(0) @binding(2) var<storage, read> faces: array<Face>;

// Internal nodes point past their subtree. Leaves use the same link
// field for the first triangle. Even shadow rays need the nearest hit:
// glass, petals and opaque leaves transmit different amounts of light.
fn intersect(o: vec3f, d: vec3f) -> Hit {
  var hit = Hit(10., 0u, vec2f(0));

  // Reuse the inverse direction across all boxes. A small substitute for a
  // parallel component avoids zero times infinity at a box face.
  let inv = 1. / select(d, vec3f(1e-9), abs(d) < vec3f(1e-9));
  var i = 0u;
  let end = nodes[0].link;

  while (i < end) {
    let node = nodes[i];
    let a = (node.lo - o) * inv;
    let b = (node.hi - o) * inv;
    let l = min(a, b);
    let h = max(a, b);

    // Intersect the three slab intervals with the usable ray segment.
    // A box beyond the closest known surface cannot improve the hit.
    let inside =
      max(max(l.x, l.y), max(l.z, .00006)) <= min(
        min(h.x, h.y),
        min(h.z, hit.distance),
      );

    if (node.count == 0u) {
      i = select(node.link, i + 1u, inside);
      continue;
    }
    i++;
    if (!inside) {
      continue;
    }

    for (var t = node.link; t < node.link + node.count; t++) {
      let tri = faces[t];

      // Moller-Trumbore solves for distance and two barycentric weights. Accept
      // both determinant signs so a petal can be hit from either side. Only
      // nearly parallel rays are discarded here.
      let p = cross(d, tri.f);
      let det = dot(tri.e, p);
      if (abs(det) < 1e-12) {
        continue;
      }

      let delta = o - tri.a;
      let u = dot(delta, p) / det;
      let q = cross(delta, tri.e);
      let v = dot(d, q) / det;

      let dist = dot(tri.f, q) / det;
      if
        (u >= 0.
          && v >= 0.
          && u + v <= 1.
          && dist > .00006
          && dist < hit.distance)
      {
        hit = Hit(dist, t, vec2f(u, v));
      }
    }
  }

  return hit;
}

fn fetchFace(index: u32) -> Face {
  return faces[index];
}
