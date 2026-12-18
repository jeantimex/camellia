// Window projection adapted from jeantimex/raindrop's WGSL drop layers
// (https://github.com/jeantimex/raindrop), based on Heartfelt by BigWings.
// Time advances only during the inexpensive display-only animation.
@group(0) @binding(21) var<uniform> rainClock: vec4f;
var<private> projectedSun: vec3f;
var<private> paneUV: vec2f;
var<private> glassSurface: vec3f;
var<private> paneReflection: vec3f;

// Only the window component of a reflection can carry a moving rain shadow.
// Check the shaft at the visible interface, allowing for the opposite glass
// wall and the water surface. Stop at stems, leaves and ordinary petals.
fn recordGlassLight() {
  var visibility = shafts(glassSurface);
  if (visibility <= .001) {
    return;
  }
  let l = normalize(sunDir);
  var origin = glassSurface + .0003 * l;
  for (var layer = 0; layer < 8; layer++) {
    let hit = intersect(origin, l);
    if (hit.distance >= 10.) {
      break;
    }
    let material = vertices[fetchFace(hit.index).i * 9u + 8u];
    if (material < 10.5 && !(material < 1.8 && petals.y > 0.)) {
      return;
    }
    visibility *= .91;
    origin += l * (hit.distance + .0003);
  }
  // Keep the stronger projection where reflected and transmitted light
  // overlap. Mixing their coordinates would smear the edges of the drops.
  let reflectedLight = visibility * paneReflection;
  let combined = projectedSun + reflectedLight;
  if (luminance(reflectedLight) > luminance(projectedSun)) {
    recordSun(glassSurface, combined);
  } else {
    projectedSun = combined;
  }
}

fn recordSun(p: vec3f, energy: vec3f) {
  if (max(energy.r, max(energy.g, energy.b)) < .001) {
    return;
  }
  // Project the shaft onto the tabletop so leaves and wood share its shadow.
  // Across the table, stream's second coordinate increases to camera right.
  // Adding time therefore moves the pattern left, even after an orbit.
  let foot = p.xz - (p.y + 4.55) * sunDir.xz / sunDir.y;
  let right = vec2f(tilt.y, -tilt.x);
  paneUV = vec2f(dot(foot, tilt.xy), dot(foot, right));
  projectedSun = energy;
}

fn luminance(c: vec3f) -> f32 {
  return dot(c, vec3f(.213, .715, .072));
}

fn dropSeed(cell: vec2f) -> vec3f {
  let p = fract(dot(cell, vec2f(35.2, 2376.1)) * vec3f(.1031, .11369, .13787));
  let q = p + dot(p, p.yzx + 19.19);
  return fract((q.xxy + q.yzz) * q.zyx);
}

// Each lane keeps its depth on the table while its slide speed varies.
fn stream(uv: vec2f, time: f32) -> f32 {
  let column = floor(uv.x * 12.);
  let lane = dropSeed(vec2f(column, 1.));
  let progress = time * (.7 + lane.y * .6) + lane.z;
  let slide = progress - .14 * sin(6.283185 * progress);
  let grid = vec2f(uv.x * 12., (uv.y + slide) * 2.);
  let seed = dropSeed(floor(grid));
  let y = .14 + .44 * seed.y;
  let x = .3 + .4 * lane.x;
  let delta = (fract(grid) - vec2f(x, y)) * vec2f(1., 6.);
  let wake =
    smoothstep(.0, .36, delta.y) * (1. - smoothstep(y, 1., fract(grid.y)));
  let beads = .5 + .5 * sin(uv.y * 148. + seed.z * 6.);
  let trail = wake * exp(-58. * delta.x * delta.x) * (.19 + .26 * beads);
  return .8 * exp(-11. * dot(delta, delta)) + trail;
}

fn rainContrast(pane: vec2f, seconds: f32) -> f32 {
  let uv = pane * vec2f(.205, .21);
  let time = seconds * .18;
  let ripple = stream(uv, time) + .62 * stream(uv * 1.85 + .37, time * 1.3);
  // Only remove direct sunlight. Ambient light supplies the shadow colour.
  return -min(.9, ripple);
}
