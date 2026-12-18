// Camera data is measured in physical pixels. XY is the render extent, Z is
// pixels per world unit and W is the zero-based sample number. Both trace and
// display must use the same row stride.
@group(0) @binding(0) var<uniform> cam: vec4f;

struct Face {
  a: vec3f,
  i: u32,
  e: vec3f,
  j: u32,
  f: vec3f,
  k: u32,
}

@group(0) @binding(3) var<storage, read> vertices: array<f32>;
@group(0) @binding(6) var<storage, read_write> accumulation: array<vec4f>;
@group(0) @binding(7) var<storage, read> image: array<vec4f>;

@vertex
fn screen(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {
  return vec4f(f32(i & 1u) * 4. - 1., f32(i & 2u) * 2. - 1., 0., 1.);
}

@group(0) @binding(4) var sprigTexture: texture_2d<f32>;
@group(0) @binding(5) var linearSampler: sampler;

fn hash(p: vec2f) -> f32 {
  var q = fract(p.xyx * .1031);
  q += dot(q, q.yzx + 33.33);

  return fract((q.x + q.y) * q.z);
}

fn noise(p: vec2f) -> f32 {
  let i = floor(p);
  let a = fract(p);
  let t = a * a * (3. - 2. * a);
  return
    mix(
      mix(hash(i), hash(i + vec2f(1, 0)), t.x),
      mix(hash(i + vec2f(0, 1)), hash(i + 1.), t.x),
      t.y,
    );
}

// Pigment index, crystal toggle, aging, reserved.
@group(0) @binding(14) var<uniform> petals: vec4f;

struct Hit {
  distance: f32,
  index: u32,
  uv: vec2f,
}

fn readVertex(i: u32) -> vec3f {
  return vec3f(vertices[i], vertices[i + 1u], vertices[i + 2u]);
}

// Hit.uv contains barycentric weights for B and C, not texture coordinates. Use
// the remaining weight for A. In each nine-float record, offset 3 selects the
// normal and offset 6 selects (u, v, material).
fn interpolate(f: Face, b: vec2f, k: u32) -> vec3f {
  return
    readVertex(f.i * 9u + k) * (1. - b.x - b.y)
      + readVertex(f.j * 9u + k) * b.x
      + readVertex(f.k * 9u + k) * b.y;
}

var<private> seed: u32;

fn random() -> f32 {
  seed = seed * 747796405u + 2891336453u;
  let w = ((seed >> ((seed >> 28u) + 4u)) ^ seed) * 277803737u;

  return f32((w >> 22u) ^ w) * 2.3283064e-10;
}

// A uniform disk needs more samples in its wider outer rings. Taking the square
// root of the random radius makes the probability inside radius r proportional to
// r squared.
fn disk() -> vec2f {
  let a = 6.283185 * random();
  return sqrt(random()) * vec2f(cos(a), sin(a));
}

@group(0) @binding(9) var<storage, read> correction: array<vec4f>;
@group(0) @binding(10) var veinMap: texture_2d<f32>;

fn pigment(m: vec3f, xy: vec2f) -> vec3f {
  let u = m.x;
  let v = m.y;
  var color: vec3f;
  if (m.z < 2.) {
    let fiber = noise(vec2f(u * 48., v * 6.));
    color = mix(vec3f(.23, .29, .068), vec3f(.67, .73, .31), v);
    color =
      mix(color, vec3f(.96, .63, .53), smoothstep(.82, 1., v + .05 * fiber));
    color += .09 * (fiber - .5) + .06 * (noise(m.xy * 83.) - .5);
  } else if (m.z < 3.) {
    let seedling = fract(m.z);
    let t = abs(u);
    let lateral = select(-u, u, seedling > .48);
    let coord =
      vec2f(
        .5 + .445 * lateral,
        .008 + .68 * v + .025 * sin(6. * v + seedling * 6.),
      );
    var blade =
      textureSampleLevel(
        sprigTexture,
        linearSampler,
        clamp(coord, vec2f(.02, .004), vec2f(.98, .766)),
        0.,
      ).rgb;
    if (seedling < .82 && coord.x > .52) {
      let other =
        textureSampleLevel(
          sprigTexture,
          linearSampler,
          vec2f(1. - coord.x, coord.y),
          0.,
        ).rgb;
      blade =
        mix(
          blade,
          other,
          smoothstep(.54, .665, coord.x) * smoothstep(.05, .36, coord.y),
        );
    }
    let green = vec3f(.034, .127, .053) + blade * vec3f(.67, .73, .67);
    let edge = .016 * smoothstep(.965, 1., t);
    color = green * mix(.72, 1.15, seedling) + edge * vec3f(.86, 1., .15);
    color += vec3f(.31, .29, .042) * exp(-t * 82.) * (1. - v);
  } else if (m.z >= 10.) {
    color =
      vec3f(.71, .53, .29) * (.68 + .2 * cos(v * 32.) + .15 * noise(xy * 180.));
  } else if (m.z >= 9.) {
    color =
      mix(vec3f(.26, .33, .082), vec3f(.49, .59, .13), v) * (.84 + .19 * noise(
        vec2f(u * 14., v * 5.),
      ));
  } else if (m.z >= 8.) {
    let length = v * select(5.83, select(.84, .105, m.z > 8.6), m.z > 8.2);
    let uv =
      vec2f(
        .5 + .48 * sin(3.14159 * u + .45 * sin(length * 3.)),
        .84 + .155 * abs(fract(length * .5) * 2. - 1.),
      );
    let bark = textureSampleLevel(sprigTexture, linearSampler, uv, 0.).rgb;

    let grain = vec2f(u * 15. + .47 * sin(11. * length), length * 9.);
    let ridge = noise(grain + .46 * noise(grain * 2.3));
    let fissure = 1. - smoothstep(.11, .29, ridge);
    let flake = smoothstep(.68, .89, noise(grain * vec2f(.66, 5.)));
    color = bark * vec3f(.96, .86, .73) * (.66 + .59 * ridge - .36 * fissure);
    color += vec3f(.25, .21, .16) * flake + .10 * (noise(grain * 4.8) - .5);
  } else if (m.z < 4.) {
    color =
      mix(
        vec3f(.86, .405, .32),
        vec3f(1.07, .76, .9),
        smoothstep(.005, .34, v),
      );
  } else if (m.z > 7.5) {
    color = vec3f(1.1, .81, .63);
  } else if (m.z > 7.) {
    color = mix(vec3f(.94, .25, .45), vec3f(.98, .56, .56), v);
  } else if (m.z > 6.) {
    color =
      mix(vec3f(.71, .32, .11), vec3f(.93, .45, .48), v) * (.89 + .22 * noise(
        xy * 427.,
      ));
  } else if (m.z > 5.) {
    color = vec3f(.5, .32, .11);
  } else {
    color =
      vec3f(.95, .55 + .10 * fract(m.z), .012) * (.9 + .19 * noise(xy * 770.));
  }

  return pow(max(color, vec3f(.006)), vec3f(2.2));
}

@group(0) @binding(11) var<uniform> tilt: vec4f;

fn rotate(v: vec3f) -> vec3f {
  let pitched =
    vec3f(v.x, tilt.w * v.y - tilt.z * v.z, tilt.z * v.y + tilt.w * v.z);
  return
    vec3f(
      tilt.y * pitched.x + tilt.x * pitched.z,
      pitched.y,
      tilt.y * pitched.z - tilt.x * pitched.x,
    );
}

@group(0) @binding(12) var<uniform> frame: vec4f;

// Rectangular daylight source on the left wall, in world coordinates.
const windowCenter = vec3f(-6.3, .46, 1.42);
const windowHalf = vec2f(3.8, 2.56);

// High light through the upper panes projects the flowers beside the vase.
const sunDir = vec3f(-.452, 1., -.51);
const sunlight = vec3f(1.58, 1.18, .78);

// Raise the broad window and reflected light together. Keep the direct
// sun unchanged so the vase's cached caustics remain valid.
fn daylight() -> f32 {
  return 1. + .68 * petals.w;
}

fn shafts(p: vec3f) -> f32 {
  let pane = p.xz + (2.8 - p.y) * sunDir.xz;
  let x = pane.x + .21 * pane.y + 2.16;
  let z = pane.y + 2.15;
  let sky =
    (1. - smoothstep(2.02, 2.88, abs(x))) * (1. - smoothstep(
      1.42,
      2.45,
      abs(z),
    ));
  let gauze = .42 + .56 * smoothstep(-.65, .78, sin(x * 2.9 + .21));

  return sky * gauze;
}

fn directRay() -> vec3f {
  let offset = disk() * .016;
  return normalize(sunDir + vec3f(offset.x, 0., offset.y)) * 9.;
}

fn sunColor(p: vec3f) -> vec3f {
  return shafts(p) * sunlight;
}

fn windowSample() -> vec3f {
  let yz = (2. * vec2f(random(), random()) - 1.) * windowHalf;
  return windowCenter + vec3f(0., yz);
}

fn reflectedPane(o: vec3f, d: vec3f) -> vec3f {
  let t = (windowCenter.x - o.x) / min(-.0001, d.x);
  let uv = (o.yz + t * d.yz - windowCenter.yz) / windowHalf;
  let pane = 1. - smoothstep(.975, 1.03, max(abs(uv.x), abs(uv.y)));
  let sheer =
    (1. - smoothstep(1., 1.85, abs(uv.x))) * (1. - smoothstep(
      .91,
      1.21,
      abs(uv.y),
    ));
  let rail = smoothstep(.012, .034, abs(uv.y - .23));
  return
    daylight()
      * (vec3f(3.3, 3.48, 3.71) * pane + 1.38 * sheer)
      * rail
      * smoothstep(.02, .2, -d.x);
}

fn windowReflection(o: vec3f, d: vec3f) -> vec3f {
  let room =
    mix(
      vec3f(.079, .046, .025),
      vec3f(.22, .207, .18),
      smoothstep(-.46, .66, d.y),
    );
  return daylight() * room + reflectedPane(o, d);
}

// A softly focused plaster wall, with daylight diffused by a linen curtain.
fn roomWall(p: vec2f) -> vec3f {
  let spill = exp(-.055 * dot(p - vec2f(-3., .62), p - vec2f(-3., .62)));
  let plaster = .96 + .054 * noise(p * 1.4) + .018 * noise(p * 18.);

  // A sloping band of sun spills past the curtain onto the cool plaster.
  // Blur the two edges separately to keep the distant wall out of focus.
  let band = p.y + 1.22 * p.x + 1.9;
  let wash = smoothstep(-2.4, .2, band) * (1. - smoothstep(.5, 3.7, band));
  let wall =
    (mix(
      vec3f(.019, .025, .032),
      vec3f(.134, .151, .158),
      spill,
    ) * daylight() + sunlight * (.17 * wash * spill)) * plaster;
  let x = p.x + .025 * p.y + .042 * noise(p * .72);
  let folds =
    .62
      + .142 * sin(6. * x + .49 * sin(4. * x))
      + .093 * sin(11.4 * x + .18 * p.y)
      + .05 * sin(18. * x);
  let linen =
    vec3f(.72, .714, .66) * folds * (.66 + .3 * smoothstep(-4., 1., p.y));

  return mix(linen * daylight(), wall, smoothstep(-3.75, -3.28, x));
}

// Projected solid angle of the window, with diffuse bounce from warm walls.
fn windowIrradiance(ray: vec3f) -> vec3f {
  let r2 = dot(ray, ray);
  return
    daylight()
      * vec3f(.84, .94, 1.06)
      * clamp(-ray.x * 42. / (r2 * sqrt(r2)), 0., 1.28);
}

// Stratify light selection over the accumulated samples independently per pixel.
var<private> lightPhase: f32;

// Estimate two direct light sources with one shadow ray. Keep this split
// synchronized with the reciprocal probability factors in tabletop and radiance,
// or changing the sampling ratio will change the exposure.
fn chooseSun() -> bool {
  lightPhase = fract(lightPhase + .618034);
  return lightPhase < .34;
}

@group(0) @binding(13) var<storage, read_write> flux: array<atomic<u32>>;

const bottleXZ = vec2f(.6, -.34);
const fluxOrigin = bottleXZ - vec2f(2.);
const glassIOR = 1.515;
const glassAbsorption = vec3f(.68, .26, .44);

fn fresnelGlass(fromIOR: f32, toIOR: f32, cosine: f32) -> f32 {
  let r = (fromIOR - toIOR) / (fromIOR + toIOR);
  return r * r + (1. - r * r) * pow(1. - clamp(cosine, 0., 1.), 5.);
}

// The material labels the interface, not the volume. On the wet wall (12) a ray
// leaving glass enters water. On the dry wall (11) it enters air. At the meniscus
// (13) the interior is water.
fn nextMedium(material: f32, entering: bool) -> f32 {
  let inside = select(1.333, glassIOR, material < 12.5);
  let outside = select(1., 1.333, material > 11.5 && material < 12.5);

  return select(outside, inside, entering);
}

// Launch a stratified grid from the sun, covering the bottle's footprint.
// Record only redirected rays. Unobstructed sunlight is integrated by trace.
@compute @workgroup_size(8, 8)
fn traceCaustics(@builtin(global_invocation_id) id: vec3u) {
  seed = (id.y * 1536u + id.x) * 1999993u;

  let xz = bottleXZ - 1.15 + (vec2f(id.xy) + vec2f(random(), random())) / 512.;
  var d = -normalize(directRay());
  var o = vec3f(xz.x, -4.55, xz.y) - 9. * d;
  var energy = shafts(o + 9. * d);
  var medium = 1.;
  var glassHit = false;
  for (var i = 0; i < 16; i++) {
    let hit = intersect(o, d);
    let toTable = (-4.55 - o.y) / min(-.00001, d.y);
    if (toTable >= 0. && toTable < hit.distance && d.y < 0. && glassHit) {
      let cell = vec2i(floor(((o + d * toTable).xz - fluxOrigin) * 64.));
      if (all(cell >= vec2i(0)) && all(cell < vec2i(384))) {
        // Many refracted rays can land in the same cell. Accumulate energy in
        // fixed-point units of 1/1024 so an integer atomic addition preserves
        // contributions from concurrent workgroups.
        atomicAdd(&flux[u32(cell.y * 384 + cell.x)], u32(energy * 1024. + .5));
      }
      return;
    }

    if (hit.distance >= 10.) {
      return;
    }

    let f = fetchFace(hit.index);
    let material = vertices[f.i * 9u + 8u];

    let pos = o + d * hit.distance;
    if (material < 10.5) {
      if (material >= 1.8) {
        return;
      }
      energy *= select(.095, .78, petals.y > 0.);
      o = pos + d * .0002;
      continue;
    }
    glassHit = true;

    let normal = normalize(interpolate(f, hit.uv, 3u));
    let entering = dot(normal, d) < 0.;
    let n = select(-normal, normal, entering);
    let next = nextMedium(material, entering);
    let r0 = (medium - next) / (medium + next);
    let fresnel =
      r0 * r0 + (1. - r0 * r0) * pow(1. - clamp(-dot(n, d), 0., 1.), 5.);

    let through = refract(d, n, medium / next);
    if (medium > 1.) {
      energy *= exp(-select(.058, .39, medium > 1.4) * hit.distance);
    }

    if (dot(through, through) < .1 || random() < fresnel) {
      d = reflect(d, n);
      o = pos + n * .00014;
    } else {
      d = through;
      medium = next;
      o = pos - n * .00014;
    }
  }
}

// Convert world XZ to the grid of light deposits. The half-cell shift puts
// integer coordinates at cell centres. A normalized 4 by 4 Gaussian footprint
// smooths sparse deposits without changing a uniform field.
fn causticLight(pos: vec3f) -> f32 {
  let uv = (pos.xz - fluxOrigin) * 64. - .5;
  let cell = vec2i(floor(uv));
  if (any(cell < vec2i(1)) || any(cell >= vec2i(382))) {
    return 0.;
  }
  var sum = 0.;
  var norm = 0.;
  for (var y = -1; y <= 2; y++) {
    for (var x = -1; x <= 2; x++) {
      let texel = cell + vec2i(x, y);
      let delta = vec2f(texel) - uv;
      let w = exp(-dot(delta, delta) * .96);
      sum += w * f32(atomicLoad(&flux[u32(texel.y * 384 + texel.x)]));
      norm += w;
    }
  }

  // 512 rays / world unit and 64 cells / world unit on each axis.
  return sum / (norm * 64. * 1024.);
}

fn tabletop(pos: vec3f) -> vec3f {
  let q = pos.xz - vec2f(.6, -.34);
  let r = length(q);
  let direct = chooseSun();
  let ray = select(windowSample() - pos, directRay(), direct);
  let l = normalize(ray);

  // Resolve the full path to the light behind any fallen petals. Stopping
  // at the first petal would cut bright holes in the branch's shadow.
  let origin = pos + vec3f(0., .00008, 0.);
  var travel = 0.;
  var lit = 1.;
  var nearShade = 1.;
  for (var layer = 0; layer < 5; layer++) {
    let hit = intersect(origin + travel * l, l);
    travel += hit.distance;
    if (travel >= min(10., length(ray))) {
      break;
    }
    let material = vertices[fetchFace(hit.index).i * 9u + 8u];
    if (material > 1.3 && material < 1.5) {
      // The broad window already provides soft visibility. For the sun,
      // account for the petal only in the scattered sample below.
      if (!direct) {
        lit *= select(.52, .74, petals.y > 0.);
      }
      travel += .0002;
      continue;
    }
    let through =
      select(.022, select(.095, .62, petals.y > 0.), material < 1.8);
    lit *= select(through, select(.57, 0., direct), material > 10.);
    nearShade = 1. - .62 * exp(-travel * 14.);
    break;
  }
  let contact =
    1. - .55 * exp(-pow(abs(r - .69) * 16., 2.)) - .26 * exp(-r * r * 2.);
  let z = q.y + .063 * noise(q * vec2f(.39, 1.18)) + .012 * sin(q.x * 1.6);

  let grain =
    .68
      + .28 * noise(vec2f(q.x * .39, z * 6.))
      + .21 * noise(vec2f(q.x * 1.7, z * 28.))
      + .11 * noise(q * 134.);
  let oak = vec3f(.43, .244, .123) * grain;
  let light = select(windowIrradiance(ray) / .66, sunColor(pos) / .34, direct);
  let focused = causticLight(pos) * normalize(sunDir).y * sunlight;
  let diffuse =
    daylight() * vec3f(.099, .088, .085) + light * l.y * lit + focused;
  let polish = daylight() * .038 * exp(-.21 * abs(q.x + 2.)) * lit;

  // Cosine-weighted room light reaches under a raised rim from many angles.
  // Bias the sun samples toward the shaft to approximate diffusion through
  // thin tissue. A higher rim then casts a wider penumbra on the wood.
  if (r < 4.2) {
    let u = disk();
    let up = vec3f(u.x, sqrt(max(0., 1. - dot(u, u))), u.y);
    let scattered = select(up, normalize(up + 1.45 * sunDir), direct);
    let nearby = intersect(origin, scattered);
    if (nearby.distance < .52) {
      let m = vertices[fetchFace(nearby.index).i * 9u + 8u];
      if (m > 1.3 && m < 1.5) {
        nearShade *=
          1. - select(.82, .26, petals.y > 0.) * (1. - smoothstep(
            0.,
            .52,
            nearby.distance,
          ));
      }
    }
  }

  if (frame.w > 0.) {
    let beam = select(vec3f(0.), light * l.y * lit, direct);
    recordSun(pos, nearShade * contact * oak * (beam + focused));
  }
  return nearShade * contact * (oak * diffuse + polish);
}

// The front root of the cylinder gives the visible wood below the disk.
// Vertical rays are parallel to the sides and can only hit the top.
fn woodSide(o: vec3f, d: vec3f, radius: f32, top: f32, height: f32) -> vec4f {
  let a = dot(d.xz, d.xz);
  let b = dot(o.xz, d.xz);
  let det = b * b - a * (dot(o.xz, o.xz) - radius * radius);
  if (det <= 0. || a < .000001) {
    return vec4f(0.);
  }
  let t = (-b - sqrt(det)) / a;
  let p = o + t * d;
  let depth = top - p.y;
  if (t < 0. || depth < 0. || depth > height) {
    return vec4f(0.);
  }

  let normal = p.xz / radius;
  let grain = .8 + .25 * noise(vec2f(p.x * 2. + p.z, depth * 55.));
  let light = .065 + .23 * max(0., -normal.x + .23 * normal.y);
  let bevel = .15 * exp(-depth * 52.) + .038 * exp((depth - height) * 62.);
  let oak = vec3f(.43, .244, .123) * grain * daylight();
  return vec4f(oak * (light + bevel), 1.);
}

// Keep the disk fixed in world space. This leaves over one unit of wood
// beyond the furthest petal and clips the shadows and caustics at the rim.
fn roundTable(o: vec3f, d: vec3f, wall: vec3f, backdropY: f32) -> vec3f {
  let center = vec3f(.36, -4.55, 0.);
  let radius = 4.18;
  let local = o - center;
  if (d.y < -.00001 && local.y >= 0.) {
    let p = o - d * (local.y / d.y);
    let r = length(p.xz - center.xz);
    if (r <= radius) {
      return tabletop(p) * (1. - .17 * smoothstep(radius - .035, radius, r));
    }
  }
  let rim = woodSide(local, d, radius, 0., .24);
  if (rim.a > 0.) {
    return rim.rgb;
  }
  let pedestal = woodSide(local, d, .66, -.24, 7.);
  if (pedestal.a > 0.) {
    return pedestal.rgb * .46;
  }

  let floorLight = .56 + .44 * smoothstep(-2., 6., -local.x);
  let floorColor = daylight() * vec3f(.054, .048, .041) * floorLight;
  return mix(floorColor, wall, smoothstep(-9., -6.5, backdropY));
}

// Reference relief is sampled only on reliably visible tissue. In the
// occluded shoulders use the uninterrupted fan above the source flower centre.
fn petalRelief(xy: vec2f, m: vec3f, confidence: f32) -> f32 {
  let uv =
    vec2f(
      .456 + (.065 + .055 * m.y) * m.x + .009 * sin(27. * m.z),
      .30 - .204 * m.y,
    );
  let silk = textureSampleLevel(veinMap, linearSampler, uv, 0.).r;

  let grain =
    textureSampleLevel(
      veinMap,
      linearSampler,
      xy * vec2f(.49393, -.49393) + .5,
      0.,
    ).r;

  return mix(silk, grain, confidence) - .502;
}

// Compensate for the warm window and keep pale rims distinct from the throat.
fn petalTint(t: f32) -> vec3f {
  switch u32(petals.x) {
    case 0u: {
      return mix(vec3f(1.05, .61, .84), vec3f(1., .90, 1.14), t);
    }
    case 1u: {
      return mix(vec3f(1.02, .78, .32), vec3f(.97, 1., .78), t);
    }
    case 2u: {
      return mix(vec3f(.98, .87, .85), vec3f(.91, 1., 1.14), t);
    }
    default: {
      return mix(vec3f(.55, .002, .008), vec3f(.93, .013, .091), t);
    }
  }
}

// Accumulate direct lighting at each diffuse hit. Weight carries the
// fraction of light that survives earlier bounces and glass absorption.
// Glass crossings count against the step limit, not the diffuse budget.
fn radiance(origin: vec3f, dir: vec3f) -> vec3f {
  var o = origin;
  var d = dir;
  var result = vec3f(0);
  var weight = vec3f(1);
  var bounce = 0;
  var medium = 1.;
  var reflected = false;
  for (var step = 0; step < 16; step++) {
    if (bounce >= 3) {
      break;
    }

    let hit = intersect(o, d);

    if (step == 0) {
      // Single scattering by fine dust along the visible length of the camera ray.
      let span = min(hit.distance, 7.);
      let air = o + d * span * random();
      let haze = span * .007 * shafts(air) * exp(-.21 * (air.x + 3.));
      result += vec3f(1., .82, .54) * haze;
    }

    if (hit.distance >= 10.) {
      if (bounce == 0) {
        if (reflected) {
          if (frame.w > 0.) {
            paneReflection += weight * reflectedPane(o, d);
          }
          return result + weight * windowReflection(o, d);
        }
        let farPoint =
          o + d * ((8.2 + select(0., 2.4, step == 0)) / max(.25, length(d.xz)));

        let wall =
          roomWall(vec2f(dot(farPoint.xz, vec2f(tilt.y, -tilt.x)), farPoint.y));
        let background = roundTable(o, d, wall, farPoint.y);
        projectedSun *= weight;
        return result + weight * background;
      }

      let bounceLight =
        mix(
          vec3f(.172, .117, .074),
          vec3f(.39, .38, .363),
          smoothstep(-.78, .87, d.y),
        );

      return result + weight * bounceLight;
    }

    let pos = o + hit.distance * d;

    let f = fetchFace(hit.index);
    let m = interpolate(f, hit.uv, 6u);

    let face = normalize(cross(f.e, f.f));

    // Keep two normals. The geometric normal faces the incoming ray and decides
    // which side receives a ray offset. The interpolated normal follows the
    // curved surface and can safely take fine vein perturbations.
    let ng = select(face, -face, dot(d, face) > 0.);
    let smoothN = normalize(interpolate(f, hit.uv, 3u));
    var n = select(smoothN, -smoothN, dot(smoothN, ng) < 0.);
    let petal = m.z < 1.8;
    let leaf = m.z >= 2. && m.z < 3.;

    if (m.z > 10.5) {
      if (step == 0 && frame.w > 0.) {
        glassSurface = pos;
      }
      // Interfaces: outer glass/air, submerged glass/water, water/air.
      let next = nextMedium(m.z, dot(smoothN, d) < 0.);
      let ratio = medium / next;
      let fresnel = fresnelGlass(medium, next, dot(-d, n));

      let through = refract(d, n, ratio);

      if (medium > 1.4) {
        weight *= exp(-glassAbsorption * hit.distance);
      } else if (medium > 1.2) {
        weight *= exp(-vec3f(.077, .031, .023) * hit.distance);
      }

      if (step == 0 && dot(through, through) > .1) {
        // Resolve the front pane deterministically to avoid sparse bright noise.
        if (frame.w > 0.) {
          paneReflection = weight * fresnel * reflectedPane(pos, reflect(d, n));
        }
        result += weight * fresnel * windowReflection(pos, reflect(d, n));
        weight *= 1. - fresnel;
        d = through;
        medium = next;
        o = pos - .00014 * ng;
      } else if (dot(through, through) < .1 || random() < fresnel) {
        reflected = true;
        d = reflect(d, n);
        o = pos + .00014 * ng;
      } else {
        d = through;
        medium = next;
        o = pos - .00014 * ng;
      }
      continue;
    }

    // Interpolate source coordinates and calibration confidence using the same
    // triangle weights as the surface normal. World XY would slide the vein
    // pattern across a rotated bloom or a fallen petal.
    var paint =
      correction[f.i] * (1. - hit.uv.x - hit.uv.y)
        + correction[f.j] * hit.uv.x
        + correction[f.k] * hit.uv.y;
    let localXY = select(pos.xy, paint.xy, m.z < 1.5);
    var albedo = vec3f(0);
    if (!petal) {
      albedo = pigment(m, localXY);
    }

    if (petal) {
      let id = m.z * 73.1;
      let detail = petalRelief(localXY, m, paint.z);
      let tissue = m.xy + vec2f(id, 0.);
      let wash = noise(tissue * vec2f(5., 4.)) - .5;
      let streak = noise(tissue * vec2f(72., 5.)) - .5;
      let fleck = noise(tissue * vec2f(258., 197.)) - .5;
      let lift = clamp(.21 * paint.w, -.066, .056);
      let cream = smoothstep(.05, .9, m.y + .12 * wash + .068 * streak);
      let tint = petalTint(cream);
      let blush = vec3f(.041, -.051, -.13) * (wash + .24 * sin(28. * m.z));
      albedo =
        (tint + blush + lift) * (1.
          + vec3f(.53, .78, .92) * detail
          + .075 * streak
          + .079 * fleck);

      // Scattered amber bruising at exposed rims and a few grains near the throat.
      let nick = noise(tissue * vec2f(24., 8.));
      let fallen = m.z > 1.3 && m.z < 1.5;
      let age =
        select(
          smoothstep(.56, .91, length(localXY)) * select(1., .16, m.z > 1.5),
          1.38,
          fallen,
        );
      if (fallen) {
        albedo = mix(albedo, vec3f(.92, .78, .565), .49 * (1. - cream));
        albedo *=
          mix(
            vec3f(.76, .68, .49),
            vec3f(.91, .857, .793),
            cream,
          ) * (1. + .31 * detail);
        albedo *=
          1. - vec3f(.14, .23, .35) * smoothstep(.81, 1., m.y + .12 * wash);
      }
      let worn =
        smoothstep(.953, 1., m.y + .016 * fleck)
          * smoothstep(.61, .91, nick)
          * age;
      let freckle =
        smoothstep(.82, .99, noise(tissue * vec2f(126., 93.)))
          * smoothstep(.68, .93, nick)
          * age;
      albedo *= 1. - vec3f(.32, .54, .63) * freckle;
      albedo = mix(albedo, vec3f(.45, .205, .067), worn * .77);
      if (m.y < .35 && hash(floor(tissue * 390.)) > .997) {
        albedo = vec3f(.98, .43, .043);
      }

      // Convert the height difference along the mesh to a world-space slope.
      let de = correction[f.j].xy - correction[f.i].xy;
      let df = correction[f.k].xy - correction[f.i].xy;
      let me = readVertex(f.j * 9u + 6u) - readVertex(f.i * 9u + 6u);
      let mf = readVertex(f.k * 9u + 6u) - readVertex(f.i * 9u + 6u);
      let he = petalRelief(localXY + de, m + me, paint.z) - detail;
      let hf = petalRelief(localXY + df, m + mf, paint.z) - detail;

      // Solve for a tangent-plane gradient whose dot products with the two
      // triangle edges match the measured changes in relief. The area denominator
      // converts those changes to slopes at the current mesh scale.
      let slope =
        (he * cross(f.f, n) + hf * cross(n, f.e)) / max(
          length(cross(f.e, f.f)),
          .000003,
        );
      n =
        normalize(
          n - clamp(slope * .00182, vec3f(-.075), vec3f(.075)) * sign(
            dot(n, face),
          ),
        );
    } else if (leaf) {
      let side = abs(m.x);
      let ribs =
        6.283185 * (7.6 * m.y - 1.18 * side + .51 * side * side + .2 * m.x);
      let vein = pow(max(0., cos(ribs)), 12.) * side * (1. - side);
      let pores = noise(m.xy * vec2f(215., 380.));
      albedo = albedo * vec3f(.89, .84, 1.14) + vec3f(.003, .007, .008);
      albedo += vec3f(.06, .08, .013) * vein;
      let micro =
        vec3f(
          noise(m.xy * vec2f(22., 44.)),
          noise(m.yx * vec2f(36., 28.)),
          pores,
        ) - .5;
      n = normalize(n + .112 * micro);
    } else if (m.z >= 3. && m.z < 4.) {
      albedo = vec3f(.98, .78, .43) * (.65 + .4 * albedo.r);
    } else if (m.z >= 4. && m.z < 5.) {
      let pollen = noise(m.xy * vec2f(61., 37.));
      albedo = vec3f(1.04, .21 + .33 * albedo.g, .009) * (.69 + .51 * pollen);
    } else if (m.z > 6. && m.z < 7.) {
      albedo = vec3f(.71, .32, .046) * (.5 + .65 * albedo.r);
    } else if (m.z >= 7. && m.z < 8.) {
      albedo = vec3f(.83, .69, .24) * (.61 + .32 * albedo.r);
    }

    if (petal) {
      if (petals.z > 0.) {
        // Drying follows the fibres, starting along exposed rims.
        let uv = m.xy + vec2f(73.1 * m.z, 0.);
        let mottle = noise(uv * vec2f(9., 6.));

        let grain = noise(uv * vec2f(86., 55.));
        let age =
          petals.z * select(
            select(1., .35, m.z > 1.5),
            1.32,
            m.z > 1.3 && m.z < 1.5,
          );
        let exposed = m.y + .19 * (mottle - .5) + .063 * (grain - .5);
        let dry = smoothstep(1.03 - .22 * age, 1.12 - .18 * age, exposed);
        let speck = smoothstep(.75, .94, grain) * smoothstep(.53, .84, mottle);
        let faded = vec3f(.81, .64, .43) * (.52 + .48 * albedo.r);
        albedo = mix(albedo, faded, age * (.1 + .32 * mottle));
        albedo =
          mix(
            albedo,
            vec3f(.31, .112, .033) * (.35 + grain),
            min(.94, age * (.74 * dry + .81 * speck)),
          );
      }

      if (petals.y > 0.) {
        // A thin crystal shell with a rounded lip. Trace both interfaces
        // analytically so the sheet needs no coincident back-face mesh.
        let uv0 = readVertex(f.i * 9u + 6u).xy;
        let du = readVertex(f.j * 9u + 6u).xy - uv0;
        let dv = readVertex(f.k * 9u + 6u).xy - uv0;

        // Invert the local UV mapping to recover directions across and along the
        // petal. Normalization removes the magnitude of the determinant, but its
        // sign is still needed to keep the bevel facing outward.
        let orientation = sign(du.x * dv.y - du.y * dv.x);
        let U =
          normalize((f.e * dv.y - f.f * du.y) * orientation + vec3f(1e-12));
        let V =
          normalize((f.f * du.x - f.e * dv.x) * orientation + vec3f(1e-12));

        let edge = smoothstep(.922, 1., max(m.y, abs(m.x)));
        let lip =
          U * sign(m.x) * smoothstep(.92, 1., abs(m.x)) + V * smoothstep(
            .93,
            1.,
            m.y,
          );

        // Polished, gently convex faces taper into a rolled glass edge.
        let bevel =
          U * (.065 * m.x + .008 * sin(21. * m.x + 5. * m.y))
            + V * (.08 * m.y - .04)
            + .51 * lip;
        let base =
          normalize(
            mix(select(smoothN, -smoothN, dot(smoothN, ng) < 0.), n, .06),
          );

        let normal = normalize(base + bevel);
        let cosI = clamp(-dot(normal, d), 0., 1.);
        let inside = refract(d, normal, 1. / glassIOR);
        let exitN = normalize(base - .77 * bevel);
        let outside = refract(inside, exitN, glassIOR);

        // refract returns a zero vector for total internal reflection. Also
        // reject an exit direction that points back through the front face of the
        // approximate shell. In either case keep just the reflected contribution.
        let tir = dot(outside, outside) < .1 || dot(outside, ng) > .0;
        let front = fresnelGlass(1., glassIOR, cosI);
        let back = fresnelGlass(glassIOR, 1., -dot(exitN, outside));
        let reflectedDir = reflect(d, normal);

        // The rim tapers, while an oblique ray travels farther through the glass.
        // Limit the grazing-angle correction because the thin-sheet approximation
        // has no side wall to stop a nearly tangent ray.
        let path = (1. - .49 * edge) / max(.55, -dot(normal, inside));
        let tint = clamp(albedo, vec3f(.012), vec3f(1.));
        let thickness = .022 * path;

        let glass =
          pow(tint, vec3f(.21 * path)) * exp(-glassAbsorption * thickness);

        let behind = reflect(inside, exitN);
        let returnDir = refract(behind, -normal, glassIOR);
        let second =
          normalize(
            select(reflectedDir, returnDir, dot(returnDir, returnDir) > .1),
          );

        // The first reflection comes straight from the front surface. The second
        // crosses the tinted glass twice, once on the way to the back face and
        // once on the way out, hence the two absorption factors.
        let specular =
          front * windowReflection(pos, reflectedDir) + (1. - front)
            * back
            * glass
            * glass
            * windowReflection(pos, second);

        // Roll off intense window reflections without changing their hue.
        let peak = max(specular.r, max(specular.g, specular.b));
        if (step == 0 && frame.w > 0.) {
          glassSurface = pos;
          let pane =
            front * reflectedPane(pos, reflectedDir) + (1. - front)
              * back
              * glass
              * glass
              * reflectedPane(pos, second);
          paneReflection = weight * pane / (1. + 1.48 * max(0., peak - .15));
        }
        result += weight * specular / (1. + 1.48 * max(0., peak - .15));

        if (tir) {
          return result;
        }

        weight *= glass * (1. - front) * (1. - back);
        o = pos + inside * thickness;
        d = outside;
        continue;
      }
    }

    if (leaf && dot(face, d) > 0.) {
      albedo = albedo * vec3f(1.22, 1.15, 1.18) + vec3f(.027, .05, .019);
    }
    bounce++;

    // Preserve the sample sequence used for window lighting.
    _ = disk();
    let direct = chooseSun();
    let ray = select(windowSample() - pos, directRay(), direct);
    let l = normalize(ray);

    let nl = dot(n, l);
    let back = dot(ng, l) < 0.;

    // Offset towards the light using the actual triangle normal. A perturbed
    // shading normal could put the origin on the wrong side of a crease and cause
    // a petal to shadow itself.
    let shadow = intersect(pos + select(ng, -ng, back) * .00013, l);

    // Shorter light paths near the lip transmit more diffuse daylight.
    let thin = smoothstep(.14, .94, m.y);

    let nh = max(dot(n, normalize(l - d)), 0.);
    let gloss =
      select(
        .023 * pow(nh, 23.),
        .135 * pow(nh, 38.) * (.7 + .55 * noise(pos.xy * 112.)),
        leaf,
      );
    let sheen = select(gloss, .14 * gloss, m.z >= 8. && m.z < 9.);

    let rim = pow(1. - clamp(dot(n, -d), 0., 1.), 3.);
    let light =
      select(windowIrradiance(ray) / .66, sunColor(pos) / .34, direct);

    var sun = vec3f(1.);
    if (shadow.distance < min(10., length(ray))) {
      let blocker = vertices[fetchFace(shadow.index).i * 9u + 8u];
      sun =
        select(
          vec3f(.015),
          select(vec3f(.135, .089, .043), vec3f(.72), petals.y > 0.),
          blocker < 1.8,
        );
    }

    let facing = max(nl, 0.);

    // Model a thin petal as a two-sided sheet. Positive cosine lights the front.
    // Negative cosine contributes filtered light from behind, with a larger
    // transmission factor near the lip. This is a local approximation to
    // scattering inside the tissue.
    var scatter = albedo * facing;

    if (petal) {
      scatter +=
        vec3f(.71, .69, .62) * max(-nl, 0.) * (.24 + .76 * thin) * albedo;
      scatter += .03 * rim;
    } else if (leaf) {
      let transmittance = vec3f(.54, .66, .102) * sqrt(albedo) * max(-nl, 0.);
      scatter += transmittance * (.8 + .27 * noise(m.xy * 54.));
    }

    // Warm reflected light from the oak below, cool skylight above.
    let ambient =
      mix(
        vec3f(.029, .017, .011),
        vec3f(.017, .024, .034),
        .5 + .5 * n.y,
      ) * albedo;

    // Fresnel-weighted waxy cuticle reflecting the sky and broad window.
    var wax = vec3f(0);
    if (leaf) {
      let reflectance = .028 + .59 * rim;
      let reflection = reflect(d, n);
      wax = reflectance * windowReflection(pos, reflection) * .23;
      wax +=
        sun * reflectance * vec3f(1., .92, .74) * pow(nh, 55.) * light * 2.;
    }
    let litSurface = sun * light * (scatter + select(sheen, 0., leaf));
    // The diffuse counter was incremented before sampling the lights.
    // Include the first visible petal or leaf, never an indirect bounce.
    if (direct && bounce == 1 && frame.w > 0.) {
      recordSun(pos, weight * litSurface);
    }
    result += weight * (ambient * daylight() + wax + litSurface);

    // Cosine-weighted diffuse continuation, including pink interreflection.
    let r = disk();

    let tangent =
      normalize(
        cross(n, select(vec3f(0, 1, 0), vec3f(1, 0, 0), abs(n.y) > .95)),
      );
    d =
      tangent * r.x
        + cross(n, tangent) * r.y
        + n * sqrt(max(0., 1. - dot(r, r)));
    weight *= min(albedo, vec3f(.91)) * .82;
    o = pos + ng * .00013;
  }

  return result;
}

@compute @workgroup_size(8, 8)
fn trace(@builtin(global_invocation_id) id: vec3u) {
  if (any(id.xy >= vec2u(cam.xy))) {
    return;
  }

  let index = id.y * u32(cam.x) + id.x;
  lightPhase = fract(cam.w * .381966 + hash(vec2f(id.xy)));
  seed = index * 1999993u + u32(cam.w) * 3644798167u;
  let p =
    (vec2f(id.xy) + vec2f(random(), random()) - .5 * cam.xy)
      * vec2f(1, -1)
      / cam.z;

  // Displace the origin and tilt the direction by matching amounts. Samples of
  // the same pixel meet near local Z = 0.22. The smaller aperture in macro view
  // keeps more of the flower centre in focus.
  let aperture = select(.0072, .0016, cam.z > min(cam.x, cam.y)) * disk();
  // Sliding the orthographic origin forward keeps the far side of the
  // tabletop inside the 10-unit ray limit without changing magnification.
  let distance = 6.4 - frame.z;
  let o =
    vec3f(p - vec2f(0., .53 * frame.z) + aperture * (distance - .22), distance);
  let pivot = vec3f(frame.xy, .0);
  let sample =
    radiance(pivot + rotate(o), rotate(normalize(vec3f(-aperture, -1.))));
  if (frame.w > 0. && any(paneReflection > vec3f(.001))) {
    recordGlassLight();
  }

  // Every pixel gets cam.w + 1 samples. Use the spare alpha channels
  // to average pane coordinates with direct radiance as the weight.
  let coord = paneUV * luminance(projectedSun);
  accumulation[index] += vec4f(sample, coord.x);
  if (frame.w > 0. && any(projectedSun > vec3f(0.))) {
    let address = index + u32(cam.x * cam.y);
    accumulation[address] += vec4f(projectedSun, coord.y);
  }
}

// Gather only bright linear radiance for a faint lens glow. Rotate the
// spiral per pixel to avoid rings around the glass and keep its radius
// proportional to the viewport. The primary image stays sharp.
fn glow(pixel: vec2f) -> vec3f {
  let phase = hash(pixel) * 6.283185;
  var axis = vec2f(cos(phase), sin(phase));
  var halo = vec3f(0.);
  for (var i = 0; i < 16; i++) {
    let radius = (f32(i) + .5) * .00165 * min(cam.x, cam.y);
    let at = vec2u(clamp(pixel + radius * axis, vec2f(0.), cam.xy - 1.));
    let tap = image[at.y * u32(cam.x) + at.x];
    let color = min(tap.rgb / (cam.w + 1.), vec3f(3.));
    halo += color * smoothstep(.52, 1.5, dot(color, vec3f(.213, .715, .072)));
    axis = -.737369 * axis + .67549 * vec2f(-axis.y, axis.x);
  }
  return halo / 16.;
}

@fragment
fn display(@builtin(position) pixel: vec4f) -> @location(0) vec4f {
  let index = u32(pixel.y) * u32(cam.x) + u32(pixel.x);
  let sum = image[index];
  let samples = cam.w + 1.;
  var value = max(sum.rgb / samples, vec3f(0));
  if (rainClock.y > 0.) {
    let light = image[index + u32(cam.x * cam.y)];
    let energy = luminance(light.rgb);
    if (energy > .001) {
      let pane = vec2f(sum.a, light.a) / energy;
      value +=
        min(value, light.rgb / samples) * rainContrast(pane, rainClock.x);
    }
  }
  let corner = pixel.xy / cam.xy - .5;
  // Ramp in diffusion as noise settles. Keep preview drags inexpensive.
  if (samples > 32.) {
    value += .085 * smoothstep(32., 96., samples) * glow(pixel.xy);
  }
  value *= 1. - .73 * dot(corner, corner);
  value *=
    mix(.78, 1.05, smoothstep(.01, .39, dot(value, vec3f(.213, .715, .072))));

  // Average radiance in linear space before compressing highlights. The
  // exponential shoulder leaves darker values unchanged and rolls bright window
  // reflections toward white before display gamma.
  let excess = max(value - .47, vec3f(0));
  value = min(value, vec3f(.47)) + .53 * (1. - exp(-excess / .53));

  let rgb = pow(value, vec3f(1. / 2.2));

  return vec4f(rgb, 1.);
}
