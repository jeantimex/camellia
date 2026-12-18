(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=[[[110,194],[75,139],[82,111],[112,85],[148,63],[216,54],[244,159]],[[121,321],[60,298],[25,279],[17,237],[19,211],[23,170],[36,140],[65,119],[106,114],[183,151]],[[200,374],[169,390],[126,402],[101,416],[72,409],[44,385],[25,352],[8,311],[14,268],[50,215]],[[454,292],[410,396],[373,444],[315,460],[279,475],[274,471],[265,477],[222,478],[193,466],[171,432],[143,350]],[[449,273],[442,332],[444,354],[428,396],[403,421],[377,441],[335,443],[285,418],[230,379]],[[345,94],[401,113],[439,140],[474,185],[484,226],[485,261],[476,285],[449,320],[420,331],[373,345]],[[182,111],[248,35],[287,27],[304,24],[340,37],[383,56],[406,75],[421,109],[419,164]],[[144,161],[123,124],[121,74],[135,37],[165,16],[199,11],[210,18],[221,7],[253,11],[278,22],[298,67],[315,150]],[[178,216],[195,179],[256,108],[281,87],[302,80],[321,74],[355,72],[381,79],[408,84],[433,108],[444,138],[438,151],[423,165],[423,180],[417,194],[398,207],[377,212],[356,223],[342,230],[314,231],[288,239]],[[295,183],[370,182],[406,201],[427,214],[448,243],[455,268],[449,302],[438,319],[424,324],[417,338],[392,365],[358,378],[325,376],[306,369],[275,343],[249,335],[226,306]],[[281,278],[272,331],[260,366],[246,389],[213,416],[185,421],[165,416],[139,407],[119,395],[99,374],[92,363],[83,348],[87,312],[103,280],[131,251],[171,232]],[[221,245],[195,246],[178,257],[155,265],[129,264],[98,255],[83,235],[82,209],[92,183],[111,168],[121,154],[150,147],[167,150],[183,170],[191,207],[213,225]],[[258,264],[270,272],[285,275],[299,289],[300,309],[292,330],[270,340],[248,347],[220,339],[201,326],[195,304],[201,274],[215,270],[233,278],[245,268]]],t=[.17,.25,.16,.14,.22,.27,.19,.32,.46,.38,.365,.47,.51],n=[[249,246],[246,248],[246,247],[250,245],[250,245],[250,245],[251,244],[248,244],[252,243],[254,246],[248,247],[239,244],[249,259]];function r(e,t){let n=Math.min(.999999,Math.max(0,t))*(e.length-1),r=Math.floor(n),i=n-r;return[0,1].map(t=>{let n=e[Math.max(0,r-1)][t],a=e[r][t],o=e[r+1][t],s=e[Math.min(e.length-1,r+2)][t];return a+.5*i*(o-n+i*(2*n-5*a+4*o-s+i*(3*(a-o)+s-n)))})}function i(i,a,o){let[s,c]=r(e[i],(a+1)/2),[l,u]=n[i],d=.008+.992*o,f=l+(s-l)*d,p=u+(c-u)*d,m=Math.hypot(f-249,p-248)/253,h=.009*Math.sin(7*a+3*d+i)+.003*Math.sin(19*a+i)+.001*Math.sin(37*a-d*2+i),g=i<8,_=m/(g?.96:i===12?.36:.79),v=.72*_+.28*d,y=Math.min(1,m/.26),b=y*y*(3-2*y),x=-.13+.32*(1-Math.exp(-5*m)),S=Math.min(1,Math.max(0,(_-.51)/.42)),C=S*S*(3-2*S),w=d*(.022*Math.sin(4.5*a+2.4*i+d)+.018*Math.cos(2*a-i)+h+.032*a*Math.sin(i*7.1)-.058*a**4),T=Math.min(1,m/.99)**1.27,E=-.285+.13*T+.49*T**2*(3-2*T),D=(t[i]-.22)*(1-Math.exp(-3*m))*.84,O=E+.068*Math.sin(Math.PI*T)**2+b*D*(.21+.79*C)+C*(w-.071*d**5),k=-.112+(.084+t[i])*(v*(1.57-.57*v))+w-.063*d**5,A=g?O:x+b*(k-x);return[(f-250)/253,(228.5-p)/253,A]}window.addEventListener(`keydown`,e=>{e.altKey||e.ctrlKey||e.metaKey||e.repeat||(e.key.toLowerCase()===`z`?h(!document.body.classList.contains(`macro`)):e.key===`Escape`&&h(!1))});var a=[`Pink`,`Yellow`,`White`,`Red`],o=document.querySelectorAll(`[data-hue]`),s=document.querySelector(`#age`),c=a.indexOf(`White`),l=document.querySelector(`#crystal`),u=document.querySelector(`#daylight`),d=u.getAttribute(`aria-pressed`)===`true`,f=!1,p=a.map(()=>!1);u.onclick=()=>{d=!d,u.setAttribute(`aria-pressed`,String(d)),window.dispatchEvent(new Event(`appearance`))};function m(){let e=a[c];s.setAttribute(`aria-pressed`,String(p[c])),o.forEach(t=>{let n=t.dataset.hue===e;t.setAttribute(`aria-pressed`,String(n))}),document.querySelector(`canvas`).setAttribute(`aria-label`,e+` camellias in window light in a water-filled glass bottle`)}o.forEach(e=>{let t=a.indexOf(e.dataset.hue);if(t<0)throw Error(`Unknown petal color: ${e.dataset.hue}`);e.addEventListener(`click`,()=>{c=t,m(),window.dispatchEvent(new Event(`appearance`))})}),l.onclick=()=>{f=!f,l.setAttribute(`aria-pressed`,String(f)),window.dispatchEvent(new Event(`appearance`))},s.onclick=()=>{p[c]=!p[c],m(),window.dispatchEvent(new Event(`appearance`))},m(),document.querySelector(`#exit-macro`).onclick=()=>h(!1);function h(e){document.body.classList.toggle(`macro`,e),window.dispatchEvent(new Event(`magnification`))}var g=document.querySelector(`#guide`),_=document.querySelector(`#count`),v=document.querySelector(`#layers`),y=g.querySelector(`output`);function b(){let e=_.valueAsNumber;y.value=e+` / `+_.max,v.replaceChildren();for(let t=0;t<e;t++){let e=[];function n(n,r){let[a,o,s]=i(t,n,r);e.push((160+132*a).toFixed(2)+`,`+(119-132*(.55*o+.835*s)).toFixed(2))}for(let e=0;e<20;e++)n(-1,e/20);for(let e=0;e<=80;e++)n(e/40-1,1);for(let e=19;e>=0;e--)n(1,e/20);let r=document.createElementNS(`http://www.w3.org/2000/svg`,`polygon`);r.setAttribute(`points`,e.join(` `)),r.setAttribute(`fill`,t<8?`#f6d4cd`:`#ffefeb`),r.setAttribute(`fill-opacity`,`.76`),r.setAttribute(`stroke`,`#985953`),r.setAttribute(`stroke-width`,`.9`),v.append(r)}}_.oninput=b,document.querySelector(`#info`).onclick=()=>{b(),g.showModal(),g.scrollTop=0},document.querySelector(`#inspect`).onclick=()=>{g.close(),h(!0)},g.addEventListener(`keydown`,e=>e.stopPropagation()),g.addEventListener(`click`,e=>{if(e.target!==g)return;let t=g.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&g.close()});var x=`/camellia/assets/fit-DsY_Oaxx.json`,S=`// Camera data is measured in physical pixels. XY is the render extent, Z is\r
// pixels per world unit and W is the zero-based sample number. Both trace and\r
// display must use the same row stride.\r
@group(0) @binding(0) var<uniform> cam: vec4f;\r
\r
struct Face {\r
  a: vec3f,\r
  i: u32,\r
  e: vec3f,\r
  j: u32,\r
  f: vec3f,\r
  k: u32,\r
}\r
\r
@group(0) @binding(3) var<storage, read> vertices: array<f32>;\r
@group(0) @binding(6) var<storage, read_write> accumulation: array<vec4f>;\r
@group(0) @binding(7) var<storage, read> image: array<vec4f>;\r
\r
@vertex\r
fn screen(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {\r
  return vec4f(f32(i & 1u) * 4. - 1., f32(i & 2u) * 2. - 1., 0., 1.);\r
}\r
\r
@group(0) @binding(4) var sprigTexture: texture_2d<f32>;\r
@group(0) @binding(5) var linearSampler: sampler;\r
\r
fn hash(p: vec2f) -> f32 {\r
  var q = fract(p.xyx * .1031);\r
  q += dot(q, q.yzx + 33.33);\r
\r
  return fract((q.x + q.y) * q.z);\r
}\r
\r
fn noise(p: vec2f) -> f32 {\r
  let i = floor(p);\r
  let a = fract(p);\r
  let t = a * a * (3. - 2. * a);\r
  return\r
    mix(\r
      mix(hash(i), hash(i + vec2f(1, 0)), t.x),\r
      mix(hash(i + vec2f(0, 1)), hash(i + 1.), t.x),\r
      t.y,\r
    );\r
}\r
\r
// Pigment index, crystal toggle, aging, reserved.\r
@group(0) @binding(14) var<uniform> petals: vec4f;\r
\r
struct Hit {\r
  distance: f32,\r
  index: u32,\r
  uv: vec2f,\r
}\r
\r
fn readVertex(i: u32) -> vec3f {\r
  return vec3f(vertices[i], vertices[i + 1u], vertices[i + 2u]);\r
}\r
\r
// Hit.uv contains barycentric weights for B and C, not texture coordinates. Use\r
// the remaining weight for A. In each nine-float record, offset 3 selects the\r
// normal and offset 6 selects (u, v, material).\r
fn interpolate(f: Face, b: vec2f, k: u32) -> vec3f {\r
  return\r
    readVertex(f.i * 9u + k) * (1. - b.x - b.y)\r
      + readVertex(f.j * 9u + k) * b.x\r
      + readVertex(f.k * 9u + k) * b.y;\r
}\r
\r
var<private> seed: u32;\r
\r
fn random() -> f32 {\r
  seed = seed * 747796405u + 2891336453u;\r
  let w = ((seed >> ((seed >> 28u) + 4u)) ^ seed) * 277803737u;\r
\r
  return f32((w >> 22u) ^ w) * 2.3283064e-10;\r
}\r
\r
// A uniform disk needs more samples in its wider outer rings. Taking the square\r
// root of the random radius makes the probability inside radius r proportional to\r
// r squared.\r
fn disk() -> vec2f {\r
  let a = 6.283185 * random();\r
  return sqrt(random()) * vec2f(cos(a), sin(a));\r
}\r
\r
@group(0) @binding(9) var<storage, read> correction: array<vec4f>;\r
@group(0) @binding(10) var veinMap: texture_2d<f32>;\r
\r
fn pigment(m: vec3f, xy: vec2f) -> vec3f {\r
  let u = m.x;\r
  let v = m.y;\r
  var color: vec3f;\r
  if (m.z < 2.) {\r
    let fiber = noise(vec2f(u * 48., v * 6.));\r
    color = mix(vec3f(.23, .29, .068), vec3f(.67, .73, .31), v);\r
    color =\r
      mix(color, vec3f(.96, .63, .53), smoothstep(.82, 1., v + .05 * fiber));\r
    color += .09 * (fiber - .5) + .06 * (noise(m.xy * 83.) - .5);\r
  } else if (m.z < 3.) {\r
    let seedling = fract(m.z);\r
    let t = abs(u);\r
    let lateral = select(-u, u, seedling > .48);\r
    let coord =\r
      vec2f(\r
        .5 + .445 * lateral,\r
        .008 + .68 * v + .025 * sin(6. * v + seedling * 6.),\r
      );\r
    var blade =\r
      textureSampleLevel(\r
        sprigTexture,\r
        linearSampler,\r
        clamp(coord, vec2f(.02, .004), vec2f(.98, .766)),\r
        0.,\r
      ).rgb;\r
    if (seedling < .82 && coord.x > .52) {\r
      let other =\r
        textureSampleLevel(\r
          sprigTexture,\r
          linearSampler,\r
          vec2f(1. - coord.x, coord.y),\r
          0.,\r
        ).rgb;\r
      blade =\r
        mix(\r
          blade,\r
          other,\r
          smoothstep(.54, .665, coord.x) * smoothstep(.05, .36, coord.y),\r
        );\r
    }\r
    let green = vec3f(.034, .127, .053) + blade * vec3f(.67, .73, .67);\r
    let edge = .016 * smoothstep(.965, 1., t);\r
    color = green * mix(.72, 1.15, seedling) + edge * vec3f(.86, 1., .15);\r
    color += vec3f(.31, .29, .042) * exp(-t * 82.) * (1. - v);\r
  } else if (m.z >= 10.) {\r
    color =\r
      vec3f(.71, .53, .29) * (.68 + .2 * cos(v * 32.) + .15 * noise(xy * 180.));\r
  } else if (m.z >= 9.) {\r
    color =\r
      mix(vec3f(.26, .33, .082), vec3f(.49, .59, .13), v) * (.84 + .19 * noise(\r
        vec2f(u * 14., v * 5.),\r
      ));\r
  } else if (m.z >= 8.) {\r
    let length = v * select(5.83, select(.84, .105, m.z > 8.6), m.z > 8.2);\r
    let uv =\r
      vec2f(\r
        .5 + .48 * sin(3.14159 * u + .45 * sin(length * 3.)),\r
        .84 + .155 * abs(fract(length * .5) * 2. - 1.),\r
      );\r
    let bark = textureSampleLevel(sprigTexture, linearSampler, uv, 0.).rgb;\r
\r
    let grain = vec2f(u * 15. + .47 * sin(11. * length), length * 9.);\r
    let ridge = noise(grain + .46 * noise(grain * 2.3));\r
    let fissure = 1. - smoothstep(.11, .29, ridge);\r
    let flake = smoothstep(.68, .89, noise(grain * vec2f(.66, 5.)));\r
    color = bark * vec3f(.96, .86, .73) * (.66 + .59 * ridge - .36 * fissure);\r
    color += vec3f(.25, .21, .16) * flake + .10 * (noise(grain * 4.8) - .5);\r
  } else if (m.z < 4.) {\r
    color =\r
      mix(\r
        vec3f(.86, .405, .32),\r
        vec3f(1.07, .76, .9),\r
        smoothstep(.005, .34, v),\r
      );\r
  } else if (m.z > 7.5) {\r
    color = vec3f(1.1, .81, .63);\r
  } else if (m.z > 7.) {\r
    color = mix(vec3f(.94, .25, .45), vec3f(.98, .56, .56), v);\r
  } else if (m.z > 6.) {\r
    color =\r
      mix(vec3f(.71, .32, .11), vec3f(.93, .45, .48), v) * (.89 + .22 * noise(\r
        xy * 427.,\r
      ));\r
  } else if (m.z > 5.) {\r
    color = vec3f(.5, .32, .11);\r
  } else {\r
    color =\r
      vec3f(.95, .55 + .10 * fract(m.z), .012) * (.9 + .19 * noise(xy * 770.));\r
  }\r
\r
  return pow(max(color, vec3f(.006)), vec3f(2.2));\r
}\r
\r
@group(0) @binding(11) var<uniform> tilt: vec4f;\r
\r
fn rotate(v: vec3f) -> vec3f {\r
  let pitched =\r
    vec3f(v.x, tilt.w * v.y - tilt.z * v.z, tilt.z * v.y + tilt.w * v.z);\r
  return\r
    vec3f(\r
      tilt.y * pitched.x + tilt.x * pitched.z,\r
      pitched.y,\r
      tilt.y * pitched.z - tilt.x * pitched.x,\r
    );\r
}\r
\r
@group(0) @binding(12) var<uniform> frame: vec4f;\r
\r
// Rectangular daylight source on the left wall, in world coordinates.\r
const windowCenter = vec3f(-6.3, .46, 1.42);\r
const windowHalf = vec2f(3.8, 2.56);\r
\r
// High light through the upper panes projects the flowers beside the vase.\r
const sunDir = vec3f(-.452, 1., -.51);\r
const sunlight = vec3f(1.58, 1.18, .78);\r
\r
// Raise the broad window and reflected light together. Keep the direct\r
// sun unchanged so the vase's cached caustics remain valid.\r
fn daylight() -> f32 {\r
  return 1. + .68 * petals.w;\r
}\r
\r
fn shafts(p: vec3f) -> f32 {\r
  let pane = p.xz + (2.8 - p.y) * sunDir.xz;\r
  let x = pane.x + .21 * pane.y + 2.16;\r
  let z = pane.y + 2.15;\r
  let sky =\r
    (1. - smoothstep(2.02, 2.88, abs(x))) * (1. - smoothstep(\r
      1.42,\r
      2.45,\r
      abs(z),\r
    ));\r
  let gauze = .42 + .56 * smoothstep(-.65, .78, sin(x * 2.9 + .21));\r
\r
  return sky * gauze;\r
}\r
\r
fn directRay() -> vec3f {\r
  let offset = disk() * .016;\r
  return normalize(sunDir + vec3f(offset.x, 0., offset.y)) * 9.;\r
}\r
\r
fn sunColor(p: vec3f) -> vec3f {\r
  return shafts(p) * sunlight;\r
}\r
\r
fn windowSample() -> vec3f {\r
  let yz = (2. * vec2f(random(), random()) - 1.) * windowHalf;\r
  return windowCenter + vec3f(0., yz);\r
}\r
\r
fn windowReflection(o: vec3f, d: vec3f) -> vec3f {\r
  let t = (windowCenter.x - o.x) / min(-.0001, d.x);\r
  let uv = (o.yz + t * d.yz - windowCenter.yz) / windowHalf;\r
  let pane = 1. - smoothstep(.975, 1.03, max(abs(uv.x), abs(uv.y)));\r
  let sheer =\r
    (1. - smoothstep(1., 1.85, abs(uv.x))) * (1. - smoothstep(\r
      .91,\r
      1.21,\r
      abs(uv.y),\r
    ));\r
  let rail = smoothstep(.012, .034, abs(uv.y - .23));\r
  let room =\r
    mix(\r
      vec3f(.079, .046, .025),\r
      vec3f(.22, .207, .18),\r
      smoothstep(-.46, .66, d.y),\r
    );\r
  return\r
    daylight() * (room + (vec3f(3.3, 3.48, 3.71) * pane + 1.38 * sheer)\r
      * rail\r
      * smoothstep(.02, .2, -d.x));\r
}\r
\r
// A softly focused plaster wall, with daylight diffused by a linen curtain.\r
fn roomWall(p: vec2f) -> vec3f {\r
  let spill = exp(-.055 * dot(p - vec2f(-3., .62), p - vec2f(-3., .62)));\r
  let plaster = .96 + .054 * noise(p * 1.4) + .018 * noise(p * 18.);\r
\r
  // A sloping band of sun spills past the curtain onto the cool plaster.\r
  // Blur the two edges separately to keep the distant wall out of focus.\r
  let band = p.y + 1.22 * p.x + 1.9;\r
  let wash = smoothstep(-2.4, .2, band) * (1. - smoothstep(.5, 3.7, band));\r
  let wall =\r
    (mix(\r
      vec3f(.019, .025, .032),\r
      vec3f(.134, .151, .158),\r
      spill,\r
    ) * daylight() + sunlight * (.17 * wash * spill)) * plaster;\r
  let x = p.x + .025 * p.y + .042 * noise(p * .72);\r
  let folds =\r
    .62\r
      + .142 * sin(6. * x + .49 * sin(4. * x))\r
      + .093 * sin(11.4 * x + .18 * p.y)\r
      + .05 * sin(18. * x);\r
  let linen =\r
    vec3f(.72, .714, .66) * folds * (.66 + .3 * smoothstep(-4., 1., p.y));\r
\r
  return mix(linen * daylight(), wall, smoothstep(-3.75, -3.28, x));\r
}\r
\r
// Projected solid angle of the window, with diffuse bounce from warm walls.\r
fn windowIrradiance(ray: vec3f) -> vec3f {\r
  let r2 = dot(ray, ray);\r
  return\r
    daylight()\r
      * vec3f(.84, .94, 1.06)\r
      * clamp(-ray.x * 42. / (r2 * sqrt(r2)), 0., 1.28);\r
}\r
\r
// Stratify light selection over the accumulated samples independently per pixel.\r
var<private> lightPhase: f32;\r
\r
// Estimate two direct light sources with one shadow ray. Keep this split\r
// synchronized with the reciprocal probability factors in tabletop and radiance,\r
// or changing the sampling ratio will change the exposure.\r
fn chooseSun() -> bool {\r
  lightPhase = fract(lightPhase + .618034);\r
  return lightPhase < .34;\r
}\r
\r
@group(0) @binding(13) var<storage, read_write> flux: array<atomic<u32>>;\r
\r
const bottleXZ = vec2f(.6, -.34);\r
const fluxOrigin = bottleXZ - vec2f(2.);\r
const glassIOR = 1.515;\r
const glassAbsorption = vec3f(.68, .26, .44);\r
\r
fn fresnelGlass(fromIOR: f32, toIOR: f32, cosine: f32) -> f32 {\r
  let r = (fromIOR - toIOR) / (fromIOR + toIOR);\r
  return r * r + (1. - r * r) * pow(1. - clamp(cosine, 0., 1.), 5.);\r
}\r
\r
// The material labels the interface, not the volume. On the wet wall (12) a ray\r
// leaving glass enters water. On the dry wall (11) it enters air. At the meniscus\r
// (13) the interior is water.\r
fn nextMedium(material: f32, entering: bool) -> f32 {\r
  let inside = select(1.333, glassIOR, material < 12.5);\r
  let outside = select(1., 1.333, material > 11.5 && material < 12.5);\r
\r
  return select(outside, inside, entering);\r
}\r
\r
// Launch a stratified grid from the sun, covering the bottle's footprint.\r
// Record only redirected rays. Unobstructed sunlight is integrated by trace.\r
@compute @workgroup_size(8, 8)\r
fn traceCaustics(@builtin(global_invocation_id) id: vec3u) {\r
  seed = (id.y * 1536u + id.x) * 1999993u;\r
\r
  let xz = bottleXZ - 1.15 + (vec2f(id.xy) + vec2f(random(), random())) / 512.;\r
  var d = -normalize(directRay());\r
  var o = vec3f(xz.x, -4.55, xz.y) - 9. * d;\r
  var energy = shafts(o + 9. * d);\r
  var medium = 1.;\r
  var glassHit = false;\r
  for (var i = 0; i < 16; i++) {\r
    let hit = intersect(o, d);\r
    let toTable = (-4.55 - o.y) / min(-.00001, d.y);\r
    if (toTable >= 0. && toTable < hit.distance && d.y < 0. && glassHit) {\r
      let cell = vec2i(floor(((o + d * toTable).xz - fluxOrigin) * 64.));\r
      if (all(cell >= vec2i(0)) && all(cell < vec2i(384))) {\r
        // Many refracted rays can land in the same cell. Accumulate energy in\r
        // fixed-point units of 1/1024 so an integer atomic addition preserves\r
        // contributions from concurrent workgroups.\r
        atomicAdd(&flux[u32(cell.y * 384 + cell.x)], u32(energy * 1024. + .5));\r
      }\r
      return;\r
    }\r
\r
    if (hit.distance >= 10.) {\r
      return;\r
    }\r
\r
    let f = fetchFace(hit.index);\r
    let material = vertices[f.i * 9u + 8u];\r
\r
    let pos = o + d * hit.distance;\r
    if (material < 10.5) {\r
      if (material >= 1.8) {\r
        return;\r
      }\r
      energy *= select(.095, .78, petals.y > 0.);\r
      o = pos + d * .0002;\r
      continue;\r
    }\r
    glassHit = true;\r
\r
    let normal = normalize(interpolate(f, hit.uv, 3u));\r
    let entering = dot(normal, d) < 0.;\r
    let n = select(-normal, normal, entering);\r
    let next = nextMedium(material, entering);\r
    let r0 = (medium - next) / (medium + next);\r
    let fresnel =\r
      r0 * r0 + (1. - r0 * r0) * pow(1. - clamp(-dot(n, d), 0., 1.), 5.);\r
\r
    let through = refract(d, n, medium / next);\r
    if (medium > 1.) {\r
      energy *= exp(-select(.058, .39, medium > 1.4) * hit.distance);\r
    }\r
\r
    if (dot(through, through) < .1 || random() < fresnel) {\r
      d = reflect(d, n);\r
      o = pos + n * .00014;\r
    } else {\r
      d = through;\r
      medium = next;\r
      o = pos - n * .00014;\r
    }\r
  }\r
}\r
\r
// Convert world XZ to the grid of light deposits. The half-cell shift puts\r
// integer coordinates at cell centres. A normalized 4 by 4 Gaussian footprint\r
// smooths sparse deposits without changing a uniform field.\r
fn causticLight(pos: vec3f) -> f32 {\r
  let uv = (pos.xz - fluxOrigin) * 64. - .5;\r
  let cell = vec2i(floor(uv));\r
  if (any(cell < vec2i(1)) || any(cell >= vec2i(382))) {\r
    return 0.;\r
  }\r
  var sum = 0.;\r
  var norm = 0.;\r
  for (var y = -1; y <= 2; y++) {\r
    for (var x = -1; x <= 2; x++) {\r
      let texel = cell + vec2i(x, y);\r
      let delta = vec2f(texel) - uv;\r
      let w = exp(-dot(delta, delta) * .96);\r
      sum += w * f32(atomicLoad(&flux[u32(texel.y * 384 + texel.x)]));\r
      norm += w;\r
    }\r
  }\r
\r
  // 512 rays / world unit and 64 cells / world unit on each axis.\r
  return sum / (norm * 64. * 1024.);\r
}\r
\r
fn tabletop(pos: vec3f) -> vec3f {\r
  let q = pos.xz - vec2f(.6, -.34);\r
  let r = length(q);\r
  let direct = chooseSun();\r
  let ray = select(windowSample() - pos, directRay(), direct);\r
  let l = normalize(ray);\r
\r
  // Resolve the full path to the light behind any fallen petals. Stopping\r
  // at the first petal would cut bright holes in the branch's shadow.\r
  let origin = pos + vec3f(0., .00008, 0.);\r
  var travel = 0.;\r
  var lit = 1.;\r
  var nearShade = 1.;\r
  for (var layer = 0; layer < 5; layer++) {\r
    let hit = intersect(origin + travel * l, l);\r
    travel += hit.distance;\r
    if (travel >= min(10., length(ray))) {\r
      break;\r
    }\r
    let material = vertices[fetchFace(hit.index).i * 9u + 8u];\r
    if (material > 1.3 && material < 1.5) {\r
      // The broad window already provides soft visibility. For the sun,\r
      // account for the petal only in the scattered sample below.\r
      if (!direct) {\r
        lit *= select(.52, .74, petals.y > 0.);\r
      }\r
      travel += .0002;\r
      continue;\r
    }\r
    let through =\r
      select(.022, select(.095, .62, petals.y > 0.), material < 1.8);\r
    lit *= select(through, select(.57, 0., direct), material > 10.);\r
    nearShade = 1. - .62 * exp(-travel * 14.);\r
    break;\r
  }\r
  let contact =\r
    1. - .55 * exp(-pow(abs(r - .69) * 16., 2.)) - .26 * exp(-r * r * 2.);\r
  let z = q.y + .063 * noise(q * vec2f(.39, 1.18)) + .012 * sin(q.x * 1.6);\r
\r
  let grain =\r
    .68\r
      + .28 * noise(vec2f(q.x * .39, z * 6.))\r
      + .21 * noise(vec2f(q.x * 1.7, z * 28.))\r
      + .11 * noise(q * 134.);\r
  let oak = vec3f(.43, .244, .123) * grain;\r
  let light = select(windowIrradiance(ray) / .66, sunColor(pos) / .34, direct);\r
  let focused = causticLight(pos) * normalize(sunDir).y * sunlight;\r
  let diffuse =\r
    daylight() * vec3f(.099, .088, .085) + light * l.y * lit + focused;\r
  let polish = daylight() * .038 * exp(-.21 * abs(q.x + 2.)) * lit;\r
\r
  // Cosine-weighted room light reaches under a raised rim from many angles.\r
  // Bias the sun samples toward the shaft to approximate diffusion through\r
  // thin tissue. A higher rim then casts a wider penumbra on the wood.\r
  if (r < 4.2) {\r
    let u = disk();\r
    let up = vec3f(u.x, sqrt(max(0., 1. - dot(u, u))), u.y);\r
    let scattered = select(up, normalize(up + 1.45 * sunDir), direct);\r
    let nearby = intersect(origin, scattered);\r
    if (nearby.distance < .52) {\r
      let m = vertices[fetchFace(nearby.index).i * 9u + 8u];\r
      if (m > 1.3 && m < 1.5) {\r
        nearShade *=\r
          1. - select(.82, .26, petals.y > 0.) * (1. - smoothstep(\r
            0.,\r
            .52,\r
            nearby.distance,\r
          ));\r
      }\r
    }\r
  }\r
\r
  return nearShade * contact * (oak * diffuse + polish);\r
}\r
\r
// The front root of the cylinder gives the visible wood below the disk.\r
// Vertical rays are parallel to the sides and can only hit the top.\r
fn woodSide(o: vec3f, d: vec3f, radius: f32, top: f32, height: f32) -> vec4f {\r
  let a = dot(d.xz, d.xz);\r
  let b = dot(o.xz, d.xz);\r
  let det = b * b - a * (dot(o.xz, o.xz) - radius * radius);\r
  if (det <= 0. || a < .000001) {\r
    return vec4f(0.);\r
  }\r
  let t = (-b - sqrt(det)) / a;\r
  let p = o + t * d;\r
  let depth = top - p.y;\r
  if (t < 0. || depth < 0. || depth > height) {\r
    return vec4f(0.);\r
  }\r
\r
  let normal = p.xz / radius;\r
  let grain = .8 + .25 * noise(vec2f(p.x * 2. + p.z, depth * 55.));\r
  let light = .065 + .23 * max(0., -normal.x + .23 * normal.y);\r
  let bevel = .15 * exp(-depth * 52.) + .038 * exp((depth - height) * 62.);\r
  let oak = vec3f(.43, .244, .123) * grain * daylight();\r
  return vec4f(oak * (light + bevel), 1.);\r
}\r
\r
// Keep the disk fixed in world space. This leaves over one unit of wood\r
// beyond the furthest petal and clips the shadows and caustics at the rim.\r
fn roundTable(o: vec3f, d: vec3f, wall: vec3f, backdropY: f32) -> vec3f {\r
  let center = vec3f(.36, -4.55, 0.);\r
  let radius = 4.18;\r
  let local = o - center;\r
  if (d.y < -.00001 && local.y >= 0.) {\r
    let p = o - d * (local.y / d.y);\r
    let r = length(p.xz - center.xz);\r
    if (r <= radius) {\r
      return tabletop(p) * (1. - .17 * smoothstep(radius - .035, radius, r));\r
    }\r
  }\r
  let rim = woodSide(local, d, radius, 0., .24);\r
  if (rim.a > 0.) {\r
    return rim.rgb;\r
  }\r
  let pedestal = woodSide(local, d, .66, -.24, 7.);\r
  if (pedestal.a > 0.) {\r
    return pedestal.rgb * .46;\r
  }\r
\r
  let floorLight = .56 + .44 * smoothstep(-2., 6., -local.x);\r
  let floorColor = daylight() * vec3f(.054, .048, .041) * floorLight;\r
  return mix(floorColor, wall, smoothstep(-9., -6.5, backdropY));\r
}\r
\r
// Reference relief is sampled only on reliably visible tissue. In the\r
// occluded shoulders use the uninterrupted fan above the source flower centre.\r
fn petalRelief(xy: vec2f, m: vec3f, confidence: f32) -> f32 {\r
  let uv =\r
    vec2f(\r
      .456 + (.065 + .055 * m.y) * m.x + .009 * sin(27. * m.z),\r
      .30 - .204 * m.y,\r
    );\r
  let silk = textureSampleLevel(veinMap, linearSampler, uv, 0.).r;\r
\r
  let grain =\r
    textureSampleLevel(\r
      veinMap,\r
      linearSampler,\r
      xy * vec2f(.49393, -.49393) + .5,\r
      0.,\r
    ).r;\r
\r
  return mix(silk, grain, confidence) - .502;\r
}\r
\r
// Compensate for the warm window and keep pale rims distinct from the throat.\r
fn petalTint(t: f32) -> vec3f {\r
  switch u32(petals.x) {\r
    case 0u: {\r
      return mix(vec3f(1.05, .61, .84), vec3f(1., .90, 1.14), t);\r
    }\r
    case 1u: {\r
      return mix(vec3f(1.02, .78, .32), vec3f(.97, 1., .78), t);\r
    }\r
    case 2u: {\r
      return mix(vec3f(.98, .87, .85), vec3f(.91, 1., 1.14), t);\r
    }\r
    default: {\r
      return mix(vec3f(.55, .002, .008), vec3f(.93, .013, .091), t);\r
    }\r
  }\r
}\r
\r
// Accumulate direct lighting at each diffuse hit. Weight carries the\r
// fraction of light that survives earlier bounces and glass absorption.\r
// Glass crossings count against the step limit, not the diffuse budget.\r
fn radiance(origin: vec3f, dir: vec3f) -> vec3f {\r
  var o = origin;\r
  var d = dir;\r
  var result = vec3f(0);\r
  var weight = vec3f(1);\r
  var bounce = 0;\r
  var medium = 1.;\r
  var reflected = false;\r
  for (var step = 0; step < 16; step++) {\r
    if (bounce >= 3) {\r
      break;\r
    }\r
\r
    let hit = intersect(o, d);\r
\r
    if (step == 0) {\r
      // Single scattering by fine dust along the visible length of the camera ray.\r
      let span = min(hit.distance, 7.);\r
      let air = o + d * span * random();\r
      let haze = span * .007 * shafts(air) * exp(-.21 * (air.x + 3.));\r
      result += vec3f(1., .82, .54) * haze;\r
    }\r
\r
    if (hit.distance >= 10.) {\r
      if (bounce == 0) {\r
        if (reflected) {\r
          return result + weight * windowReflection(o, d);\r
        }\r
        let farPoint =\r
          o + d * ((8.2 + select(0., 2.4, step == 0)) / max(.25, length(d.xz)));\r
\r
        let wall =\r
          roomWall(vec2f(dot(farPoint.xz, vec2f(tilt.y, -tilt.x)), farPoint.y));\r
        return result + weight * roundTable(o, d, wall, farPoint.y);\r
      }\r
\r
      let bounceLight =\r
        mix(\r
          vec3f(.172, .117, .074),\r
          vec3f(.39, .38, .363),\r
          smoothstep(-.78, .87, d.y),\r
        );\r
\r
      return result + weight * bounceLight;\r
    }\r
\r
    let pos = o + hit.distance * d;\r
\r
    let f = fetchFace(hit.index);\r
    let m = interpolate(f, hit.uv, 6u);\r
\r
    let face = normalize(cross(f.e, f.f));\r
\r
    // Keep two normals. The geometric normal faces the incoming ray and decides\r
    // which side receives a ray offset. The interpolated normal follows the\r
    // curved surface and can safely take fine vein perturbations.\r
    let ng = select(face, -face, dot(d, face) > 0.);\r
    let smoothN = normalize(interpolate(f, hit.uv, 3u));\r
    var n = select(smoothN, -smoothN, dot(smoothN, ng) < 0.);\r
    let petal = m.z < 1.8;\r
    let leaf = m.z >= 2. && m.z < 3.;\r
\r
    if (m.z > 10.5) {\r
      // Interfaces: outer glass/air, submerged glass/water, water/air.\r
      let next = nextMedium(m.z, dot(smoothN, d) < 0.);\r
      let ratio = medium / next;\r
      let fresnel = fresnelGlass(medium, next, dot(-d, n));\r
\r
      let through = refract(d, n, ratio);\r
\r
      if (medium > 1.4) {\r
        weight *= exp(-glassAbsorption * hit.distance);\r
      } else if (medium > 1.2) {\r
        weight *= exp(-vec3f(.077, .031, .023) * hit.distance);\r
      }\r
\r
      if (step == 0 && dot(through, through) > .1) {\r
        // Resolve the front pane deterministically to avoid sparse bright noise.\r
        result += weight * fresnel * windowReflection(pos, reflect(d, n));\r
        weight *= 1. - fresnel;\r
        d = through;\r
        medium = next;\r
        o = pos - .00014 * ng;\r
      } else if (dot(through, through) < .1 || random() < fresnel) {\r
        reflected = true;\r
        d = reflect(d, n);\r
        o = pos + .00014 * ng;\r
      } else {\r
        d = through;\r
        medium = next;\r
        o = pos - .00014 * ng;\r
      }\r
      continue;\r
    }\r
\r
    // Interpolate source coordinates and calibration confidence using the same\r
    // triangle weights as the surface normal. World XY would slide the vein\r
    // pattern across a rotated bloom or a fallen petal.\r
    var paint =\r
      correction[f.i] * (1. - hit.uv.x - hit.uv.y)\r
        + correction[f.j] * hit.uv.x\r
        + correction[f.k] * hit.uv.y;\r
    let localXY = select(pos.xy, paint.xy, m.z < 1.5);\r
    var albedo = vec3f(0);\r
    if (!petal) {\r
      albedo = pigment(m, localXY);\r
    }\r
\r
    if (petal) {\r
      let id = m.z * 73.1;\r
      let detail = petalRelief(localXY, m, paint.z);\r
      let tissue = m.xy + vec2f(id, 0.);\r
      let wash = noise(tissue * vec2f(5., 4.)) - .5;\r
      let streak = noise(tissue * vec2f(72., 5.)) - .5;\r
      let fleck = noise(tissue * vec2f(258., 197.)) - .5;\r
      let lift = clamp(.21 * paint.w, -.066, .056);\r
      let cream = smoothstep(.05, .9, m.y + .12 * wash + .068 * streak);\r
      let tint = petalTint(cream);\r
      let blush = vec3f(.041, -.051, -.13) * (wash + .24 * sin(28. * m.z));\r
      albedo =\r
        (tint + blush + lift) * (1.\r
          + vec3f(.53, .78, .92) * detail\r
          + .075 * streak\r
          + .079 * fleck);\r
\r
      // Scattered amber bruising at exposed rims and a few grains near the throat.\r
      let nick = noise(tissue * vec2f(24., 8.));\r
      let fallen = m.z > 1.3 && m.z < 1.5;\r
      let age =\r
        select(\r
          smoothstep(.56, .91, length(localXY)) * select(1., .16, m.z > 1.5),\r
          1.38,\r
          fallen,\r
        );\r
      if (fallen) {\r
        albedo = mix(albedo, vec3f(.92, .78, .565), .49 * (1. - cream));\r
        albedo *=\r
          mix(\r
            vec3f(.76, .68, .49),\r
            vec3f(.91, .857, .793),\r
            cream,\r
          ) * (1. + .31 * detail);\r
        albedo *=\r
          1. - vec3f(.14, .23, .35) * smoothstep(.81, 1., m.y + .12 * wash);\r
      }\r
      let worn =\r
        smoothstep(.953, 1., m.y + .016 * fleck)\r
          * smoothstep(.61, .91, nick)\r
          * age;\r
      let freckle =\r
        smoothstep(.82, .99, noise(tissue * vec2f(126., 93.)))\r
          * smoothstep(.68, .93, nick)\r
          * age;\r
      albedo *= 1. - vec3f(.32, .54, .63) * freckle;\r
      albedo = mix(albedo, vec3f(.45, .205, .067), worn * .77);\r
      if (m.y < .35 && hash(floor(tissue * 390.)) > .997) {\r
        albedo = vec3f(.98, .43, .043);\r
      }\r
\r
      // Convert the height difference along the mesh to a world-space slope.\r
      let de = correction[f.j].xy - correction[f.i].xy;\r
      let df = correction[f.k].xy - correction[f.i].xy;\r
      let me = readVertex(f.j * 9u + 6u) - readVertex(f.i * 9u + 6u);\r
      let mf = readVertex(f.k * 9u + 6u) - readVertex(f.i * 9u + 6u);\r
      let he = petalRelief(localXY + de, m + me, paint.z) - detail;\r
      let hf = petalRelief(localXY + df, m + mf, paint.z) - detail;\r
\r
      // Solve for a tangent-plane gradient whose dot products with the two\r
      // triangle edges match the measured changes in relief. The area denominator\r
      // converts those changes to slopes at the current mesh scale.\r
      let slope =\r
        (he * cross(f.f, n) + hf * cross(n, f.e)) / max(\r
          length(cross(f.e, f.f)),\r
          .000003,\r
        );\r
      n =\r
        normalize(\r
          n - clamp(slope * .00182, vec3f(-.075), vec3f(.075)) * sign(\r
            dot(n, face),\r
          ),\r
        );\r
    } else if (leaf) {\r
      let side = abs(m.x);\r
      let ribs =\r
        6.283185 * (7.6 * m.y - 1.18 * side + .51 * side * side + .2 * m.x);\r
      let vein = pow(max(0., cos(ribs)), 12.) * side * (1. - side);\r
      let pores = noise(m.xy * vec2f(215., 380.));\r
      albedo = albedo * vec3f(.89, .84, 1.14) + vec3f(.003, .007, .008);\r
      albedo += vec3f(.06, .08, .013) * vein;\r
      let micro =\r
        vec3f(\r
          noise(m.xy * vec2f(22., 44.)),\r
          noise(m.yx * vec2f(36., 28.)),\r
          pores,\r
        ) - .5;\r
      n = normalize(n + .112 * micro);\r
    } else if (m.z >= 3. && m.z < 4.) {\r
      albedo = vec3f(.98, .78, .43) * (.65 + .4 * albedo.r);\r
    } else if (m.z >= 4. && m.z < 5.) {\r
      let pollen = noise(m.xy * vec2f(61., 37.));\r
      albedo = vec3f(1.04, .21 + .33 * albedo.g, .009) * (.69 + .51 * pollen);\r
    } else if (m.z > 6. && m.z < 7.) {\r
      albedo = vec3f(.71, .32, .046) * (.5 + .65 * albedo.r);\r
    } else if (m.z >= 7. && m.z < 8.) {\r
      albedo = vec3f(.83, .69, .24) * (.61 + .32 * albedo.r);\r
    }\r
\r
    if (petal) {\r
      if (petals.z > 0.) {\r
        // Drying follows the fibres, starting along exposed rims.\r
        let uv = m.xy + vec2f(73.1 * m.z, 0.);\r
        let mottle = noise(uv * vec2f(9., 6.));\r
\r
        let grain = noise(uv * vec2f(86., 55.));\r
        let age =\r
          petals.z * select(\r
            select(1., .35, m.z > 1.5),\r
            1.32,\r
            m.z > 1.3 && m.z < 1.5,\r
          );\r
        let exposed = m.y + .19 * (mottle - .5) + .063 * (grain - .5);\r
        let dry = smoothstep(1.03 - .22 * age, 1.12 - .18 * age, exposed);\r
        let speck = smoothstep(.75, .94, grain) * smoothstep(.53, .84, mottle);\r
        let faded = vec3f(.81, .64, .43) * (.52 + .48 * albedo.r);\r
        albedo = mix(albedo, faded, age * (.1 + .32 * mottle));\r
        albedo =\r
          mix(\r
            albedo,\r
            vec3f(.31, .112, .033) * (.35 + grain),\r
            min(.94, age * (.74 * dry + .81 * speck)),\r
          );\r
      }\r
\r
      if (petals.y > 0.) {\r
        // A thin crystal shell with a rounded lip. Trace both interfaces\r
        // analytically so the sheet needs no coincident back-face mesh.\r
        let uv0 = readVertex(f.i * 9u + 6u).xy;\r
        let du = readVertex(f.j * 9u + 6u).xy - uv0;\r
        let dv = readVertex(f.k * 9u + 6u).xy - uv0;\r
\r
        // Invert the local UV mapping to recover directions across and along the\r
        // petal. Normalization removes the magnitude of the determinant, but its\r
        // sign is still needed to keep the bevel facing outward.\r
        let orientation = sign(du.x * dv.y - du.y * dv.x);\r
        let U =\r
          normalize((f.e * dv.y - f.f * du.y) * orientation + vec3f(1e-12));\r
        let V =\r
          normalize((f.f * du.x - f.e * dv.x) * orientation + vec3f(1e-12));\r
\r
        let edge = smoothstep(.922, 1., max(m.y, abs(m.x)));\r
        let lip =\r
          U * sign(m.x) * smoothstep(.92, 1., abs(m.x)) + V * smoothstep(\r
            .93,\r
            1.,\r
            m.y,\r
          );\r
\r
        // Polished, gently convex faces taper into a rolled glass edge.\r
        let bevel =\r
          U * (.065 * m.x + .008 * sin(21. * m.x + 5. * m.y))\r
            + V * (.08 * m.y - .04)\r
            + .51 * lip;\r
        let base =\r
          normalize(\r
            mix(select(smoothN, -smoothN, dot(smoothN, ng) < 0.), n, .06),\r
          );\r
\r
        let normal = normalize(base + bevel);\r
        let cosI = clamp(-dot(normal, d), 0., 1.);\r
        let inside = refract(d, normal, 1. / glassIOR);\r
        let exitN = normalize(base - .77 * bevel);\r
        let outside = refract(inside, exitN, glassIOR);\r
\r
        // refract returns a zero vector for total internal reflection. Also\r
        // reject an exit direction that points back through the front face of the\r
        // approximate shell. In either case keep just the reflected contribution.\r
        let tir = dot(outside, outside) < .1 || dot(outside, ng) > .0;\r
        let front = fresnelGlass(1., glassIOR, cosI);\r
        let back = fresnelGlass(glassIOR, 1., -dot(exitN, outside));\r
        let reflectedDir = reflect(d, normal);\r
\r
        // The rim tapers, while an oblique ray travels farther through the glass.\r
        // Limit the grazing-angle correction because the thin-sheet approximation\r
        // has no side wall to stop a nearly tangent ray.\r
        let path = (1. - .49 * edge) / max(.55, -dot(normal, inside));\r
        let tint = clamp(albedo, vec3f(.012), vec3f(1.));\r
        let thickness = .022 * path;\r
\r
        let glass =\r
          pow(tint, vec3f(.21 * path)) * exp(-glassAbsorption * thickness);\r
\r
        let behind = reflect(inside, exitN);\r
        let returnDir = refract(behind, -normal, glassIOR);\r
        let second =\r
          normalize(\r
            select(reflectedDir, returnDir, dot(returnDir, returnDir) > .1),\r
          );\r
\r
        // The first reflection comes straight from the front surface. The second\r
        // crosses the tinted glass twice, once on the way to the back face and\r
        // once on the way out, hence the two absorption factors.\r
        let specular =\r
          front * windowReflection(pos, reflectedDir) + (1. - front)\r
            * back\r
            * glass\r
            * glass\r
            * windowReflection(pos, second);\r
\r
        // Roll off intense window reflections without changing their hue.\r
        let peak = max(specular.r, max(specular.g, specular.b));\r
        result += weight * specular / (1. + 1.48 * max(0., peak - .15));\r
\r
        if (tir) {\r
          return result;\r
        }\r
\r
        weight *= glass * (1. - front) * (1. - back);\r
        o = pos + inside * thickness;\r
        d = outside;\r
        continue;\r
      }\r
    }\r
\r
    if (leaf && dot(face, d) > 0.) {\r
      albedo = albedo * vec3f(1.22, 1.15, 1.18) + vec3f(.027, .05, .019);\r
    }\r
    bounce++;\r
\r
    // Preserve the sample sequence used for window lighting.\r
    _ = disk();\r
    let direct = chooseSun();\r
    let ray = select(windowSample() - pos, directRay(), direct);\r
    let l = normalize(ray);\r
\r
    let nl = dot(n, l);\r
    let back = dot(ng, l) < 0.;\r
\r
    // Offset towards the light using the actual triangle normal. A perturbed\r
    // shading normal could put the origin on the wrong side of a crease and cause\r
    // a petal to shadow itself.\r
    let shadow = intersect(pos + select(ng, -ng, back) * .00013, l);\r
\r
    // Shorter light paths near the lip transmit more diffuse daylight.\r
    let thin = smoothstep(.14, .94, m.y);\r
\r
    let nh = max(dot(n, normalize(l - d)), 0.);\r
    let gloss =\r
      select(\r
        .023 * pow(nh, 23.),\r
        .135 * pow(nh, 38.) * (.7 + .55 * noise(pos.xy * 112.)),\r
        leaf,\r
      );\r
    let sheen = select(gloss, .14 * gloss, m.z >= 8. && m.z < 9.);\r
\r
    let rim = pow(1. - clamp(dot(n, -d), 0., 1.), 3.);\r
    let light =\r
      select(windowIrradiance(ray) / .66, sunColor(pos) / .34, direct);\r
\r
    var sun = vec3f(1.);\r
    if (shadow.distance < min(10., length(ray))) {\r
      let blocker = vertices[fetchFace(shadow.index).i * 9u + 8u];\r
      sun =\r
        select(\r
          vec3f(.015),\r
          select(vec3f(.135, .089, .043), vec3f(.72), petals.y > 0.),\r
          blocker < 1.8,\r
        );\r
    }\r
\r
    let facing = max(nl, 0.);\r
\r
    // Model a thin petal as a two-sided sheet. Positive cosine lights the front.\r
    // Negative cosine contributes filtered light from behind, with a larger\r
    // transmission factor near the lip. This is a local approximation to\r
    // scattering inside the tissue.\r
    var scatter = albedo * facing;\r
\r
    if (petal) {\r
      scatter +=\r
        vec3f(.71, .69, .62) * max(-nl, 0.) * (.24 + .76 * thin) * albedo;\r
      scatter += .03 * rim;\r
    } else if (leaf) {\r
      let transmittance = vec3f(.54, .66, .102) * sqrt(albedo) * max(-nl, 0.);\r
      scatter += transmittance * (.8 + .27 * noise(m.xy * 54.));\r
    }\r
\r
    // Warm reflected light from the oak below, cool skylight above.\r
    let ambient =\r
      mix(\r
        vec3f(.029, .017, .011),\r
        vec3f(.017, .024, .034),\r
        .5 + .5 * n.y,\r
      ) * albedo;\r
\r
    // Fresnel-weighted waxy cuticle reflecting the sky and broad window.\r
    var wax = vec3f(0);\r
    if (leaf) {\r
      let reflectance = .028 + .59 * rim;\r
      let reflection = reflect(d, n);\r
      wax = reflectance * windowReflection(pos, reflection) * .23;\r
      wax +=\r
        sun * reflectance * vec3f(1., .92, .74) * pow(nh, 55.) * light * 2.;\r
    }\r
    result +=\r
      weight * (ambient * daylight()\r
        + wax\r
        + sun * light * (scatter + select(sheen, 0., leaf)));\r
\r
    // Cosine-weighted diffuse continuation, including pink interreflection.\r
    let r = disk();\r
\r
    let tangent =\r
      normalize(\r
        cross(n, select(vec3f(0, 1, 0), vec3f(1, 0, 0), abs(n.y) > .95)),\r
      );\r
    d =\r
      tangent * r.x\r
        + cross(n, tangent) * r.y\r
        + n * sqrt(max(0., 1. - dot(r, r)));\r
    weight *= min(albedo, vec3f(.91)) * .82;\r
    o = pos + ng * .00013;\r
  }\r
\r
  return result;\r
}\r
\r
@compute @workgroup_size(8, 8)\r
fn trace(@builtin(global_invocation_id) id: vec3u) {\r
  if (any(id.xy >= vec2u(cam.xy))) {\r
    return;\r
  }\r
\r
  let index = id.y * u32(cam.x) + id.x;\r
  lightPhase = fract(cam.w * .381966 + hash(vec2f(id.xy)));\r
  seed = index * 1999993u + u32(cam.w) * 3644798167u;\r
  let p =\r
    (vec2f(id.xy) + vec2f(random(), random()) - .5 * cam.xy)\r
      * vec2f(1, -1)\r
      / cam.z;\r
\r
  // Displace the origin and tilt the direction by matching amounts. Samples of\r
  // the same pixel meet near local Z = 0.22. The smaller aperture in macro view\r
  // keeps more of the flower centre in focus.\r
  let aperture = select(.0072, .0016, cam.z > min(cam.x, cam.y)) * disk();\r
  // Sliding the orthographic origin forward keeps the far side of the\r
  // tabletop inside the 10-unit ray limit without changing magnification.\r
  let distance = 6.4 - frame.z;\r
  let o =\r
    vec3f(p - vec2f(0., .53 * frame.z) + aperture * (distance - .22), distance);\r
  let pivot = vec3f(frame.xy, .0);\r
  let sample =\r
    vec4f(\r
      radiance(pivot + rotate(o), rotate(normalize(vec3f(-aperture, -1.)))),\r
      1.,\r
    );\r
\r
  // One invocation owns this pixel for the entire dispatch. Successive dispatches\r
  // run in order, so a plain addition is sufficient. The fourth component counts\r
  // samples, including the early preview frames.\r
  accumulation[index] += sample;\r
}\r
\r
// Gather only bright linear radiance for a faint lens glow. Rotate the\r
// spiral per pixel to avoid rings around the glass and keep its radius\r
// proportional to the viewport. The primary image stays sharp.\r
fn glow(pixel: vec2f) -> vec3f {\r
  let phase = hash(pixel) * 6.283185;\r
  var axis = vec2f(cos(phase), sin(phase));\r
  var halo = vec3f(0.);\r
  for (var i = 0; i < 16; i++) {\r
    let radius = (f32(i) + .5) * .00165 * min(cam.x, cam.y);\r
    let at = vec2u(clamp(pixel + radius * axis, vec2f(0.), cam.xy - 1.));\r
    let tap = image[at.y * u32(cam.x) + at.x];\r
    let color = min(tap.rgb / max(1., tap.a), vec3f(3.));\r
    halo += color * smoothstep(.52, 1.5, dot(color, vec3f(.213, .715, .072)));\r
    axis = -.737369 * axis + .67549 * vec2f(-axis.y, axis.x);\r
  }\r
  return halo / 16.;\r
}\r
\r
@fragment\r
fn display(@builtin(position) pixel: vec4f) -> @location(0) vec4f {\r
  let index = u32(pixel.y) * u32(cam.x) + u32(pixel.x);\r
  let sum = image[index];\r
  var value = max(sum.rgb / sum.a, vec3f(0));\r
  let corner = pixel.xy / cam.xy - .5;\r
  // Ramp in diffusion as noise settles. Keep preview drags inexpensive.\r
  if (sum.a > 32.) {\r
    value += .085 * smoothstep(32., 96., sum.a) * glow(pixel.xy);\r
  }\r
  value *= 1. - .73 * dot(corner, corner);\r
  value *=\r
    mix(.78, 1.05, smoothstep(.01, .39, dot(value, vec3f(.213, .715, .072))));\r
\r
  // Average radiance in linear space before compressing highlights. The\r
  // exponential shoulder leaves darker values unchanged and rolls bright window\r
  // reflections toward white before display gamma.\r
  let excess = max(value - .47, vec3f(0));\r
  value = min(value, vec3f(.47)) + .53 * (1. - exp(-excess / .53));\r
\r
  let rgb = pow(value, vec3f(1. / 2.2));\r
\r
  return vec4f(rgb, 1.);\r
}\r
`;function C(e,t,n){let r=76.224,i=95.5,a=new Uint32Array(36864),o=new Float32Array(a.length).fill(-1/0),s=t=>e[t*9]*r+i,c=t=>i-e[t*9+1]*r;for(let n=0;n<t.length;n+=3){let r=t[n],i=t[n+1],l=t[n+2],u=s(r),d=c(r),f=s(i),p=c(i),m=s(l),h=c(l),g=(f-u)*(h-d)-(m-u)*(p-d);if(Math.abs(g)<1e-9)continue;let _=Math.min(191,Math.max(u,f,m)),v=Math.min(191,Math.max(d,p,h));for(let t=Math.max(0,Math.ceil(Math.min(d,p,h)));t<=v;t++)for(let n=Math.max(0,Math.ceil(Math.min(u,f,m)));n<=_;n++){let s=((n-u)*(h-d)-(t-d)*(m-u))/g,c=((f-u)*(t-d)-(p-d)*(n-u))/g;if(s<0||c<0||s+c>1)continue;let _=e[r*9+2]*(1-s-c)+e[i*9+2]*s+e[l*9+2]*c,v=t*192+n;_>o[v]&&(o[v]=_,a[v]=r+1)}}let l=new Float32Array(e.length/9*4),u=t=>a[t]?e[(a[t]-1)*9+8]:-1,d=new Uint8Array(a.length);for(let e=1;e<=7;e++){let t=d.slice();for(let n=0;n<a.length;n++){let r=u(n);if(r<0||r>=1.5||d[n]!==e-1)continue;let i=!0;for(let t of[-1,1,-192,192])if(u(n+t)!==r||d[n+t]<e-1){i=!1;break}i&&(t[n]=e)}d=t}let f=e=>{let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};for(let t=0;t<e.length/9;t++){let r=e[t*9+8];if(r>=1.5)continue;let i=s(t),a=c(t),o=Math.round(i),p=Math.round(a),m=p*192+o,h=(u(m)===r?d[m]:0)>=3?2:8,g=0,_=1/0,v=0;for(let e=-h;e<=h;e++)for(let s=-h;s<=h;s++){let c=(p+e)*192+o+s;if(u(c)!==r)continue;let m=(o+s-i)**2+(p+e-a)**2,h=(.002+.998*f(d[c]/3))/(.6+m)**2;d[c]>=2&&(_=Math.min(_,m));let y=Math.max(0,1-Math.abs(o+s-i))*Math.max(0,1-Math.abs(p+e-a));v+=y*f((d[c]-.65)/3.35),g+=h;for(let e=0;e<3;e++)l[t*4+e]+=n[c*4+e]*h}if(g>0){let e=f((10-Math.sqrt(_))/8);for(let n=0;n<3;n++)l[t*4+n]*=e/g;l[t*4+3]=v}}return l}var{sin:w,cos:T,PI:E,hypot:D,abs:O}=Math,k=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],A=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],j=(e,t)=>A(e,k(t,-1)),M=e=>k(e,1/(D(...e)||1)),N=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],P=(e,t,n)=>A(k(e,1-n),k(t,n));function F(e,t,n,r,i,a,o,s,c,l,u){let d=c*(.33+.67*w(E*i))*(1+.26*a*w(5*i+u)),f=a*d,p=O(d)<1e-4?a:w(f)/d,m=O(d)<1e-4?0:(1-T(f))/d,h=Math.max(0,(i-.64)/.36),g=l*h*h;return A(A(e,A(k(r,g),k(t,-.37*O(g)*h))),A(k(n,o*p),k(r,s+o*m)))}function I(e){function t(t,n){let r=t.length-1;for(let i=0;i<r;i++){let[r,a]=t[i],[o,s]=t[i+1];e(160,1,n,(e,t)=>{let n=e*E,i=r+(o-r)*t;return[-1.88+i*w(n),a+(s-a)*t,-.34+i*T(n)]})}}function n(e,t){let n=[];for(let t=0;t<=32;t++){let r=t/32;n.push([.765-e-.494*r*r*(3-2*r),-3.27+.69*r-.029*e/.026*w(r*E)])}return t?n.reverse():n}t([[.001,-4.526],[.52,-4.54],[.63,-4.55],[.69,-4.55],[.724,-4.537],[.75,-4.51],[.761,-4.48],[.765,-4.42],...n(0,!1),[.271,-2.305],[.282,-2.28],[.294,-2.268],[.294,-2.193],[.29,-2.182],[.278,-2.175],[.244,-2.175],[.235,-2.184],[.235,-2.26],[.244,-2.3],...n(.027,!0),[.738,-3.53]],11),t([[.738,-3.53],[.738,-4.354],[.731,-4.392],[.712,-4.421],[.686,-4.435],[.53,-4.439],[.001,-4.434]],12),t([[.738,-3.53],[.735,-3.545],[.728,-3.557],[.709,-3.563],[.68,-3.564],[.001,-3.564]],13)}var{PI:L,sin:R,cos:z,abs:B}=Math,V={nx:94,ny:44};function H(e,t,n,r,a){let o=709,s=()=>(o=o*16807%0x7fffffff)/0x7fffffff;function c(e){let t=M(N(e,B(e[1])>.95?[1,0,0]:[0,1,0])),n=N(e,t);return e=>A(k(t,z(e)),k(n,R(e)))}function l(t,n,r,i=[0,0,0],a=8.5){let o=c(M(j(n,t)));e(r<.01?6:14,r<.01?6:20,a,(e,a)=>A(A(P(t,n,a),k(i,R(L*a))),k(o(L*e),r*(1.05-.18*a+.09*z(6.28*a)+.042*R(21*e+a*5)+.032*R(13*e-17*a)))))}function u(t,n){let r=t.length-1,i=e=>{let n=Math.max(0,Math.min(r-1,Math.floor(e*r))),i=e*r-n,a=t[Math.max(0,n-1)],o=t[n],s=t[n+1],c=t[Math.min(r,n+2)];return A(P(o,s,i*i*(3-2*i)),A(k(j(s,a),.38*i*(1-i)**2),k(j(c,o),-.38*i*i*(1-i))))};return e(32,r*32,r>6?8:8.5,(e,t)=>{let a=M(j(i(t+1e-4),i(t-1e-4))),o=M(N(a,[0,0,1])),s=N(a,o),c=L*e,l=.19*Math.exp(-24*R(L*r*t)**2),u=n*(.98-.36*t+l+.045*R(7*c+23*t)+.039*z(11*c-t*r*11)+.032*R(52*r*t+c*3));return A(i(t),A(k(o,u*z(c)),k(s,u*R(c))))}),t}function d(t,n,r,i,a,o,c,u){let d=M(j(n,t)),f=M(N([0,0,1],d)),p=N(d,f),m=P(t,n,.112);l(t,m,.014,[0,.016,0],9.6);let h=s()*6;e(42,136,2+s(),(e,t)=>{let s=Math.max(0,R(L*t)),l=i+.48*o*(t-.44)+.059*R(6*t+h),g=A(k(f,z(l)),k(p,R(l))),_=N(d,g),v=A(P(m,n,t),k(A([0,a,0],k(p,.13*R(h))),s)),y=.76+.076*R(h),b=Math.min(1,Math.max(0,(t-y)/(1-y))),x=r*(1.055+.1*z(h))*s**(.52+.057*R(h))*(1.02+.11*R(h+.8)*(2*t-1))*(1-.58*b*b*(3-2*b)),S=(t*31+.23*R(13*t+h)+.31*e+1)%1,C=1+.021*R(16*t+h)*e+.035*R(h+5*t)*e-.033*S*B(e)**9,w=B(e),T=2*L*(7.6*t-1.18*w+.51*w*w+.2*e+.08*R(15*t+h)),E=(.185+.102*R(h))*w-.239*e*e+.054*R(13*t+h+e)*e*e+.031*R(22*t+e*4)*w**3-.024*z(T)*w*(1-w)+.032*Math.exp(-28*w);return F(v,d,g,_,t,e,x*C,x*E,c,u,h)})}let f=new Map,p=t.length,m=n.length;function h(r,i,a,o,s=!1){let u=M(i),d=c(u),h=d(L+o),g=N(u,h),_=e=>A(A(k(h,t[e]),k(g,t[e+1])),k(u,t[e+2]));if(!s){let e=t.length/9;f.set(e,p/9);for(let e=0;e<p;e+=9)t.push(...A(r,k(_(e),a)),..._(e+3),t[e+6],t[e+7],t[e+8]<1.5?t[e+8]+(o>0?.117:.239):t[e+8]);for(let t=0;t<m;t++)n.push(e+n[t])}let v=A(r,k(u,-.39*a));l(v,A(r,k(u,-.27*a)),.063*a,[0,0,0],9.6);for(let t=0;t<8;t++)e(22,14,1.88,(e,n)=>{let r=n*(1-.45*e*e);return A(v,k(A(k(d(t*2.4+e*.83),.032+(.31-t*.022)*r),k(u,.14*r*r-.009*t)),a))});return v}function g(t,n,r){let i=M(n),a=c(i);e(28,18,1.63,(e,n)=>A(t,k(A(k(i,n),k(a(L*e),.373*Math.max(0,R(L*n))**.69)),r)));for(let n=0;n<10;n++){let o=n>=5;e(28,22,o?1.89:1.62,(e,s)=>{let c=(o?.59-.16*e*e:1.008-.16*e*e-.014*n)*s,l=2.4*n+e*1.03+c*(o?.1:.98),u=.38*Math.max(0,R(L*c))**.69+s*(.018+.009*e+(o?.05:.004*n));return A(t,k(A(k(i,c),k(a(l),u)),r))})}}let _=h([-1.36,1.04,-.51],[-.58,.68,.62],.87,.96),v=h([1.66,-.18,-.24],[.68,.43,.59],.71,-1.2),y=h([0,0,0],[0,0,1],1,0,!0),b=u([[.96,-4.35,-.3],[.72,-3.52,-.32],[.63,-2.84,-.35],[.56,-2.24,-.36],[.42,-1.87,-.35],[.13,-1.47,-.39],[-.09,-.97,-.44],[-.56,-.45,-.5],[-.95,.06,-.61],_],.069),x=u([b[5],[.81,-1.19,-.53],[1.05,-1.03,-.59],[1.28,-.77,-.69],v],.045);u([b[7],[-.23,-.22,-.45],y],.041);let S=u([b[6],[-.62,-1.01,-.29],[-1.1,-.86,-.18]],.028),C=A(S[2],[.006,.126,.079]),w=A(x[2],[.08,.072,.122]);l(S[2],C,.021,[0,0,0],9.4),l(x[2],w,.018,[0,0,0],9.4),g(C,[-.75,.61,.46],.6),g(w,[.83,.06,.42],.4);let T=A(b[8],[-.07,.096,.087]);l(b[8],T,.014,[0,0,0],9.6),g(T,[-.89,.28,.49],.32),d(_,[-2.66,.12,-1.29],.265,.42,.22,-1.38,.17,.035),d(b[8],[-2.12,-.51,-1.34],.278,-.6,.02,1.15,.46,-.05),d(b[8],[-.42,1.47,-.8],.32,.54,.11,1.16,.19,.065),d(b[7],[.88,1.29,-.93],.33,-.78,.34,-1.72,-.12,-.018),d(S[2],[-2.42,-1.44,-.48],.27,.92,.15,1.29,.75,.153),d(S[1],[-1.65,-1.94,.08],.33,-.41,.13,-1.3,.085,-.052),d(b[5],[-.58,-2.62,-.02],.31,.72,.19,1.37,.32,-.08),d(x[1],[2.22,-1.99,-.19],.3,-.81,.16,-1.37,-.04,-.067),d(x[2],[2.65,-1.21,-1.08],.34,.73,.07,1.18,.17,.043),d(x[3],[.76,.89,-1.15],.31,-1.02,.19,-1.2,.56,.135),d(v,[2.33,1.03,-1.02],.38,.88,.2,1.35,.12,-.026),d(x[1],[.916,-2.43,-.89],.252,-.63,.05,1.31,.14,.032);let E=[];function D(n,r,o,s,c,l,u,d){let[f,p]=i(n,0,0),[m,h]=i(n,0,1),g=Math.atan2(h-p,m-f),_=Math.hypot(m-f,h-p),{nx:v,ny:y}=V;function b(e,t){let[a,m]=i(n,e,t),h=(a-f)*z(g)+(m-p)*R(g),v=(m-p)*z(g)-(a-f)*R(g),y=.5*_,b=.38+.02*R(n),x=.008+.992*t,S=2.1,C=(L-S)*x,w=y*(1-z(C)+x*(z(S*e)-z(S))),T=-b*(e*R(C)+x*(R(S*e)-e*R(S))),E=Math.min(1,(1-B(e))/.48),D=.78*t*E*E*(3-2*E),O=w+D*(h-w),k=Math.max(0,1-O/(.66*_)),A=(T+D*(v-T))*(1-(.45+.08*z(n))*k**2),j=O-.47*_,M=A/.41,N=O/_,P=Math.max(0,(N-.59)/.41),F=Math.max(0,Math.sign(u)*M-.08),I=.48+.17*R(n),V=B(u)*F**2*Math.exp(-12*(N-I)**2),H=.58*u*M*(N-.43),U=R(5*M+3*N+n),W=.018*R(7*M+n+3*N)+.009*R(14*M-2*N)+.004*z(29*e),G=l*(M*M+.9*(N-.43)**2)+V+H+d*P**2*(.7+.3*U)+.032*U*R(L*N)+W*t*t+.023*R(n+4*N)*M+.042*Math.max(0,1-3*N)**2,K=A*1.12-.34*B(V)*Math.sign(M),q=j-.4*B(d)*P**3;return[r+c*(q*z(s)-K*R(s)),c*G,o+c*(q*R(s)+K*z(s))]}let x=1/0;for(let e=0;e<=v;e++)for(let t=0;t<=y;t++)x=Math.min(x,b(2*e/v-1,t/y)[1]);E.push({start:t.length/9,source:a[n],length:(v+1)*(y+1)}),e(v,y,1.31+n*.013,(e,t)=>{let n=b(e,t),r=n[1]-x;return n[1]=-4.5498+r*r/(r+.029),n})}D(7,-1.87,.03,-2.68,1.13,.044,-.16,.098),D(10,-1.06,1.05,-1.94,1.21,.062,.22,.031),D(9,-.05,2.14,2.52,1.16,-.069,.09,-.036),D(1,2.12,-.02,-2.17,.985,.055,-.13,.086),f.set(0,p/9);let O=new Float32Array(t.length/9*4);for(let[e,n]of f)for(let i=0;i<n;i++)O[4*(e+i)]=t[9*i],O[4*(e+i)+1]=t[9*i+1],O[4*(e+i)+2]=r[i*4+3],O[4*(e+i)+3]=r[i*4+1]+.5*r[i*4+2];for(let{start:e,source:t,length:n}of E)O.copyWithin(e*4,t*4,(t+n)*4);return O}var{sin:U,cos:W,abs:G,pow:K}=Math;function q(e){let t=253,n=()=>(t=t*16807%0x7fffffff)/0x7fffffff,r=[],a=[],o=1.21,s=-.2;function c(t,n,i,c,l=!1){let u=(t,n)=>{let r=c(t,n);if((i<1.5||i>=3&&i<8)&&(r[2]=s+o*(r[2]-s)),l){let t=(Math.atan2(-r[1],r[0])/(2*Math.PI)+1)*e.radius.length,n=Math.floor(t),i=1+(e.radius[n%e.radius.length]*(1-t+n)+e.radius[(n+1)%e.radius.length]*(t-n)-1)*Math.min(1,Math.max(0,(Math.hypot(r[0],r[1])-.66)*6));r[0]*=i,r[1]*=i}return r},d=r.length/9;for(let e=0;e<=n;e++)for(let o=0;o<=t;o++){let s=2*o/t-1,c=e/n,l=u(s,c),f=u(s+2e-4,c),p=u(s,c+2e-4);for(let e=0;e<3;e++)f[e]-=l[e],p[e]-=l[e];let m=f[1]*p[2]-f[2]*p[1],h=f[2]*p[0]-f[0]*p[2],g=f[0]*p[1]-f[1]*p[0],_=Math.hypot(m,h,g)||1;r.push(...l,m/_,h/_,g/_,s,c,i);let v=d+e*(t+1)+o;o*e&&a.push(v-t-2,v-1,v,v-t-2,v,v-t-1)}}let l=[];for(let e=0;e<13;e++){l.push(r.length/9);let t=n();c(V.nx,V.ny,t,(t,n)=>{let r=i(e,t,n),a=n**9,o=Math.exp(-(((t-.51*U(e*9.13))/.043)**2)),s=a*(.0024*U(46*t+e)+.0017*U(87*t-e)-.009*o);return r[0]*=1+s,r[1]*=1+s,r[2]+=a*(.003*U(39*t+2*e)+.006*o),r},e!==10)}c(120,32,.58,(e,t)=>{let n=e*Math.PI,r=U(5*n+.36*t),i=.036+.082*t+.07*t**3+.008*r*t;return[i*W(n),-.077+i*U(n),-.286+.35*t+.024*r*t*t]});for(let[e,[t,r,i,a,o,s,l]]of[[128,87,103,113,369,149,96],[143,100,104,136,372,154,98],[177,67,47,153,301,159,53],[185,94,13,166,288,159,96],[167,106,43,278,327,232,112],[217,121,43,286,229,216,119],[168,176,32,107,357,119,161],[190,156,25,115,385,113,133],[213,178,128,239,366,220,177],[133,196,57,49,340,116,220],[144,228,86,52,349,144,193],[143,288,133,95,387,67,226],[185,271,51,136,397,125,175],[196,253,26,144,358,76,184],[336,184,57,315,295,289,267],[367,198,78,394,396,358,250],[378,198,102,398,396,377,189],[356,242,100,350,278,398,233],[320,249,18,392,281,377,267],[331,348,151,320,504,390,300],[357,362,169,342,515,437,350],[306,366,95,254,453,303,385],[324,361,67,245,484,353,363],[340,366,107,265,445,349,399],[356,387,32,350,516,382,399],[339,418,5,321,542,346,414],[79,414,70,94,452,55,486],[91,440,64,90,529,115,466],[113,439,36,130,525,61,461],[84,465,149,81,516,109,477],[157,446,45,133,528,90,503],[146,500,63,102,519,122,504]].entries()){let u=e<14?0:e<19?1:e<26?2:3,f=[172,238,261,176][u]+(n()-.5)*31,p=[411,420,471,464][u]+(n()-.5)*22,m=.337+.06*n()+e%12*.002,h=.0046+.0023*n(),g=(e,t,n,r,i)=>(1-i)**3*e+3*i*(1-i)**2*t+3*i*i*(1-i)*n+i**3*r;function _(e){return[(g(f,a,s,t,e)-220)/1012,(354-g(p,o,l,r,e))/1012,.01+m*(1-Math.max(0,1-e)**1.6)]}c(14,36,3+n(),(e,t)=>{let[n,r,i]=_(t),a=_(Math.min(1,t+.001)),o=_(Math.max(0,t-.001)),s=a[0]-o[0],c=a[1]-o[1],l=a[2]-o[2],u=Math.hypot(s,c)||1,d=Math.hypot(u,l),f=h*((.7+.3*Math.min(1,(1-t)*9))*(1+1.15*(1-t)**3+.06*U(e*16+t*5))),p=f*U(e*Math.PI),m=f*W(e*Math.PI);return[n-m*c/u-p*s*l/(u*d),r+m*s/u-p*c*l/(u*d),i+p*u/d]});let[v,y,b]=_(1),x=-i*Math.PI/180,S=.0158+.004*n(),C=n()*6.28;d(4.15,[v,y,b+.004],.008,.008,.008,12);for(let e of[-1,1])c(20,18,4+n(),(t,n)=>{let r=S*W(Math.PI*n),i=Math.max(0,U(Math.PI*n))**.82*(.0063+.001*U(n*14+C)+7e-4*U(t*14+n*20)),a=e*(.004+.001*n)+i*W(Math.PI*t)+.003*U(n*3.14+C);return[v+r*W(x)-a*U(x),y+r*U(x)+a*W(x),b+.006+i*U(Math.PI*t)+.16*r]})}let u=(e,t,n)=>[(e-220)/1012,(354-t)/1012,n];c(144,36,6.1,(e,t)=>{let n=e*Math.PI,r=.005*U(13*n+t*2)+.003*U(23*n),i=.014+.064*t+r*t;return[i*W(n),-.078+i*U(n)*.85,.011+.055*t+.016*U(5*n)*t+r-.038*t**7]});function d(e,t,n,r,i,a=14){c(a,Math.ceil(a*.7),e,(e,a)=>{let o=Math.PI*e,s=Math.PI*a;return[t[0]+n*U(s)*W(o),t[1]+r*U(s)*U(o),t[2]+i*W(s)]})}d(6.4,u(215,424,.036),.034,.029,.036);for(let[e,t,n,r,i,a]of[[178,422,176,109,39,.226],[190,412,214,166,30,.205],[260,444,336,316,34,.177],[305,479,353,356,30,.211],[192,459,151,499,18,.136],[238,423,297,300,29,.179]])c(36,38,3.65,(o,s)=>{let c=U(o*1.56),l=s*(.54+.46*W(o*1.56)),d=i*(.16+.89*U(l*2.4));return u(e+(n-e)*l+d*c,t+(r-t)*l+6*U(o*3)*s,.014+a*l-.021*c*c+.004*U(7*o+l))});c(42,52,7.2,(e,t)=>{let n=Math.PI*e,r=(.021-.012*t+.002*U(3*n+t*3))*(1+.032*U(13*n));return u(211+99*t+1012*r*W(n)-8*U(6*t),424-113*t-8*U(Math.PI*t)+1012*r*U(n),.082+.289*t)});for(let e=0;e<3;e++){let t=e*2.094;d(5.3,u(310+5*W(t),311+6*U(t),.371),.0045,.005,.005)}c(88,12,7.7,(e,t)=>{let n=e*Math.PI,r=.022+.007*t+.004*U(5*n);return[.001+r*W(n),-.061+r*U(n)*.84,.098+.022*t+.013*U(2*n+.4)]});for(let[e,t,n,r,i,a,o,s,l]of[[206,411,197,380,149,358,.15,8,4.1],[219,432,180,372,190,403,.19,4,7.8],[225,420,276,401,258,378,.115,6,7.8],[285,335,213,370,230,236,.24,5,3.8],[221,376,246,303,308,297,.23,3,3.7],[161,402,165,310,144,274,.17,7,3.6],[258,451,285,468,319,433,.174,5,3.6]])d(l,u(i,a,o+.016),s/1012,s/1012,s/1012),d(l,u(e,t,o-.09),s/1012,s/1012,s/1012),c(14,36,l,(c,l)=>{let d=c*Math.PI,f=s*(1+.32*U(l*4)),p=e*(1-l)**2+2*n*l*(1-l)+i*l*l,m=t*(1-l)**2+2*r*l*(1-l)+a*l*l;return u(p+W(d)*f,m+U(d)*f,o-.09*(1-l)**2+.016*l)});let f=[];for(let e=0;e<a.length;e+=3){let t=a[e]*9,n=a[e+1]*9,i=a[e+2]*9;Math.abs(r[t])<.16&&Math.abs(r[t+1])<.19&&f.push([t,n,i])}function p([e,t,n]){let i=1/0,a=n;for(let[c,l,u]of f){let d=e-r[c],f=t-r[c+1],p=r[l]-r[c],m=r[l+1]-r[c+1],h=r[u]-r[c],g=r[u+1]-r[c+1],_=p*g-m*h;if(Math.abs(_)<1e-12)continue;let v=(d*g-f*h)/_,y=(f*p-d*m)/_;if(v<0||y<0||v+y>1)continue;let b=r[c+2]*(1-v-y)+r[l+2]*v+r[u+2]*y,x=s+(b-s)/o;Math.abs(x-n)<i&&(i=Math.abs(x-n),a=x)}return[e,t,a]}for(let[e,t,r]of[[252,441,.117],[238,447,.106],[282,404,.156],[187,414,.12],[329,420,.395],[143,498,.413]])for(let i=0;i<23;i++){let i=n()*6.28,a=n()**1.7*14,o=65e-5+.0013*n();d(4.8,p(u(e+a*W(i),t+a*U(i),r+n()*.004)),o,o*.84,o,6)}let m=H(c,r,a,C(new Float32Array(r),new Uint32Array(a),e.pigment),l);return I((e,t,n,r)=>c(e,t,n,(e,t)=>{let n=r(e,t);return n[0]+=2.48,n})),{localCoords:m,vertices:new Float32Array(r),indices:new Uint32Array(a)}}function J(e,t){let n=t.length/3,r=2e-6,i=new Float32Array(n*6),a=new Uint32Array(n);for(let r=0;r<n;r++){a[r]=r;for(let n=0;n<3;n++){let a=e[9*t[r*3]+n],o=e[9*t[r*3+1]+n],s=e[9*t[r*3+2]+n];i[6*r+n]=Math.min(a,o,s),i[6*r+n+3]=Math.max(a,o,s)}}let o=new Float32Array(16*n),s=new Uint32Array(o.buffer),c=0;function l(e,t,n){let u=c++*8,d=1/0,f=1/0,p=1/0,m=-1/0,h=-1/0,g=-1/0;for(let n=e;n<t;n++){let e=a[n]*6;d=Math.min(d,i[e]),f=Math.min(f,i[e+1]),p=Math.min(p,i[e+2]),m=Math.max(m,i[e+3]),h=Math.max(h,i[e+4]),g=Math.max(g,i[e+5])}if(o[u]=d-r,o[u+1]=f-r,o[u+2]=p-r,o[u+4]=m+r,o[u+5]=h+r,o[u+6]=g+r,t-e<=3){s[u+3]=e,s[u+7]=t-e;return}let _=m-d,v=h-f,y=g-p,b=_>=v&&_>=y?0:v>=y?1:2,x=b===0?d+m:b===1?f+h:p+g,S=b===2,C=e;for(let n=e;n<t;n++){let e=6*a[n]+b;if(i[e]+i[e+3]<x!==S){let e=a[n];a[n]=a[C],a[C++]=e}}(C===e||C===t||n>34)&&(C=e+t>>>1),l(e,C,n+1),l(C,t,n+1),s[u+3]=c}l(0,n,0);let u=new Float32Array(n*12),d=new Uint32Array(u.buffer);for(let r=0;r<n;r++){let n=a[r]*3;for(let i=0;i<3;i++){let a=t[n+i],o=r*12+i*4;d[o+3]=a;for(let r=0;r<3;r++)u[o+r]=e[a*9+r]-(i?e[t[n]*9+r]:0)}}return{nodes:o.subarray(0,c*8),faces:u}}var Y=`modulepreload`,X=function(e){return`/camellia/`+e},Z={},Q={},ee=function(e){return e.pathname.endsWith(`.css`)},te=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},ne=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=X(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=ee(i);return te(Z,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?Q[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:Y,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete Q[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(Q[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})};async function $(e,t){e.addEventListener(`uncapturederror`,e=>{console.error(e.error.message)});let n=document.querySelector(`canvas`),r=n.getContext(`webgpu`),i=navigator.gpu.getPreferredCanvasFormat();r.configure({device:e,format:i});let a=e.createShaderModule({code:(t?.shader??`struct Node {\r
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
`+S}),o=e.createComputePipelineAsync({layout:`auto`,compute:{module:a,entryPoint:`trace`}}),s=e.createComputePipelineAsync({layout:`auto`,compute:{module:a,entryPoint:`traceCaustics`}}),l={buffer:e.createBuffer({size:589824,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST})},u=e.createRenderPipelineAsync({layout:`auto`,vertex:{module:a,entryPoint:`screen`},fragment:{module:a,entryPoint:`display`,targets:[{format:i}]}});async function m(t){let n=await createImageBitmap(await(await fetch(t)).blob()),r=e.createTexture({size:[n.width,n.height],format:`rgba8unorm`,usage:GPUTextureUsage.COPY_DST|GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.RENDER_ATTACHMENT});return e.queue.copyExternalImageToTexture({source:n},{texture:r},[n.width,n.height]),n.close(),r.createView()}let[h,g,_,v,y,b,C]=await Promise.all([o,u,s,t?.prepare(e),m(new URL(`/camellia/assets/veins-fbSyUCAU.webp`,``+import.meta.url)),m(new URL(`/camellia/assets/sprig-D6YJuyEW.webp`,``+import.meta.url)),fetch(x).then(e=>e.json()).then(q)]);function w(t){let n=e.createBuffer({size:t.byteLength,usage:GPUBufferUsage.STORAGE,mappedAtCreation:!0});return new Uint8Array(n.getMappedRange()).set(new Uint8Array(t.buffer,t.byteOffset,t.byteLength)),n.unmap(),{buffer:n}}let T={buffer:e.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST})},E={buffer:e.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST})},D={buffer:e.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST})},O=-1,k=!1,A={buffer:e.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST})},j=()=>document.body.classList.contains(`macro`),M=-.285,N=0,P=0,F=0,I=M,L,R=e.createSampler({minFilter:`linear`,magFilter:`linear`});function z(t){let n=e.createCommandEncoder();n.clearBuffer(l.buffer);let r=n.beginComputePass();r.setPipeline(_),r.setBindGroup(0,t),r.dispatchWorkgroups(192,192),r.end(),e.queue.submit([n.finish()])}let{geometry:B,uploadPigment:V,lightBind:H}=await async function(){let{vertices:t,indices:n,localCoords:r}=C,i=v?[...await v(t,n),{binding:8,resource:w(n)}]:function(e,t){let{faces:n,nodes:r}=J(e,t);return[{binding:1,resource:w(r)},{binding:2,resource:w(n)}]}(t,n);i.push({binding:3,resource:w(t)});let a=e.createBindGroup({layout:_.getBindGroupLayout(0),entries:[...i,{binding:13,resource:l},{binding:14,resource:D}]});return{geometry:i,uploadPigment:w(r),lightBind:a}}();n.dataset.bvh=t?`wide`:`binary`;let U=0;async function W(){let t=++U,{width:i,height:a}=n.getBoundingClientRect();if(!i||!a)return;n.dataset.samples=`0`;let o=Math.min(L||k?.68:2,Math.max(1,devicePixelRatio),Math.sqrt(32e5/(i*a)),e.limits.maxTextureDimension2D/Math.max(i,a)),s=n.width=Math.max(1,Math.round(i*o)),u=n.height=Math.max(1,Math.round(a*o)),m=j(),_=[c,Number(f),p[c]?.5:0,Number(d)];e.queue.writeBuffer(D.buffer,0,new Float32Array(_)),!k&&O!==_[1]&&(z(H),O=_[1]);let v=m?P:N,x=u*Math.max(.66,Math.min(1,1.08-130/a)),S=m?F:I,C=m?0:Math.min(1,Math.max(0,(M-I)/.53)),w=C*C*(3-2*C),W=Math.max(0,(-Math.sin(I)-.8)/.2),G=W*W*(3-2*W);e.queue.writeBuffer(E.buffer,0,new Float32Array([m?0:.46,m?0:-1.89,w,0])),e.queue.writeBuffer(A.buffer,0,new Float32Array([Math.sin(v),Math.cos(v),Math.sin(S),Math.cos(S)]));let K={buffer:e.createBuffer({size:s*u*16,usage:GPUBufferUsage.STORAGE})},q=e.createBindGroup({layout:h.getBindGroupLayout(0),entries:[{binding:0,resource:T},...B,{binding:4,resource:b},{binding:5,resource:R},{binding:6,resource:K},{binding:9,resource:V},{binding:10,resource:y},{binding:11,resource:A},{binding:12,resource:E},{binding:13,resource:l},{binding:14,resource:D}]}),J=e.createBindGroup({layout:g.getBindGroupLayout(0),entries:[{binding:0,resource:T},{binding:7,resource:K}]}),Y=document.body.classList.contains(`macro`)?4:1;for(let i=0;i<(L||k?3:192)&&t===U;i++){e.queue.writeBuffer(T.buffer,0,new Float32Array([s,u,m?Math.min(s,u)*.397*Y:Math.min(s/(6.82+2.28*G),x/(8.38+.45*w+1.12*G)),i]));let a=e.createCommandEncoder(),o=a.beginComputePass();o.setPipeline(h),o.setBindGroup(0,q),o.dispatchWorkgroups(Math.ceil(s/8),Math.ceil(u/8)),o.end();let c=i<8||(i+1)%4==0;if(c){let e=a.beginRenderPass({colorAttachments:[{view:r.getCurrentTexture().createView(),loadOp:`clear`,storeOp:`store`}]});e.setPipeline(g),e.setBindGroup(0,J),e.draw(3),e.end()}e.queue.submit([a.finish()]),c&&(await e.queue.onSubmittedWorkDone(),t===U&&(n.dataset.samples=String(i+1)))}K.buffer.destroy()}let G=0;function K(){n.dataset.samples=`0`,U++,clearTimeout(G),G=window.setTimeout(W,60)}let Y=e=>Math.min(.29,Math.max(-.29,e)),X=0;n.onpointerdown=e=>{if(e.button!==0||L)return;n.setPointerCapture(e.pointerId);let t=j()?P:N;L={x:e.clientX,y:e.clientY,yaw:t,pitch:j()?F:I,id:e.pointerId}},n.onpointermove=e=>{if(!L||L.id!==e.pointerId)return;let t=.9/Math.min(n.clientWidth,n.clientHeight),r=e.clientX-L.x,i=e.clientY-L.y;j()?(P=Y(L.yaw-r*t),F=Y(L.pitch-i*t)):(N=(L.yaw-r*2*Math.PI/n.clientWidth)%(2*Math.PI),I=Math.max(-Math.PI/2,Math.min(-.17,L.pitch-2*i/n.clientHeight))),X||=requestAnimationFrame(()=>{X=0,W()})},n.onlostpointercapture=e=>{L?.id===e.pointerId&&(L=void 0,cancelAnimationFrame(X),X=0,K())};let Z=()=>{L=void 0,cancelAnimationFrame(X),X=0,I=M,F=P=N=0,K()};n.ondblclick=Z,window.addEventListener(`keydown`,e=>{e.key===`Escape`&&Z()});let Q=0;window.addEventListener(`appearance`,()=>{k=!0,clearTimeout(G),clearTimeout(Q),n.dataset.samples=`0`,X||=requestAnimationFrame(()=>{X=0,W()}),Q=window.setTimeout(()=>{k=!1,W()},130)}),new ResizeObserver(K).observe(n),window.addEventListener(`magnification`,K)}(async function(){let e=await navigator.gpu?.requestAdapter();if(!e)throw Error(`WebGPU is unavailable. Use a WebGPU browser with hardware acceleration on localhost or HTTPS.`);if(new URLSearchParams(location.search).get(`bvh`)===`wide`&&e.features.has(`subgroups`)){let t;try{t=await e.requestDevice({requiredFeatures:[`subgroups`]});let n=await ne(()=>import(`./wide-DL1XvWpG.js`),[]);await $(t,n);return}catch(e){t?.destroy(),console.warn(`Wide BVH unavailable, using the binary renderer.`,e);let n=await navigator.gpu.requestAdapter();if(!n)throw e;await $(await n.requestDevice());return}}await $(await e.requestDevice())})().catch(e=>{console.error(e),document.body.textContent=e.message});