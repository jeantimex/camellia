(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=[[[110,194],[75,139],[82,111],[112,85],[148,63],[216,54],[244,159]],[[121,321],[60,298],[25,279],[17,237],[19,211],[23,170],[36,140],[65,119],[106,114],[183,151]],[[200,374],[169,390],[126,402],[101,416],[72,409],[44,385],[25,352],[8,311],[14,268],[50,215]],[[454,292],[410,396],[373,444],[315,460],[279,475],[274,471],[265,477],[222,478],[193,466],[171,432],[143,350]],[[449,273],[442,332],[444,354],[428,396],[403,421],[377,441],[335,443],[285,418],[230,379]],[[345,94],[401,113],[439,140],[474,185],[484,226],[485,261],[476,285],[449,320],[420,331],[373,345]],[[182,111],[248,35],[287,27],[304,24],[340,37],[383,56],[406,75],[421,109],[419,164]],[[144,161],[123,124],[121,74],[135,37],[165,16],[199,11],[210,18],[221,7],[253,11],[278,22],[298,67],[315,150]],[[178,216],[195,179],[256,108],[281,87],[302,80],[321,74],[355,72],[381,79],[408,84],[433,108],[444,138],[438,151],[423,165],[423,180],[417,194],[398,207],[377,212],[356,223],[342,230],[314,231],[288,239]],[[295,183],[370,182],[406,201],[427,214],[448,243],[455,268],[449,302],[438,319],[424,324],[417,338],[392,365],[358,378],[325,376],[306,369],[275,343],[249,335],[226,306]],[[281,278],[272,331],[260,366],[246,389],[213,416],[185,421],[165,416],[139,407],[119,395],[99,374],[92,363],[83,348],[87,312],[103,280],[131,251],[171,232]],[[221,245],[195,246],[178,257],[155,265],[129,264],[98,255],[83,235],[82,209],[92,183],[111,168],[121,154],[150,147],[167,150],[183,170],[191,207],[213,225]],[[258,264],[270,272],[285,275],[299,289],[300,309],[292,330],[270,340],[248,347],[220,339],[201,326],[195,304],[201,274],[215,270],[233,278],[245,268]]],t=[.17,.25,.16,.14,.22,.27,.19,.32,.46,.38,.365,.47,.51],n=[[249,246],[246,248],[246,247],[250,245],[250,245],[250,245],[251,244],[248,244],[252,243],[254,246],[248,247],[239,244],[249,259]];function r(e,t){let n=Math.min(.999999,Math.max(0,t))*(e.length-1),r=Math.floor(n),i=n-r;return[0,1].map(t=>{let n=e[Math.max(0,r-1)][t],a=e[r][t],o=e[r+1][t],s=e[Math.min(e.length-1,r+2)][t];return a+.5*i*(o-n+i*(2*n-5*a+4*o-s+i*(3*(a-o)+s-n)))})}function i(i,a,o){let[s,c]=r(e[i],(a+1)/2),[l,u]=n[i],d=.008+.992*o,f=l+(s-l)*d,p=u+(c-u)*d,m=Math.hypot(f-249,p-248)/253,h=.009*Math.sin(7*a+3*d+i)+.003*Math.sin(19*a+i)+.001*Math.sin(37*a-d*2+i),g=i<8,_=m/(g?.96:i===12?.36:.79),v=.72*_+.28*d,y=Math.min(1,m/.26),b=y*y*(3-2*y),x=-.13+.32*(1-Math.exp(-5*m)),S=Math.min(1,Math.max(0,(_-.51)/.42)),C=S*S*(3-2*S),w=d*(.022*Math.sin(4.5*a+2.4*i+d)+.018*Math.cos(2*a-i)+h+.032*a*Math.sin(i*7.1)-.058*a**4),T=Math.min(1,m/.99)**1.27,E=-.285+.13*T+.49*T**2*(3-2*T),D=(t[i]-.22)*(1-Math.exp(-3*m))*.84,O=E+.068*Math.sin(Math.PI*T)**2+b*D*(.21+.79*C)+C*(w-.071*d**5),k=-.112+(.084+t[i])*(v*(1.57-.57*v))+w-.063*d**5,A=g?O:x+b*(k-x);return[(f-250)/253,(228.5-p)/253,A]}window.addEventListener(`keydown`,e=>{e.altKey||e.ctrlKey||e.metaKey||e.repeat||(e.key.toLowerCase()===`z`?h(!document.body.classList.contains(`macro`)):e.key===`Escape`&&h(!1))});var a=[`Pink`,`Yellow`,`White`,`Red`],o=document.querySelectorAll(`[data-hue]`),s=document.querySelector(`#age`),c=a.indexOf(`White`),l=document.querySelector(`#crystal`),u=document.querySelector(`#daylight`),d=u.getAttribute(`aria-pressed`)===`true`,f=!1,p=a.map(()=>!1);u.onclick=()=>{d=!d,u.setAttribute(`aria-pressed`,String(d)),window.dispatchEvent(new Event(`appearance`))};function m(){let e=a[c];s.setAttribute(`aria-pressed`,String(p[c])),o.forEach(t=>{let n=t.dataset.hue===e;t.setAttribute(`aria-pressed`,String(n))}),document.querySelector(`canvas`).setAttribute(`aria-label`,e+` camellias in window light in a water-filled glass bottle`)}o.forEach(e=>{let t=a.indexOf(e.dataset.hue);if(t<0)throw Error(`Unknown petal color: ${e.dataset.hue}`);e.addEventListener(`click`,()=>{c=t,m(),window.dispatchEvent(new Event(`appearance`))})}),l.onclick=()=>{f=!f,l.setAttribute(`aria-pressed`,String(f)),window.dispatchEvent(new Event(`appearance`))},s.onclick=()=>{p[c]=!p[c],m(),window.dispatchEvent(new Event(`appearance`))},m(),document.querySelector(`#exit-macro`).onclick=()=>h(!1);function h(e){document.body.classList.toggle(`macro`,e),window.dispatchEvent(new Event(`magnification`))}var g=document.querySelector(`#guide`),_=document.querySelector(`#count`),v=document.querySelector(`#layers`),y=g.querySelector(`output`);function b(){let e=_.valueAsNumber;y.value=e+` / `+_.max,v.replaceChildren();for(let t=0;t<e;t++){let e=[];function n(n,r){let[a,o,s]=i(t,n,r);e.push((160+132*a).toFixed(2)+`,`+(119-132*(.55*o+.835*s)).toFixed(2))}for(let e=0;e<20;e++)n(-1,e/20);for(let e=0;e<=80;e++)n(e/40-1,1);for(let e=19;e>=0;e--)n(1,e/20);let r=document.createElementNS(`http://www.w3.org/2000/svg`,`polygon`);r.setAttribute(`points`,e.join(` `)),r.setAttribute(`fill`,t<8?`#f6d4cd`:`#ffefeb`),r.setAttribute(`fill-opacity`,`.76`),r.setAttribute(`stroke`,`#985953`),r.setAttribute(`stroke-width`,`.9`),v.append(r)}}_.oninput=b,document.querySelector(`#info`).onclick=()=>{b(),g.showModal(),g.scrollTop=0},document.querySelector(`#inspect`).onclick=()=>{g.close(),h(!0)},g.addEventListener(`keydown`,e=>e.stopPropagation()),g.addEventListener(`click`,e=>{if(e.target!==g)return;let t=g.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&g.close()});var x=`/camellia/assets/fit-DsY_Oaxx.json`,S=`// Camera data is measured in physical pixels. XY is the render extent, Z is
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
`,C=`// Window projection adapted from jeantimex/raindrop's WGSL drop layers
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
`;function w(e,t,n){let r=76.224,i=95.5,a=new Uint32Array(36864),o=new Float32Array(a.length).fill(-1/0),s=t=>e[t*9]*r+i,c=t=>i-e[t*9+1]*r;for(let n=0;n<t.length;n+=3){let r=t[n],i=t[n+1],l=t[n+2],u=s(r),d=c(r),f=s(i),p=c(i),m=s(l),h=c(l),g=(f-u)*(h-d)-(m-u)*(p-d);if(Math.abs(g)<1e-9)continue;let _=Math.min(191,Math.max(u,f,m)),v=Math.min(191,Math.max(d,p,h));for(let t=Math.max(0,Math.ceil(Math.min(d,p,h)));t<=v;t++)for(let n=Math.max(0,Math.ceil(Math.min(u,f,m)));n<=_;n++){let s=((n-u)*(h-d)-(t-d)*(m-u))/g,c=((f-u)*(t-d)-(p-d)*(n-u))/g;if(s<0||c<0||s+c>1)continue;let _=e[r*9+2]*(1-s-c)+e[i*9+2]*s+e[l*9+2]*c,v=t*192+n;_>o[v]&&(o[v]=_,a[v]=r+1)}}let l=new Float32Array(e.length/9*4),u=t=>a[t]?e[(a[t]-1)*9+8]:-1,d=new Uint8Array(a.length);for(let e=1;e<=7;e++){let t=d.slice();for(let n=0;n<a.length;n++){let r=u(n);if(r<0||r>=1.5||d[n]!==e-1)continue;let i=!0;for(let t of[-1,1,-192,192])if(u(n+t)!==r||d[n+t]<e-1){i=!1;break}i&&(t[n]=e)}d=t}let f=e=>{let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};for(let t=0;t<e.length/9;t++){let r=e[t*9+8];if(r>=1.5)continue;let i=s(t),a=c(t),o=Math.round(i),p=Math.round(a),m=p*192+o,h=(u(m)===r?d[m]:0)>=3?2:8,g=0,_=1/0,v=0;for(let e=-h;e<=h;e++)for(let s=-h;s<=h;s++){let c=(p+e)*192+o+s;if(u(c)!==r)continue;let m=(o+s-i)**2+(p+e-a)**2,h=(.002+.998*f(d[c]/3))/(.6+m)**2;d[c]>=2&&(_=Math.min(_,m));let y=Math.max(0,1-Math.abs(o+s-i))*Math.max(0,1-Math.abs(p+e-a));v+=y*f((d[c]-.65)/3.35),g+=h;for(let e=0;e<3;e++)l[t*4+e]+=n[c*4+e]*h}if(g>0){let e=f((10-Math.sqrt(_))/8);for(let n=0;n<3;n++)l[t*4+n]*=e/g;l[t*4+3]=v}}return l}var{sin:T,cos:E,PI:D,hypot:O,abs:k}=Math,A=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],j=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],M=(e,t)=>j(e,A(t,-1)),N=e=>A(e,1/(O(...e)||1)),P=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],F=(e,t,n)=>j(A(e,1-n),A(t,n));function I(e,t,n,r,i,a,o,s,c,l,u){let d=c*(.33+.67*T(D*i))*(1+.26*a*T(5*i+u)),f=a*d,p=k(d)<1e-4?a:T(f)/d,m=k(d)<1e-4?0:(1-E(f))/d,h=Math.max(0,(i-.64)/.36),g=l*h*h;return j(j(e,j(A(r,g),A(t,-.37*k(g)*h))),j(A(n,o*p),A(r,s+o*m)))}function L(e){function t(t,n){let r=t.length-1;for(let i=0;i<r;i++){let[r,a]=t[i],[o,s]=t[i+1];e(160,1,n,(e,t)=>{let n=e*D,i=r+(o-r)*t;return[-1.88+i*T(n),a+(s-a)*t,-.34+i*E(n)]})}}function n(e,t){let n=[];for(let t=0;t<=32;t++){let r=t/32;n.push([.765-e-.494*r*r*(3-2*r),-3.27+.69*r-.029*e/.026*T(r*D)])}return t?n.reverse():n}t([[.001,-4.526],[.52,-4.54],[.63,-4.55],[.69,-4.55],[.724,-4.537],[.75,-4.51],[.761,-4.48],[.765,-4.42],...n(0,!1),[.271,-2.305],[.282,-2.28],[.294,-2.268],[.294,-2.193],[.29,-2.182],[.278,-2.175],[.244,-2.175],[.235,-2.184],[.235,-2.26],[.244,-2.3],...n(.027,!0),[.738,-3.53]],11),t([[.738,-3.53],[.738,-4.354],[.731,-4.392],[.712,-4.421],[.686,-4.435],[.53,-4.439],[.001,-4.434]],12),t([[.738,-3.53],[.735,-3.545],[.728,-3.557],[.709,-3.563],[.68,-3.564],[.001,-3.564]],13)}var{PI:R,sin:z,cos:B,abs:V}=Math,H={nx:94,ny:44};function U(e,t,n,r,a){let o=709,s=()=>(o=o*16807%0x7fffffff)/0x7fffffff;function c(e){let t=N(P(e,V(e[1])>.95?[1,0,0]:[0,1,0])),n=P(e,t);return e=>j(A(t,B(e)),A(n,z(e)))}function l(t,n,r,i=[0,0,0],a=8.5){let o=c(N(M(n,t)));e(r<.01?6:14,r<.01?6:20,a,(e,a)=>j(j(F(t,n,a),A(i,z(R*a))),A(o(R*e),r*(1.05-.18*a+.09*B(6.28*a)+.042*z(21*e+a*5)+.032*z(13*e-17*a)))))}function u(t,n){let r=t.length-1,i=e=>{let n=Math.max(0,Math.min(r-1,Math.floor(e*r))),i=e*r-n,a=t[Math.max(0,n-1)],o=t[n],s=t[n+1],c=t[Math.min(r,n+2)];return j(F(o,s,i*i*(3-2*i)),j(A(M(s,a),.38*i*(1-i)**2),A(M(c,o),-.38*i*i*(1-i))))};return e(32,r*32,r>6?8:8.5,(e,t)=>{let a=N(M(i(t+1e-4),i(t-1e-4))),o=N(P(a,[0,0,1])),s=P(a,o),c=R*e,l=.19*Math.exp(-24*z(R*r*t)**2),u=n*(.98-.36*t+l+.045*z(7*c+23*t)+.039*B(11*c-t*r*11)+.032*z(52*r*t+c*3));return j(i(t),j(A(o,u*B(c)),A(s,u*z(c))))}),t}function d(t,n,r,i,a,o,c,u){let d=N(M(n,t)),f=N(P([0,0,1],d)),p=P(d,f),m=F(t,n,.112);l(t,m,.014,[0,.016,0],9.6);let h=s()*6;e(42,136,2+s(),(e,t)=>{let s=Math.max(0,z(R*t)),l=i+.48*o*(t-.44)+.059*z(6*t+h),g=j(A(f,B(l)),A(p,z(l))),_=P(d,g),v=j(F(m,n,t),A(j([0,a,0],A(p,.13*z(h))),s)),y=.76+.076*z(h),b=Math.min(1,Math.max(0,(t-y)/(1-y))),x=r*(1.055+.1*B(h))*s**(.52+.057*z(h))*(1.02+.11*z(h+.8)*(2*t-1))*(1-.58*b*b*(3-2*b)),S=(t*31+.23*z(13*t+h)+.31*e+1)%1,C=1+.021*z(16*t+h)*e+.035*z(h+5*t)*e-.033*S*V(e)**9,w=V(e),T=2*R*(7.6*t-1.18*w+.51*w*w+.2*e+.08*z(15*t+h)),E=(.185+.102*z(h))*w-.239*e*e+.054*z(13*t+h+e)*e*e+.031*z(22*t+e*4)*w**3-.024*B(T)*w*(1-w)+.032*Math.exp(-28*w);return I(v,d,g,_,t,e,x*C,x*E,c,u,h)})}let f=new Map,p=t.length,m=n.length;function h(r,i,a,o,s=!1){let u=N(i),d=c(u),h=d(R+o),g=P(u,h),_=e=>j(j(A(h,t[e]),A(g,t[e+1])),A(u,t[e+2]));if(!s){let e=t.length/9;f.set(e,p/9);for(let e=0;e<p;e+=9)t.push(...j(r,A(_(e),a)),..._(e+3),t[e+6],t[e+7],t[e+8]<1.5?t[e+8]+(o>0?.117:.239):t[e+8]);for(let t=0;t<m;t++)n.push(e+n[t])}let v=j(r,A(u,-.39*a));l(v,j(r,A(u,-.27*a)),.063*a,[0,0,0],9.6);for(let t=0;t<8;t++)e(22,14,1.88,(e,n)=>{let r=n*(1-.45*e*e);return j(v,A(j(A(d(t*2.4+e*.83),.032+(.31-t*.022)*r),A(u,.14*r*r-.009*t)),a))});return v}function g(t,n,r){let i=N(n),a=c(i);e(28,18,1.63,(e,n)=>j(t,A(j(A(i,n),A(a(R*e),.373*Math.max(0,z(R*n))**.69)),r)));for(let n=0;n<10;n++){let o=n>=5;e(28,22,o?1.89:1.62,(e,s)=>{let c=(o?.59-.16*e*e:1.008-.16*e*e-.014*n)*s,l=2.4*n+e*1.03+c*(o?.1:.98),u=.38*Math.max(0,z(R*c))**.69+s*(.018+.009*e+(o?.05:.004*n));return j(t,A(j(A(i,c),A(a(l),u)),r))})}}let _=h([-1.36,1.04,-.51],[-.58,.68,.62],.87,.96),v=h([1.66,-.18,-.24],[.68,.43,.59],.71,-1.2),y=h([0,0,0],[0,0,1],1,0,!0),b=u([[.96,-4.35,-.3],[.72,-3.52,-.32],[.63,-2.84,-.35],[.56,-2.24,-.36],[.42,-1.87,-.35],[.13,-1.47,-.39],[-.09,-.97,-.44],[-.56,-.45,-.5],[-.95,.06,-.61],_],.069),x=u([b[5],[.81,-1.19,-.53],[1.05,-1.03,-.59],[1.28,-.77,-.69],v],.045);u([b[7],[-.23,-.22,-.45],y],.041);let S=u([b[6],[-.62,-1.01,-.29],[-1.1,-.86,-.18]],.028),C=j(S[2],[.006,.126,.079]),w=j(x[2],[.08,.072,.122]);l(S[2],C,.021,[0,0,0],9.4),l(x[2],w,.018,[0,0,0],9.4),g(C,[-.75,.61,.46],.6),g(w,[.83,.06,.42],.4);let T=j(b[8],[-.07,.096,.087]);l(b[8],T,.014,[0,0,0],9.6),g(T,[-.89,.28,.49],.32),d(_,[-2.66,.12,-1.29],.265,.42,.22,-1.38,.17,.035),d(b[8],[-2.12,-.51,-1.34],.278,-.6,.02,1.15,.46,-.05),d(b[8],[-.42,1.47,-.8],.32,.54,.11,1.16,.19,.065),d(b[7],[.88,1.29,-.93],.33,-.78,.34,-1.72,-.12,-.018),d(S[2],[-2.42,-1.44,-.48],.27,.92,.15,1.29,.75,.153),d(S[1],[-1.65,-1.94,.08],.33,-.41,.13,-1.3,.085,-.052),d(b[5],[-.58,-2.62,-.02],.31,.72,.19,1.37,.32,-.08),d(x[1],[2.22,-1.99,-.19],.3,-.81,.16,-1.37,-.04,-.067),d(x[2],[2.65,-1.21,-1.08],.34,.73,.07,1.18,.17,.043),d(x[3],[.76,.89,-1.15],.31,-1.02,.19,-1.2,.56,.135),d(v,[2.33,1.03,-1.02],.38,.88,.2,1.35,.12,-.026),d(x[1],[.916,-2.43,-.89],.252,-.63,.05,1.31,.14,.032);let E=[];function D(n,r,o,s,c,l,u,d){let[f,p]=i(n,0,0),[m,h]=i(n,0,1),g=Math.atan2(h-p,m-f),_=Math.hypot(m-f,h-p),{nx:v,ny:y}=H;function b(e,t){let[a,m]=i(n,e,t),h=(a-f)*B(g)+(m-p)*z(g),v=(m-p)*B(g)-(a-f)*z(g),y=.5*_,b=.38+.02*z(n),x=.008+.992*t,S=2.1,C=(R-S)*x,w=y*(1-B(C)+x*(B(S*e)-B(S))),T=-b*(e*z(C)+x*(z(S*e)-e*z(S))),E=Math.min(1,(1-V(e))/.48),D=.78*t*E*E*(3-2*E),O=w+D*(h-w),k=Math.max(0,1-O/(.66*_)),A=(T+D*(v-T))*(1-(.45+.08*B(n))*k**2),j=O-.47*_,M=A/.41,N=O/_,P=Math.max(0,(N-.59)/.41),F=Math.max(0,Math.sign(u)*M-.08),I=.48+.17*z(n),L=V(u)*F**2*Math.exp(-12*(N-I)**2),H=.58*u*M*(N-.43),U=z(5*M+3*N+n),W=.018*z(7*M+n+3*N)+.009*z(14*M-2*N)+.004*B(29*e),G=l*(M*M+.9*(N-.43)**2)+L+H+d*P**2*(.7+.3*U)+.032*U*z(R*N)+W*t*t+.023*z(n+4*N)*M+.042*Math.max(0,1-3*N)**2,K=A*1.12-.34*V(L)*Math.sign(M),q=j-.4*V(d)*P**3;return[r+c*(q*B(s)-K*z(s)),c*G,o+c*(q*z(s)+K*B(s))]}let x=1/0;for(let e=0;e<=v;e++)for(let t=0;t<=y;t++)x=Math.min(x,b(2*e/v-1,t/y)[1]);E.push({start:t.length/9,source:a[n],length:(v+1)*(y+1)}),e(v,y,1.31+n*.013,(e,t)=>{let n=b(e,t),r=n[1]-x;return n[1]=-4.5498+r*r/(r+.029),n})}D(7,-1.87,.03,-2.68,1.13,.044,-.16,.098),D(10,-1.06,1.05,-1.94,1.21,.062,.22,.031),D(9,-.05,2.14,2.52,1.16,-.069,.09,-.036),D(1,2.12,-.02,-2.17,.985,.055,-.13,.086),f.set(0,p/9);let O=new Float32Array(t.length/9*4);for(let[e,n]of f)for(let i=0;i<n;i++)O[4*(e+i)]=t[9*i],O[4*(e+i)+1]=t[9*i+1],O[4*(e+i)+2]=r[i*4+3],O[4*(e+i)+3]=r[i*4+1]+.5*r[i*4+2];for(let{start:e,source:t,length:n}of E)O.copyWithin(e*4,t*4,(t+n)*4);return O}var{sin:W,cos:G,abs:K,pow:q}=Math;function ee(e){let t=253,n=()=>(t=t*16807%0x7fffffff)/0x7fffffff,r=[],a=[],o=1.21,s=-.2;function c(t,n,i,c,l=!1){let u=(t,n)=>{let r=c(t,n);if((i<1.5||i>=3&&i<8)&&(r[2]=s+o*(r[2]-s)),l){let t=(Math.atan2(-r[1],r[0])/(2*Math.PI)+1)*e.radius.length,n=Math.floor(t),i=1+(e.radius[n%e.radius.length]*(1-t+n)+e.radius[(n+1)%e.radius.length]*(t-n)-1)*Math.min(1,Math.max(0,(Math.hypot(r[0],r[1])-.66)*6));r[0]*=i,r[1]*=i}return r},d=r.length/9;for(let e=0;e<=n;e++)for(let o=0;o<=t;o++){let s=2*o/t-1,c=e/n,l=u(s,c),f=u(s+2e-4,c),p=u(s,c+2e-4);for(let e=0;e<3;e++)f[e]-=l[e],p[e]-=l[e];let m=f[1]*p[2]-f[2]*p[1],h=f[2]*p[0]-f[0]*p[2],g=f[0]*p[1]-f[1]*p[0],_=Math.hypot(m,h,g)||1;r.push(...l,m/_,h/_,g/_,s,c,i);let v=d+e*(t+1)+o;o*e&&a.push(v-t-2,v-1,v,v-t-2,v,v-t-1)}}let l=[];for(let e=0;e<13;e++){l.push(r.length/9);let t=n();c(H.nx,H.ny,t,(t,n)=>{let r=i(e,t,n),a=n**9,o=Math.exp(-(((t-.51*W(e*9.13))/.043)**2)),s=a*(.0024*W(46*t+e)+.0017*W(87*t-e)-.009*o);return r[0]*=1+s,r[1]*=1+s,r[2]+=a*(.003*W(39*t+2*e)+.006*o),r},e!==10)}c(120,32,.58,(e,t)=>{let n=e*Math.PI,r=W(5*n+.36*t),i=.036+.082*t+.07*t**3+.008*r*t;return[i*G(n),-.077+i*W(n),-.286+.35*t+.024*r*t*t]});for(let[e,[t,r,i,a,o,s,l]]of[[128,87,103,113,369,149,96],[143,100,104,136,372,154,98],[177,67,47,153,301,159,53],[185,94,13,166,288,159,96],[167,106,43,278,327,232,112],[217,121,43,286,229,216,119],[168,176,32,107,357,119,161],[190,156,25,115,385,113,133],[213,178,128,239,366,220,177],[133,196,57,49,340,116,220],[144,228,86,52,349,144,193],[143,288,133,95,387,67,226],[185,271,51,136,397,125,175],[196,253,26,144,358,76,184],[336,184,57,315,295,289,267],[367,198,78,394,396,358,250],[378,198,102,398,396,377,189],[356,242,100,350,278,398,233],[320,249,18,392,281,377,267],[331,348,151,320,504,390,300],[357,362,169,342,515,437,350],[306,366,95,254,453,303,385],[324,361,67,245,484,353,363],[340,366,107,265,445,349,399],[356,387,32,350,516,382,399],[339,418,5,321,542,346,414],[79,414,70,94,452,55,486],[91,440,64,90,529,115,466],[113,439,36,130,525,61,461],[84,465,149,81,516,109,477],[157,446,45,133,528,90,503],[146,500,63,102,519,122,504]].entries()){let u=e<14?0:e<19?1:e<26?2:3,f=[172,238,261,176][u]+(n()-.5)*31,p=[411,420,471,464][u]+(n()-.5)*22,m=.337+.06*n()+e%12*.002,h=.0046+.0023*n(),g=(e,t,n,r,i)=>(1-i)**3*e+3*i*(1-i)**2*t+3*i*i*(1-i)*n+i**3*r;function _(e){return[(g(f,a,s,t,e)-220)/1012,(354-g(p,o,l,r,e))/1012,.01+m*(1-Math.max(0,1-e)**1.6)]}c(14,36,3+n(),(e,t)=>{let[n,r,i]=_(t),a=_(Math.min(1,t+.001)),o=_(Math.max(0,t-.001)),s=a[0]-o[0],c=a[1]-o[1],l=a[2]-o[2],u=Math.hypot(s,c)||1,d=Math.hypot(u,l),f=h*((.7+.3*Math.min(1,(1-t)*9))*(1+1.15*(1-t)**3+.06*W(e*16+t*5))),p=f*W(e*Math.PI),m=f*G(e*Math.PI);return[n-m*c/u-p*s*l/(u*d),r+m*s/u-p*c*l/(u*d),i+p*u/d]});let[v,y,b]=_(1),x=-i*Math.PI/180,S=.0158+.004*n(),C=n()*6.28;d(4.15,[v,y,b+.004],.008,.008,.008,12);for(let e of[-1,1])c(20,18,4+n(),(t,n)=>{let r=S*G(Math.PI*n),i=Math.max(0,W(Math.PI*n))**.82*(.0063+.001*W(n*14+C)+7e-4*W(t*14+n*20)),a=e*(.004+.001*n)+i*G(Math.PI*t)+.003*W(n*3.14+C);return[v+r*G(x)-a*W(x),y+r*W(x)+a*G(x),b+.006+i*W(Math.PI*t)+.16*r]})}let u=(e,t,n)=>[(e-220)/1012,(354-t)/1012,n];c(144,36,6.1,(e,t)=>{let n=e*Math.PI,r=.005*W(13*n+t*2)+.003*W(23*n),i=.014+.064*t+r*t;return[i*G(n),-.078+i*W(n)*.85,.011+.055*t+.016*W(5*n)*t+r-.038*t**7]});function d(e,t,n,r,i,a=14){c(a,Math.ceil(a*.7),e,(e,a)=>{let o=Math.PI*e,s=Math.PI*a;return[t[0]+n*W(s)*G(o),t[1]+r*W(s)*W(o),t[2]+i*G(s)]})}d(6.4,u(215,424,.036),.034,.029,.036);for(let[e,t,n,r,i,a]of[[178,422,176,109,39,.226],[190,412,214,166,30,.205],[260,444,336,316,34,.177],[305,479,353,356,30,.211],[192,459,151,499,18,.136],[238,423,297,300,29,.179]])c(36,38,3.65,(o,s)=>{let c=W(o*1.56),l=s*(.54+.46*G(o*1.56)),d=i*(.16+.89*W(l*2.4));return u(e+(n-e)*l+d*c,t+(r-t)*l+6*W(o*3)*s,.014+a*l-.021*c*c+.004*W(7*o+l))});c(42,52,7.2,(e,t)=>{let n=Math.PI*e,r=(.021-.012*t+.002*W(3*n+t*3))*(1+.032*W(13*n));return u(211+99*t+1012*r*G(n)-8*W(6*t),424-113*t-8*W(Math.PI*t)+1012*r*W(n),.082+.289*t)});for(let e=0;e<3;e++){let t=e*2.094;d(5.3,u(310+5*G(t),311+6*W(t),.371),.0045,.005,.005)}c(88,12,7.7,(e,t)=>{let n=e*Math.PI,r=.022+.007*t+.004*W(5*n);return[.001+r*G(n),-.061+r*W(n)*.84,.098+.022*t+.013*W(2*n+.4)]});for(let[e,t,n,r,i,a,o,s,l]of[[206,411,197,380,149,358,.15,8,4.1],[219,432,180,372,190,403,.19,4,7.8],[225,420,276,401,258,378,.115,6,7.8],[285,335,213,370,230,236,.24,5,3.8],[221,376,246,303,308,297,.23,3,3.7],[161,402,165,310,144,274,.17,7,3.6],[258,451,285,468,319,433,.174,5,3.6]])d(l,u(i,a,o+.016),s/1012,s/1012,s/1012),d(l,u(e,t,o-.09),s/1012,s/1012,s/1012),c(14,36,l,(c,l)=>{let d=c*Math.PI,f=s*(1+.32*W(l*4)),p=e*(1-l)**2+2*n*l*(1-l)+i*l*l,m=t*(1-l)**2+2*r*l*(1-l)+a*l*l;return u(p+G(d)*f,m+W(d)*f,o-.09*(1-l)**2+.016*l)});let f=[];for(let e=0;e<a.length;e+=3){let t=a[e]*9,n=a[e+1]*9,i=a[e+2]*9;Math.abs(r[t])<.16&&Math.abs(r[t+1])<.19&&f.push([t,n,i])}function p([e,t,n]){let i=1/0,a=n;for(let[c,l,u]of f){let d=e-r[c],f=t-r[c+1],p=r[l]-r[c],m=r[l+1]-r[c+1],h=r[u]-r[c],g=r[u+1]-r[c+1],_=p*g-m*h;if(Math.abs(_)<1e-12)continue;let v=(d*g-f*h)/_,y=(f*p-d*m)/_;if(v<0||y<0||v+y>1)continue;let b=r[c+2]*(1-v-y)+r[l+2]*v+r[u+2]*y,x=s+(b-s)/o;Math.abs(x-n)<i&&(i=Math.abs(x-n),a=x)}return[e,t,a]}for(let[e,t,r]of[[252,441,.117],[238,447,.106],[282,404,.156],[187,414,.12],[329,420,.395],[143,498,.413]])for(let i=0;i<23;i++){let i=n()*6.28,a=n()**1.7*14,o=65e-5+.0013*n();d(4.8,p(u(e+a*G(i),t+a*W(i),r+n()*.004)),o,o*.84,o,6)}let m=U(c,r,a,w(new Float32Array(r),new Uint32Array(a),e.pigment),l);return L((e,t,n,r)=>c(e,t,n,(e,t)=>{let n=r(e,t);return n[0]+=2.48,n})),{localCoords:m,vertices:new Float32Array(r),indices:new Uint32Array(a)}}function J(e,t){let n=t.length/3,r=2e-6,i=new Float32Array(n*6),a=new Uint32Array(n);for(let r=0;r<n;r++){a[r]=r;for(let n=0;n<3;n++){let a=e[9*t[r*3]+n],o=e[9*t[r*3+1]+n],s=e[9*t[r*3+2]+n];i[6*r+n]=Math.min(a,o,s),i[6*r+n+3]=Math.max(a,o,s)}}let o=new Float32Array(16*n),s=new Uint32Array(o.buffer),c=0;function l(e,t,n){let u=c++*8,d=1/0,f=1/0,p=1/0,m=-1/0,h=-1/0,g=-1/0;for(let n=e;n<t;n++){let e=a[n]*6;d=Math.min(d,i[e]),f=Math.min(f,i[e+1]),p=Math.min(p,i[e+2]),m=Math.max(m,i[e+3]),h=Math.max(h,i[e+4]),g=Math.max(g,i[e+5])}if(o[u]=d-r,o[u+1]=f-r,o[u+2]=p-r,o[u+4]=m+r,o[u+5]=h+r,o[u+6]=g+r,t-e<=3){s[u+3]=e,s[u+7]=t-e;return}let _=m-d,v=h-f,y=g-p,b=_>=v&&_>=y?0:v>=y?1:2,x=b===0?d+m:b===1?f+h:p+g,S=b===2,C=e;for(let n=e;n<t;n++){let e=6*a[n]+b;if(i[e]+i[e+3]<x!==S){let e=a[n];a[n]=a[C],a[C++]=e}}(C===e||C===t||n>34)&&(C=e+t>>>1),l(e,C,n+1),l(C,t,n+1),s[u+3]=c}l(0,n,0);let u=new Float32Array(n*12),d=new Uint32Array(u.buffer);for(let r=0;r<n;r++){let n=a[r]*3;for(let i=0;i<3;i++){let a=t[n+i],o=r*12+i*4;d[o+3]=a;for(let r=0;r<3;r++)u[o+r]=e[a*9+r]-(i?e[t[n]*9+r]:0)}}return{nodes:o.subarray(0,c*8),faces:u}}var te=`modulepreload`,Y=function(e){return`/camellia/`+e},X={},Z={},ne=function(e){return e.pathname.endsWith(`.css`)},Q=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},re=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=Y(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=ne(i);return Q(X,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?Z[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:te,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete Z[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(Z[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})};async function $(e,t){e.addEventListener(`uncapturederror`,e=>{console.error(e.error.message)});let n=document.querySelector(`canvas`),r=n.getContext(`webgpu`),i=navigator.gpu.getPreferredCanvasFormat();r.configure({device:e,format:i});let a=e.createShaderModule({code:(t?.shader??`struct Node {\r
  lo: vec3f,\r
  link: u32,\r
  hi: vec3f,\r
  count: u32,\r
}\r
\r
@group(0) @binding(1) var<storage, read> nodes: array<Node>;\r
@group(0) @binding(2) var<storage, read> faces: array<Face>;\r
\r
// Internal nodes point past their subtree. Leaves use the same link\r
// field for the first triangle. Even shadow rays need the nearest hit:\r
// glass, petals and opaque leaves transmit different amounts of light.\r
fn intersect(o: vec3f, d: vec3f) -> Hit {\r
  var hit = Hit(10., 0u, vec2f(0));\r
\r
  // Reuse the inverse direction across all boxes. A small substitute for a\r
  // parallel component avoids zero times infinity at a box face.\r
  let inv = 1. / select(d, vec3f(1e-9), abs(d) < vec3f(1e-9));\r
  var i = 0u;\r
  let end = nodes[0].link;\r
\r
  while (i < end) {\r
    let node = nodes[i];\r
    let a = (node.lo - o) * inv;\r
    let b = (node.hi - o) * inv;\r
    let l = min(a, b);\r
    let h = max(a, b);\r
\r
    // Intersect the three slab intervals with the usable ray segment.\r
    // A box beyond the closest known surface cannot improve the hit.\r
    let inside =\r
      max(max(l.x, l.y), max(l.z, .00006)) <= min(\r
        min(h.x, h.y),\r
        min(h.z, hit.distance),\r
      );\r
\r
    if (node.count == 0u) {\r
      i = select(node.link, i + 1u, inside);\r
      continue;\r
    }\r
    i++;\r
    if (!inside) {\r
      continue;\r
    }\r
\r
    for (var t = node.link; t < node.link + node.count; t++) {\r
      let tri = faces[t];\r
\r
      // Moller-Trumbore solves for distance and two barycentric weights. Accept\r
      // both determinant signs so a petal can be hit from either side. Only\r
      // nearly parallel rays are discarded here.\r
      let p = cross(d, tri.f);\r
      let det = dot(tri.e, p);\r
      if (abs(det) < 1e-12) {\r
        continue;\r
      }\r
\r
      let delta = o - tri.a;\r
      let u = dot(delta, p) / det;\r
      let q = cross(delta, tri.e);\r
      let v = dot(d, q) / det;\r
\r
      let dist = dot(tri.f, q) / det;\r
      if\r
        (u >= 0.\r
          && v >= 0.\r
          && u + v <= 1.\r
          && dist > .00006\r
          && dist < hit.distance)\r
      {\r
        hit = Hit(dist, t, vec2f(u, v));\r
      }\r
    }\r
  }\r
\r
  return hit;\r
}\r
\r
fn fetchFace(index: u32) -> Face {\r
  return faces[index];\r
}\r
`)+`
`+S+`
`+C}),o=e.createComputePipelineAsync({layout:`auto`,compute:{module:a,entryPoint:`trace`}}),s=e.createComputePipelineAsync({layout:`auto`,compute:{module:a,entryPoint:`traceCaustics`}}),l={buffer:e.createBuffer({size:589824,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST})},u=e.createRenderPipelineAsync({layout:`auto`,vertex:{module:a,entryPoint:`screen`},fragment:{module:a,entryPoint:`display`,targets:[{format:i}]}});async function m(t){let n=await createImageBitmap(await(await fetch(t)).blob()),r=e.createTexture({size:[n.width,n.height],format:`rgba8unorm`,usage:GPUTextureUsage.COPY_DST|GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.RENDER_ATTACHMENT});return e.queue.copyExternalImageToTexture({source:n},{texture:r},[n.width,n.height]),n.close(),r.createView()}let[h,g,_,v,y,b,w]=await Promise.all([o,u,s,t?.prepare(e),m(new URL(`/camellia/assets/veins-fbSyUCAU.webp`,``+import.meta.url)),m(new URL(`/camellia/assets/sprig-D6YJuyEW.webp`,``+import.meta.url)),fetch(x).then(e=>e.json()).then(ee)]);function T(t){let n=e.createBuffer({size:t.byteLength,usage:GPUBufferUsage.STORAGE,mappedAtCreation:!0});return new Uint8Array(n.getMappedRange()).set(new Uint8Array(t.buffer,t.byteOffset,t.byteLength)),n.unmap(),{buffer:n}}let E={buffer:e.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST})},D={buffer:e.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST})},O={buffer:e.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST})},k=-1,A=!1,j={buffer:e.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST})},M=()=>document.body.classList.contains(`macro`),N=-.285,P=0,F=0,I=0,L=N,R,z=e.createSampler({minFilter:`linear`,magFilter:`linear`});function B(t){let n=e.createCommandEncoder();n.clearBuffer(l.buffer);let r=n.beginComputePass();r.setPipeline(_),r.setBindGroup(0,t),r.dispatchWorkgroups(192,192),r.end(),e.queue.submit([n.finish()])}let{geometry:V,uploadPigment:H,lightBind:U}=await async function(){let{vertices:t,indices:n,localCoords:r}=w,i=v?[...await v(t,n),{binding:8,resource:T(n)}]:function(e,t){let{faces:n,nodes:r}=J(e,t);return[{binding:1,resource:T(r)},{binding:2,resource:T(n)}]}(t,n);i.push({binding:3,resource:T(t)});let a=e.createBindGroup({layout:_.getBindGroupLayout(0),entries:[...i,{binding:13,resource:l},{binding:14,resource:O}]});return{geometry:i,uploadPigment:T(r),lightBind:a}}();n.dataset.bvh=t?`wide`:`binary`;let W=0,G=document.querySelector(`#rain`),K=!1,q=0,te={buffer:e.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST})};G.onclick=()=>{K=!K,G.setAttribute(`aria-pressed`,String(K)),Z()};async function Y(){let t=++W,{width:i,height:a}=n.getBoundingClientRect();if(!i||!a)return;n.dataset.samples=`0`;let o=Math.min(R||A?.68:2,Math.max(1,devicePixelRatio),Math.sqrt(32e5/(i*a)),e.limits.maxTextureDimension2D/Math.max(i,a)),s=n.width=Math.max(1,Math.round(i*o)),u=n.height=Math.max(1,Math.round(a*o)),m=M(),_=K&&!R&&!A;e.queue.writeBuffer(te.buffer,0,new Float32Array([0,0]));let v=[c,Number(f),p[c]?.5:0,Number(d)];e.queue.writeBuffer(O.buffer,0,new Float32Array(v)),!A&&k!==v[1]&&(B(U),k=v[1]);let x=m?F:P,S=u*Math.max(.66,Math.min(1,1.08-130/a)),C=m?I:L,w=m?0:Math.min(1,Math.max(0,(N-L)/.53)),T=w*w*(3-2*w),G=Math.max(0,(-Math.sin(L)-.8)/.2),ee=G*G*(3-2*G);e.queue.writeBuffer(D.buffer,0,new Float32Array([m?0:.46,m?0:-1.89,T,Number(_)])),e.queue.writeBuffer(j.buffer,0,new Float32Array([Math.sin(x),Math.cos(x),Math.sin(C),Math.cos(C)]));let J={buffer:e.createBuffer({size:s*u*(_?32:16),usage:GPUBufferUsage.STORAGE})},Y=e.createBindGroup({layout:h.getBindGroupLayout(0),entries:[{binding:0,resource:E},...V,{binding:4,resource:b},{binding:5,resource:z},{binding:6,resource:J},{binding:9,resource:H},{binding:10,resource:y},{binding:11,resource:j},{binding:12,resource:D},{binding:13,resource:l},{binding:14,resource:O}]}),X=e.createBindGroup({layout:g.getBindGroupLayout(0),entries:[{binding:0,resource:E},{binding:7,resource:J},{binding:21,resource:te}]});function Z(e){let t=e.beginRenderPass({colorAttachments:[{view:r.getCurrentTexture().createView(),loadOp:`clear`,storeOp:`store`}]});t.setPipeline(g),t.setBindGroup(0,X),t.draw(3),t.end()}let ne=document.body.classList.contains(`macro`)?4:1;for(let r=0;r<(R||A?3:192)&&t===W;r++){e.queue.writeBuffer(E.buffer,0,new Float32Array([s,u,m?Math.min(s,u)*.397*ne:Math.min(s/(6.82+2.28*ee),S/(8.38+.45*T+1.12*ee)),r]));let i=e.createCommandEncoder(),a=i.beginComputePass();a.setPipeline(h),a.setBindGroup(0,Y),a.dispatchWorkgroups(Math.ceil(s/8),Math.ceil(u/8)),a.end();let o=r<8||(r+1)%4==0;o&&Z(i),e.queue.submit([i.finish()]),o&&(await e.queue.onSubmittedWorkDone(),t===W&&(n.dataset.samples=String(r+1)))}let Q=performance.now();for(;_&&t===W&&!R;){let n=await new Promise(requestAnimationFrame);if(t!==W||R)break;q+=Math.max(0,Math.min(n-Q,50))/1e3,Q=n,e.queue.writeBuffer(te.buffer,0,new Float32Array([q,1]));let r=e.createCommandEncoder();Z(r),e.queue.submit([r.finish()]),await e.queue.onSubmittedWorkDone()}J.buffer.destroy()}let X=0;function Z(){n.dataset.samples=`0`,W++,clearTimeout(X),X=window.setTimeout(Y,60)}let ne=e=>Math.min(.29,Math.max(-.29,e)),Q=0;n.onpointerdown=e=>{if(e.button!==0||R)return;n.setPointerCapture(e.pointerId);let t=M()?F:P;R={x:e.clientX,y:e.clientY,yaw:t,pitch:M()?I:L,id:e.pointerId}},n.onpointermove=e=>{if(!R||R.id!==e.pointerId)return;let t=.9/Math.min(n.clientWidth,n.clientHeight),r=e.clientX-R.x,i=e.clientY-R.y;M()?(F=ne(R.yaw-r*t),I=ne(R.pitch-i*t)):(P=(R.yaw-r*2*Math.PI/n.clientWidth)%(2*Math.PI),L=Math.max(-Math.PI/2,Math.min(-.17,R.pitch-2*i/n.clientHeight))),Q||=requestAnimationFrame(()=>{Q=0,Y()})},n.onlostpointercapture=e=>{R?.id===e.pointerId&&(R=void 0,cancelAnimationFrame(Q),Q=0,Z())};let re=()=>{R=void 0,cancelAnimationFrame(Q),Q=0,L=N,I=F=P=0,Z()};n.ondblclick=re,window.addEventListener(`keydown`,e=>{e.key===`Escape`&&re()});let $=0;window.addEventListener(`appearance`,()=>{A=!0,clearTimeout(X),clearTimeout($),n.dataset.samples=`0`,Q||=requestAnimationFrame(()=>{Q=0,Y()}),$=window.setTimeout(()=>{A=!1,Y()},130)}),new ResizeObserver(Z).observe(n),window.addEventListener(`magnification`,Z)}(async function(){let e=await navigator.gpu?.requestAdapter();if(!e)throw Error(`WebGPU is unavailable. Use a WebGPU browser with hardware acceleration on localhost or HTTPS.`);if(new URLSearchParams(location.search).get(`bvh`)===`wide`&&e.features.has(`subgroups`)){let t;try{t=await e.requestDevice({requiredFeatures:[`subgroups`]});let n=await re(()=>import(`./wide-DL1XvWpG.js`),[]);await $(t,n);return}catch(e){t?.destroy(),console.warn(`Wide BVH unavailable, using the binary renderer.`,e);let n=await navigator.gpu.requestAdapter();if(!n)throw e;await $(await n.requestDevice());return}}await $(await e.requestDevice())})().catch(e=>{console.error(e),document.body.textContent=e.message});