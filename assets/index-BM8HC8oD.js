(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})(),window.addEventListener(`keydown`,e=>{e.altKey||e.ctrlKey||e.metaKey||e.repeat||(e.key.toLowerCase()===`z`?c(!document.body.classList.contains(`macro`)):e.key===`Escape`&&c(!1))});var e=[`Pink`,`Yellow`,`White`,`Red`],t=document.querySelectorAll(`[data-hue]`),n=document.querySelector(`#age`),r=e.indexOf(`White`),i=document.querySelector(`#crystal`),a=!1,o=e.map(()=>!1);function s(){let i=e[r];n.setAttribute(`aria-pressed`,String(o[r])),t.forEach(e=>{let t=e.dataset.hue===i;e.setAttribute(`aria-pressed`,String(t))}),document.querySelector(`canvas`).setAttribute(`aria-label`,i+` camellias in window light in a water-filled glass bottle`)}t.forEach((e,t)=>{e.addEventListener(`click`,()=>{r=t,s(),window.dispatchEvent(new Event(`appearance`))})}),i.onclick=()=>{a=!a,i.setAttribute(`aria-pressed`,String(a)),window.dispatchEvent(new Event(`appearance`))},n.onclick=()=>{o[r]=!o[r],s(),window.dispatchEvent(new Event(`appearance`))},s();function c(e){document.body.classList.toggle(`macro`,e),window.dispatchEvent(new Event(`magnification`))}var l=`/camellia/assets/fit-DsY_Oaxx.json`,u=`@group(0) @binding(0) var<uniform> cam:vec4f;\r
struct Node {lo:vec3f,link:u32,hi:vec3f,count:u32}\r
struct Face {a:vec3f,i:u32,e:vec3f,j:u32,f:vec3f,k:u32}\r
@group(0) @binding(1) var<storage,read> nodes:array<Node>;\r
@group(0) @binding(2) var<storage,read> faces:array<Face>;\r
@group(0) @binding(3) var<storage,read> vertices:array<f32>;\r
@group(0) @binding(6) var<storage,read_write> accumulation:array<vec4f>;\r
@group(0) @binding(7) var<storage,read> image:array<vec4f>;\r
@vertex fn screen(@builtin(vertex_index) i:u32)->@builtin(position) vec4f{\r
 return vec4f(f32(i&1u)*4.-1.,f32(i&2u)*2.-1.,0.,1.);\r
}\r
@group(0) @binding(4) var sprigTexture:texture_2d<f32>;\r
@group(0) @binding(5) var linearSampler:sampler;\r
fn hash(p:vec2f)->f32{\r
 var q=fract(p.xyx*.1031);\r
 q+=dot(q,q.yzx+33.33);\r
 return fract((q.x+q.y)*q.z);\r
}\r
fn noise(p:vec2f)->f32{\r
 let i=floor(p);\r
 let a=fract(p);\r
 let t=a*a*(3.-2.*a);\r
 return mix(mix(hash(i),hash(i+vec2f(1,0)),t.x),mix(hash(i+vec2f(0,1)),hash(i+1.),t.x),t.y);\r
}\r
\r
// Pigment index, crystal toggle, aging, reserved.\r
@group(0) @binding(14) var<uniform> petals:vec4f;\r
struct Hit { distance:f32,index:u32,uv:vec2f }\r
fn intersect(o:vec3f,d:vec3f,shadow:bool)->Hit{\r
 var hit=Hit(10.,0u,vec2f(0));\r
 let inv=1./select(d,vec3f(1e-9),abs(d)<vec3f(1e-9));\r
 var i=0u;\r
 let end=nodes[0].link;\r
 while(i<end){\r
   let node=nodes[i];\r
   let a=(node.lo-o)*inv;\r
   let b=(node.hi-o)*inv;\r
   let l=min(a,b);\r
   let h=max(a,b);\r
   let inside=max(max(l.x,l.y),max(l.z,.00006))<=min(min(h.x,h.y),min(h.z,hit.distance));\r
   if(node.count==0u){\r
     i=select(node.link,i+1u,inside);\r
     continue;\r
   }\r
   i++;\r
   if(!inside){continue;}\r
   for(var t=node.link;t<node.link+node.count;t++){\r
     let tri=faces[t];\r
     let p=cross(d,tri.f);\r
     let det=dot(tri.e,p);\r
     if(abs(det)<1e-12){continue;}\r
     let delta=o-tri.a;\r
     let u=dot(delta,p)/det;\r
     let q=cross(delta,tri.e);\r
     let v=dot(d,q)/det;\r
     let dist=dot(tri.f,q)/det;\r
     if(u>=0. && v>=0. && u+v<=1. && dist>.00006 && dist<hit.distance){\r
       hit=Hit(dist,t,vec2f(u,v));\r
       if(shadow){return hit;}\r
     }\r
   }\r
 }\r
 return hit;\r
}\r
fn readVertex(i:u32)->vec3f{\r
 return vec3f(vertices[i],vertices[i+1u],vertices[i+2u]);\r
}\r
fn interpolate(f:Face,b:vec2f,k:u32)->vec3f{\r
 return readVertex(f.i*9u+k)*(1.-b.x-b.y)+readVertex(f.j*9u+k)*b.x+readVertex(f.k*9u+k)*b.y;\r
}\r
var<private> seed:u32;\r
fn random()->f32{\r
 seed=seed*747796405u+2891336453u;\r
 let w=((seed>>((seed>>28u)+4u))^seed)*277803737u;\r
 return f32((w>>22u)^w)*2.3283064e-10;\r
}\r
fn disk()->vec2f{\r
 let a=6.283185*random();\r
 return sqrt(random())*vec2f(cos(a),sin(a));\r
}\r
@group(0) @binding(9) var<storage,read> correction:array<vec4f>;\r
@group(0) @binding(10) var veinMap:texture_2d<f32>;\r
fn pigment(m:vec3f,xy:vec2f)->vec3f{\r
 let u=m.x;\r
 let v=m.y;\r
 var color:vec3f;\r
   if(m.z<2.){\r
     let fiber=noise(vec2f(u*48.,v*6.));\r
     color=mix(vec3f(.23,.29,.068),vec3f(.67,.73,.31),v);\r
     color=mix(color,vec3f(.96,.63,.53),smoothstep(.82,1.,v+.05*fiber));\r
     color+=.09*(fiber-.5)+.06*(noise(m.xy*83.)-.5);\r
   }else if(m.z<3.){\r
     let seedling=fract(m.z);\r
     let t=abs(u);\r
     let lateral=select(-u,u,seedling>.48);\r
     let coord=vec2f(.5+.445*lateral,.008+.68*v+.025*sin(6.*v+seedling*6.));\r
     var blade=textureSampleLevel(sprigTexture,linearSampler,clamp(coord,vec2f(.02,.004),vec2f(.98,.766)),0.).rgb;\r
     if(seedling<.82 && coord.x>.52){\r
       let other=textureSampleLevel(sprigTexture,linearSampler,vec2f(1.-coord.x,coord.y),0.).rgb;\r
       blade=mix(blade,other,smoothstep(.54,.665,coord.x)*smoothstep(.05,.36,coord.y));\r
     }\r
     let green=vec3f(.034,.127,.053)+blade*vec3f(.67,.73,.67);\r
     let edge=.016*smoothstep(.965,1.,t);\r
     color=green*mix(.72,1.15,seedling)+edge*vec3f(.86,1.,.15);\r
     color+=vec3f(.31,.29,.042)*exp(-t*82.)*(1.-v);\r
   }else if(m.z>=10.){\r
     color=vec3f(.71,.53,.29)*(.68+.2*cos(v*32.)+.15*noise(xy*180.));\r
   }else if(m.z>=9.){\r
     color=mix(vec3f(.26,.33,.082),vec3f(.49,.59,.13),v)*(.84+.19*noise(vec2f(u*14.,v*5.)));\r
   }else if(m.z>=8.){\r
     let length=v*select(5.83,select(.84,.105,m.z>8.6),m.z>8.2);\r
     let uv=vec2f(.5+.48*sin(3.14159*u+.45*sin(length*3.)),.84+.155*abs(fract(length*.5)*2.-1.));\r
     let bark=textureSampleLevel(sprigTexture,linearSampler,uv,0.).rgb;\r
     let grain=vec2f(u*15.+.47*sin(11.*length),length*9.);\r
     let ridge=noise(grain+.46*noise(grain*2.3));\r
     let fissure=1.-smoothstep(.11,.29,ridge);\r
     let flake=smoothstep(.68,.89,noise(grain*vec2f(.66,5.)));\r
     color=bark*vec3f(.96,.86,.73)*(.66+.59*ridge-.36*fissure);\r
     color+=vec3f(.25,.21,.16)*flake+.10*(noise(grain*4.8)-.5);\r
   }else if(m.z<4.){\r
     color=mix(vec3f(.86,.405,.32),vec3f(1.07,.76,.9),smoothstep(.005,.34,v));\r
   }else if(m.z>7.5){color=vec3f(1.1,.81,.63);\r
   }else if(m.z>7.){color=mix(vec3f(.94,.25,.45),vec3f(.98,.56,.56),v);\r
   }else if(m.z>6.){color=mix(vec3f(.71,.32,.11),vec3f(.93,.45,.48),v)*(.89+.22*noise(xy*427.));\r
   }else if(m.z>5.){color=vec3f(.5,.32,.11);}else{\r
     color=vec3f(.95,.55+.10*fract(m.z),.012)*(.9+.19*noise(xy*770.));\r
   }\r
   return pow(max(color,vec3f(.006)),vec3f(2.2));\r
}\r
@group(0) @binding(11) var<uniform> tilt:vec4f;\r
fn rotate(v:vec3f)->vec3f{\r
 let pitched=vec3f(v.x,tilt.w*v.y-tilt.z*v.z,tilt.z*v.y+tilt.w*v.z);\r
 return vec3f(tilt.y*pitched.x+tilt.x*pitched.z,pitched.y,tilt.y*pitched.z-tilt.x*pitched.x);\r
}\r
@group(0) @binding(12) var<uniform> frame:vec4f;\r
// Rectangular daylight source on the left wall, in world coordinates.\r
const windowCenter=vec3f(-6.3,.46,1.42);\r
const windowHalf=vec2f(3.8,2.56);\r
// High light through the upper panes projects the flowers beside the vase.\r
const sunDir=vec3f(-.452,1.,-.51);\r
fn shafts(p:vec3f)->f32{\r
 let pane=p.xz+(2.8-p.y)*sunDir.xz;\r
 let x=pane.x+.21*pane.y+2.16;\r
 let z=pane.y+2.15;\r
 let sky=(1.-smoothstep(2.02,2.88,abs(x)))*(1.-smoothstep(1.42,2.45,abs(z)));\r
 let gauze=.52+.42*smoothstep(-.5,.75,sin(x*2.9+.21));\r
 return sky*gauze;\r
}\r
fn directRay()->vec3f{\r
 let offset=disk()*.016;\r
 return normalize(sunDir+vec3f(offset.x,0.,offset.y))*9.;\r
}\r
fn sunColor(p:vec3f)->vec3f{\r
 return shafts(p)*vec3f(1.16,.892,.604);\r
}\r
fn windowSample()->vec3f{\r
 let yz=(2.*vec2f(random(),random())-1.)*windowHalf;\r
 return windowCenter+vec3f(0.,yz);\r
}\r
fn windowReflection(o:vec3f,d:vec3f)->vec3f{\r
 let t=(windowCenter.x-o.x)/min(-.0001,d.x);\r
 let uv=(o.yz+t*d.yz-windowCenter.yz)/windowHalf;\r
 let pane=1.-smoothstep(.975,1.03,max(abs(uv.x),abs(uv.y)));\r
 let sheer=(1.-smoothstep(1.,1.85,abs(uv.x)))*(1.-smoothstep(.91,1.21,abs(uv.y)));\r
 let rail=smoothstep(.012,.034,abs(uv.y-.23));\r
 let room=mix(vec3f(.079,.046,.025),vec3f(.22,.207,.18),smoothstep(-.46,.66,d.y));\r
 return room+(vec3f(3.3,3.48,3.71)*pane+1.38*sheer)*rail*smoothstep(.02,.2,-d.x);\r
}\r
// A softly focused plaster wall, with daylight diffused by a linen curtain.\r
fn roomWall(p:vec2f)->vec3f{\r
 let spill=exp(-.055*dot(p-vec2f(-3.,.62),p-vec2f(-3.,.62)));\r
 let plaster=.96+.054*noise(p*1.4)+.018*noise(p*18.);\r
 let wall=mix(vec3f(.037,.034,.03),vec3f(.234,.214,.181),spill)*plaster;\r
 let x=p.x+.025*p.y+.042*noise(p*.72);\r
 let folds=.62+.142*sin(6.*x+.49*sin(4.*x))+.093*sin(11.4*x+.18*p.y)+.05*sin(18.*x);\r
 let linen=vec3f(.72,.714,.66)*folds*(.66+.3*smoothstep(-4.,1.,p.y));\r
 return mix(linen,wall,smoothstep(-3.75,-3.28,x));\r
}\r
// Projected solid angle of the window, with diffuse bounce from warm walls.\r
fn windowIrradiance(ray:vec3f)->vec3f{\r
 let r2=dot(ray,ray);\r
 return vec3f(.966,.986,1.)*clamp(-ray.x*42./(r2*sqrt(r2)),0.,1.28);\r
}\r
// Stratify light selection over the accumulated samples independently per pixel.\r
var<private> lightPhase:f32;\r
fn chooseSun()->bool{\r
 lightPhase=fract(lightPhase+.618034);\r
 return lightPhase<.34;\r
}\r
@group(0) @binding(13) var<storage,read_write> flux:array<atomic<u32>>;\r
const bottleXZ=vec2f(.6,-.34);\r
const fluxOrigin=bottleXZ-vec2f(2.);\r
const glassIOR=1.515;\r
const glassAbsorption=vec3f(.68,.26,.44);\r
fn fresnelGlass(fromIOR:f32,toIOR:f32,cosine:f32)->f32{\r
 let r=(fromIOR-toIOR)/(fromIOR+toIOR);\r
 return r*r+(1.-r*r)*pow(1.-clamp(cosine,0.,1.),5.);\r
}\r
fn nextMedium(material:f32,entering:bool)->f32{\r
 let inside=select(1.333,glassIOR,material<12.5);\r
 let outside=select(1.,1.333,material>11.5 && material<12.5);\r
 return select(outside,inside,entering);\r
}\r
// Launch a stratified grid from the sun, covering the bottle's footprint.\r
// Record only redirected rays. Unobstructed sunlight is integrated by trace.\r
@compute @workgroup_size(8,8)\r
fn traceCaustics(@builtin(global_invocation_id) id:vec3u){\r
 seed=(id.y*1536u+id.x)*1999993u;\r
 let xz=bottleXZ-1.15+(vec2f(id.xy)+vec2f(random(),random()))/512.;\r
 var d=-normalize(directRay());\r
 var o=vec3f(xz.x,-4.55,xz.y)-9.*d;\r
 var energy=shafts(o+9.*d);\r
 var medium=1.;\r
 var glassHit=false;\r
 for(var i=0;i<16;i++){\r
   let hit=intersect(o,d,false);\r
   let toTable=(-4.55-o.y)/min(-.00001,d.y);\r
   if(toTable>=0. && toTable<hit.distance && d.y<0. && glassHit){\r
     let cell=vec2i(floor(((o+d*toTable).xz-fluxOrigin)*64.));\r
     if(all(cell>=vec2i(0)) && all(cell<vec2i(384))){\r
       atomicAdd(&flux[u32(cell.y*384+cell.x)],u32(energy*1024.+.5));\r
     }\r
     return;\r
   }\r
   if(hit.distance>=10.){return;}\r
   let f=faces[hit.index];\r
   let material=vertices[f.i*9u+8u];\r
   let pos=o+d*hit.distance;\r
   if(material<10.5){\r
     if(material>=1.8){return;}\r
     energy*=select(.095,.78,petals.y>0.);\r
     o=pos+d*.0002;\r
     continue;\r
   }\r
   glassHit=true;\r
   let normal=normalize(interpolate(f,hit.uv,3u));\r
   let entering=dot(normal,d)<0.;\r
   let n=select(-normal,normal,entering);\r
   let next=nextMedium(material,entering);\r
   let r0=(medium-next)/(medium+next);\r
   let fresnel=r0*r0+(1.-r0*r0)*pow(1.-clamp(-dot(n,d),0.,1.),5.);\r
   let through=refract(d,n,medium/next);\r
   if(medium>1.){energy*=exp(-select(.058,.39,medium>1.4)*hit.distance);}\r
   if(dot(through,through)<.1 || random()<fresnel){\r
     d=reflect(d,n);\r
     o=pos+n*.00014;\r
   }else{\r
     d=through;\r
     medium=next;\r
     o=pos-n*.00014;\r
   }\r
 }\r
}\r
fn causticLight(pos:vec3f)->f32{\r
 let uv=(pos.xz-fluxOrigin)*64.-.5;\r
 let cell=vec2i(floor(uv));\r
 if(any(cell<vec2i(1)) || any(cell>=vec2i(382))){return 0.;}\r
 var sum=0.;\r
 var norm=0.;\r
 for(var y=-1;y<=2;y++){\r
   for(var x=-1;x<=2;x++){\r
     let texel=cell+vec2i(x,y);\r
     let delta=vec2f(texel)-uv;\r
     let w=exp(-dot(delta,delta)*.96);\r
     sum+=w*f32(atomicLoad(&flux[u32(texel.y*384+texel.x)]));\r
     norm+=w;\r
   }\r
 }\r
 // 512 rays / world unit and 64 cells / world unit on each axis.\r
 return sum/(norm*64.*1024.);\r
}\r
fn tabletop(pos:vec3f)->vec3f{\r
 let q=pos.xz-vec2f(.6,-.34);\r
 let r=length(q);\r
 let direct=chooseSun();\r
 let ray=select(windowSample()-pos,directRay(),direct);\r
 let l=normalize(ray);\r
 let hit=intersect(pos+.0002*vec3f(0,1,0),l,false);\r
 var lit=1.;\r
 if(hit.distance<min(10.,length(ray))){\r
   let material=vertices[faces[hit.index].i*9u+8u];\r
   lit=select(.022,select(.095,.62,petals.y>0.),material<1.8);\r
   if(material>10.){lit=select(.57,0.,direct);}\r
 }\r
 let contact=1.-.55*exp(-pow(abs(r-.69)*16.,2.))-.26*exp(-r*r*2.);\r
 let z=q.y+.063*noise(q*vec2f(.39,1.18))+.012*sin(q.x*1.6);\r
 let grain=.68+.28*noise(vec2f(q.x*.39,z*6.))+.21*noise(vec2f(q.x*1.7,z*28.))+.11*noise(q*134.);\r
 let oak=vec3f(.43,.244,.123)*grain;\r
 let light=select(windowIrradiance(ray)/.66,sunColor(pos)/.34,direct);\r
 let focused=causticLight(pos)*normalize(sunDir).y*vec3f(1.16,.892,.604);\r
 let diffuse=vec3f(.141,.112,.095)+light*l.y*lit+focused;\r
 let polish=.038*exp(-.21*abs(q.x+2.))*lit;\r
 let nearShade=1.-.62*exp(-hit.distance*14.);\r
 return nearShade*contact*(oak*diffuse+polish);\r
}\r
// Reference relief is sampled only on reliably visible tissue. In the\r
// occluded shoulders use the uninterrupted fan above the source flower centre.\r
fn petalRelief(xy:vec2f,m:vec3f,confidence:f32)->f32{\r
 let uv=vec2f(.456+(.065+.055*m.y)*m.x+.009*sin(27.*m.z),.30-.204*m.y);\r
 let silk=textureSampleLevel(veinMap,linearSampler,uv,0.).r;\r
 let grain=textureSampleLevel(veinMap,linearSampler,xy*vec2f(.49393,-.49393)+.5,0.).r;\r
 return mix(silk,grain,confidence)-.502;\r
}\r
// Compensate for the warm window and keep pale rims distinct from the throat.\r
fn petalTint(t:f32)->vec3f{\r
 switch u32(petals.x) {\r
   case 0u:{return mix(vec3f(1.08,.425,.73),vec3f(1.04,.83,1.13),t);}\r
   case 1u:{return mix(vec3f(1.04,.68,.075),vec3f(.98,1.,.57),t);}\r
   case 2u:{return mix(vec3f(.98,.87,.85),vec3f(.91,1.,1.14),t);}\r
   default:{return mix(vec3f(.55,.002,.008),vec3f(.93,.013,.091),t);}\r
 }\r
}\r
fn radiance(origin:vec3f,dir:vec3f)->vec3f{\r
 var o=origin;\r
 var d=dir;\r
 var result=vec3f(0);\r
 var weight=vec3f(1);\r
 var bounce=0;\r
 var medium=1.;\r
 var reflected=false;\r
 for(var step=0;step<16;step++){\r
   if(bounce>=3){break;}\r
   let hit=intersect(o,d,false);\r
   if(step==0){\r
     // Single scattering by fine dust along the visible length of the camera ray.\r
     let span=min(hit.distance,7.);\r
     let air=o+d*span*random();\r
     let haze=span*.004*shafts(air)*exp(-.21*(air.x+3.));\r
     result+=vec3f(1.,.82,.54)*haze;\r
   }\r
   if(hit.distance>=10.){\r
     if(bounce==0){\r
         if(reflected){return result+weight*windowReflection(o,d);}\r
         let farPoint=o+d*((8.2+select(0.,2.4,step==0))/max(.25,length(d.xz)));\r
         let wall=roomWall(vec2f(dot(farPoint.xz,vec2f(tilt.y,-tilt.x)),farPoint.y));\r
         let horizon=smoothstep(-4.66,-4.44,farPoint.y+4.2*(-tilt.z-.16));\r
         if(horizon>=1.){return result+weight*wall;}\r
         let t=(-4.55-o.y)/min(d.y,-.00001);\r
         return result+weight*mix(tabletop(o+max(t,0.)*d),wall,horizon);\r
       }\r
       let bounceLight=mix(vec3f(.172,.117,.074),vec3f(.39,.38,.363),smoothstep(-.78,.87,d.y));\r
       return result+weight*bounceLight;\r
   }\r
   let pos=o+hit.distance*d;\r
   let f=faces[hit.index];\r
   let m=interpolate(f,hit.uv,6u);\r
   let face=normalize(cross(f.e,f.f));\r
   let ng=select(face,-face,dot(d,face)>0.);\r
   let smoothN=normalize(interpolate(f,hit.uv,3u));\r
   var n=select(smoothN,-smoothN,dot(smoothN,ng)<0.);\r
   let petal=m.z<1.8;\r
   let leaf=m.z>=2. && m.z<3.;\r
   if(m.z>10.5){\r
     // Interfaces: outer glass/air, submerged glass/water, water/air.\r
     let next=nextMedium(m.z,dot(smoothN,d)<0.);\r
     let ratio=medium/next;\r
     let fresnel=fresnelGlass(medium,next,dot(-d,n));\r
     let through=refract(d,n,ratio);\r
     if(medium>1.4){weight*=exp(-glassAbsorption*hit.distance);}\r
     else if(medium>1.2){weight*=exp(-vec3f(.077,.031,.023)*hit.distance);}\r
     if(step==0 && dot(through,through)>.1){\r
       // Resolve the front pane deterministically to avoid sparse bright noise.\r
       result+=weight*fresnel*windowReflection(pos,reflect(d,n));\r
       weight*=1.-fresnel;\r
       d=through;\r
       medium=next;\r
       o=pos-.00014*ng;\r
     }else if(dot(through,through)<.1||random()<fresnel){\r
       reflected=true;\r
       d=reflect(d,n);\r
       o=pos+.00014*ng;\r
     }else{\r
       d=through;\r
       medium=next;\r
       o=pos-.00014*ng;\r
     }\r
     continue;\r
   }\r
   var paint=correction[f.i]*(1.-hit.uv.x-hit.uv.y)+correction[f.j]*hit.uv.x+correction[f.k]*hit.uv.y;\r
   let localXY=select(pos.xy,paint.xy,m.z<1.5);\r
   var albedo=vec3f(0);\r
   if(!petal){albedo=pigment(m,localXY);}\r
     if(petal){\r
       let id=m.z*73.1;\r
       let detail=petalRelief(localXY,m,paint.z);\r
       let tissue=m.xy+vec2f(id,0.);\r
       let wash=noise(tissue*vec2f(5.,4.))-.5;\r
       let streak=noise(tissue*vec2f(72.,5.))-.5;\r
       let fleck=noise(tissue*vec2f(258.,197.))-.5;\r
       let lift=clamp(.21*paint.w,-.066,.056);\r
       let cream=smoothstep(.05,.9,m.y+.12*wash+.068*streak);\r
       let tint=petalTint(cream);\r
       let blush=vec3f(.041,-.051,-.13)*(wash+.24*sin(28.*m.z));\r
       albedo=(tint+blush+lift)*(1.+vec3f(.53,.78,.92)*detail+.075*streak+.079*fleck);\r
       // Scattered amber bruising at exposed rims and a few grains near the throat.\r
       let nick=noise(tissue*vec2f(24.,8.));\r
       let fallen=m.z>1.3 && m.z<1.5;\r
       let age=select(smoothstep(.56,.91,length(localXY))*select(1.,.16,m.z>1.5),1.38,fallen);\r
       if(fallen){\r
         albedo=mix(albedo,vec3f(.92,.78,.565),.49*(1.-cream));\r
         albedo*=mix(vec3f(.76,.68,.49),vec3f(.91,.857,.793),cream)*(1.+.31*detail);\r
         albedo*=1.-vec3f(.14,.23,.35)*smoothstep(.81,1.,m.y+.12*wash);\r
       }\r
       let worn=smoothstep(.953,1.,m.y+.016*fleck)*smoothstep(.61,.91,nick)*age;\r
       let freckle=smoothstep(.82,.99,noise(tissue*vec2f(126.,93.)))*smoothstep(.68,.93,nick)*age;\r
       albedo*=1.-vec3f(.32,.54,.63)*freckle;\r
       albedo=mix(albedo,vec3f(.45,.205,.067),worn*.77);\r
       if(m.y<.35 && hash(floor(tissue*390.))>.997){albedo=vec3f(.98,.43,.043);}\r
       // Convert the height difference along the mesh to a world-space slope.\r
       let de=correction[f.j].xy-correction[f.i].xy;\r
       let df=correction[f.k].xy-correction[f.i].xy;\r
       let me=readVertex(f.j*9u+6u)-readVertex(f.i*9u+6u);\r
       let mf=readVertex(f.k*9u+6u)-readVertex(f.i*9u+6u);\r
       let he=petalRelief(localXY+de,m+me,paint.z)-detail;\r
       let hf=petalRelief(localXY+df,m+mf,paint.z)-detail;\r
       let slope=(he*cross(f.f,n)+hf*cross(n,f.e))/max(length(cross(f.e,f.f)),.000003);\r
       n=normalize(n-clamp(slope*.00182,vec3f(-.075),vec3f(.075))*sign(dot(n,face)));\r
     }else if(leaf){\r
       let side=abs(m.x);\r
       let ribs=6.283185*(7.6*m.y-1.18*side+.51*side*side+.2*m.x);\r
       let vein=pow(max(0.,cos(ribs)),12.)*side*(1.-side);\r
       let pores=noise(m.xy*vec2f(215.,380.));\r
       albedo=albedo*vec3f(.89,.84,1.14)+vec3f(.003,.007,.008);\r
       albedo+=vec3f(.06,.08,.013)*vein;\r
       let micro=vec3f(noise(m.xy*vec2f(22.,44.)),noise(m.yx*vec2f(36.,28.)),pores)-.5;\r
       n=normalize(n+.112*micro);\r
     }else if(m.z>=3.&&m.z<4.){albedo=vec3f(.98,.78,.43)*(.65+.4*albedo.r);}\r
     else if(m.z>=4.&&m.z<5.){\r
       let pollen=noise(m.xy*vec2f(61.,37.));\r
       albedo=vec3f(1.04,.21+.33*albedo.g,.009)*(.69+.51*pollen);\r
     }else if(m.z>6.&&m.z<7.){albedo=vec3f(.71,.32,.046)*(.5+.65*albedo.r);}\r
     else if(m.z>=7.&&m.z<8.){albedo=vec3f(.83,.69,.24)*(.61+.32*albedo.r);}\r
   if(petal){\r
     if(petals.z>0.){\r
       // Drying follows the fibres, starting along exposed rims.\r
       let uv=m.xy+vec2f(73.1*m.z,0.);\r
       let mottle=noise(uv*vec2f(9.,6.));\r
       let grain=noise(uv*vec2f(86.,55.));\r
       let age=petals.z*select(select(1.,.35,m.z>1.5),1.32,m.z>1.3 && m.z<1.5);\r
       let exposed=m.y+.19*(mottle-.5)+.063*(grain-.5);\r
       let dry=smoothstep(1.03-.22*age,1.12-.18*age,exposed);\r
       let speck=smoothstep(.75,.94,grain)*smoothstep(.53,.84,mottle);\r
       let faded=vec3f(.81,.64,.43)*(.52+.48*albedo.r);\r
       albedo=mix(albedo,faded,age*(.1+.32*mottle));\r
       albedo=mix(albedo,vec3f(.31,.112,.033)*(.35+grain),min(.94,age*(.74*dry+.81*speck)));\r
     }\r
     if(petals.y>0.){\r
       // A thin crystal shell with a rounded lip. Trace both interfaces\r
       // analytically so the sheet needs no coincident back-face mesh.\r
       let uv0=readVertex(f.i*9u+6u).xy;\r
       let du=readVertex(f.j*9u+6u).xy-uv0;\r
       let dv=readVertex(f.k*9u+6u).xy-uv0;\r
       let orientation=sign(du.x*dv.y-du.y*dv.x);\r
       let U=normalize((f.e*dv.y-f.f*du.y)*orientation+vec3f(1e-12));\r
       let V=normalize((f.f*du.x-f.e*dv.x)*orientation+vec3f(1e-12));\r
       let edge=smoothstep(.922,1.,max(m.y,abs(m.x)));\r
       let lip=U*sign(m.x)*smoothstep(.92,1.,abs(m.x))+V*smoothstep(.93,1.,m.y);\r
       // Polished, gently convex faces taper into a rolled glass edge.\r
       let bevel=U*(.065*m.x+.008*sin(21.*m.x+5.*m.y))+V*(.08*m.y-.04)+.51*lip;\r
       let base=normalize(mix(select(smoothN,-smoothN,dot(smoothN,ng)<0.),n,.06));\r
       let normal=normalize(base+bevel);\r
       let cosI=clamp(-dot(normal,d),0.,1.);\r
       let inside=refract(d,normal,1./glassIOR);\r
       let exitN=normalize(base-.77*bevel);\r
       let outside=refract(inside,exitN,glassIOR);\r
       let tir=dot(outside,outside)<.1 || dot(outside,ng)>.0;\r
       let front=fresnelGlass(1.,glassIOR,cosI);\r
       let back=fresnelGlass(glassIOR,1.,-dot(exitN,outside));\r
       let reflectedDir=reflect(d,normal);\r
       let path=(1.-.49*edge)/max(.55,-dot(normal,inside));\r
       let tint=clamp(albedo,vec3f(.012),vec3f(1.));\r
       let thickness=.022*path;\r
       let glass=pow(tint,vec3f(.21*path))*exp(-glassAbsorption*thickness);\r
       let behind=reflect(inside,exitN);\r
       let returnDir=refract(behind,-normal,glassIOR);\r
       let second=normalize(select(reflectedDir,returnDir,dot(returnDir,returnDir)>.1));\r
       let specular=front*windowReflection(pos,reflectedDir)\r
         +(1.-front)*back*glass*glass*windowReflection(pos,second);\r
       // Roll off intense window reflections without changing their hue.\r
       let peak=max(specular.r,max(specular.g,specular.b));\r
       result+=weight*specular/(1.+1.48*max(0.,peak-.15));\r
       if(tir){return result;}\r
       weight*=glass*(1.-front)*(1.-back);\r
       o=pos+inside*thickness;\r
       d=outside;\r
       continue;\r
     }\r
   }\r
   if(leaf && dot(face,d)>0.){\r
     albedo=albedo*vec3f(1.22,1.15,1.18)+vec3f(.027,.05,.019);\r
   }\r
   bounce++;\r
   // Preserve the sample sequence used for window lighting.\r
   _ = disk();\r
   let direct=chooseSun();\r
   let ray=select(windowSample()-pos,directRay(),direct);\r
   let l=normalize(ray);\r
   let nl=dot(n,l);\r
   let back=dot(ng,l)<0.;\r
   let shadow=intersect(pos+select(ng,-ng,back)*.00013,l,false);\r
   // Shorter light paths near the lip transmit more diffuse daylight.\r
   let thin=smoothstep(.14,.94,m.y);\r
   let nh=max(dot(n,normalize(l-d)),0.);\r
   let gloss=select(.023*pow(nh,23.),.135*pow(nh,38.)*(.7+.55*noise(pos.xy*112.)),leaf);\r
   let sheen=select(gloss,.14*gloss,m.z>=8. && m.z<9.);\r
     let rim=pow(1.-clamp(dot(n,-d),0.,1.),3.);\r
     let light=select(windowIrradiance(ray)/.66,sunColor(pos)/.34,direct);\r
     var sun=vec3f(1.);\r
     if(shadow.distance<min(10.,length(ray))){\r
       let blocker=vertices[faces[shadow.index].i*9u+8u];\r
       sun=select(vec3f(.015),select(vec3f(.135,.089,.043),vec3f(.72),petals.y>0.),blocker<1.8);\r
     }\r
     let facing=max(nl,0.);\r
     var scatter=albedo*facing;\r
     if(petal){\r
       scatter+=vec3f(.71,.69,.62)*max(-nl,0.)*(.24+.76*thin)*albedo;\r
       scatter+=.03*rim;\r
     }else if(leaf){\r
       let transmittance=vec3f(.54,.66,.102)*sqrt(albedo)*max(-nl,0.);\r
       scatter+=transmittance*(.8+.27*noise(m.xy*54.));\r
     }\r
     let ambient=vec3f(.026,.021,.018)*albedo;\r
     // Fresnel-weighted waxy cuticle reflecting the sky and broad window.\r
     var wax=vec3f(0);\r
     if(leaf){\r
       let reflectance=.028+.59*rim;\r
       let reflection=reflect(d,n);\r
       wax=reflectance*windowReflection(pos,reflection)*.23;\r
       wax+=sun*reflectance*vec3f(1.,.92,.74)*pow(nh,55.)*light*2.;\r
     }\r
     result+=weight*(ambient+wax+sun*light*(scatter+select(sheen,0.,leaf)));\r
   // Cosine-weighted diffuse continuation, including pink interreflection.\r
   let r=disk();\r
   let tangent=normalize(cross(n,select(vec3f(0,1,0),vec3f(1,0,0),abs(n.y)>.95)));\r
   d=tangent*r.x+cross(n,tangent)*r.y+n*sqrt(max(0.,1.-dot(r,r)));\r
   weight*=min(albedo,vec3f(.91))*.82;\r
   o=pos+ng*.00013;\r
 }\r
 return result;\r
}\r
@compute @workgroup_size(8,8)\r
fn trace(@builtin(global_invocation_id) id:vec3u){\r
 if(any(id.xy>=vec2u(cam.xy))){return;}\r
 let index=id.y*u32(cam.x)+id.x;\r
 lightPhase=fract(cam.w*.381966+hash(vec2f(id.xy)));\r
 seed=index*1999993u+u32(cam.w)*3644798167u;\r
 let p=(vec2f(id.xy)+vec2f(random(),random())-.5*cam.xy)*vec2f(1,-1)/cam.z;\r
 let aperture=select(.0072,.0016,cam.z>min(cam.x,cam.y))*disk();\r
 let distance=6.4;\r
 let o=vec3f(p+aperture*(distance-.22),distance);\r
 let pivot=vec3f(frame.xy,.0);\r
 let sample=vec4f(radiance(pivot+rotate(o),rotate(normalize(vec3f(-aperture,-1.)))),1.);\r
 accumulation[index]+=sample;\r
}\r
@fragment fn display(@builtin(position) pixel:vec4f)->@location(0) vec4f{\r
 let index=u32(pixel.y)*u32(cam.x)+u32(pixel.x);\r
 let sum=image[index];\r
 var value=max(sum.rgb/sum.a,vec3f(0));\r
   let corner=pixel.xy/cam.xy-.5;\r
   value*=1.-.51*dot(corner,corner);\r
   let excess=max(value-.61,vec3f(0));\r
   value=min(value,vec3f(.61))+.399*(1.-exp(-excess*2.48));\r
 let rgb=pow(value,vec3f(1./2.2));\r
 return vec4f(rgb,1.);\r
}\r
`;function d(e,t,n){let r=76.224,i=95.5,a=new Uint32Array(36864),o=new Float32Array(a.length).fill(-1/0),s=t=>e[t*9]*r+i,c=t=>i-e[t*9+1]*r;for(let n=0;n<t.length;n+=3){let r=t[n],i=t[n+1],l=t[n+2],u=s(r),d=c(r),f=s(i),p=c(i),m=s(l),h=c(l),g=(f-u)*(h-d)-(m-u)*(p-d);if(Math.abs(g)<1e-9)continue;let _=Math.min(191,Math.max(u,f,m)),v=Math.min(191,Math.max(d,p,h));for(let t=Math.max(0,Math.ceil(Math.min(d,p,h)));t<=v;t++)for(let n=Math.max(0,Math.ceil(Math.min(u,f,m)));n<=_;n++){let s=((n-u)*(h-d)-(t-d)*(m-u))/g,c=((f-u)*(t-d)-(p-d)*(n-u))/g;if(s<0||c<0||s+c>1)continue;let _=e[r*9+2]*(1-s-c)+e[i*9+2]*s+e[l*9+2]*c,v=t*192+n;_>o[v]&&(o[v]=_,a[v]=r+1)}}let l=new Float32Array(e.length/9*4),u=t=>a[t]?e[(a[t]-1)*9+8]:-1,d=new Uint8Array(a.length);for(let e=1;e<=7;e++){let t=d.slice();for(let n=0;n<a.length;n++){let r=u(n);if(r<0||r>=1.5||d[n]!==e-1)continue;let i=!0;for(let t of[-1,1,-192,192])if(u(n+t)!==r||d[n+t]<e-1){i=!1;break}i&&(t[n]=e)}d=t}let f=e=>{let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};for(let t=0;t<e.length/9;t++){let r=e[t*9+8];if(r>=1.5)continue;let i=s(t),a=c(t),o=Math.round(i),p=Math.round(a),m=p*192+o,h=(u(m)===r?d[m]:0)>=3?2:8,g=0,_=1/0,v=0;for(let e=-h;e<=h;e++)for(let s=-h;s<=h;s++){let c=(p+e)*192+o+s;if(u(c)!==r)continue;let m=(o+s-i)**2+(p+e-a)**2,h=(.002+.998*f(d[c]/3))/(.6+m)**2;d[c]>=2&&(_=Math.min(_,m));let y=Math.max(0,1-Math.abs(o+s-i))*Math.max(0,1-Math.abs(p+e-a));v+=y*f((d[c]-.65)/3.35),g+=h;for(let e=0;e<3;e++)l[t*4+e]+=n[c*4+e]*h}if(g>0){let e=f((10-Math.sqrt(_))/8);for(let n=0;n<3;n++)l[t*4+n]*=e/g;l[t*4+3]=v}}return l}var f=[[[110,194],[75,139],[82,111],[112,85],[148,63],[216,54],[244,159]],[[121,321],[60,298],[25,279],[17,237],[19,211],[23,170],[36,140],[65,119],[106,114],[183,151]],[[200,374],[169,390],[126,402],[101,416],[72,409],[44,385],[25,352],[8,311],[14,268],[50,215]],[[454,292],[410,396],[373,444],[315,460],[279,475],[274,471],[265,477],[222,478],[193,466],[171,432],[143,350]],[[449,273],[442,332],[444,354],[428,396],[403,421],[377,441],[335,443],[285,418],[230,379]],[[345,94],[401,113],[439,140],[474,185],[484,226],[485,261],[476,285],[449,320],[420,331],[373,345]],[[182,111],[248,35],[287,27],[304,24],[340,37],[383,56],[406,75],[421,109],[419,164]],[[144,161],[123,124],[121,74],[135,37],[165,16],[199,11],[210,18],[221,7],[253,11],[278,22],[298,67],[315,150]],[[178,216],[195,179],[256,108],[281,87],[302,80],[321,74],[355,72],[381,79],[408,84],[433,108],[444,138],[438,151],[423,165],[423,180],[417,194],[398,207],[377,212],[356,223],[342,230],[314,231],[288,239]],[[295,183],[370,182],[406,201],[427,214],[448,243],[455,268],[449,302],[438,319],[424,324],[417,338],[392,365],[358,378],[325,376],[306,369],[275,343],[249,335],[226,306]],[[281,278],[272,331],[260,366],[246,389],[213,416],[185,421],[165,416],[139,407],[119,395],[99,374],[92,363],[83,348],[87,312],[103,280],[131,251],[171,232]],[[221,245],[195,246],[178,257],[155,265],[129,264],[98,255],[83,235],[82,209],[92,183],[111,168],[121,154],[150,147],[167,150],[183,170],[191,207],[213,225]],[[258,264],[270,272],[285,275],[299,289],[300,309],[292,330],[270,340],[248,347],[220,339],[201,326],[195,304],[201,274],[215,270],[233,278],[245,268]]],p=[.17,.25,.16,.14,.22,.27,.19,.32,.46,.38,.365,.47,.51],m=[[249,246],[246,248],[246,247],[250,245],[250,245],[250,245],[251,244],[248,244],[252,243],[254,246],[248,247],[239,244],[249,259]];function h(e,t){let n=Math.min(.999999,Math.max(0,t))*(e.length-1),r=Math.floor(n),i=n-r;return[0,1].map(t=>{let n=e[Math.max(0,r-1)][t],a=e[r][t],o=e[r+1][t],s=e[Math.min(e.length-1,r+2)][t];return a+.5*i*(o-n+i*(2*n-5*a+4*o-s+i*(3*(a-o)+s-n)))})}function g(e,t,n){let[r,i]=h(f[e],(t+1)/2),[a,o]=m[e],s=.008+.992*n,c=a+(r-a)*s,l=o+(i-o)*s,u=Math.hypot(c-249,l-248)/253,d=.009*Math.sin(7*t+3*s+e)+.003*Math.sin(19*t+e)+.001*Math.sin(37*t-s*2+e),g=e<8,_=u/(g?.96:e===12?.36:.79),v=.72*_+.28*s,y=Math.min(1,u/.26),b=y*y*(3-2*y),x=-.13+.32*(1-Math.exp(-5*u)),S=Math.min(1,Math.max(0,(_-.51)/.42)),C=S*S*(3-2*S),w=s*(.022*Math.sin(4.5*t+2.4*e+s)+.018*Math.cos(2*t-e)+d+.032*t*Math.sin(e*7.1)-.058*t**4),T=Math.min(1,u/.99)**1.27,E=-.285+.13*T+.49*T**2*(3-2*T),D=(p[e]-.22)*(1-Math.exp(-3*u))*.84,O=E+.068*Math.sin(Math.PI*T)**2+b*D*(.21+.79*C)+C*(w-.071*s**5),k=-.112+(.084+p[e])*(v*(1.57-.57*v))+w-.063*s**5,A=g?O:x+b*(k-x);return[(c-250)/253,(228.5-l)/253,A]}var{sin:_,cos:v,PI:y,hypot:b,abs:x}=Math,S=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],C=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],w=(e,t)=>C(e,S(t,-1)),T=e=>S(e,1/(b(...e)||1)),E=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],D=(e,t,n)=>C(S(e,1-n),S(t,n));function O(e,t,n,r,i,a,o,s,c,l,u){let d=c*(.33+.67*_(y*i))*(1+.26*a*_(5*i+u)),f=a*d,p=x(d)<1e-4?a:_(f)/d,m=x(d)<1e-4?0:(1-v(f))/d,h=Math.max(0,(i-.64)/.36),g=l*h*h;return C(C(e,C(S(r,g),S(t,-.37*x(g)*h))),C(S(n,o*p),S(r,s+o*m)))}function k(e){function t(t,n){let r=t.length-1;for(let i=0;i<r;i++){let[r,a]=t[i],[o,s]=t[i+1];e(160,1,n,(e,t)=>{let n=e*y,i=r+(o-r)*t;return[-1.88+i*_(n),a+(s-a)*t,-.34+i*v(n)]})}}function n(e,t){let n=[];for(let t=0;t<=32;t++){let r=t/32;n.push([.765-e-.494*r*r*(3-2*r),-3.27+.69*r-.029*e/.026*_(r*y)])}return t?n.reverse():n}t([[.001,-4.526],[.52,-4.54],[.63,-4.55],[.69,-4.55],[.724,-4.537],[.75,-4.51],[.761,-4.48],[.765,-4.42],...n(0,!1),[.271,-2.305],[.282,-2.28],[.294,-2.268],[.294,-2.193],[.29,-2.182],[.278,-2.175],[.244,-2.175],[.235,-2.184],[.235,-2.26],[.244,-2.3],...n(.027,!0),[.738,-3.53]],11),t([[.738,-3.53],[.738,-4.354],[.731,-4.392],[.712,-4.421],[.686,-4.435],[.53,-4.439],[.001,-4.434]],12),t([[.738,-3.53],[.735,-3.545],[.728,-3.557],[.709,-3.563],[.68,-3.564],[.001,-3.564]],13)}var{PI:A,sin:j,cos:M,abs:N}=Math,P={nx:94,ny:44};function F(e,t,n,r,i){let a=709,o=()=>(a=a*16807%0x7fffffff)/0x7fffffff;function s(e){let t=T(E(e,N(e[1])>.95?[1,0,0]:[0,1,0])),n=E(e,t);return e=>C(S(t,M(e)),S(n,j(e)))}function c(t,n,r,i=[0,0,0],a=8.5){let o=s(T(w(n,t)));e(r<.01?6:14,r<.01?6:20,a,(e,a)=>C(C(D(t,n,a),S(i,j(A*a))),S(o(A*e),r*(1.05-.18*a+.09*M(6.28*a)+.042*j(21*e+a*5)+.032*j(13*e-17*a)))))}function l(t,n){let r=t.length-1,i=e=>{let n=Math.max(0,Math.min(r-1,Math.floor(e*r))),i=e*r-n,a=t[Math.max(0,n-1)],o=t[n],s=t[n+1],c=t[Math.min(r,n+2)];return C(D(o,s,i*i*(3-2*i)),C(S(w(s,a),.38*i*(1-i)**2),S(w(c,o),-.38*i*i*(1-i))))};return e(32,r*32,r>6?8:8.5,(e,t)=>{let a=T(w(i(t+1e-4),i(t-1e-4))),o=T(E(a,[0,0,1])),s=E(a,o),c=A*e,l=.19*Math.exp(-24*j(A*r*t)**2),u=n*(.98-.36*t+l+.045*j(7*c+23*t)+.039*M(11*c-t*r*11)+.032*j(52*r*t+c*3));return C(i(t),C(S(o,u*M(c)),S(s,u*j(c))))}),t}function u(t,n,r,i,a,s,l,u){let d=T(w(n,t)),f=T(E([0,0,1],d)),p=E(d,f),m=D(t,n,.112);c(t,m,.014,[0,.016,0],9.6);let h=o()*6;e(42,136,2+o(),(e,t)=>{let o=Math.max(0,j(A*t)),c=i+.48*s*(t-.44)+.059*j(6*t+h),g=C(S(f,M(c)),S(p,j(c))),_=E(d,g),v=C(D(m,n,t),S(C([0,a,0],S(p,.13*j(h))),o)),y=.76+.076*j(h),b=Math.min(1,Math.max(0,(t-y)/(1-y))),x=r*(1.055+.1*M(h))*o**(.52+.057*j(h))*(1.02+.11*j(h+.8)*(2*t-1))*(1-.58*b*b*(3-2*b)),w=(t*31+.23*j(13*t+h)+.31*e+1)%1,T=1+.021*j(16*t+h)*e+.035*j(h+5*t)*e-.033*w*N(e)**9,k=N(e),P=2*A*(7.6*t-1.18*k+.51*k*k+.2*e+.08*j(15*t+h)),F=(.185+.102*j(h))*k-.239*e*e+.054*j(13*t+h+e)*e*e+.031*j(22*t+e*4)*k**3-.024*M(P)*k*(1-k)+.032*Math.exp(-28*k);return O(v,d,g,_,t,e,x*T,x*F,l,u,h)})}let d=new Map,f=t.length,p=n.length;function m(r,i,a,o,l=!1){let u=T(i),m=s(u),h=m(A+o),g=E(u,h),_=e=>C(C(S(h,t[e]),S(g,t[e+1])),S(u,t[e+2]));if(!l){let e=t.length/9;d.set(e,f/9);for(let e=0;e<f;e+=9)t.push(...C(r,S(_(e),a)),..._(e+3),t[e+6],t[e+7],t[e+8]<1.5?t[e+8]+(o>0?.117:.239):t[e+8]);for(let t=0;t<p;t++)n.push(e+n[t])}let v=C(r,S(u,-.39*a));c(v,C(r,S(u,-.27*a)),.063*a,[0,0,0],9.6);for(let t=0;t<8;t++)e(22,14,1.88,(e,n)=>{let r=n*(1-.45*e*e);return C(v,S(C(S(m(t*2.4+e*.83),.032+(.31-t*.022)*r),S(u,.14*r*r-.009*t)),a))});return v}function h(t,n,r){let i=T(n),a=s(i);e(28,18,1.63,(e,n)=>C(t,S(C(S(i,n),S(a(A*e),.373*Math.max(0,j(A*n))**.69)),r)));for(let n=0;n<10;n++){let o=n>=5;e(28,22,o?1.89:1.62,(e,s)=>{let c=(o?.59-.16*e*e:1.008-.16*e*e-.014*n)*s,l=2.4*n+e*1.03+c*(o?.1:.98),u=.38*Math.max(0,j(A*c))**.69+s*(.018+.009*e+(o?.05:.004*n));return C(t,S(C(S(i,c),S(a(l),u)),r))})}}let _=m([-1.36,1.04,-.51],[-.58,.68,.62],.87,.96),v=m([1.66,-.18,-.24],[.68,.43,.59],.71,-1.2),y=m([0,0,0],[0,0,1],1,0,!0),b=l([[.96,-4.35,-.3],[.72,-3.52,-.32],[.63,-2.84,-.35],[.56,-2.24,-.36],[.42,-1.87,-.35],[.13,-1.47,-.39],[-.09,-.97,-.44],[-.56,-.45,-.5],[-.95,.06,-.61],_],.069),x=l([b[5],[.81,-1.19,-.53],[1.05,-1.03,-.59],[1.28,-.77,-.69],v],.045);l([b[7],[-.23,-.22,-.45],y],.041);let k=l([b[6],[-.62,-1.01,-.29],[-1.1,-.86,-.18]],.028),F=C(k[2],[.006,.126,.079]),I=C(x[2],[.08,.072,.122]);c(k[2],F,.021,[0,0,0],9.4),c(x[2],I,.018,[0,0,0],9.4),h(F,[-.75,.61,.46],.6),h(I,[.83,.06,.42],.4);let L=C(b[8],[-.07,.096,.087]);c(b[8],L,.014,[0,0,0],9.6),h(L,[-.89,.28,.49],.32),u(_,[-2.66,.12,-1.29],.265,.42,.22,-1.38,.17,.035),u(b[8],[-2.12,-.51,-1.34],.278,-.6,.02,1.15,.46,-.05),u(b[8],[-.42,1.47,-.8],.32,.54,.11,1.16,.19,.065),u(b[7],[.88,1.29,-.93],.33,-.78,.34,-1.72,-.12,-.018),u(k[2],[-2.42,-1.44,-.48],.27,.92,.15,1.29,.75,.153),u(k[1],[-1.65,-1.94,.08],.33,-.41,.13,-1.3,.085,-.052),u(b[5],[-.58,-2.62,-.02],.31,.72,.19,1.37,.32,-.08),u(x[1],[2.22,-1.99,-.19],.3,-.81,.16,-1.37,-.04,-.067),u(x[2],[2.65,-1.21,-1.08],.34,.73,.07,1.18,.17,.043),u(x[3],[.76,.89,-1.15],.31,-1.02,.19,-1.2,.56,.135),u(v,[2.33,1.03,-1.02],.38,.88,.2,1.35,.12,-.026),u(x[1],[.916,-2.43,-.89],.252,-.63,.05,1.31,.14,.032);let R=[];function z(n,r,a,o,s,c,l,u){let[d,f]=g(n,0,0),[p,m]=g(n,0,1),h=Math.atan2(m-f,p-d),_=Math.hypot(p-d,m-f),{nx:v,ny:y}=P;function b(e,t){let[i,p]=g(n,e,t),m=(i-d)*M(h)+(p-f)*j(h),v=(p-f)*M(h)-(i-d)*j(h),y=m-.47*_,b=v/.41,x=m/_,S=Math.max(0,(x-.59)/.41),C=l*Math.max(0,(N(b)-.46)/.54)**2*(b>0?1:.23),w=.018*j(7*b+n+3*x)+.009*j(14*b-2*x)+.004*M(29*e),T=c*(b*b+.65*(x-.36)**2)+C+u*S**2+w*t*t+.023*j(n+4*x)*b+.054*Math.max(0,1-4*x)**2,E=v*1.12-.39*N(C)*Math.sign(b),D=y-.4*N(u)*S**3;return[r+s*(D*M(o)-E*j(o)),s*T,a+s*(D*j(o)+E*M(o))]}let x=1/0;for(let e=0;e<=v;e++)for(let t=0;t<=y;t++)x=Math.min(x,b(2*e/v-1,t/y)[1]);R.push({start:t.length/9,source:i[n],length:(v+1)*(y+1)}),e(v,y,1.31+n*.013,(e,t)=>{let n=b(e,t),r=n[1]-x;return n[1]=-4.5498+r*r/(r+.029),n})}z(7,-1.87,.03,-2.68,1.13,.055,.076,.14),z(10,-1.06,1.05,-1.94,1.21,.088,.174,.086),z(9,-.05,2.14,2.52,1.16,-.054,.049,-.046),z(1,2.12,-.02,-2.17,.985,.044,.068,.072),d.set(0,f/9);let B=new Float32Array(t.length/9*4);for(let[e,n]of d)for(let i=0;i<n;i++)B[4*(e+i)]=t[9*i],B[4*(e+i)+1]=t[9*i+1],B[4*(e+i)+2]=r[i*4+3],B[4*(e+i)+3]=r[i*4+1]+.5*r[i*4+2];for(let{start:e,source:t,length:n}of R)B.copyWithin(e*4,t*4,(t+n)*4);return B}var{sin:I,cos:L,abs:R,pow:z}=Math;function B(e){let t=253,n=()=>(t=t*16807%0x7fffffff)/0x7fffffff,r=[],i=[],a=1.21,o=-.2;function s(t,n,s,c,l=!1){let u=(t,n)=>{let r=c(t,n);if((s<1.5||s>=3&&s<8)&&(r[2]=o+a*(r[2]-o)),l){let t=(Math.atan2(-r[1],r[0])/(2*Math.PI)+1)*e.radius.length,n=Math.floor(t),i=1+(e.radius[n%e.radius.length]*(1-t+n)+e.radius[(n+1)%e.radius.length]*(t-n)-1)*Math.min(1,Math.max(0,(Math.hypot(r[0],r[1])-.66)*6));r[0]*=i,r[1]*=i}return r},d=r.length/9;for(let e=0;e<=n;e++)for(let a=0;a<=t;a++){let o=2*a/t-1,c=e/n,l=u(o,c),f=u(o+2e-4,c),p=u(o,c+2e-4);for(let e=0;e<3;e++)f[e]-=l[e],p[e]-=l[e];let m=f[1]*p[2]-f[2]*p[1],h=f[2]*p[0]-f[0]*p[2],g=f[0]*p[1]-f[1]*p[0],_=Math.hypot(m,h,g)||1;r.push(...l,m/_,h/_,g/_,o,c,s);let v=d+e*(t+1)+a;a*e&&i.push(v-t-2,v-1,v,v-t-2,v,v-t-1)}}let c=[];for(let e=0;e<13;e++){c.push(r.length/9);let t=n();s(P.nx,P.ny,t,(t,n)=>{let r=g(e,t,n),i=n**9,a=Math.exp(-(((t-.51*I(e*9.13))/.043)**2)),o=i*(.0024*I(46*t+e)+.0017*I(87*t-e)-.009*a);return r[0]*=1+o,r[1]*=1+o,r[2]+=i*(.003*I(39*t+2*e)+.006*a),r},e!==10)}s(120,32,.58,(e,t)=>{let n=e*Math.PI,r=I(5*n+.36*t),i=.036+.082*t+.07*t**3+.008*r*t;return[i*L(n),-.077+i*I(n),-.286+.35*t+.024*r*t*t]});for(let[e,[t,r,i,a,o,c,l]]of[[128,87,103,113,369,149,96],[143,100,104,136,372,154,98],[177,67,47,153,301,159,53],[185,94,13,166,288,159,96],[167,106,43,278,327,232,112],[217,121,43,286,229,216,119],[168,176,32,107,357,119,161],[190,156,25,115,385,113,133],[213,178,128,239,366,220,177],[133,196,57,49,340,116,220],[144,228,86,52,349,144,193],[143,288,133,95,387,67,226],[185,271,51,136,397,125,175],[196,253,26,144,358,76,184],[336,184,57,315,295,289,267],[367,198,78,394,396,358,250],[378,198,102,398,396,377,189],[356,242,100,350,278,398,233],[320,249,18,392,281,377,267],[331,348,151,320,504,390,300],[357,362,169,342,515,437,350],[306,366,95,254,453,303,385],[324,361,67,245,484,353,363],[340,366,107,265,445,349,399],[356,387,32,350,516,382,399],[339,418,5,321,542,346,414],[79,414,70,94,452,55,486],[91,440,64,90,529,115,466],[113,439,36,130,525,61,461],[84,465,149,81,516,109,477],[157,446,45,133,528,90,503],[146,500,63,102,519,122,504]].entries()){let d=e<14?0:e<19?1:e<26?2:3,f=[172,238,261,176][d]+(n()-.5)*31,p=[411,420,471,464][d]+(n()-.5)*22,m=.337+.06*n()+e%12*.002,h=.0046+.0023*n(),g=(e,t,n,r,i)=>(1-i)**3*e+3*i*(1-i)**2*t+3*i*i*(1-i)*n+i**3*r;function _(e){return[(g(f,a,c,t,e)-220)/1012,(354-g(p,o,l,r,e))/1012,.01+m*(1-Math.max(0,1-e)**1.6)]}s(14,36,3+n(),(e,t)=>{let[n,r,i]=_(t),a=_(Math.min(1,t+.001)),o=_(Math.max(0,t-.001)),s=a[0]-o[0],c=a[1]-o[1],l=a[2]-o[2],u=Math.hypot(s,c)||1,d=Math.hypot(u,l),f=h*((.7+.3*Math.min(1,(1-t)*9))*(1+1.15*(1-t)**3+.06*I(e*16+t*5))),p=f*I(e*Math.PI),m=f*L(e*Math.PI);return[n-m*c/u-p*s*l/(u*d),r+m*s/u-p*c*l/(u*d),i+p*u/d]});let[v,y,b]=_(1),x=-i*Math.PI/180,S=.0158+.004*n(),C=n()*6.28;u(4.15,[v,y,b+.004],.008,.008,.008,12);for(let e of[-1,1])s(20,18,4+n(),(t,n)=>{let r=S*L(Math.PI*n),i=Math.max(0,I(Math.PI*n))**.82*(.0063+.001*I(n*14+C)+7e-4*I(t*14+n*20)),a=e*(.004+.001*n)+i*L(Math.PI*t)+.003*I(n*3.14+C);return[v+r*L(x)-a*I(x),y+r*I(x)+a*L(x),b+.006+i*I(Math.PI*t)+.16*r]})}let l=(e,t,n)=>[(e-220)/1012,(354-t)/1012,n];s(144,36,6.1,(e,t)=>{let n=e*Math.PI,r=.005*I(13*n+t*2)+.003*I(23*n),i=.014+.064*t+r*t;return[i*L(n),-.078+i*I(n)*.85,.011+.055*t+.016*I(5*n)*t+r-.038*t**7]});function u(e,t,n,r,i,a=14){s(a,Math.ceil(a*.7),e,(e,a)=>{let o=Math.PI*e,s=Math.PI*a;return[t[0]+n*I(s)*L(o),t[1]+r*I(s)*I(o),t[2]+i*L(s)]})}u(6.4,l(215,424,.036),.034,.029,.036);for(let[e,t,n,r,i,a]of[[178,422,176,109,39,.226],[190,412,214,166,30,.205],[260,444,336,316,34,.177],[305,479,353,356,30,.211],[192,459,151,499,18,.136],[238,423,297,300,29,.179]])s(36,38,3.65,(o,s)=>{let c=I(o*1.56),u=s*(.54+.46*L(o*1.56)),d=i*(.16+.89*I(u*2.4));return l(e+(n-e)*u+d*c,t+(r-t)*u+6*I(o*3)*s,.014+a*u-.021*c*c+.004*I(7*o+u))});s(42,52,7.2,(e,t)=>{let n=Math.PI*e,r=(.021-.012*t+.002*I(3*n+t*3))*(1+.032*I(13*n));return l(211+99*t+1012*r*L(n)-8*I(6*t),424-113*t-8*I(Math.PI*t)+1012*r*I(n),.082+.289*t)});for(let e=0;e<3;e++){let t=e*2.094;u(5.3,l(310+5*L(t),311+6*I(t),.371),.0045,.005,.005)}s(88,12,7.7,(e,t)=>{let n=e*Math.PI,r=.022+.007*t+.004*I(5*n);return[.001+r*L(n),-.061+r*I(n)*.84,.098+.022*t+.013*I(2*n+.4)]});for(let[e,t,n,r,i,a,o,c,d]of[[206,411,197,380,149,358,.15,8,4.1],[219,432,180,372,190,403,.19,4,7.8],[225,420,276,401,258,378,.115,6,7.8],[285,335,213,370,230,236,.24,5,3.8],[221,376,246,303,308,297,.23,3,3.7],[161,402,165,310,144,274,.17,7,3.6],[258,451,285,468,319,433,.174,5,3.6]])u(d,l(i,a,o+.016),c/1012,c/1012,c/1012),u(d,l(e,t,o-.09),c/1012,c/1012,c/1012),s(14,36,d,(s,u)=>{let d=s*Math.PI,f=c*(1+.32*I(u*4)),p=e*(1-u)**2+2*n*u*(1-u)+i*u*u,m=t*(1-u)**2+2*r*u*(1-u)+a*u*u;return l(p+L(d)*f,m+I(d)*f,o-.09*(1-u)**2+.016*u)});let f=[];for(let e=0;e<i.length;e+=3){let t=i[e]*9,n=i[e+1]*9,a=i[e+2]*9;Math.abs(r[t])<.16&&Math.abs(r[t+1])<.19&&f.push([t,n,a])}function p([e,t,n]){let i=1/0,s=n;for(let[c,l,u]of f){let d=e-r[c],f=t-r[c+1],p=r[l]-r[c],m=r[l+1]-r[c+1],h=r[u]-r[c],g=r[u+1]-r[c+1],_=p*g-m*h;if(Math.abs(_)<1e-12)continue;let v=(d*g-f*h)/_,y=(f*p-d*m)/_;if(v<0||y<0||v+y>1)continue;let b=r[c+2]*(1-v-y)+r[l+2]*v+r[u+2]*y,x=o+(b-o)/a;Math.abs(x-n)<i&&(i=Math.abs(x-n),s=x)}return[e,t,s]}for(let[e,t,r]of[[252,441,.117],[238,447,.106],[282,404,.156],[187,414,.12],[329,420,.395],[143,498,.413]])for(let i=0;i<23;i++){let i=n()*6.28,a=n()**1.7*14,o=65e-5+.0013*n();u(4.8,p(l(e+a*L(i),t+a*I(i),r+n()*.004)),o,o*.84,o,6)}let m=F(s,r,i,d(new Float32Array(r),new Uint32Array(i),e.pigment),c);return k((e,t,n,r)=>s(e,t,n,(e,t)=>{let n=r(e,t);return n[0]+=2.48,n})),{localCoords:m,vertices:new Float32Array(r),indices:new Uint32Array(i)}}function V(e,t){let n=t.length/3,r=new Float32Array(n*6),i=new Uint32Array(n);for(let a=0;a<n;a++){i[a]=a;for(let n=0;n<3;n++){let i=e[9*t[a*3]+n],o=e[9*t[a*3+1]+n],s=e[9*t[a*3+2]+n];r[6*a+n]=Math.min(i,o,s),r[6*a+n+3]=Math.max(i,o,s)}}let a=new Float32Array(16*n),o=new Uint32Array(a.buffer),s=0;function c(e,t,n){let l=s++*8,u=-1,d=0,f=0;for(let n=0;n<3;n++){let o=1/0,s=-1/0;for(let a=e;a<t;a++){let e=6*i[a]+n;o=Math.min(o,r[e]),s=Math.max(s,r[e+3])}a[l+n]=o-2e-6,a[l+n+4]=s+2e-6,s-o>u&&(u=s-o,d=n,f=s+o)}if(t-e<=5){o[l+3]=e,o[l+7]=t-e;return}let p=e;for(let n=e;n<t;n++){let e=6*i[n]+d;if(r[e]+r[e+3]<f){let e=i[n];i[n]=i[p],i[p++]=e}}(p===e||p===t||n>34)&&(p=e+t>>>1),c(e,p,n+1),c(p,t,n+1),o[l+3]=s}c(0,n,0);let l=new Float32Array(n*12),u=new Uint32Array(l.buffer);for(let r=0;r<n;r++){let n=i[r]*3;for(let i=0;i<3;i++){let a=t[n+i],o=r*12+i*4;u[o+3]=a;for(let r=0;r<3;r++)l[o+r]=e[a*9+r]-(i?e[t[n]*9+r]:0)}}return{nodes:a.subarray(0,s*8),faces:l}}(async function(){let e=await navigator.gpu?.requestAdapter();if(!e)throw Error(`WebGPU is unavailable. Use a WebGPU browser with hardware acceleration on localhost or HTTPS.`);let t=await e.requestDevice();t.addEventListener(`uncapturederror`,e=>{console.error(e.error.message)});let n=document.querySelector(`canvas`),i=n.getContext(`webgpu`),s=navigator.gpu.getPreferredCanvasFormat();i.configure({device:t,format:s});let c=t.createShaderModule({code:u}),d=t.createComputePipelineAsync({layout:`auto`,compute:{module:c,entryPoint:`trace`}}),f=t.createComputePipelineAsync({layout:`auto`,compute:{module:c,entryPoint:`traceCaustics`}}),p={buffer:t.createBuffer({size:589824,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST})},m=t.createRenderPipelineAsync({layout:`auto`,vertex:{module:c,entryPoint:`screen`},fragment:{module:c,entryPoint:`display`,targets:[{format:s}]}});async function h(e){let n=await createImageBitmap(await(await fetch(e)).blob()),r=t.createTexture({size:[n.width,n.height],format:`rgba8unorm`,usage:GPUTextureUsage.COPY_DST|GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.RENDER_ATTACHMENT});return t.queue.copyExternalImageToTexture({source:n},{texture:r},[n.width,n.height]),n.close(),r.createView()}let[g,_,v]=await Promise.all([h(new URL(`/camellia/assets/veins-fbSyUCAU.webp`,``+import.meta.url)),h(new URL(`/camellia/assets/sprig-D6YJuyEW.webp`,``+import.meta.url)),fetch(l).then(e=>e.json())]);function y(e){let n=t.createBuffer({size:e.byteLength,usage:GPUBufferUsage.STORAGE,mappedAtCreation:!0});return new Uint8Array(n.getMappedRange()).set(new Uint8Array(e.buffer,e.byteOffset,e.byteLength)),n.unmap(),{buffer:n}}let b={buffer:t.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST})},x={buffer:t.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST})},S={buffer:t.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST})},C=-1,w=!1,T={buffer:t.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST})},E=()=>document.body.classList.contains(`macro`),D=0,O=0,k=0,A,j=t.createSampler({minFilter:`linear`,magFilter:`linear`});function M(e){let n=t.createCommandEncoder();n.clearBuffer(p.buffer);let r=n.beginComputePass();r.setPipeline(F),r.setBindGroup(0,e),r.dispatchWorkgroups(192,192),r.end(),t.queue.submit([n.finish()])}let[N,P,F]=await Promise.all([d,m,f]),{scene:I,uploadPigment:L,lightBind:R}=function(){let{vertices:e,indices:n,localCoords:r}=B(v),{faces:i,nodes:a}=V(e,n),o=[y(a),y(i),y(e)],s=t.createBindGroup({layout:F.getBindGroupLayout(0),entries:[...o.map((e,t)=>({binding:t+1,resource:e})),{binding:13,resource:p},{binding:14,resource:S}]});return{scene:[b,...o,_,j],uploadPigment:y(r),lightBind:s}}(),z=0;async function H(){let e=++z,{width:s,height:c}=n.getBoundingClientRect();if(!s||!c)return;n.dataset.samples=`0`;let l=Math.min(A||w?.68:2,Math.max(1,devicePixelRatio),Math.sqrt(32e5/(s*c)),t.limits.maxTextureDimension2D/Math.max(s,c)),u=n.width=Math.max(1,Math.round(s*l)),d=n.height=Math.max(1,Math.round(c*l)),f=E(),m=[r,Number(a),o[r]?.5:0,0];t.queue.writeBuffer(S.buffer,0,new Float32Array(m)),!w&&C!==m[1]&&(M(R),C=m[1]);let h=f?O:D,_=d*Math.max(.66,Math.min(1,1.08-130/c)),v=f?k:-.285+k*.39;t.queue.writeBuffer(x.buffer,0,new Float32Array([f?0:.46,f?0:-1.89,0,0])),t.queue.writeBuffer(T.buffer,0,new Float32Array([Math.sin(h),Math.cos(h),Math.sin(v),Math.cos(v)]));let y={buffer:t.createBuffer({size:u*d*16,usage:GPUBufferUsage.STORAGE})},j=t.createBindGroup({layout:N.getBindGroupLayout(0),entries:[...[...I,y].map((e,t)=>({binding:t,resource:e})),{binding:9,resource:L},{binding:10,resource:g},{binding:11,resource:T},{binding:12,resource:x},{binding:13,resource:p},{binding:14,resource:S}]}),F=t.createBindGroup({layout:P.getBindGroupLayout(0),entries:[{binding:0,resource:b},{binding:7,resource:y}]}),B=document.body.classList.contains(`macro`)?4:1;for(let r=0;r<(A||w?3:192)&&e===z;r++){t.queue.writeBuffer(b.buffer,0,new Float32Array([u,d,f?Math.min(u,d)*.397*B:Math.min(u/6.82,_/8.38),r]));let a=t.createCommandEncoder(),o=a.beginComputePass();o.setPipeline(N),o.setBindGroup(0,j),o.dispatchWorkgroups(Math.ceil(u/8),Math.ceil(d/8)),o.end();let s=r<8||(r+1)%4==0;if(s){let e=a.beginRenderPass({colorAttachments:[{view:i.getCurrentTexture().createView(),loadOp:`clear`,storeOp:`store`}]});e.setPipeline(P),e.setBindGroup(0,F),e.draw(3),e.end()}t.queue.submit([a.finish()]),s&&(await t.queue.onSubmittedWorkDone(),e===z&&(n.dataset.samples=String(r+1)))}y.buffer.destroy()}let U=0;function W(){n.dataset.samples=`0`,z++,clearTimeout(U),U=window.setTimeout(H,60)}let G=e=>Math.min(.29,Math.max(-.29,e)),K=0;n.onpointerdown=e=>{if(e.button!==0||A)return;n.setPointerCapture(e.pointerId);let t=E()?O:D;A={x:e.clientX,y:e.clientY,yaw:t,pitch:k,id:e.pointerId}},n.onpointermove=e=>{if(!A||A.id!==e.pointerId)return;let t=.9/Math.min(n.clientWidth,n.clientHeight),r=e.clientX-A.x;E()?O=G(A.yaw-r*t):D=(A.yaw-r*2*Math.PI/n.clientWidth)%(2*Math.PI),k=G(A.pitch-(e.clientY-A.y)*t),K||=requestAnimationFrame(()=>{K=0,H()})},n.onlostpointercapture=e=>{A?.id===e.pointerId&&(A=void 0,cancelAnimationFrame(K),K=0,W())};let q=()=>{A=void 0,cancelAnimationFrame(K),K=0,k=O=D=0,W()};n.ondblclick=q,window.addEventListener(`keydown`,e=>{e.key===`Escape`&&q()});let J=0;window.addEventListener(`appearance`,()=>{w=!0,clearTimeout(U),clearTimeout(J),n.dataset.samples=`0`,K||=requestAnimationFrame(()=>{K=0,H()}),J=window.setTimeout(()=>{w=!1,H()},130)}),new ResizeObserver(W).observe(n),window.addEventListener(`magnification`,W)})().catch(e=>{console.error(e),document.body.textContent=e.message});