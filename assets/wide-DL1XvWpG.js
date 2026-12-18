var e={leftMin:0,leftIndex:3,leftMax:4,rightIndex:7,rightMin:8,leftCount:11,rightMax:12,rightCount:15},t={origin:0,step:4};function n(e){return e===`quantized`?32:64}function r(e,t){return function(e,t){return t===`quantized`?e+1:e}(e,t)*n(t)}var i=0xffffffff,a=0xffffffff,o={vertex0:0,originalIndex:3,vertex1:4,flags:7,vertex2:8,padding:11},s={vertex0:0,vertex1:1,vertex2:2,idFlags:3},c=0xfffffff;function l(e){return e===`indexed`?16:48}var u={vertexBase:0,sideTableDistance:1,sourceTableDistance:2,materialTableDistance:3},d=e,f=i,p=a,m={vertex0:0,originalIndex:3,vertex1:4,flags:7,vertex2:8,padding:11};m.padding;var h=c,g=u,_=65535,v=65536;function y(e){return e===`packed`?3:4}function b(e){return Math.ceil(e/8)}function x(e,t=0,n=!1){return t>0?1+Math.ceil(e/4)+Math.ceil(t/4):n?1+b(e):1}function S(e,t,n,r){let i=(t-1)*4;if(e.fill(0,i,i+4),e[i+g.vertexBase]=n,!r)return;let a=b(r.length),o=(t-1-a)*4;if(o<0)throw RangeError(`the mesh at ${t} has no room for its material table`);e.fill(0,o,i);for(let t=0;t<r.length;t++)e[o+(t>>1)]|=r[t]<<(t&1)*16;e[i+g.materialTableDistance]=1+a}var C={worldToObjectRow0:0,worldToObjectRow1:4,worldToObjectRow2:8,rootNodeOffset:12,triangleOffset:13,instanceIndex:14,flags:15},w={contributesToGi:1,visible:2,mirrored:4,merged:8};function T(e,t){if(e===void 0)return 255;if(!Number.isInteger(e)||e<0||e>255)throw RangeError(`instance ${t}: mask must be an integer in 0-255, got ${e}`);return e}var E=65534,D=0xffffffff;function O(e,t){if(e===void 0||e===0xffffffff)return 0;if(!Number.isInteger(e)||e<0||e>65534)throw RangeError(`instance ${t}: material must be an integer in 0-${E}, got ${e}`);return e+1}function k(e){let t=e>>>16;return t===0?D:t-1}var A={instanceCount:0,nodeCount:1,maxDepth:2},ee=0xfffffff,te=ee;if(2**28-1!=0xfffffff)throw Error(`layout: the reference index mask must be the bits below REF_COUNT_SHIFT`);function ne(e,t,n){if(!e)return null;if(e.length<t)throw RangeError(`${n}: triangleMaterials must have one entry per triangle (${e.length} for ${t})`);let r=new Uint16Array(t);for(let i=0;i<t;i++){let t=e[i];if(t!==65535&&t!==0xffffffff){if(!Number.isInteger(t)||t<0||t>65534)throw RangeError(`${n}: triangleMaterials[${i}] is ${t}; a material is an integer in 0-${E}, or 0xffff for none`);r[i]=t+1}}return r}function j(e,t,n){let{triangleFlags:r}=e;if(r&&r.length<t)throw RangeError(`${n}: triangleFlags must have one entry per triangle`);M(r,t,n);let i=ne(e.triangleMaterials,t,n);if(!i)return r??null;let a=new Uint32Array(t);for(let e=0;e<t;e++)a[e]=((r?r[e]:0)|i[e]<<16)>>>0;return a}function M(e,t,n){if(!e)return;let r=Math.min(t,e.length);for(let t=0;t<r;t++){let r=e[t];if(r&-2)throw RangeError(`${n}: triangleFlags[${t}] is 0x${r.toString(16)}; only bit 0 (TRIANGLE_FLAG_FILTER) may be set, bits 1-31 are reserved`)}}function N(e){return`positionBuffer`in e}function P(e){return N(e)?e.triangleCount:(e.indices?e.indices.length:e.positions.length/3)/3}var F=28,re=0xfffffff,ie=2**23,ae=-100,oe=2**100,se=0xffffffff;function ce(e,t,n=`f32`){if(e===void 0)return n;if(e===`f32`)return`f32`;if(e===`quantized`)return`quantized`;throw RangeError(`${t}: nodeFormat must be 'f32' or 'quantized', got ${String(e)}`)}function le(e,t){return!(e<=t)||!(Math.abs(e)<oe)||!(Math.abs(t)<oe)}function ue(e){return Math.floor(Math.log2(e))-1}function de(e,t){if(le(e,t))return{origin:0,step:1,exponent:0};let n=ae,r=Math.max(Math.abs(e),Math.abs(t));for(r>0&&(n=Math.max(n,ue(r)-24)),t>e&&(n=Math.max(n,ue(t-e)-17));;){let r=2**n;if(Math.abs(e)<ie*r&&Math.abs(t)<ie*r&&Math.ceil(t/r)-Math.floor(e/r)<=65532)return{origin:(Math.floor(e/r)-1)*r,step:r,exponent:n};n++}}function fe(e){let t=[0,1,2].map(t=>de(e[t],e[t+3]));return{origin:[t[0].origin,t[1].origin,t[2].origin],step:[t[0].step,t[1].step,t[2].step],exponent:[t[0].exponent,t[1].exponent,t[2].exponent]}}function pe(e,t,n,r){if(le(e,t))return se;let i=n/r,a=e/r,o=t/r,s=Math.floor(a)-i;a-Math.floor(a)<.0009765625&&s--;let c=Math.ceil(o)-i;if(Math.ceil(o)-o<.0009765625&&c++,s<0||c>65535)throw RangeError(`quantizeNodes: a child box [${e}, ${t}] does not fit the frame at ${n} with step ${r}; is it outside the root's box?`);return(s|c<<16)>>>0}function me(e,t,n){return t+(e&65535)*n}function he(e,t,n){return t+(e>>>16)*n}function ge(t,n,r){let i=new Float64Array([1/0,1/0,1/0,-1/0,-1/0,-1/0]);for(let a=0;a<2;a++){if(n[r+(a===0?e.leftIndex:e.rightIndex)]===0xffffffff)continue;let o=r+a*8;for(let e=0;e<3;e++){let n=t[o+e],r=t[o+4+e];le(n,r)||(i[e]=Math.min(i[e],n),i[e+3]=Math.max(i[e+3],r))}}return i}function _e(e,n,r){let i=new Float32Array(e.buffer,e.byteOffset,e.length);for(let e=0;e<3;e++)i[n+t.origin+e]=r.origin[e],i[n+t.step+e]=r.step[e];e[n+3]=0,e[n+7]=0}function et(e,n){let r=new Float32Array(e.buffer,e.byteOffset,e.length),i=[0,1,2].map(e=>r[n+t.origin+e]),a=[0,1,2].map(e=>r[n+t.step+e]);return{origin:[i[0],i[1],i[2]],step:[a[0],a[1],a[2]],exponent:[Math.log2(a[0]),Math.log2(a[1]),Math.log2(a[2])]}}function tt(t,n,r,a,o,s){let c=fe(a>0?ge(t,n,r):[0,0,0,-1,-1,-1]);_e(o,s,c);for(let l=0;l<a;l++){let a=r+l*16,u=s+(l+1)*8;for(let r=0;r<2;r++){let s=n[a+(r===0?e.leftIndex:e.rightIndex)],d=n[a+(r===0?e.leftCount:e.rightCount)],f=a+r*8,p=u+r*4;if(s===0xffffffff)o[p]=o[p+1]=o[p+2]=se,o[p+3]=i;else{for(let e=0;e<3;e++)o[p+e]=pe(t[f+e],t[f+4+e],c.origin[e],c.step[e]);if(s>re||d>=15)throw RangeError(`quantizeNodes: node ${l} side ${r} (index ${s}, count ${d}) does not fit a reference`);o[p+3]=(d<<F|s)>>>0}}}return c}function nt(t,n,r,a,o,s){for(let c=0;c<2;c++){let l=n+c*4,u=s+c*8;for(let e=0;e<3;e++){let n=t[l+e];a[u+e]=me(n,r.origin[e],r.step[e]),a[u+4+e]=he(n,r.origin[e],r.step[e])}let d=t[l+3],f=d===i;o[s+(c===0?e.leftIndex:e.rightIndex)]=f?i:d&re,o[s+(c===0?e.leftCount:e.rightCount)]=f?0:d>>>F}}function rt(e){if(e.nodeFormat===`quantized`)return e;let t=new ArrayBuffer((e.nodeCount+1)*32),n=e.nodes,r=e.nodeCount*16;return tt(new Float32Array(n,0,r),new Uint32Array(n,0,r),0,e.nodeCount,new Uint32Array(t),0),{...e,nodes:t,nodeFormat:`quantized`}}function it(e){if(e.nodeFormat!==`quantized`)return e;let t=new ArrayBuffer(e.nodeCount*64);{let n=new Uint32Array(e.nodes),r=e.nodeCount,i=new Float32Array(t),a=new Uint32Array(t),o=et(n,0);for(let e=0;e<r;e++)nt(n,0+(e+1)*8,o,i,a,0+e*16)}let{nodeFormat:n,...r}=e;return{...r,nodes:t}}function at(e,t,n){return ce(t,n)===`quantized`?rt(e):e}function ot(e){if(!Number.isInteger(e)||e<1)throw RangeError(`a workgroup scan needs at least one word, got ${e}`);return`
// ---- Workgroup scan in subgroup order (gpu-workgroup-scan.ts) ----------------

const SCAN_WORDS: u32 = ${e}u;
const SCAN_MAX_SUBGROUPS: u32 = 64u;

struct ScanOrder {
    thread: u32,     // this thread's place in the workgroup's order
    slot: u32,       // its subgroup's place among the workgroup's subgroups
    elected: bool,   // the one lane per subgroup that stores the subgroup's totals
}

// (slots claimed << 16) | threads claimed. Workgroup memory starts at zero.
var<workgroup> scanClaims: atomic<u32>;
var<workgroup> scanSlotTotals: array<u32, ${64*e}>;
// After scanExclusive: each word's sum over the whole workgroup.
var<workgroup> scanTotals: array<u32, ${e}>;

fn scanTakeOrder() -> ScanOrder {
    let lanes = subgroupAdd(1u);
    let rank = subgroupExclusiveAdd(1u);
    let elected = subgroupElect();
    var claim = 0u;
    if (elected) {
        claim = atomicAdd(&scanClaims, (1u << 16u) | lanes);
    }
    // The elected lane is the lowest active one, which is where broadcastFirst reads.
    claim = subgroupBroadcastFirst(claim);
    return ScanOrder((claim & 0xffffu) + rank, claim >> 16u, elected);
}

// Exclusive prefix sums of 'values' over the workgroup, word by word, in
// ScanOrder.thread order; each word's workgroup total is left in scanTotals.
// A caller that scans again in a loop must put a barrier between the rounds.
fn scanExclusive(values: array<u32, SCAN_WORDS>, order: ScanOrder, localIndex: u32) -> array<u32, SCAN_WORDS> {
    var prefix: array<u32, SCAN_WORDS>;
    for (var word = 0u; word < SCAN_WORDS; word += 1u) {
        prefix[word] = subgroupExclusiveAdd(values[word]);
        let total = subgroupAdd(values[word]);
        if (order.elected) {
            scanSlotTotals[order.slot * SCAN_WORDS + word] = total;
        }
    }
    workgroupBarrier();
    if (localIndex < SCAN_WORDS) {
        let slots = atomicLoad(&scanClaims) >> 16u;
        var running = 0u;
        for (var slot = 0u; slot < slots; slot += 1u) {
            let at = slot * SCAN_WORDS + localIndex;
            let total = scanSlotTotals[at];
            scanSlotTotals[at] = running;
            running += total;
        }
        scanTotals[localIndex] = running;
    }
    workgroupBarrier();
    for (var word = 0u; word < SCAN_WORDS; word += 1u) {
        prefix[word] += scanSlotTotals[order.slot * SCAN_WORDS + word];
    }
    return prefix;
}
`}var st=`
fn flatWorkgroupIndex(workgroup: vec3u, groups: vec3u) -> u32 {
    return workgroup.y * groups.x + workgroup.x;
}
`;function I(e,t,n){if(t<=0)return;let r=Math.min(t,n);e.dispatchWorkgroups(r,Math.ceil(t/r))}var ct=64,lt=e=>`0x${e.toString(16)}u`,ut=e=>`${e.toExponential(12)}`,dt=`
const BVHQ_EMPTY_CHILD: u32 = ${lt(i)};
const BVHQ_EMPTY_AXIS: u32 = ${lt(se)};
const BVHQ_LIMIT: f32 = ${ut(oe)};
const BVHQ_EXACT_STEPS: f32 = ${ut(ie)};
const BVHQ_MAX_SPAN: f32 = 65532.0;
const BVHQ_MIN_EXPONENT: i32 = ${ae};
const BVHQ_MARGIN: f32 = 0.0009765625;

// An axis with nothing a ray can reach: min above max, or out of the frame's range.
fn bvhqEmptyAxis(lo: f32, hi: f32) -> bool {
    return !(lo <= hi) || !(abs(lo) < BVHQ_LIMIT) || !(abs(hi) < BVHQ_LIMIT);
}

// floor(log2(x)) - 1 for a positive x (a lower bound is all the search needs).
fn bvhqExponentBelow(x: f32) -> i32 {
    return i32((bitcast<u32>(x) >> 23u) & 0xffu) - 128;
}

// One axis's frame: (exponent of the step, origin / step), as quantized-nodes.ts axisFrame.
struct BvhqAxis {
    exponent: i32,
    base: f32,
}

fn bvhqAxisFrame(lo: f32, hi: f32) -> BvhqAxis {
    if (bvhqEmptyAxis(lo, hi)) {
        return BvhqAxis(0, 0.0);
    }
    var exponent = BVHQ_MIN_EXPONENT;
    let largest = max(abs(lo), abs(hi));
    if (largest > 0.0) {
        exponent = max(exponent, bvhqExponentBelow(largest) - 24);
    }
    if (hi > lo) {
        exponent = max(exponent, bvhqExponentBelow(hi - lo) - 17);
    }
    // Monotone in the exponent: the first that works is the CPU's answer. Bounded for safety.
    for (var i = 0; i < 300; i += 1) {
        let step = ldexp(1.0, exponent);
        let exact = abs(lo) < BVHQ_EXACT_STEPS * step && abs(hi) < BVHQ_EXACT_STEPS * step;
        if (exact) {
            let low = floor(ldexp(lo, -exponent));
            if (ceil(ldexp(hi, -exponent)) - low <= BVHQ_MAX_SPAN) {
                return BvhqAxis(exponent, low - 1.0);
            }
        }
        exponent += 1;
    }
    return BvhqAxis(0, 0.0);
}

// One axis of a child box as an axis word, rounded outward with the margin.
fn bvhqAxisWord(lo: f32, hi: f32, frame: BvhqAxis) -> u32 {
    if (bvhqEmptyAxis(lo, hi)) {
        return BVHQ_EMPTY_AXIS;
    }
    let low = ldexp(lo, -frame.exponent);
    let high = ldexp(hi, -frame.exponent);
    var qMin = floor(low) - frame.base;
    if (low - floor(low) < BVHQ_MARGIN) {
        qMin -= 1.0;
    }
    var qMax = ceil(high) - frame.base;
    if (ceil(high) - high < BVHQ_MARGIN) {
        qMax += 1.0;
    }
    // Inside the frame by its rule. The clamp is only a guard: a child box outside the root's (which no builder or refit produces) is clamped here, where the CPU quantizer throws.
    return u32(clamp(qMin, 0.0, 65535.0)) | (u32(clamp(qMax, 0.0, 65535.0)) << 16u);
}
`,ft=`
${dt}

const BVHQ_SOURCE_NODE_WORDS: u32 = 16u;
const BVHQ_TARGET_NODE_WORDS: u32 = 8u;

struct BvhqParams {
    meshCount: u32,
    threadCount: u32,
    _a: u32,
    _b: u32,
}

@group(0) @binding(0) var<storage, read> bvhqSource: array<u32>;
@group(0) @binding(1) var<storage, read_write> bvhqTarget: array<u32>;
// Per mesh: source node offset, target root slot, node count, first thread.
@group(0) @binding(2) var<storage, read> bvhqMeshes: array<vec4u>;
@group(0) @binding(3) var<uniform> bvhqParams: BvhqParams;

fn bvhqChildBox(node: u32, side: u32) -> array<f32, 6> {
    let at = node * BVHQ_SOURCE_NODE_WORDS + side * 8u;
    return array<f32, 6>(
        bitcast<f32>(bvhqSource[at]), bitcast<f32>(bvhqSource[at + 1u]), bitcast<f32>(bvhqSource[at + 2u]),
        bitcast<f32>(bvhqSource[at + 4u]), bitcast<f32>(bvhqSource[at + 5u]), bitcast<f32>(bvhqSource[at + 6u]),
    );
}

// The index word of a node's child (left: word 3, right: word 7) and its count (11, 15).
fn bvhqChildIndex(node: u32, side: u32) -> u32 {
    return bvhqSource[node * BVHQ_SOURCE_NODE_WORDS + 3u + side * 4u];
}

fn bvhqChildCount(node: u32, side: u32) -> u32 {
    return bvhqSource[node * BVHQ_SOURCE_NODE_WORDS + 11u + side * 4u];
}

@compute @workgroup_size(${ct})
fn bvhqQuantize(
    @builtin(workgroup_id) workgroup: vec3u,
    @builtin(num_workgroups) workgroupCount: vec3u,
    @builtin(local_invocation_index) localIndex: u32,
) {
    let thread = (workgroup.y * workgroupCount.x + workgroup.x) * ${ct}u + localIndex;
    if (thread >= bvhqParams.threadCount) {
        return;
    }
    // The last mesh whose first thread is at or before this one.
    var low = 0u;
    var high = bvhqParams.meshCount;
    while (high - low > 1u) {
        let middle = (low + high) / 2u;
        if (bvhqMeshes[middle].w <= thread) {
            low = middle;
        } else {
            high = middle;
        }
    }
    let mesh = bvhqMeshes[low];
    let local = thread - mesh.w;
    if (local >= mesh.z) {
        return;
    }
    let root = mesh.x;

    // The frame, from the union of the root's non-empty children (per axis).
    var lo = vec3f(3.0e38);
    var hi = vec3f(-3.0e38);
    for (var side = 0u; side < 2u; side += 1u) {
        if (bvhqChildIndex(root, side) == BVHQ_EMPTY_CHILD) {
            continue;
        }
        var box = bvhqChildBox(root, side);
        for (var axis = 0u; axis < 3u; axis += 1u) {
            if (!bvhqEmptyAxis(box[axis], box[axis + 3u])) {
                lo[axis] = min(lo[axis], box[axis]);
                hi[axis] = max(hi[axis], box[axis + 3u]);
            }
        }
    }
    var frame = array<BvhqAxis, 3>(bvhqAxisFrame(lo.x, hi.x), bvhqAxisFrame(lo.y, hi.y), bvhqAxisFrame(lo.z, hi.z));

    let frameAt = (mesh.y - 1u) * BVHQ_TARGET_NODE_WORDS;
    if (local == 0u) {
        for (var axis = 0u; axis < 3u; axis += 1u) {
            let step = ldexp(1.0, frame[axis].exponent);
            bvhqTarget[frameAt + axis] = bitcast<u32>(frame[axis].base * step);
            bvhqTarget[frameAt + 4u + axis] = bitcast<u32>(step);
        }
        bvhqTarget[frameAt + 3u] = 0u;
        bvhqTarget[frameAt + 7u] = 0u;
    }

    let node = root + local;
    let out = (mesh.y + local) * BVHQ_TARGET_NODE_WORDS;
    for (var side = 0u; side < 2u; side += 1u) {
        let at = out + side * 4u;
        let index = bvhqChildIndex(node, side);
        if (index == BVHQ_EMPTY_CHILD) {
            bvhqTarget[at] = BVHQ_EMPTY_AXIS;
            bvhqTarget[at + 1u] = BVHQ_EMPTY_AXIS;
            bvhqTarget[at + 2u] = BVHQ_EMPTY_AXIS;
            bvhqTarget[at + 3u] = BVHQ_EMPTY_CHILD;
            continue;
        }
        var box = bvhqChildBox(node, side);
        for (var axis = 0u; axis < 3u; axis += 1u) {
            bvhqTarget[at + axis] = bvhqAxisWord(box[axis], box[axis + 3u], frame[axis]);
        }
        bvhqTarget[at + 3u] = index | (bvhqChildCount(node, side) << 28u);
    }
}
`,pt=class e{device;pipeline;constructor(e,t){this.device=e,this.pipeline=t}static async create(t){let n=await t.createComputePipelineAsync({label:`bvh quantize nodes`,layout:`auto`,compute:{module:t.createShaderModule({label:`bvh quantize nodes`,code:ft}),entryPoint:`bvhqQuantize`}});return new e(t,n)}static createSync(t){let n=t.createComputePipeline({label:`bvh quantize nodes`,layout:`auto`,compute:{module:t.createShaderModule({label:`bvh quantize nodes`,code:ft}),entryPoint:`bvhqQuantize`}});return new e(t,n)}prepare(e,t,n,r=`bvh quantize`){let i=n.filter(e=>e.nodeCount>0),a=new Uint32Array(Math.max(1,i.length)*4),o=0;i.forEach((e,t)=>{if(e.targetRootSlot<1)throw RangeError(`${r}: mesh ${t}'s root slot ${e.targetRootSlot} leaves no slot for its frame`);a.set([e.sourceNodeOffset,e.targetRootSlot,e.nodeCount,o],t*4),o+=e.nodeCount});let s=this.device,c=s.createBuffer({label:`${r} meshes`,size:a.byteLength,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST});s.queue.writeBuffer(c,0,a);let l=s.createBuffer({label:`${r} params`,size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST});s.queue.writeBuffer(l,0,Uint32Array.of(i.length,o,0,0));let u=s.createBindGroup({label:r,layout:this.pipeline.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:e}},{binding:1,resource:{buffer:t}},{binding:2,resource:{buffer:c}},{binding:3,resource:{buffer:l}}]}),d=this.pipeline,f=s.limits.maxComputeWorkgroupsPerDimension,p=e=>{o!==0&&(e.setPipeline(d),e.setBindGroup(0,u),I(e,Math.ceil(o/ct),f))};return{threadCount:o,dispatch:p,encode:e=>{if(o===0)return;let t=e.beginComputePass({label:r});p(t),t.end()},destroy:()=>{c.destroy(),l.destroy()}}}},mt=new WeakMap;function ht(e){let t=mt.get(e);return t||(t=pt.createSync(e),mt.set(e,t)),t}function gt(e){let t=0,n=[],r=[];for(let i of e){let e=i.parentOffset??i.nodeOffset;if(i.problem||i.nodeCount<1){n.push({...i,nodeOffset:0,nodeCount:0,parentOffset:e});continue}let a=t+1;t+=i.nodeCount+1,r.push({sourceNodeOffset:i.nodeOffset,targetRootSlot:a,nodeCount:i.nodeCount}),n.push({...i,nodeOffset:a,parentOffset:e})}return{meshes:n,jobs:r,slots:t}}function _t(e,t,n){if(t.nodeFormat===`quantized`)return t;let{meshes:r,jobs:i,slots:a}=gt(t.meshes),o=e.createBuffer({label:`${n} quantized nodes`,size:Math.max(1,a)*32,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST}),s=ht(e).prepare(t.nodes,o,i,`${n} quantize`),c=e.createCommandEncoder({label:`${n} quantize`});s.encode(c),e.queue.submit([c.finish()]),s.destroy(),t.nodes.destroy();let{triangles:l,parents:u}=t;return{...t,nodes:o,nodeFormat:`quantized`,meshes:r,destroy(){o.destroy(),l.destroy(),u.destroy()}}}var en=12,tn=4,nn=3;function rn(e,t){if(e===void 0||e===`records`)return`records`;if(e===`indexed`)return`indexed`;throw RangeError(`${t}: triangleLeaves must be 'records' or 'indexed', got ${String(e)}`)}function an(e,t){return(e&c|(t&nn)<<28)>>>0}function on(e,t,n){let{positions:r,indices:i}=n,a=r.length/3,s=i?i.length/3:a/3,c=new ArrayBuffer(t*16),l=new Uint32Array(c);for(let n=0;n<t;n++){let t=e[n*en+o.originalIndex];if(t>=s)throw RangeError(`indexedFromRecords: slot ${n} holds triangle ${t}, the mesh has ${s}`);for(let e=0;e<3;e++)l[n*tn+e]=i?i[t*3+e]:t*3+e;l[n*tn+3]=an(t,e[n*en+o.flags])}return c}function sn(e){let t=e.length/3,n=new Uint32Array(e.buffer,e.byteOffset,t*3),r=16;for(;r<t*2;)r*=2;let i=r-1,a=new Int32Array(r).fill(-1),o=new Uint32Array(t),s=new Uint32Array(t),c=0;for(let e=0;e<t;e++){let t=n[e*3],r=n[e*3+1],l=n[e*3+2],u=Math.imul(t,0x9e3779b1)^Math.imul(r^r>>>15,0x85ebca77)^Math.imul(l^l>>>13,0xc2b2ae3d);u^=u>>>16;let d=u&i;for(;;){let u=a[d];if(u<0){a[d]=c,s[c]=e,o[e]=c++;break}let f=s[u]*3;if(n[f]===t&&n[f+1]===r&&n[f+2]===l){o[e]=u;break}d=d+1&i}}let l=new Float32Array(c*3),u=new Uint32Array(l.buffer);for(let e=0;e<c;e++)u[e*3]=n[s[e]*3],u[e*3+1]=n[s[e]*3+1],u[e*3+2]=n[s[e]*3+2];return{positions:l,remap:o,vertexCount:c}}function cn(e,t){if(!(t>0)||!Number.isFinite(t))throw RangeError(`weld tolerance must be a positive finite number, got ${t}`);let n=e.length/3,r=new Map,i=new Uint32Array(n),a=[],o=e=>Math.floor(e/t);for(let s=0;s<n;s++){let n=e[s*3],c=e[s*3+1],l=e[s*3+2],u=o(n),d=o(c),f=o(l),p=-1;for(let i=-1;i<=1&&p<0;i++)for(let o=-1;o<=1&&p<0;o++)for(let s=-1;s<=1&&p<0;s++){let m=r.get(`${u+i},${d+o},${f+s}`);if(m)for(let r of m){let i=a[r]*3;if(Math.abs(e[i]-n)<=t&&Math.abs(e[i+1]-c)<=t&&Math.abs(e[i+2]-l)<=t){p=r;break}}}if(p<0){p=a.length,a.push(s);let e=`${u},${d},${f}`,t=r.get(e);t?t.push(p):r.set(e,[p])}i[s]=p}let s=new Float32Array(a.length*3);return a.forEach((t,n)=>s.set(e.subarray(t*3,t*3+3),n*3)),{positions:s,remap:i,vertexCount:a.length}}function ln(e,t={}){let n=t.tolerance??0,r=n>0?cn(e.positions,n):sn(e.positions),i=e.indices,a=i?i.length:e.positions.length/3,o=new Uint32Array(a);for(let e=0;e<a;e++)o[e]=r.remap[i?i[e]:e];return{positions:r.positions,indices:o,triangleFlags:e.triangleFlags,...e.triangleMaterials?{triangleMaterials:e.triangleMaterials}:{}}}function un(e){let{positions:t,indices:n}=e,r=0x811c9dc5,i=625341585,a=e=>{r=Math.imul(r^e,16777619),i=Math.imul(i^e,0x5bd1e995),i^=i>>>15};a(t.length),a(n?n.length:0xffffffff);let o=new Uint32Array(t.buffer,t.byteOffset,t.length);for(let e=0;e<o.length;e++)a(o[e]);if(n)for(let e=0;e<n.length;e++)a(n[e]);let s=e=>(e^=e>>>16,e=Math.imul(e,0x85ebca6b),e^=e>>>13,((e=Math.imul(e,0xc2b2ae35))^e>>>16)>>>0),c=[s(r),s(i)];return c[0]===0&&c[1]===0&&(c[1]=1),c}var dn={min:0,xMin:3,scale:4,xMax:7,yMin:8,yMax:9,zMin:10,zMax:11,child:12},L={none:0,leafBit:0x80000000,countShift:28,countMask:7,indexMask:0xfffffff},R={p:0,exponentsAndImask:3,childBase:4,triangleBase:5,meta:6,xMin:8,yMin:10,zMin:12,xMax:14,yMax:16,zMax:18};function fn(e){return e===`cwbvh8`?80:64}function pn(e){return e===`bvh4`||e===`cwbvh8`}function mn(e){return{size:0,box:new Float64Array(e*6),left:new Int32Array(e).fill(-1),right:new Int32Array(e).fill(-1),first:new Uint32Array(e),count:new Uint32Array(e),boxWord:new Int32Array(e).fill(-1)}}function hn(t,n){if(t.nodeFormat!==void 0&&t.nodeFormat!==`f32`)throw RangeError(`wide nodes: the tree must have f32 nodes, it has ${t.nodeFormat}`);let r=new Float32Array(t.nodes,0,t.nodeCount*16),i=new Uint32Array(t.nodes,0,t.nodeCount*16),a=mn(2*t.nodeCount+1+n),o=e,s=a.box,c=(e,t,n)=>{let i=e*16+t*8;a.boxWord[n]=i;let c=n*6;s[c]=r[i+o.leftMin],s[c+1]=r[i+o.leftMin+1],s[c+2]=r[i+o.leftMin+2],s[c+3]=r[i+o.leftMax],s[c+4]=r[i+o.leftMax+1],s[c+5]=r[i+o.leftMax+2]};if(i[o.rightIndex]===0xffffffff)return c(0,0,0),a.first[0]=i[o.leftIndex],a.count[0]=i[o.leftCount],a.size=1,a;for(let e=0;e<3;e++)a.box[e]=Math.min(r[o.leftMin+e],r[o.rightMin+e]),a.box[3+e]=Math.max(r[o.leftMax+e],r[o.rightMax+e]);a.size=1;let l=[0,0];for(;l.length>0;){let e=l.pop(),t=l.pop(),n=t*16,r=a.size,s=r+1;a.size+=2,c(t,0,r),c(t,1,s);let u=i[n+o.leftCount],d=i[n+o.rightCount];u>0&&(a.first[r]=i[n+o.leftIndex],a.count[r]=u),d>0&&(a.first[s]=i[n+o.rightIndex],a.count[s]=d),a.left[e]=r,a.right[e]=s,d===0&&l.push(i[n+o.rightIndex],s),u===0&&l.push(i[n+o.leftIndex],r)}return a}function gn(e,t){return e.count[t]>0}function _n(e,t){let n=new Uint32Array(e.size),r=new Uint32Array(e.size),i=new Uint32Array(e.size);for(let a=e.size-1;a>=0;a--){if(gn(e,a)){n[a]=e.count[a],r[a]=e.first[a],i[a]=e.first[a]+e.count[a];continue}if(e.left[a]<0)continue;let o=e.left[a],s=e.right[a];n[a]=n[o]+n[s],r[a]=Math.min(r[o],r[s]),i[a]=Math.max(i[o],i[s]),n[a]<=t&&i[a]-r[a]===n[a]&&(e.first[a]=r[a],e.count[a]=n[a])}}function er(e,t){let n=0;for(let r=0;r<e.size;r++)gn(e,r)&&e.count[r]>t&&(n+=2*Math.ceil((e.count[r]-t)/t));if(n===0)return e;let r=mn(e.size+n);r.box.set(e.box.subarray(0,e.size*6)),r.left.set(e.left.subarray(0,e.size)),r.right.set(e.right.subarray(0,e.size)),r.first.set(e.first.subarray(0,e.size)),r.count.set(e.count.subarray(0,e.size)),r.boxWord.set(e.boxWord.subarray(0,e.size)),r.size=e.size;for(let e=0;e<r.size;e++){if(!gn(r,e)||r.count[e]<=t)continue;let n=r.size,i=r.size+1;r.size+=2,r.box.copyWithin(n*6,e*6,e*6+6),r.box.copyWithin(i*6,e*6,e*6+6),r.boxWord[n]=r.boxWord[e],r.boxWord[i]=r.boxWord[e],r.first[n]=r.first[e],r.count[n]=t,r.first[i]=r.first[e]+t,r.count[i]=r.count[e]-t,r.count[e]=0,r.left[e]=n,r.right[e]=i}return r}function tr(e,t){let n=e[t*6+3]-e[t*6],r=e[t*6+4]-e[t*6+1],i=e[t*6+5]-e[t*6+2];return n*r+r*i+i*n}function nr(e){return{count:0,box:new Float64Array(e*6),src:new Int32Array(e),first:new Uint32Array(e),triCount:new Uint32Array(e),childStart:new Int32Array(e),childCount:new Uint8Array(e)}}function rr(e,t,n,r,i){let a=e.count++;e.src[a]=n;let o=n*6,s=a*6;for(let n=0;n<6;n++)e.box[s+n]=t.box[o+n];return e.first[a]=r,e.triCount[a]=i,a}var ir=1,ar=1,or=ar*.8,sr=1,cr=2,lr=4;function ur(e,t,n){if(gn(e,0)){let t=nr(2);return rr(t,e,0,0,0),rr(t,e,0,e.first[0],e.count[0]),t.childStart[0]=1,t.childCount[0]=1,t}let r=e.size,i=new Float64Array(r*t),a=new Uint8Array(r*t),o=new Uint32Array(r),s=new Uint32Array(r),c=new Uint8Array(r);c[0]=sr;for(let t=0;t<r;t++)c[t]&sr&&!gn(e,t)&&(c[e.left[t]]|=sr,c[e.right[t]]|=sr);for(let l=r-1;l>=0;l--){if(!(c[l]&sr))continue;let r=l*t,u=tr(e.box,l);if(gn(e,l)){o[l]=e.first[l],s[l]=e.count[l],c[l]|=6;let n=u*(or+ar*e.count[l]);for(let e=0;e<t;e++)i[r+e]=n;continue}let d=e.left[l],f=e.right[l],p=d*t,m=f*t;s[l]=s[d]+s[f],o[l]=Math.min(o[d],o[f]),c[d]&c[f]&cr&&o[l]+s[l]===Math.max(o[d]+s[d],o[f]+s[f])&&(c[l]|=cr);for(let e=2;e<=t;e++){let t=1/0,n=1;for(let r=1;r<e;r++){let a=i[p+r-1]+i[m+(e-r)-1];a<t&&(t=a,n=r)}i[r+e-1]=t,a[r+e-1]=n}let h=u*ir+i[r+t-1],g=1/0;c[l]&cr&&s[l]<=n&&(g=u*(or+ar*s[l])),g<h?(i[r]=g,c[l]|=lr):i[r]=h;for(let e=2;e<=t;e++)i[r]<i[r+e-1]&&(i[r+e-1]=i[r],a[r+e-1]=0)}let l=new Int32Array(t+2),u=new Int32Array(t+2),d=new Int32Array(t),f=n=>{let r=1,i=0;for(l[0]=n,u[0]=t;r>0;){r--;let n=l[r],o=u[r];if(o>1&&!gn(e,n)&&a[n*t+o-1]!==0){let i=a[n*t+o-1];l[r]=e.right[n],u[r++]=o-i,l[r]=e.left[n],u[r++]=i}else d[i++]=n}return i},p=nr(r+2),m=new Uint8Array(r+2);rr(p,e,0,0,0),m[0]=1;for(let t=0;t<p.count;t++){if(!m[t])continue;let n=f(p.src[t]);p.childStart[t]=p.count,p.childCount[t]=n;for(let t=0;t<n;t++){let n=d[t];c[n]&lr?rr(p,e,n,o[n],s[n]):m[rr(p,e,n,0,0)]=1}}return p}function dr(e,t){let n=t-e;if(!(n>0))return-126;let r=Math.max(-126,Math.min(126,Math.ceil(Math.log2(n/255))));for(;r>-126&&Math.fround(e+255*2**(r-1))>=t;)r--;for(;r<126&&Math.fround(e+255*2**r)<t;)r++;return r}function fr(e,t,n){let r=Math.max(0,Math.min(255,Math.floor((e-t)/n)));for(;r>0&&Math.fround(t+r*n)>e;)r--;for(;r<255&&Math.fround(t+(r+1)*n)<=e;)r++;return r}function pr(e,t,n){let r=Math.max(0,Math.min(255,Math.ceil((e-t)/n)));for(;r<255&&Math.fround(t+r*n)<e;)r++;for(;r>0&&Math.fround(t+(r-1)*n)>=e;)r--;if(Math.fround(t+r*n)<e)throw RangeError(`wide nodes: a child box does not fit its parent (${e} > ${Math.fround(t+r*n)})`);return r}function mr(e,t){for(let n=0;n<3;n++){let r=e[t*6+n],i=e[t*6+3+n];if(!(r<=i)||!Number.isFinite(r)||!Number.isFinite(i))return!0}return!1}var z={lo:new Float64Array(3),hi:new Float64Array(3),scale:new Float64Array(3),exponent:new Int32Array(3)},B=new Int32Array(6);function hr(e,t){let{lo:n,hi:r}=z;n.fill(1/0),r.fill(-1/0);let i=e.childStart[t];for(let a=i;a<i+e.childCount[t];a++)if(!mr(e.box,a))for(let t=0;t<3;t++)n[t]=Math.min(n[t],e.box[a*6+t]),r[t]=Math.max(r[t],e.box[a*6+3+t]);for(let e=0;e<3;e++)n[e]<=r[e]||(n[e]=0,r[e]=0),n[e]=Math.fround(n[e]),r[e]=Math.fround(r[e]),z.exponent[e]=dr(n[e],r[e]),z.scale[e]=2**z.exponent[e]}function gr(e,t){if(mr(e.box,t))B.set([255,255,255,0,0,0]);else for(let n=0;n<3;n++)B[n]=fr(e.box[t*6+n],z.lo[n],z.scale[n]),B[n+3]=pr(e.box[t*6+3+n],z.lo[n],z.scale[n])}function _r(e,t,n,r,i){let a=dn,o=i*16;hr(e,t);for(let e=0;e<3;e++)r[o+a.min+e]=z.lo[e],r[o+a.scale+e]=z.scale[e];let s=0,c=0,l=0,u=0,d=0,f=0,p=e.childStart[t];for(let n=0;n<e.childCount[t];n++){gr(e,p+n);let t=8*n;s|=B[0]<<t,c|=B[1]<<t,l|=B[2]<<t,u|=B[3]<<t,d|=B[4]<<t,f|=B[5]<<t}n[o+a.xMin]=s>>>0,n[o+a.yMin]=c>>>0,n[o+a.zMin]=l>>>0,n[o+a.xMax]=u>>>0,n[o+a.yMax]=d>>>0,n[o+a.zMax]=f>>>0}function ei(e){let t=0;for(let n=0;n<e.count;n++)e.childCount[n]>0&&t++;let n=new ArrayBuffer(Math.max(1,t)*64),r=new Uint32Array(n),i=new Float32Array(n),a=new Int32Array(Math.max(1,t)),o=dn,s=0,c=0,l=0,u=[0,-1,0,1];for(;u.length>0;){let t=u.pop(),n=u.pop(),d=u.pop(),f=u.pop(),p=s++;a[p]=f,d>=0&&(r[d]=p);let m=p*16,h=e.childCount[f];if(h>4)throw Error(`wide nodes: a BVH4 node with more than 4 children`);_r(e,f,r,i,p);let g=0,_=e.childStart[f];for(let t=0;t<h;t++){let n=_+t;if(e.childCount[n]>0){g++;continue}let i=e.triCount[n];if(i<1||i>8)throw RangeError(`wide nodes: a BVH4 leaf of ${i} triangles`);if(e.first[n]>L.indexMask)throw RangeError(`wide nodes: too many triangles for a BVH4 leaf word`);r[m+o.child+t]=(L.leafBit|i-1<<L.countShift|e.first[n])>>>0}let v=n+g;c=Math.max(c,v),l=Math.max(l,t);for(let n=0;n<h;n++){let r=_+n;e.childCount[r]>0&&u.push(r,m+o.child+n,v-1,t+1)}}return{buffer:n,count:s,stackNeed:c,depth:l,addressNode:a}}var ti=new Float64Array(64),ni=new Int32Array(8),ri=new Uint8Array(8),ii=new Float64Array(3);function ai(e,t,n,r){let i=e.box,a=e.childStart[t],o=e.childCount[t];ni.fill(-1),ri.fill(1);for(let e=0;e<o;e++){let n=a+e;for(let e=0;e<3;e++)ii[e]=(i[n*6+e]+i[n*6+3+e])*.5-(i[t*6+e]+i[t*6+3+e])*.5;for(let t=0;t<8;t++)ti[t*8+e]=(t&4?-ii[0]:ii[0])+(t&2?-ii[1]:ii[1])+(t&1?-ii[2]:ii[2])}for(;;){let e=1/0,t=-1,n=-1;for(let r=0;r<8;r++)if(ri[r])for(let i=0;i<o;i++)ni[i]===-1&&ti[r*8+i]<e&&(e=ti[r*8+i],t=r,n=i);if(t===-1)break;ri[t]=0,ni[n]=t}for(let e=0;e<o;e++)if(ni[e]===-1){for(let t=0;t<8;t++)if(ri[t]){ri[t]=0,ni[e]=t;break}}for(let e=0;e<8;e++)n[r+e]=-1;for(let e=0;e<o;e++)n[r+ni[e]]=a+e}var oi=[R.xMin,R.yMin,R.zMin,R.xMax,R.yMax,R.zMax];function si(e,t,n,r,i,a,o,s){let c=R,l=s*20,u=s*80;hr(e,t);for(let t=0;t<8;t++){let i=n[r+t];if(!(i<0)){gr(e,i);for(let e=0;e<6;e++)o[u+oi[e]*4+t]=B[e]}}for(let e=0;e<3;e++)a[l+c.p+e]=z.lo[e];let d=i[l+c.exponentsAndImask]>>>24,f=z.exponent;i[l+c.exponentsAndImask]=(f[0]+127|f[1]+127<<8|f[2]+127<<16|d<<24)>>>0}function ci(e,t){let n=0;for(let t=0;t<e.count;t++)e.childCount[t]>0&&n++;let r=new ArrayBuffer(Math.max(1,n)*80),i=new Uint32Array(r),a=new Float32Array(r),o=new Uint8Array(r),s=new Uint32Array(t),c=new Int32Array(Math.max(1,n)),l=new Int32Array(Math.max(1,n)*8).fill(-1),u=R,d=1,f=0,p=0,m=0,h=0,g=[0,0,1];for(;g.length>0;){let t=g.pop(),n=g.pop(),r=g.pop();p=Math.max(p,t);let _=n*20,v=n*80;ai(e,r,l,n*8),c[n]=r;let y=0,b=0,x=0,S=0,C=0;for(let r=0;r<8;r++){let i=l[n*8+r];if(i<0)continue;if(m++,e.childCount[i]>0){let e=d++;b++===0&&(S=e),y|=1<<r,o[v+u.meta*4+r]=32|24+r,g.push(i,e,t+1);continue}let a=e.triCount[i];if(a<1||a>3)throw RangeError(`wide nodes: a CWBVH leaf of ${a} triangles`);x===0&&(C=f);let c=a===1?1:a===2?3:7;o[v+u.meta*4+r]=c<<5|x,x+=a,h++;for(let t=0;t<a;t++)s[f++]=e.first[i]+t}i[_+u.exponentsAndImask]=y<<24>>>0,si(e,r,l,n*8,i,a,o,n),i[_+u.childBase]=S,i[_+u.triangleBase]=C}if(f!==t)throw Error(`wide nodes: the CWBVH holds ${f} of ${t} triangles`);return{buffer:r,count:d,triangleOrder:s,depth:p,slotsUsed:m,leafSlots:h,addressNode:c,slots:l}}function li(e,t){if(t===`bvh4`){let t=ur(hn(e,0),4,0),n=ei(t),r=0,i=0,a=0;for(let e=0;e<t.count;e++)r+=t.childCount[e],t.childCount[e]===0&&(i++,a+=t.triCount[e]);return{nodeFormat:`bvh4`,nodes:n.buffer,nodeCount:n.count,triangleOrder:null,stackNeed:n.stackNeed,depth:n.depth,childrenPerNode:r/n.count,trianglesPerLeaf:i>0?a/i:0,topology:{nodes:t,addressNode:n.addressNode,slots:null}}}if(t!==`cwbvh8`)throw RangeError(`wide nodes: unknown format ${String(t)}`);let n=ur(ui(e),8,3),r=ci(n,e.triangleCount);return{nodeFormat:`cwbvh8`,nodes:r.buffer,nodeCount:r.count,triangleOrder:r.triangleOrder,stackNeed:r.depth,depth:r.depth,childrenPerNode:r.slotsUsed/r.count,trianglesPerLeaf:r.leafSlots>0?e.triangleCount/r.leafSlots:0,topology:{nodes:n,addressNode:r.addressNode,slots:r.slots}}}function ui(e){let t=hn(e,0);return _n(t,3),er(t,3)}function di(e,t){let n=e.nodeFormat===`cwbvh8`?ui(t):hn(t,0),{nodes:r,addressNode:i,slots:a}=e.topology,o={...r,box:new Float64Array(r.box.length)};for(let e=0;e<o.count;e++)o.box.set(n.box.subarray(o.src[e]*6,o.src[e]*6+6),e*6);let s=e.nodes.slice(0),c=new Uint32Array(s),l=new Float32Array(s),u=new Uint8Array(s);for(let t=0;t<e.nodeCount;t++)e.nodeFormat===`cwbvh8`?si(o,i[t],a,t*8,c,l,u,t):_r(o,i[t],c,l,t);return s}var fi=0xffffffff,pi=0xfffffffe;function mi(e){return e===`cwbvh8`?8:4}function hi(e,t){let n=e.nodeFormat===`cwbvh8`?ui(t):hn(t,0),{nodes:r,addressNode:i,slots:a}=e.topology,o=mi(e.nodeFormat),s=new Uint32Array(e.nodeCount*o).fill(fi),c=e=>{let t=n.boxWord[r.src[e]];if(t>=0)return t;if(r.src[e]===0)return pi;throw Error(`wide nodes: wide child ${e} stands for binary node ${r.src[e]}, which has no box`)};for(let t=0;t<e.nodeCount;t++){let e=i[t];if(a)for(let e=0;e<8;e++){let n=a[t*8+e];n>=0&&(s[t*8+e]=c(n))}else for(let n=0;n<r.childCount[e];n++)s[t*4+n]=c(r.childStart[e]+n)}return{nodeFormat:e.nodeFormat,nodeCount:e.nodeCount,slots:s,triangleOrder:e.triangleOrder}}nr(9);function gi(e,t,n){if(n===null)return e;let r=new ArrayBuffer(n.length*t),i=t/4,a=new Uint32Array(e,0,n.length*i),o=new Uint32Array(r);for(let e=0;e<n.length;e++)o.set(a.subarray(n[e]*i,n[e]*i+i),e*i);return r}function V(e){return`for (var ${e} = 0u; ${e} < 0xffffffffu; ${e}++) {`}function _i(e,t){return t===`private`?e?`bvhStackClosest`:`bvhStackAny`:`stack`}function ea(e){return`// stackStorage 'private': the walks' stacks at module scope (zero-filled once per invocation, not per call).
var<private> bvhStackClosest: array<u32, ${e}>;
var<private> bvhStackAny: array<u32, ${e}>;
`}var ta={bvh4:64,cwbvh8:32},na=e=>`0x${(e>>>0).toString(16)}u`;function ra(e,t){let n=e===`closest`;return`
fn ${n?`bvhTrianglesClosest`:`bvhTrianglesAny`}(instance: BvhInstance, setup: BvhRaySetup, tMin: f32, ${n?`best: ptr<function, BvhMeshHit>`:`tMax: f32`}, meshVertexBase: u32, firstSlot: u32, group: u32${t?`, rayMask: u32`:``}) ${n?``:`-> bool `}{
    var bits = group;
    ${n?``:`// Any-hit has no early exit: a hit sets the flag and clears the loop state, so every loop of the walk ends through its
    // own exit. A \`return\` (or a flag + \`break\`, which DXC threads back into the same jump) leaves three loops at once after
    // inlining, and DXC on D3D12 compiles that badly (CWBVH8 any-hit 2.5-3x slower, pathtracer issue #30).
    var blocked = false;
    `}${V(`bvhBit`)}
        if (bits == 0u) {
            break;
        }
        let k = firstTrailingBit(bits);
        bits &= bits - 1u;
        let slot = firstSlot + k;
        {
            ${function(e,t){let n=e===`closest`;return`let triangle = bvhLoadTriangle(slot, meshVertexBase);
            let triangleHit = bvhIntersectWatertight(triangle, setup, tMin, ${n?`(*best).t`:`tMax`});
            if (!triangleHit.hit) {
                continue;
            }
            let hitInstance = bvhHitInstance(instance, triangle, slot);
            let frontFace = triangleHit.frontFacing != ((triangle.flags & BVH_TRIANGLE_FLAG_FLIP_FRONT_FACE) != 0u);
            if ((triangle.flags & BVH_TRIANGLE_FLAG_FILTER) != 0u) {
                let candidate = BvhCandidate(hitInstance, triangle.originalIndex, triangleHit.t, triangleHit.barycentrics, frontFace, ${n?`BVH_QUERY_CLOSEST`:`BVH_QUERY_ANY`}, ${t?`rayMask`:`BVH_RAY_MASK_ALL`});
                if (bvhTrianglePasses(candidate)) {
                    continue;
                }
            }
            ${n?`*best = BvhMeshHit(true, triangleHit.t, slot, triangleHit.barycentrics, frontFace, hitInstance, triangle.originalIndex);`:"blocked = true;\n            bits = 0u;   // ends the loop through its own `bits == 0u` exit"}`}(e,t)}
        }
    }
    ${n?``:`return blocked;`}
}
`}var ia=`
// Four children's planes on one axis: min and max as 8-bit steps of 2^e from the node corner p.
// Each decodes as p + f32(q) * 2^e: the product is exact, so fused or not it is one rounding.
fn bvhWidePlanes(p: f32, scale: f32, q: u32) -> vec4f {
    return p + vec4f(unpack4xU8(q)) * scale;
}

// The slab test of bvhBoxEntry for four boxes at once, with the near and far plane picked by the
// direction's sign (the same values min/max pick for a box with min <= max; an inverted box,
// an empty child's, is never entered).
fn bvhWideEntry(
    xMin: vec4f, xMax: vec4f, yMin: vec4f, yMax: vec4f, zMin: vec4f, zMax: vec4f,
    setup: BvhRaySetup, tMin: f32, tMax: f32,
) -> vec4f {
    let inverse = setup.inverseDirection;
    let negative = inverse < vec3f(0.0);
    let x0 = (select(xMin, xMax, negative.x) - setup.origin.x) * inverse.x;
    let x1 = (select(xMax, xMin, negative.x) - setup.origin.x) * inverse.x;
    let y0 = (select(yMin, yMax, negative.y) - setup.origin.y) * inverse.y;
    let y1 = (select(yMax, yMin, negative.y) - setup.origin.y) * inverse.y;
    let z0 = (select(zMin, zMax, negative.z) - setup.origin.z) * inverse.z;
    let z1 = (select(zMax, zMin, negative.z) - setup.origin.z) * inverse.z;
    let enter = max(max(x0, max(y0, z0)), vec4f(tMin));
    let exit = min(min(x1, min(y1, z1)) * BVH_BOX_EXIT_PADDING, vec4f(tMax));
    return select(vec4f(BVH_BOX_MISS), enter, enter <= exit);
}
`;function aa(e,t,n,r,i){return`let base = (instance.rootNodeOffset + node) * BVH4_VEC4_PER_NODE;
        let d0 = bvhTraceNodes[base];
        let d1 = bvhTraceNodes[base + 1u];
        let d2 = bvhTraceNodes[base + 2u];
        let d3 = bvhTraceNodes[base + 3u];
        let p = bitcast<vec3f>(d0.xyz);
        let scale = bitcast<vec3f>(d1.xyz);
        let entry = bvhWideEntryWords(p, scale, d0.w, d1.w, d2.x, d2.y, d2.z, d2.w, setup, boxNear, ${n});
        // A missing child (word 0) is never entered.
        let dist = select(entry, vec4f(BVH_BOX_MISS), d3 == vec4u(0u));
        var dist0 = dist.x;
        var dist1 = dist.y;
        var dist2 = dist.z;
        var dist3 = dist.w;
        var info0 = d3.x;
        var info1 = d3.y;
        var info2 = d3.z;
        var info3 = d3.w;
        // tinybvh's sorting network: afterwards dist0 >= dist1 >= dist2 >= dist3.
        if (dist0 < dist2) { let t = dist0; dist0 = dist2; dist2 = t; let i = info0; info0 = info2; info2 = i; }
        if (dist1 < dist3) { let t = dist1; dist1 = dist3; dist3 = t; let i = info1; info1 = info3; info3 = i; }
        if (dist0 < dist1) { let t = dist0; dist0 = dist1; dist1 = t; let i = info0; info0 = info1; info1 = i; }
        if (dist2 < dist3) { let t = dist2; dist2 = dist3; dist3 = t; let i = info2; info2 = info3; info3 = i; }
        if (dist1 < dist2) { let t = dist1; dist1 = dist2; dist2 = t; let i = info1; info1 = info2; info2 = i; }
        ${(e||t===`near`?[0,1,2,3]:[3,2,1,0]).map(e=>`
        if (dist${e} < BVH_BOX_MISS) {
            if ((info${e} & BVH4_CHILD_LEAF) != 0u) {
                ${r(`info${e}`)}
            } else {
                ${i(`info${e}`)}
            }
        }`).join(``)}`}function oa(e,t,n){let r=e=>`instance.triangleOffset + (${e} & BVH4_CHILD_INDEX_MASK)`,i=e=>`(2u << ((${e} >> BVH4_CHILD_COUNT_SHIFT) & 7u)) - 1u`;return e?e=>`bvhTrianglesClosest(instance, setup, tMin, &best, meshVertexBase, ${r(e)}, ${i(e)}${t});`:e=>`if (bvhTrianglesAny(instance, setup, tMin, ${n}, meshVertexBase, ${r(e)}, ${i(e)}${t})) {
                    return true;
                }`}function sa(e,t,n){let r=e===`closest`,i=r?`bvhMeshStackClosest`:`bvhMeshStackAny`,a=t?`, rayMask: u32`:``,o=aa(r,n,r?`select(best.t * BVH_BOX_EXIT_PADDING, tMax * BVH_RAY_TMAX_PADDING, !best.found)`:`tMax * BVH_RAY_TMAX_PADDING`,oa(r,t?`, rayMask`:``,`tMax`),e=>`${i}[stackSize] = ${e};
                stackSize += 1u;`);return`
fn ${r?`bvhMeshClosest`:`bvhMeshAny`}(instance: BvhInstance, setup: BvhRaySetup, tMin: f32, tMax: f32, meshVertexBase: u32${a}) -> ${r?`BvhMeshHit`:`bool`} {
    ${r?`var best = BvhMeshHit(false, tMax, 0u, vec2f(0.0), true, 0u, 0u);`:``}
    let boxNear = tMin - abs(tMin) * BVH_RAY_TMIN_PADDING;   // the box tests' nearest (BVH_RAY_TMIN_PADDING, wgsl.ts)
    var stackSize = 0u;
    var node = 0u;
    ${V(`bvhStep`)}
        ${o}
        if (stackSize == 0u) {
            break;
        }
        stackSize -= 1u;
        node = ${i}[stackSize];
    }
    return ${r?`best`:`false`};
}
`}function ca(e,t,n,r){let i=e===`closest`,a=_i(i,r),o=r===`private`?`// The stack is the module-private ${a}.`:`var stack: array<u32, BVH_SINGLE_STACK_SIZE>;`,s=t?`, rayMask: u32`:``,c=t?`, rayMask`:``,l=i?`bvhWalkClosest`:`bvhWalkAny`,u=oa(i,c,`farthest`),d=i?e=>`{
                    let before = best;
                    ${u(e)}
                    if (best.found && (!before.found || best.t != before.t || best.slot != before.slot || best.instance != before.instance)) {
                        bestRecord = instanceRecord;
                    }
                }`:u,f=i?`select(best.t * BVH_BOX_EXIT_PADDING, ray.tMax * BVH_RAY_TMAX_PADDING, !best.found)`:`farthest * BVH_RAY_TMAX_PADDING`,p=aa(i,n,f,d,e=>`${a}[stackSize] = ${e};
                stackSize += 1u;`);return`
fn ${l}(ray: BvhRay${s}) -> ${i?`BvhHit`:`bool`} {
    let header = bvhTraceTopLevel[0];
    let instanceCount = header.x;
    let topLevelNodeCount = header.y;
    ${i?`var best = BvhMeshHit(false, ray.tMax, 0u, vec2f(0.0), true, 0u, 0u);
    var bestRecord = 0u;
    var instanceRecord = 0u;`:`let farthest = ray.tMax;`}
    if (topLevelNodeCount == 0u) {
        return ${i?`BvhHit(-1.0, 0u, 0u, vec2f(0.0), true, BVH_NO_MATERIAL, vec3f(0.0))`:`false`};
    }
    let firstTopLevelNode = BVH_TOP_HEADER_VEC4S + instanceCount * BVH_TOP_VEC4_PER_RECORD;
    let worldSetup = bvhMakeRaySetup(ray.origin, ray.direction);
    var setup = worldSetup;
    let tMin = ray.tMin;
    let boxNear = tMin - abs(tMin) * BVH_RAY_TMIN_PADDING;   // the box tests' nearest (BVH_RAY_TMIN_PADDING, wgsl.ts)
    var insideInstance = false;
    var instance: BvhInstance;
    var meshVertexBase = 0u;

    ${o}
    var stackSize = 0u;
    var current = bvhMakeReference(0u, 0u);   // the top level's root; inside an instance, a mesh node

    ${V(`bvhStep`)}
        if (insideInstance) {
            let node = current;
            ${p}
        } else {
            let count = current >> BVH_REF_COUNT_SHIFT;
            let index = current & BVH_REF_INDEX_MASK;
            if (count == 0u) {
                let topNode = bvhLoadTopLevelNode(firstTopLevelNode, index);
                let tTop = ${f};
                let leftEntry = bvhBoxEntry(topNode.leftMin, topNode.leftMax, setup, boxNear, tTop);
                var rightEntry = BVH_BOX_MISS;
                if (topNode.rightIndex != BVH_EMPTY_CHILD) {
                    rightEntry = bvhBoxEntry(topNode.rightMin, topNode.rightMax, setup, boxNear, tTop);
                }
                let leftReference = bvhMakeReference(topNode.leftIndex, topNode.leftCount);
                let rightReference = bvhMakeReference(topNode.rightIndex, topNode.rightCount);
                let hitLeft = leftEntry < BVH_BOX_MISS;
                let hitRight = rightEntry < BVH_BOX_MISS;
                if (hitLeft && hitRight) {
                    if (${i||n===`near`?`leftEntry <= rightEntry`:`leftEntry > rightEntry`}) {
                        ${a}[stackSize] = rightReference;
                        current = leftReference;
                    } else {
                        ${a}[stackSize] = leftReference;
                        current = rightReference;
                    }
                    stackSize += 1u;
                    continue;
                }
                if (hitLeft) {
                    current = leftReference;
                    continue;
                }
                if (hitRight) {
                    current = rightReference;
                    continue;
                }
            } else {
                // A top-level leaf is one instance: into its object space, and on at its tree's root.
                instance = bvhLoadInstance(index);
                ${i?`instanceRecord = index;`:``}
                ${t?`if ((bvhInstanceMask(instance) & rayMask) != 0u) {`:`{`}
                    setup = bvhMakeRaySetup(bvhTransformPoint(instance, ray.origin), bvhTransformDirection(instance, ray.direction));
                    meshVertexBase = bvhMeshVertexBase(instance.triangleOffset);
                    ${a}[stackSize] = BVH_REF_INSTANCE_MARKER;
                    stackSize += 1u;
                    insideInstance = true;
                    current = 0u;
                    continue;
                }
            }
        }
        // Take the next entry off the stack; the marker ends an instance's tree.
        ${V(`bvhPop`)}
            if (stackSize == 0u) {
                ${i?`if (!best.found) {
                    return BvhHit(-1.0, 0u, 0u, vec2f(0.0), true, BVH_NO_MATERIAL, vec3f(0.0));
                }
                return bvhFinishClosest(BvhHit(best.t, best.instance, best.originalIndex, best.barycentrics, best.frontFace, BVH_NO_MATERIAL, vec3f(0.0)), bestRecord, best.slot);`:`return false;`}
            }
            stackSize -= 1u;
            let entry = ${a}[stackSize];
            if (entry == BVH_REF_INSTANCE_MARKER) {
                insideInstance = false;
                setup = worldSetup;
                continue;
            }
            current = entry;
            break;
        }
    }
    // Never reached: the loop leaves through the returns above, long before its bound (bounded-loop.ts).
    return ${i?`BvhHit(-1.0, 0u, 0u, vec2f(0.0), true, BVH_NO_MATERIAL, vec3f(0.0))`:`false`};
}
`}function la(e,t,n,r){let i=e===`closest`,a=t?`, rayMask: u32`:``,o=t?`, rayMask`:``,s=i||n===`near`?`7u - octant`:`octant`,c=r===`workgroup`,l=i?`Closest`:`Any`,u=c?`bvhWidePush${l}(stackSize, ngroup);`:`bvhMeshStack${l}[stackSize] = ngroup;`,d=c?`ngroup = bvhWidePop${l}(stackSize);`:`ngroup = bvhMeshStack${l}[stackSize];`,f=i?`bvhTrianglesClosest(instance, setup, tMin, &best, meshVertexBase, instance.triangleOffset + triangleBase, triangleBits${o});`:`if (bvhTrianglesAny(instance, setup, tMin, tMax, meshVertexBase, instance.triangleOffset + triangleBase, triangleBits${o})) {
                // No early exit (see bvhTrianglesAny): empty the group and the stack, the walk ends at its empty-stack exit.
                blocked = true;
                ngroup.y = 0u;
                stackSize = 0u;
            }`;return`
fn ${i?`bvhMeshClosest`:`bvhMeshAny`}(instance: BvhInstance, setup: BvhRaySetup, tMin: f32, tMax: f32, meshVertexBase: u32${a}) -> ${i?`BvhMeshHit`:`bool`} {
    ${i?`var best = BvhMeshHit(false, tMax, 0u, vec2f(0.0), true, 0u, 0u);`:``}
    let boxNear = tMin - abs(tMin) * BVH_RAY_TMIN_PADDING;   // the box tests' nearest (BVH_RAY_TMIN_PADDING, wgsl.ts)
    var stackSize = 0u;
    let negative = setup.inverseDirection < vec3f(0.0);
    let octant = select(0u, 4u, negative.x) | select(0u, 2u, negative.y) | select(0u, 1u, negative.z);
    let octantInverse = ${s};
    let octantInverse4 = octantInverse * 0x01010101u;
    // The root as a group of one (tinybvh): child base 0, hit bit 31 and no inner mask, so it is child 0.
    var ngroup = vec2u(0u, 0x80000000u);
    ${i?``:`var blocked = false;   // any-hit: no early exit, a hit clears the loop state (see bvhTrianglesAny)
    `}${V(`bvhStep`)}
        // Take the next inner child of the group: the highest hit bit.
        let hits = ngroup.y;
        let childBit = firstLeadingBit(hits);
        let childBase = ngroup.x;
        ngroup.y &= ~(1u << childBit);
        if (ngroup.y > 0x00ffffffu) {
            ${u}
            stackSize += 1u;
        }
        let slot = (childBit - 24u) ^ octantInverse;
        let relative = countOneBits(hits & ~(0xffffffffu << slot));
        let at = (instance.rootNodeOffset + childBase + relative) * CWBVH_VEC4_PER_NODE;
        let n0 = bvhTraceNodes[at];
        let n1 = bvhTraceNodes[at + 1u];
        let n2 = bvhTraceNodes[at + 2u];
        let n3 = bvhTraceNodes[at + 3u];
        let n4 = bvhTraceNodes[at + 4u];
        let p = bitcast<vec3f>(n0.xyz);
        let e4 = n0.w;
        // 2^e from the biased exponent bytes: the bytes are the f32 exponent field.
        let scale = bitcast<vec3f>(vec3u(extractBits(e4, 0u, 8u), extractBits(e4, 8u, 8u), extractBits(e4, 16u, 8u)) << vec3u(23u));
        // Padded until the walk has a hit (BVH_RAY_TMAX_PADDING, wgsl.ts).
        let tFar = ${i?`select(best.t * BVH_BOX_EXIT_PADDING, tMax * BVH_RAY_TMAX_PADDING, !best.found)`:`tMax * BVH_RAY_TMAX_PADDING`};
        // Slots 0-3, then 4-7. Plane words: lo x n2.x|y, lo y n2.z|w, lo z n3.x|y, hi x n3.z|w, hi y n4.x|y, hi z n4.z|w.
        let entryA = bvhWideEntryWords(p, scale, n2.x, n3.z, n2.z, n4.x, n3.x, n4.z, setup, boxNear, tFar);
        let entryB = bvhWideEntryWords(p, scale, n2.y, n3.w, n2.w, n4.y, n3.y, n4.w, setup, boxNear, tFar);
        let hitmask = bvhCwbvhHitBits(n1.z, octantInverse4, entryA) | bvhCwbvhHitBits(n1.w, octantInverse4, entryB);
        ngroup = vec2u(n1.x, (hitmask & 0xff000000u) | (e4 >> 24u));
        let triangleBase = n1.y;
        let triangleBits = hitmask & 0x00ffffffu;
        if (triangleBits != 0u) {
            ${f}
        }
        if (ngroup.y > 0x00ffffffu) {
            continue;
        }
        if (stackSize == 0u) {
            break;
        }
        stackSize -= 1u;
        ${d}
    }
    return ${i?`best`:`blocked`};
}
`}var ua=`
// meta4: four meta bytes. An inner child's meta is (1 << 5) | (24 + slot): bits 3 and 4 both set,
// which no leaf offset (0-23) has. Its hit bit is 24 + (slot ^ octant); a leaf's bits are its unary
// triangle count shifted to its triangle offset.
fn bvhCwbvhHitBits(meta4: u32, octantInverse4: u32, entry: vec4f) -> u32 {
    let isInner4 = (meta4 & (meta4 << 1u)) & 0x10101010u;
    // prmt's sign extension: 0xff in each byte of an inner child.
    let innerMask4 = ((isInner4 >> 4u) & 0x01010101u) * 0xffu;
    let bitIndex4 = (meta4 ^ (octantInverse4 & innerMask4)) & 0x1f1f1f1fu;
    let childBits4 = (meta4 >> 5u) & 0x07070707u;
    let bits = unpack4xU8(childBits4) << unpack4xU8(bitIndex4);
    let hit = select(vec4u(0u), bits, entry < vec4f(BVH_BOX_MISS));
    return hit.x | hit.y | hit.z | hit.w;
}
`;function da(e,t){if(e===`bvh4`)return`var<private> bvhMeshStackClosest: array<u32, BVH_WIDE_STACK_SIZE>;
var<private> bvhMeshStackAny: array<u32, BVH_WIDE_STACK_SIZE>;`;if(t===`private`)return`var<private> bvhMeshStackClosest: array<vec2u, BVH_WIDE_STACK_SIZE>;
var<private> bvhMeshStackAny: array<vec2u, BVH_WIDE_STACK_SIZE>;`;let n=e=>`
var<workgroup> bvhWideShared${e}: array<vec2u, 512>;
var<private> bvhWideSpill${e}: array<vec2u, BVH_WIDE_SPILL_SIZE>;

fn bvhWidePush${e}(at: u32, entry: vec2u) {
    if (at < BVH_WIDE_SHARED_ENTRIES) {
        bvhWideShared${e}[at * BVH_WIDE_SHARED_LANES + bvhWideStackLane] = entry;
    } else {
        bvhWideSpill${e}[at - BVH_WIDE_SHARED_ENTRIES] = entry;
    }
}

fn bvhWidePop${e}(at: u32) -> vec2u {
    if (at < BVH_WIDE_SHARED_ENTRIES) {
        return bvhWideShared${e}[at * BVH_WIDE_SHARED_LANES + bvhWideStackLane];
    }
    return bvhWideSpill${e}[at - BVH_WIDE_SHARED_ENTRIES];
}
`;return`// The workgroup short stack: the first entries per lane in workgroup memory, the rest in a private spill array.
const BVH_WIDE_SHARED_ENTRIES: u32 = 8u;
const BVH_WIDE_SHARED_LANES: u32 = 64u;
const BVH_WIDE_SPILL_SIZE: u32 = BVH_WIDE_STACK_SIZE - BVH_WIDE_SHARED_ENTRIES;
var<private> bvhWideStackLane: u32;

// A kernel that traces with the workgroup stack calls this first, with its local_invocation_index
// (below 64): the trace functions cannot see the builtin themselves. Entry i of lane l sits at
// i * lanes + l, so a warp at the same depth touches consecutive words.
fn bvhSetStackLane(localIndex: u32) {
    bvhWideStackLane = localIndex;
}
${n(`Closest`)}${n(`Any`)}`}function fa(e,t,n,r){let i=e===`closest`,a=_i(i,r),o=r===`private`?`// The stack is the module-private ${a}.`:`var stack: array<u32, BVH_STACK_SIZE>;`,s=t?`, rayMask: u32`:``,c=t?`, rayMask`:``,l=i?`bvhWalkClosest`:`bvhWalkAny`,u=i?`result`:`false`,d=i?`let meshHit = bvhMeshClosest(instance, setup, ray.tMin, farthest, meshVertexBase${c});
                if (meshHit.found) {
                    result = BvhHit(meshHit.t, meshHit.instance, meshHit.originalIndex, meshHit.barycentrics, meshHit.frontFace, BVH_NO_MATERIAL, vec3f(0.0));
                    hitRecord = index;
                    hitSlot = meshHit.slot;
                    farthest = meshHit.t;
                    boxFarthest = meshHit.t;
                }`:`if (bvhMeshAny(instance, setup, ray.tMin, farthest, meshVertexBase${c})) {
                    // No early exit (see bvhTrianglesAny): empty the stack, the walk ends at its empty-stack exit.
                    blocked = true;
                    stackSize = 0u;
                }`;return`
fn ${l}(ray: BvhRay${s}) -> ${i?`BvhHit`:`bool`} {
    ${i?`var result = BvhHit(-1.0, 0u, 0u, vec2f(0.0), true, BVH_NO_MATERIAL, vec3f(0.0));
    var hitRecord = 0u;
    var hitSlot = 0u;`:`var blocked = false;`}
    let header = bvhTraceTopLevel[0];
    let instanceCount = header.x;
    let topLevelNodeCount = header.y;
    if (topLevelNodeCount == 0u) {
        return ${u};
    }
    let firstTopLevelNode = BVH_TOP_HEADER_VEC4S + instanceCount * BVH_TOP_VEC4_PER_RECORD;
    let worldSetup = bvhMakeRaySetup(ray.origin, ray.direction);
    ${i?`var`:`let`} farthest = ray.tMax;
    ${i?`var`:`let`} boxFarthest = ray.tMax * BVH_RAY_TMAX_PADDING;   // the box tests' farthest (BVH_RAY_TMAX_PADDING, wgsl.ts)
    let boxNearest = ray.tMin - abs(ray.tMin) * BVH_RAY_TMIN_PADDING;   // the box tests' nearest (BVH_RAY_TMIN_PADDING, wgsl.ts)

    ${o}
    var stackSize = 0u;
    var current = bvhMakeReference(0u, 0u);

    ${V(`bvhStep`)}
        let count = current >> BVH_REF_COUNT_SHIFT;
        let index = current & BVH_REF_INDEX_MASK;
        if (count == 0u) {
            let node = bvhLoadTopLevelNode(firstTopLevelNode, index);
            let leftEntry = bvhBoxEntry(node.leftMin, node.leftMax, worldSetup, boxNearest, boxFarthest);
            var rightEntry = BVH_BOX_MISS;
            if (node.rightIndex != BVH_EMPTY_CHILD) {
                rightEntry = bvhBoxEntry(node.rightMin, node.rightMax, worldSetup, boxNearest, boxFarthest);
            }
            let leftReference = bvhMakeReference(node.leftIndex, node.leftCount);
            let rightReference = bvhMakeReference(node.rightIndex, node.rightCount);
            let hitLeft = leftEntry < BVH_BOX_MISS;
            let hitRight = rightEntry < BVH_BOX_MISS;
            if (hitLeft && hitRight) {
                if (${i||n===`near`?`leftEntry <= rightEntry`:`leftEntry > rightEntry`}) {
                    ${a}[stackSize] = rightReference;
                    current = leftReference;
                } else {
                    ${a}[stackSize] = leftReference;
                    current = rightReference;
                }
                stackSize += 1u;
                continue;
            }
            if (hitLeft) {
                current = leftReference;
                continue;
            }
            if (hitRight) {
                current = rightReference;
                continue;
            }
        } else {
            // A top-level leaf is one instance: walk its mesh tree to the end in object space.
            let instance = bvhLoadInstance(index);
            ${t?`if ((bvhInstanceMask(instance) & rayMask) != 0u) {`:`{`}
                let setup = bvhMakeRaySetup(bvhTransformPoint(instance, ray.origin), bvhTransformDirection(instance, ray.direction));
                let meshVertexBase = bvhMeshVertexBase(instance.triangleOffset);
                ${d}
            }
        }
        if (stackSize == 0u) {
            return ${i?`bvhFinishClosest(result, hitRecord, hitSlot)`:`blocked`};
        }
        stackSize -= 1u;
        current = ${a}[stackSize];
    }
    // Never reached: the loop leaves through the return above, long before its bound (bounded-loop.ts).
    return ${i?`bvhFinishClosest(result, hitRecord, hitSlot)`:`false`};
}
`}function pa(e){let{format:t,rayMasks:n,anyHitOrder:r,stack:i,walk:a,decode:o}=e,s=e.stackStorage??`function`,c=t===`cwbvh8`,l=a===`single`;if(l&&c)throw RangeError(`wideWalk 'single' is for nodeFormat 'bvh4'`);let u=l?`${ca(`closest`,n,r,s)}${ca(`any`,n,r,s)}`:c?`${la(`closest`,n,r,i)}${la(`any`,n,r,i)}`:`${sa(`closest`,n,r)}${sa(`any`,n,r)}`;return`
// ---- Wide mesh nodes (${t}, docs/internals/design/wide-nodes.md) ----------------------

const BVH_WIDE_STACK_SIZE: u32 = ${ta[t]}u;${l?`
const BVH_SINGLE_STACK_SIZE: u32 = 136u;`:``}
${c?`const CWBVH_VEC4_PER_NODE: u32 = 5u;`:`const BVH4_VEC4_PER_NODE: u32 = 4u;
const BVH4_CHILD_LEAF: u32 = ${na(L.leafBit)};
const BVH4_CHILD_COUNT_SHIFT: u32 = ${L.countShift}u;
const BVH4_CHILD_INDEX_MASK: u32 = ${na(L.indexMask)};`}

// A mesh walk's closest hit (found: false when nothing nearer than the tMax it was given).
struct BvhMeshHit {
    found: bool,
    t: f32,
    slot: u32,             // the triangle's scene slot
    barycentrics: vec2f,
    frontFace: bool,
    instance: u32,         // the hit's instance (a merged mesh's: its source's)
    originalIndex: u32,
}
${ia}
${o===`exact`?`
fn bvhWideEntryWords(p: vec3f, scale: vec3f, xMin: u32, xMax: u32, yMin: u32, yMax: u32, zMin: u32, zMax: u32, setup: BvhRaySetup, tMin: f32, tMax: f32) -> vec4f {
    return bvhWideEntry(
        bvhWidePlanes(p.x, scale.x, xMin), bvhWidePlanes(p.x, scale.x, xMax),
        bvhWidePlanes(p.y, scale.y, yMin), bvhWidePlanes(p.y, scale.y, yMax),
        bvhWidePlanes(p.z, scale.z, zMin), bvhWidePlanes(p.z, scale.z, zMax),
        setup, tMin, tMax,
    );
}
`:`
// The folded decode's padding factor, 2^-20 (see wideEntryWordsWgsl in wgsl-wide.ts).
const BVH_WIDE_FOLD_PAD: f32 = 9.5367431640625e-7;

fn bvhWideEntryWords(p: vec3f, scale: vec3f, xMin: u32, xMax: u32, yMin: u32, yMax: u32, zMin: u32, zMax: u32, setup: BvhRaySetup, tMin: f32, tMax: f32) -> vec4f {
    let inverse = setup.inverseDirection;
    let a = scale * inverse;
    let b = (p - setup.origin) * inverse;
    let pad = (abs(b) + (abs(p) + 255.0 * scale) * abs(inverse)) * BVH_WIDE_FOLD_PAD;
    let negative = inverse < vec3f(0.0);
    // The near plane is the min plane for a positive direction, the max plane for a negative one.
    let x0 = fma(vec4f(unpack4xU8(select(xMin, xMax, negative.x))), vec4f(a.x), vec4f(b.x)) - pad.x;
    let x1 = fma(vec4f(unpack4xU8(select(xMax, xMin, negative.x))), vec4f(a.x), vec4f(b.x)) + pad.x;
    let y0 = fma(vec4f(unpack4xU8(select(yMin, yMax, negative.y))), vec4f(a.y), vec4f(b.y)) - pad.y;
    let y1 = fma(vec4f(unpack4xU8(select(yMax, yMin, negative.y))), vec4f(a.y), vec4f(b.y)) + pad.y;
    let z0 = fma(vec4f(unpack4xU8(select(zMin, zMax, negative.z))), vec4f(a.z), vec4f(b.z)) - pad.z;
    let z1 = fma(vec4f(unpack4xU8(select(zMax, zMin, negative.z))), vec4f(a.z), vec4f(b.z)) + pad.z;
    let enter = max(max(x0, max(y0, z0)), vec4f(tMin));
    let exit = min(min(x1, min(y1, z1)) * BVH_BOX_EXIT_PADDING, vec4f(tMax));
    return select(vec4f(BVH_BOX_MISS), enter, enter <= exit);
}
`}
${c?ua:``}
${s===`private`?ea(l?`BVH_SINGLE_STACK_SIZE`:`BVH_STACK_SIZE`):``}${l?``:da(t,i)}
${ra(`closest`,n)}
${ra(`any`,n)}
${u}
${l?``:`${fa(`closest`,n,r,s)}
${fa(`any`,n,r,s)}`}`}function ma(e){let t=e.indices?e.indices.length:e.positions.length/3;if(!Number.isInteger(t)||t%3!=0)throw RangeError(`triangle geometry must have a multiple of three vertices or indices`);return t/3}var ha={binCount:16,maxLeafPrimitives:4,traversalCost:1,intersectionCost:1},H=6;function ga(e){if(!Number.isInteger(e.binCount)||e.binCount<2||e.binCount>256)throw RangeError(`binCount must be an integer from 2 to 256, got ${e.binCount}`);if(!Number.isInteger(e.maxLeafPrimitives)||e.maxLeafPrimitives<1||e.maxLeafPrimitives>8)throw RangeError(`maxLeafPrimitives must be an integer from 1 to 8, got ${e.maxLeafPrimitives}`);if(!(e.traversalCost>0)||!(e.intersectionCost>0))throw RangeError(`traversalCost and intersectionCost must be positive`)}function _a(e,t=ha){if(ga(t),e.length%6!=0)throw RangeError(`primitiveBounds must hold six floats per primitive`);return new uo(e,t).build()}function eo(e,t){e[t]=e[t+1]=e[t+2]=1/0,e[t+3]=e[t+4]=e[t+5]=-1/0}function to(e,t,n,r){for(let i=0;i<3;i++){let a=n[r+i],o=n[r+3+i];a<e[t+i]&&(e[t+i]=a),o>e[t+3+i]&&(e[t+3+i]=o)}}function no(e,t,n,r){for(let i=0;i<3;i++){let a=n[r+i];a<e[t+i]&&(e[t+i]=a),a>e[t+3+i]&&(e[t+3+i]=a)}}function ro(e,t,n,r,i,a,o,s){n<e[t]&&(e[t]=n),r<e[t+1]&&(e[t+1]=r),i<e[t+2]&&(e[t+2]=i),a>e[t+3]&&(e[t+3]=a),o>e[t+4]&&(e[t+4]=o),s>e[t+5]&&(e[t+5]=s)}function io(e,t,n,r){for(let i=0;i<H;i++)e[t+i]=n[r+i]}function ao(e,t,n){return e<0||t<0||n<0?0:2*(e*t+t*n+n*e)}function oo(e,t){return ao(e[t+3]-e[t],e[t+4]-e[t+1],e[t+5]-e[t+2])}var so={bins:0,median:1},co=class{found=!1;axis=0;boundaryBin=0;centroidMin=0;binScale=0;cost=1/0;childBoxes=new Float32Array(12)},lo=class e{static INTEGERS=7;static SCALARS=2;static BOXES=12;size=0;capacity=64;integers=new Int32Array(this.capacity*e.INTEGERS);scalars=new Float64Array(this.capacity*e.SCALARS);boxes=new Float32Array(this.capacity*e.BOXES);push(t,n,r,i,a){this.size===this.capacity&&this.grow();let o=this.size++,s=o*e.INTEGERS;this.integers[s]=t,this.integers[s+1]=n,this.integers[s+2]=r,this.integers[s+3]=i,this.integers[s+4]=a.found?so.bins:so.median,this.integers[s+5]=a.axis,this.integers[s+6]=a.boundaryBin,this.scalars[o*e.SCALARS]=a.centroidMin,this.scalars[o*e.SCALARS+1]=a.binScale,this.boxes.set(a.childBoxes,o*e.BOXES)}pop(){return--this.size}grow(){this.capacity*=2;let t=new Int32Array(this.capacity*e.INTEGERS);t.set(this.integers),this.integers=t;let n=new Float64Array(this.capacity*e.SCALARS);n.set(this.scalars),this.scalars=n;let r=new Float32Array(this.capacity*e.BOXES);r.set(this.boxes),this.boxes=r}nodeIndex(t){return this.integers[t*e.INTEGERS]}start(t){return this.integers[t*e.INTEGERS+1]}end(t){return this.integers[t*e.INTEGERS+2]}depth(t){return this.integers[t*e.INTEGERS+3]}kind(t){return this.integers[t*e.INTEGERS+4]}axis(t){return this.integers[t*e.INTEGERS+5]}boundaryBin(t){return this.integers[t*e.INTEGERS+6]}centroidMin(t){return this.scalars[t*e.SCALARS]}binScale(t){return this.scalars[t*e.SCALARS+1]}copyChildBoxes(t,n){let r=t*e.BOXES;for(let t=0;t<e.BOXES;t++)n[t]=this.boxes[r+t]}},uo=class{options;primitiveCount;binCount;boxes;centroids;order;nodeBuffer;nodeFloats;nodeWords;parents;nodeCount=0;maxDepth=0;leafCount=0;binCounts;binBoxes;emptyBinBoxes;rightBoxes;rightAreas;rightCounts;usedBins;sideCentroidBounds=new Float32Array(12);constructor(e,t){this.options=t,this.primitiveCount=e.length/6,this.binCount=t.binCount,this.boxes=Float32Array.from(e),this.centroids=new Float32Array(this.primitiveCount*3),this.order=new Uint32Array(this.primitiveCount);let n=Math.max(1,this.primitiveCount-1);this.nodeBuffer=new ArrayBuffer(n*64),this.nodeFloats=new Float32Array(this.nodeBuffer),this.nodeWords=new Uint32Array(this.nodeBuffer),this.parents=new Uint32Array(n),this.binCounts=new Uint32Array(3*this.binCount),this.binBoxes=new Float32Array(3*this.binCount*H),this.emptyBinBoxes=new Float32Array(3*this.binCount*H);for(let e=0;e<3*this.binCount;e++)eo(this.emptyBinBoxes,e*H);this.rightBoxes=new Float32Array(this.binCount*H),this.rightAreas=new Float64Array(this.binCount),this.rightCounts=new Uint32Array(this.binCount),this.usedBins=new Uint32Array(this.binCount)}build(){let e=new Float32Array(H);this.prepareCentroids(e);let t=new Float32Array(H);eo(t,0);for(let e=0;e<this.primitiveCount;e++)to(t,0,this.boxes,e*H);if(this.primitiveCount===0)return this.finish(t);if(this.primitiveCount===1)return this.buildSinglePrimitiveTree(t),this.finish(t);let n=new co;this.findBestSplit(0,this.primitiveCount,t,0,e,0,n),n.found||this.planMedianSplit(0,this.primitiveCount,n),this.parents[0]=p,this.nodeCount=1;let r=new lo;return r.push(0,0,this.primitiveCount,1,n),this.processPending(r),this.finish(t)}prepareCentroids(e){eo(e,0);for(let t=0;t<this.primitiveCount;t++){this.order[t]=t;for(let e=0;e<3;e++){let n=this.boxes[t*6+e],r=this.boxes[t*6+3+e],i=.5*(n+r);if(!Number.isFinite(i)||!Number.isFinite(n)||!Number.isFinite(r))throw RangeError(`primitive ${t} has non-finite bounds`);this.centroids[t*3+e]=i}no(e,0,this.centroids,t*3)}}buildSinglePrimitiveTree(e){this.nodeCount=1,this.parents[0]=p,this.maxDepth=1,this.writeChild(0,`left`,e,0,0,1),this.leafCount=1,this.writeEmptyChild(0,`right`)}processPending(e){let t=new Float32Array(12),n=new co,r=new co,i=this.sideCentroidBounds;for(;e.size>0;){let a=e.pop(),o=e.nodeIndex(a),s=e.start(a),c=e.end(a),l=e.depth(a);this.maxDepth=Math.max(this.maxDepth,l);let u=this.partition(e,a,s,c);e.copyChildBoxes(a,t);let d=this.planChild(s,u,t,0,i,0,n),f=this.planChild(u,c,t,H,i,H,r),p=-1,m=-1;d?(this.writeChild(o,`left`,t,0,s,u-s),this.leafCount++):p=this.addInnerChild(o,`left`,t,0),f?(this.writeChild(o,`right`,t,H,u,c-u),this.leafCount++):m=this.addInnerChild(o,`right`,t,H),m>=0&&e.push(m,u,c,l+1,r),p>=0&&e.push(p,s,u,l+1,n)}}addInnerChild(e,t,n,r){let i=this.nodeCount++;return this.parents[i]=e,this.writeChild(e,t,n,r,i,0),i}finish(e){let t=this.nodeCount;return{nodes:this.nodeBuffer.slice(0,t*64),nodeCount:t,order:this.order,parents:this.parents.slice(0,t),maxDepth:this.maxDepth,leafCount:this.leafCount,bounds:Float32Array.from(e)}}planChild(e,t,n,r,i,a,o){let s=t-e;if(s===1)return!0;if(this.findBestSplit(e,t,n,r,i,a,o),s<=this.options.maxLeafPrimitives){let e=this.options.intersectionCost*s;if(!o.found||e<=o.cost)return!0}return o.found||this.planMedianSplit(e,t,o),!1}planMedianSplit(e,t,n){let r=e+t>>>1;this.computeBounds(e,r,n.childBoxes,0),this.computeBounds(r,t,n.childBoxes,H)}findBestSplit(e,t,n,r,i,a,o){let{traversalCost:s,intersectionCost:c}=this.options,l=this.binCount,u=l-1,d=t-e,f=oo(n,r);o.found=!1,o.cost=1/0;let p=this.binScaleOf(i,a,0),m=this.binScaleOf(i,a,1),h=this.binScaleOf(i,a,2);if(p===0&&m===0&&h===0)return;let g=i[a],_=i[a+1],v=i[a+2],y=this.binCounts,b=this.binBoxes;y.fill(0),b.set(this.emptyBinBoxes);let x=this.centroids,S=this.boxes;for(let n=e;n<t;n++){let e=n*3,t=n*H,r=S[t],i=S[t+1],a=S[t+2],o=S[t+3],s=S[t+4],c=S[t+5];if(p>0){let t=Math.min(u,Math.max(0,Math.floor((x[e]-g)*p)));y[t]++,ro(b,t*H,r,i,a,o,s,c)}if(m>0){let t=l+Math.min(u,Math.max(0,Math.floor((x[e+1]-_)*m)));y[t]++,ro(b,t*H,r,i,a,o,s,c)}if(h>0){let t=2*l+Math.min(u,Math.max(0,Math.floor((x[e+2]-v)*h)));y[t]++,ro(b,t*H,r,i,a,o,s,c)}}let C=this.usedBins,w=this.rightBoxes,T=this.rightAreas,E=this.rightCounts;for(let e=0;e<3;e++){let t=e===0?p:e===1?m:h;if(t===0)continue;let n=e*l,r=0;for(let e=0;e<l;e++)y[n+e]>0&&(C[r++]=e);if(r<2)continue;let u=r-1;io(w,u*H,b,(n+C[u])*H),E[u]=y[n+C[u]],T[u]=oo(w,u*H);for(let e=u-1;e>=1;e--)io(w,e*H,w,(e+1)*H),to(w,e*H,b,(n+C[e])*H),E[e]=E[e+1]+y[n+C[e]],T[e]=oo(w,e*H);let g=1/0,_=1/0,v=1/0,x=-1/0,S=-1/0,D=-1/0,O=0;for(let r=0;r<u;r++){let l=(n+C[r])*H;O+=y[n+C[r]],b[l]<g&&(g=b[l]),b[l+1]<_&&(_=b[l+1]),b[l+2]<v&&(v=b[l+2]),b[l+3]>x&&(x=b[l+3]),b[l+4]>S&&(S=b[l+4]),b[l+5]>D&&(D=b[l+5]);let u=E[r+1],p=ao(x-g,S-_,D-v),m=T[r+1],h=s+c*(f>0?(p*O+m*u)/f:(O*O+u*u)/d);if(h<o.cost){o.found=!0,o.cost=h,o.axis=e,o.boundaryBin=C[r]+1,o.centroidMin=i[a+e],o.binScale=t;let n=o.childBoxes;n[0]=g,n[1]=_,n[2]=v,n[3]=x,n[4]=S,n[5]=D,io(n,H,w,(r+1)*H)}}}}binScaleOf(e,t,n){let r=e[t+3+n]-e[t+n];if(!(r>0))return 0;let i=this.binCount/r;return Number.isFinite(i)?i:0}binOf(e,t,n,r){let i=this.centroids[e*3+t],a=Math.floor((i-n)*r);return Math.min(this.binCount-1,Math.max(0,a))}partition(e,t,n,r){let i=this.sideCentroidBounds;if(eo(i,0),eo(i,H),e.kind(t)===so.bins){let a=e.axis(t),o=e.boundaryBin(t),s=e.centroidMin(t),c=e.binScale(t),l=n,u=r-1;for(;l<=u;)this.binOf(l,a,s,c)<o?(no(i,0,this.centroids,l*3),l++):(this.swap(l,u),no(i,H,this.centroids,u*3),u--);if(l>n&&l<r)return l;throw Error(`unreachable: a binned split left one side empty`)}let a=n+r>>>1;for(let e=n;e<a;e++)no(i,0,this.centroids,e*3);for(let e=a;e<r;e++)no(i,H,this.centroids,e*3);return a}swap(e,t){let n=this.order,r=n[e];n[e]=n[t],n[t]=r;let i=this.centroids;for(let n=0;n<3;n++){let r=i[e*3+n];i[e*3+n]=i[t*3+n],i[t*3+n]=r}let a=this.boxes;for(let n=0;n<H;n++){let r=a[e*H+n];a[e*H+n]=a[t*H+n],a[t*H+n]=r}}computeBounds(e,t,n,r){eo(n,r);for(let i=e;i<t;i++)to(n,r,this.boxes,i*H)}writeChild(e,t,n,r,i,a){let o=e*16,s=t===`left`,c=o+(s?d.leftMin:d.rightMin),l=o+(s?d.leftMax:d.rightMax);for(let e=0;e<3;e++)this.nodeFloats[c+e]=n[r+e],this.nodeFloats[l+e]=n[r+3+e];this.nodeWords[o+(s?d.leftIndex:d.rightIndex)]=i,this.nodeWords[o+(s?d.leftCount:d.rightCount)]=a}writeEmptyChild(e,t){let n=e*16,r=t===`left`;this.nodeWords[n+(r?d.leftIndex:d.rightIndex)]=f,this.nodeWords[n+(r?d.leftCount:d.rightCount)]=0}};function fo(e){for(let t=0;t<16;t++)if(e[t]!==+(t%5==0))return!1;return!0}var po=Object.freeze([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);function mo(e,t){throw Error(`instance ${e} is a merged static instance (mergeStaticInstances): its transform is baked into a world-space mesh and cannot change (${t}). Leave it out of the merge (static: false) to move it.`)}var ho=2**-20,go=1e-30;function _o(e){let t=new Float64Array(12),n=es(e,t);return n===0?null:{rows:t,determinant:n}}function es(e,t,n=0){let r=e,i=n;if(r.length<i+16)throw RangeError(`objectToWorld must have 16 entries`);let a=r[i],o=r[i+4],s=r[i+8],c=r[i+1],l=r[i+5],u=r[i+9],d=r[i+2],f=r[i+6],p=r[i+10],m=r[i+12],h=r[i+13],g=r[i+14],_=l*p-u*f,v=u*d-c*p,y=c*f-l*d,b=a*_+o*v+s*y;if(!Number.isFinite(b)||!(Math.abs(b)>go))return 0;let x=1/b,S=_*x,C=(s*f-o*p)*x,w=(o*u-s*l)*x,T=v*x,E=(a*p-s*d)*x,D=(s*c-a*u)*x,O=y*x,k=(o*d-a*f)*x,A=(a*l-o*c)*x;t[0]=S,t[1]=C,t[2]=w,t[3]=-(S*m+C*h+w*g),t[4]=T,t[5]=E,t[6]=D,t[7]=-(T*m+E*h+D*g),t[8]=O,t[9]=k,t[10]=A,t[11]=-(O*m+k*h+A*g);for(let e=0;e<12;e++)if(!Number.isFinite(t[e]))return 0;return b}function ts(e,t,n,r){let i=t,a=e[0],o=e[1],s=e[2],c=e[3],l=e[4],u=e[5],d=Math.max(Math.abs(a),Math.abs(c)),f=Math.max(Math.abs(o),Math.abs(l)),p=Math.max(Math.abs(s),Math.abs(u));for(let e=0;e<3;e++){let t=i[e],m=i[4+e],h=i[8+e],g=i[12+e],_=1/0,v=-1/0;for(let e=0;e<8;e++){let n=t*(e&1?c:a)+m*(e&2?l:o)+h*(e&4?u:s)+g;n<_&&(_=n),n>v&&(v=n)}let y=(Math.abs(t)*d+Math.abs(m)*f+Math.abs(h)*p+Math.abs(g))*ho;n[r+e]=_-y,n[r+3+e]=v+y}}function ns(e,t={}){let n=[],r=0;e.forEach((e,t)=>{if(e.visible===!1||e.contributesToGi===!1)return;T(e.mask,e.instanceIndex);let i=O(e.material,e.instanceIndex);if(e.merged===!0&&i!==0)throw RangeError(`instance ${e.instanceIndex}: a merged record has no material of its own (its triangles carry their sources')`);e.merged===!0&&!fo(e.objectToWorld)&&mo(e.instanceIndex,`buildTopLevel`);let a=_o(e.objectToWorld);a===null?r++:n.push({input:t,inverse:a.rows,mirrored:a.determinant<0})});let i=new Float32Array(n.length*6);n.forEach((t,n)=>{let r=e[t.input];ts(r.meshBounds,r.objectToWorld,i,n*6)});let a=_a(i,{...ha,...t,maxLeafPrimitives:1}),o=n.length*64,s=a.nodeCount*64,c=new ArrayBuffer(64+o+s),l=new Uint32Array(c),u=new Float32Array(c);l[A.instanceCount]=n.length,l[A.nodeCount]=a.nodeCount,l[A.maxDepth]=a.maxDepth;let d=new Uint32Array(n.length);for(let t=0;t<n.length;t++){let r=n[a.order[t]],i=e[r.input];d[t]=r.input;let o=16+t*16;u.set(r.inverse.subarray(0,4),o+C.worldToObjectRow0),u.set(r.inverse.subarray(4,8),o+C.worldToObjectRow1),u.set(r.inverse.subarray(8,12),o+C.worldToObjectRow2),l[o+C.rootNodeOffset]=i.nodeOffset,l[o+C.triangleOffset]=i.triangleOffset,l[o+C.instanceIndex]=i.instanceIndex,l[o+C.flags]=(w.contributesToGi|w.visible|(r.mirrored?w.mirrored:0)|(i.merged===!0?w.merged:0)|T(i.mask,i.instanceIndex)<<8|O(i.material,i.instanceIndex)<<16)>>>0}return new Uint8Array(c,64+o,s).set(new Uint8Array(a.nodes)),{buffer:c,instanceCount:n.length,nodeCount:a.nodeCount,maxDepth:a.maxDepth,skippedSingular:r,recordOrder:d}}var rs=0xffffffff;function is(e,t,n={}){let r=Math.min(n.maxTrianglesPerGroup??0xfffffff,ee),i=rn(n.triangleLeaves,`mergeStaticGeometry`)===`indexed`,a=new Uint32Array(e.length);for(let n of t){if(!e[n.meshIndex])throw RangeError(`instance ${n.instanceIndex} uses mesh ${n.meshIndex}, which does not exist`);a[n.meshIndex]++}let o=new Map,s=[],c=new Uint8Array(e.length),l=[],u=new Map;return t.forEach((t,n)=>{let d=T(t.mask,t.instanceIndex);O(t.material,t.instanceIndex);let f=e[t.meshIndex],p=ma(f),m=t.static===!0&&a[t.meshIndex]===1&&p>0&&t.visible!==!1&&t.contributesToGi!==!1?_o(t.objectToWorld):null;if(m===null){l.push(n),c[t.meshIndex]=1;return}let h=u.get(t.instanceIndex);if(h!==void 0)throw RangeError(`instances at positions ${h} and ${n} both have instanceIndex ${t.instanceIndex}; merged static instances need distinct indices, because a merged hit names its source by it`);u.set(t.instanceIndex,n),M(f.triangleFlags,p,`mesh ${t.meshIndex} (instance ${t.instanceIndex})`);let g=f.positions.length/3,_=`${d}`,v=o.get(_);if(v&&(v.triangles+p>r||i&&v.members.length>=65536)&&(s.push(v),v=void 0),!v){if(p>r)throw RangeError(`instance ${t.instanceIndex}: ${p} triangles do not fit one merged mesh (${r})`);v={key:_,mask:d,members:[],triangles:0,vertices:0},o.set(_,v)}v.members.push({inputIndex:n,mirrored:m.determinant<0}),v.triangles+=p,v.vertices+=g}),s.push(...o.values()),s.sort((e,t)=>e.members[0].inputIndex-t.members[0].inputIndex),{groups:s.map(n=>{let r=new Float32Array(n.vertices*3),i=new Uint32Array(n.triangles*3),a=new Uint32Array(n.triangles),o=new Uint32Array(n.triangles),s=new Uint8Array(n.triangles),c=new Uint16Array(n.triangles),l=n.members.some(n=>e[t[n.inputIndex].meshIndex].triangleFlags)?new Uint32Array(n.triangles):null,u=[],d=0,f=0;for(let p of n.members){let n=t[p.inputIndex],m=e[n.meshIndex],h=ma(m),g=m.positions.length/3;os(m.positions,n.objectToWorld,r,d*3);for(let e=0;e<h;e++)for(let t=0;t<3;t++){let r=m.indices?m.indices[e*3+t]:e*3+t;if(r>=g)throw RangeError(`instance ${n.instanceIndex}: triangle ${e} uses vertex ${r}, but there are ${g}`);i[(f+e)*3+t]=d+r}a.fill(n.instanceIndex,f,f+h);for(let e=0;e<h;e++)o[f+e]=e;p.mirrored&&s.fill(1,f,f+h);let _=O(n.material,n.instanceIndex),v=ne(m.triangleMaterials,h,`mesh ${n.meshIndex} (instance ${n.instanceIndex})`);if(v)for(let e=0;e<h;e++)c[f+e]=v[e]===0?_:v[e];else _!==0&&c.fill(_,f,f+h);if(l&&m.triangleFlags){if(m.triangleFlags.length<h)throw RangeError(`mesh ${n.meshIndex}: triangleFlags must have one entry per triangle`);l.set(m.triangleFlags.subarray(0,h),f)}u.push({inputIndex:p.inputIndex,instanceIndex:n.instanceIndex,meshIndex:n.meshIndex,firstTriangle:f,triangleCount:h,firstVertex:d,vertexCount:g,mirrored:p.mirrored,objectToWorld:Float64Array.from({length:16},(e,t)=>n.objectToWorld[t]),material:_===0?D:_-1}),d+=g,f+=h}return{geometry:{positions:r,indices:i,triangleFlags:l},sourceInstances:a,sourceTriangles:o,flipFrontFace:s,sourceMaterials:c,sources:u,contributesToGi:!0,visible:!0,mask:n.mask}}),instanced:Uint32Array.from(l),meshNeeded:c,instanceCount:t.length}}function as(e){let t=e.map(({group:e,keep:t})=>({group:e,sources:t?e.sources.filter(t):e.sources})),n=t.flatMap(e=>e.sources);if(n.length===0)return null;let r=t[0].group.mask;if(t.some(e=>e.group.mask!==r))throw RangeError(`combineStaticGroups: the groups have different masks`);let i=0,a=0;for(let e of n)i+=e.triangleCount,a+=e.vertexCount;if(i>0xfffffff)throw RangeError(`combineStaticGroups: ${i} triangles do not fit one merged mesh (${ee})`);let o=new Float32Array(a*3),s=new Uint32Array(i*3),c=new Uint32Array(i),l=new Uint32Array(i),u=new Uint8Array(i),d=new Uint16Array(i),f=t.some(e=>e.sources.length>0&&e.group.geometry.triangleFlags)?new Uint32Array(i):null,p=[],m=0,h=0;for(let{group:e,sources:n}of t){let{positions:t,indices:r,triangleFlags:i}=e.geometry;if(!r||t.length<3*e.sources.reduce((e,t)=>e+t.vertexCount,0))throw RangeError(`combineStaticGroups: a group's geometry is gone (moved into a worker?)`);for(let a of n){let{firstTriangle:n,triangleCount:g,firstVertex:_,vertexCount:v}=a;o.set(t.subarray(_*3,(_+v)*3),m*3);let y=m-_;for(let e=n*3,t=h*3;e<(n+g)*3;e++,t++)s[t]=r[e]+y;c.set(e.sourceInstances.subarray(n,n+g),h),l.set(e.sourceTriangles.subarray(n,n+g),h),u.set(e.flipFrontFace.subarray(n,n+g),h),d.set(e.sourceMaterials.subarray(n,n+g),h),f&&i&&f.set(i.subarray(n,n+g),h),p.push({...a,objectToWorld:a.objectToWorld.slice(),firstTriangle:h,firstVertex:m}),m+=v,h+=g}}return{geometry:{positions:o,indices:s,triangleFlags:f},sourceInstances:c,sourceTriangles:l,flipFrontFace:u,sourceMaterials:d,sources:p,contributesToGi:!0,visible:!0,mask:r}}function os(e,t,n,r){let i=t[0],a=t[4],o=t[8],s=t[12],c=t[1],l=t[5],u=t[9],d=t[13],f=t[2],p=t[6],m=t[10],h=t[14];for(let t=0;t<e.length;t+=3){let g=e[t],_=e[t+1],v=e[t+2];n[r+t]=i*g+a*_+o*v+s,n[r+t+1]=c*g+l*_+u*v+d,n[r+t+2]=f*g+p*_+m*v+h}}function ss(e,t,n=0,r=t.sourceInstances.length){if(r!==t.sourceInstances.length)throw RangeError(`the merged tree has ${r} triangles, its group ${t.sourceInstances.length}`);let i=new Uint32Array(e,n,r*12);for(let e=0;e<r;e++){let n=e*12,a=i[n+m.originalIndex];if(a>=r)throw RangeError(`merged triangle record ${e} holds triangle ${a}, out of range`);let o=i[n+m.flags];if(o&-2)throw RangeError(`merged triangle record ${e} (source instance ${t.sourceInstances[a]}, triangle ${t.sourceTriangles[a]}) has flags 0x${o.toString(16)}: only bit 0 may be set in fresh records (bits 1-31 are reserved; were the ids already written?)`);i[n+m.originalIndex]=t.sourceTriangles[a],i[n+m.padding]=t.sourceInstances[a],i[n+m.flags]=(o|(t.flipFrontFace[a]?2:0)|t.sourceMaterials[a]<<16)>>>0}}function cs(e,t,n,r=t.sourceInstances.length){if(r!==t.sourceInstances.length)throw RangeError(`the merged tree has ${r} triangles, its group ${t.sourceInstances.length}`);let i=t.sources.length;if(i>65536)throw RangeError(`a merged group holds ${i} sources; an indexed scene allows ${v} (make the plan with triangleLeaves: 'indexed')`);let a=Math.ceil(r/4),o=Math.ceil(i/4),s=(n-1-a)*4,c=(n-1-a-o)*4;if(c<0)throw RangeError(`the merged group at ${n} has no room for its side tables`);let l=new Uint16Array(r);t.sources.forEach((e,t)=>l.fill(t,e.firstTriangle,e.firstTriangle+e.triangleCount)),e.fill(0,c,(n-1)*4),t.sources.forEach((t,n)=>e[c+n]=t.instanceIndex);let u=(n-1)*4;e[u+g.sideTableDistance]=n-(n-1-a),e[u+g.sourceTableDistance]=n-(n-1-a-o);for(let i=0;i<r;i++){let a=(n+i)*4+3,o=e[a],c=o&h,u=o>>>28;if(c>=r)throw RangeError(`merged triangle ${i} holds triangle ${c}, out of range`);if(u&-2)throw RangeError(`merged indexed triangle ${i} has flags 0x${u.toString(16)} above its index: only the filter flag may be set in fresh triangles (were the ids already written?)`);let d=t.flipFrontFace[c]?2:0;e[a]=(t.sourceTriangles[c]|(u|d)<<28)>>>0,e[s+i]=(l[c]|t.sourceMaterials[c]<<16)>>>0}}function ls(e,t){let r=e.meshes[t];if(!r)throw RangeError(`meshRefitPlacement: the scene has no mesh ${t}`);if(r.mergedInto!==void 0)throw RangeError(`meshRefitPlacement: mesh ${t} was merged into static group ${r.mergedInto} (TraceSceneData.mergedGroups); merged meshes never move and must not be refit. To deform it, leave its instance out of the merge (static: false)`);if(r.clustered)throw RangeError(`meshRefitPlacement: mesh ${t} was cut into clusters (clusterTraceScene) and its own tree dropped; a refit would not reach the copies. Leave meshes you refit out of the split (split option)`);if(r.triangleCount===0)throw RangeError(`meshRefitPlacement: mesh ${t} has no tree in this scene`);let i=pn(e.nodeFormat)?e.nodeFormat:null,a=r.nodeOffset*((i?fn(i):n(e.nodeFormat))/4),o={nodeFormat:i??e.nodeFormat??`f32`};if(e.triangleLeaves!==`indexed`)return{nodeWordOffset:a,...o,triangleWordOffset:r.triangleOffset*12};if(r.welded)throw RangeError(`meshRefitPlacement: mesh ${t} of this indexed scene was welded, so its vertex numbering is not the app's and a refit from the app's vertices would write the wrong vertices. Assemble meshes you will refit with weld: false (and no weldTolerance)`);if(r.vertexBase===void 0||r.vertexCount===void 0)throw RangeError(`meshRefitPlacement: mesh ${t} of this indexed scene has no vertexBase or vertexCount`);return{nodeWordOffset:a,...o,triangleWordOffset:r.triangleOffset*4,vertexBase:r.vertexBase,vertexCount:r.vertexCount,positionLayout:e.positionLayout??`vec4`}}var us=0xffffffff,ds=34028234663852886e22;function fs(t){return t===0?e.leftIndex:e.rightIndex}function ps(t){return t===0?e.leftCount:e.rightCount}function ms(e,t,n){let r=[];for(let i=0;i<n;i++){let n=t+i*16;for(let t=0;t<2;t++){let a=e[n+fs(t)];a!==0xffffffff&&e[n+ps(t)]>0&&r.push({first:a,slot:i*2+t})}}return r.sort((e,t)=>e.first-t.first),Uint32Array.from(r,e=>e.slot)}function hs(e,t,n){let r=new Uint32Array(n).fill(a);for(let i=0;i<n;i++){let a=t+i*16;for(let t=0;t<2;t++){let o=e[a+fs(t)];o===0xffffffff||e[a+ps(t)]>0||o<n&&(r[o]=i)}}return r}function gs(t,n,r,i){let o=new Uint32Array(r);for(let s=0;s<r;s++){let r=i[s];if(r===0xffffffff){o[s]=a;continue}let c=n+r*16,l=t[c+e.leftIndex]===s&&t[c+e.leftCount]===0;o[s]=r*2+ +!l}return o}function _s(e,t){let n=new Int32Array(t).fill(-1),r=t=>{let r=[],i=t;for(;i!==0xffffffff&&n[i]<0;){r.push(i);let t=e[i];i=t===0xffffffff?a:t>>1}let o=i===0xffffffff?-1:n[i];for(let e=r.length-1;e>=0;e--)n[r[e]]=++o;return n[t]},i=-1;for(let e=0;e<t;e++)i=Math.max(i,r(e));let o=i+1,s=new Uint32Array(o);for(let e=0;e<t;e++)s[i-n[e]]++;let c=new Uint32Array(o+1);for(let e=0;e<o;e++)c[e+1]=c[e]+s[e];let l=c.slice(0,o),u=new Uint32Array(t);for(let e=0;e<t;e++)u[l[i-n[e]]++]=e;return{levelStarts:c,levelNodes:u}}function ec(){return[ds,ds,ds,-34028234663852886e22,-34028234663852886e22,-34028234663852886e22]}function tc(e,t){for(let n=0;n<3;n++)e[n]=Math.min(e[n],t[n]),e[n+3]=Math.max(e[n+3],t[n+3])}function nc(e){if(e[0]>e[3])return 0;let t=e[3]-e[0],n=e[4]-e[1],r=e[5]-e[2];return t*n+n*r+r*t}function rc(e,t,n){let r=t+(n>>1)*16+(n&1)*8,i=[e[r],e[r+1],e[r+2],e[r+4],e[r+5],e[r+6]];return i[0]===34028234663852886e22?ec():i}function ic(t,n,r,i){if(i===0)return 0;let a=0,o=0;for(let s=0;s<i;s++){let i=rc(t,r,s*2);n[r+s*16+e.rightIndex]!==0xffffffff&&tc(i,rc(t,r,s*2+1));let c=nc(i);a+=c,s===0&&(o=c)}return o>0?a/o:0}function ac(e,t,n,r,i,a,o=fc(i,r)){return dc(e,t,n,r,o,a,!1,`refitOnCpu`)}var oc=12,sc=0,cc=4,lc=8;function uc(t,n,r,i){for(let a=n,o=n+r*16;a<o;a+=16){let o=t[a+e.leftIndex],s=t[a+e.leftCount],c=t[a+e.rightIndex],l=t[a+e.rightCount],u=o!==0xffffffff&&(s>8||s===0&&o>=r);if(u||c!==0xffffffff&&(l>8||l===0&&c>=r)){let e=(a-n)/16;throw RangeError(`${i}: node ${e} is not a 64-byte f32 node (child count ${u?s:l}, index ${u?o:c} of ${r} nodes). Quantized nodes are refit through an f32 copy: dequantizeNodes, refit, quantizeNodeWords`)}}}function dc(t,n,r,i,a,o,s,c){if(i===0)return{rootBox:new Float64Array(ec()),summedHalfArea:0};if(a.length!==i)throw RangeError(`${c}: the order has ${a.length} nodes, the tree ${i}`);uc(n,r,i,c);let l=o,u=new Float64Array(i*6),d=ds,f=Math.fround(ds),p=0;for(let c=0;c<i;c++){let i=a[c],m=r+i*16,h=d,g=d,_=d,v=-34028234663852886e22,y=-34028234663852886e22,b=-34028234663852886e22;for(let r=0;r<2;r++){let i=n[m+(r===0?e.leftIndex:e.rightIndex)];if(i===0xffffffff)continue;let a=n[m+(r===0?e.leftCount:e.rightCount)],c=d,p=d,x=d,S=-34028234663852886e22,C=-34028234663852886e22,w=-34028234663852886e22;if(a>0&&s)for(let e=i;e<i+a;e++){let t=e*oc,n=o[t+sc],r=o[t+cc],i=o[t+lc];c=Math.min(c,n,r,i),S=Math.max(S,n,r,i);let a=o[t+sc+1],s=o[t+cc+1],l=o[t+lc+1];p=Math.min(p,a,s,l),C=Math.max(C,a,s,l);let u=o[t+sc+2],d=o[t+cc+2],f=o[t+lc+2];x=Math.min(x,u,d,f),w=Math.max(w,u,d,f)}else if(a>0)for(let e=i;e<i+a;e++){let t=e*8;c=Math.min(c,l[t]),p=Math.min(p,l[t+1]),x=Math.min(x,l[t+2]),S=Math.max(S,l[t+4]),C=Math.max(C,l[t+5]),w=Math.max(w,l[t+6])}else{let e=i*6;c=u[e],p=u[e+1],x=u[e+2],S=u[e+3],C=u[e+4],w=u[e+5]}let T=m+r*8,E=c>S;t[T]=E?f:c,t[T+1]=E?f:p,t[T+2]=E?f:x,t[T+4]=E?f:S,t[T+5]=E?f:C,t[T+6]=E?f:w,h=Math.min(h,c),g=Math.min(g,p),_=Math.min(_,x),v=Math.max(v,S),y=Math.max(y,C),b=Math.max(b,w)}let x=i*6;if(u[x]=h,u[x+1]=g,u[x+2]=_,u[x+3]=v,u[x+4]=y,u[x+5]=b,!(h>v)){let e=v-h,t=y-g,n=b-_;p+=e*t+t*n+n*e}}return{rootBox:u.slice(0,6),summedHalfArea:p}}function fc(e,t){let n=new Int32Array(t).fill(-1),r=new Uint32Array(t),i=0;for(let a=0;a<t;a++){if(n[a]>=0)continue;let t=0,o=a;for(;o!==0xffffffff&&n[o]<0;)r[t++]=o,o=e[o];let s=o===0xffffffff?-1:n[o];for(;t>0;)n[r[--t]]=++s;s>i&&(i=s)}let a=new Uint32Array(i+2);for(let e=0;e<t;e++)a[i-n[e]+1]++;for(let e=0;e<=i;e++)a[e+1]+=a[e];let o=new Uint32Array(t);for(let e=0;e<t;e++)o[a[i-n[e]]++]=e;return o}function pc(e){let{triangleCount:t}=e,n=e.triangleLeaves===`indexed`,r=n?4:12,i=new Uint32Array(e.triangles,0,t*r),a=new Uint32Array(t),l=null,u=null;for(let e=0;e<t;e++){let d=e*r;if(n){a[e]=i[d+s.idFlags]&c;continue}a[e]=i[d+o.originalIndex];let f=i[d+o.flags];f!==0&&((l??=new Uint32Array(t))[e]=f);let p=i[d+o.padding];p!==0&&((u??=new Uint32Array(t))[e]=p)}let{triangles:d,...f}=e;return{...f,slotTriangles:a,slotFlags:l,slotPadding:u}}function mc(e,t,n){let{nodeCount:r,triangleCount:i}=e,a=it(e).nodes.slice(0,r*64),l=e.triangleLeaves===`indexed`,u,d,f,p=0xffffffff,m;if(`slotTriangles`in e){if(u=e.slotTriangles,d=1,f=0,m=l?null:new ArrayBuffer(i*48)){let t=new Uint32Array(m);for(let n=0;n<i;n++)t[n*12+o.originalIndex]=e.slotTriangles[n],e.slotFlags&&(t[n*12+o.flags]=e.slotFlags[n]),e.slotPadding&&(t[n*12+o.padding]=e.slotPadding[n])}}else u=new Uint32Array(e.triangles,0,i*(l?16:48)/4),d=l?4:12,f=l?s.idFlags:o.originalIndex,l&&(p=c),m=l?null:e.triangles.slice(0,i*48);let h=m?new Float32Array(m):null,g=t.length/3,_=new Float32Array(i*8),v=[o.vertex0,o.vertex1,o.vertex2];for(let e=0;e<i;e++){let r=(u[e*d+f]&p)>>>0,i=e*8;_.fill(1/0,i,i+3),_.fill(-1/0,i+4,i+7);for(let a=0;a<3;a++){let o=n?n[r*3+a]:r*3+a;if(!(o<g))throw RangeError(`refitLayoutToPose: triangle ${r} uses vertex ${o}, the pose has ${g}`);for(let n=0;n<3;n++){let r=t[o*3+n];h&&(h[e*12+v[a]+n]=r),r<_[i+n]&&(_[i+n]=r),r>_[i+4+n]&&(_[i+4+n]=r)}}}let{rootBox:y}=ac(new Float32Array(a),new Uint32Array(a),0,r,e.parents,_);return{nodes:a,triangles:m,bounds:Float32Array.from(y)}}var U=256,hc=8,gc=4096,_c=0xffffffff,el=0x80000000,tl=0x80000000,W={centroidMin:0,centroidMax:3,rootNode:6,nodeOffset:7,nodeCount:8,leafCount:9,maxDepth:10,bounds:11,incomplete:17,rootsFinished:18,badIndices:19,meshMin:20,meshMax:23},G={triangleStart:0,triangleCount:1,innerStart:2,innerCount:3,vertexCount:4,positionOffset:5,positionStride:6,indexFormat:7,indexOffset:8,flagsOffset:9,hasFlags:10,outTriangleStart:11},K={none:0,uint16:16,uint32:32},nl=e=>`0x${e.toString(16)}u`;function rl(){let t=e,n=o,r=W,s=G;return`
struct LbvhParams {
    meshCount: u32,
    tileCount: u32,          // workgroups that have work: entries in the tile table
    tilesOffset: u32,        // where the tile table starts in lbvhTables, in words
    innerTotal: u32,         // inner nodes of every mesh together (where lbvhScratch's regions start)
    maxLeaf: u32,            // largest leaf the collapse may make
    traversalCost: f32,      // SAH cost of visiting a node
    intersectionCost: f32,   // SAH cost of testing a triangle
    climbLimit: u32,         // the climb's first round stops at nodes this big (LBVH_FIRST_ROUND_TRIANGLES)
    indexedLeaves: u32,      // 1: write 16-byte indexed triangles (indexed-leaves.ts), 0: 48-byte records
    unused0: u32,
    unused1: u32,
    unused2: u32,
}

// ---- Bindings ----------------------------------------------------------------------
// Pipelines use 'auto' layouts, so each kernel binds only what it uses (at most 8 storage buffers).

@group(0) @binding(0) var<storage, read> lbvhPositions: array<f32>;
@group(0) @binding(1) var<storage, read> lbvhIndices: array<u32>;
@group(0) @binding(2) var<storage, read> lbvhFlags: array<u32>;
// Two per triangle: (min.xyz, 0), (max.xyz, 0).
@group(0) @binding(3) var<storage, read_write> lbvhPrimitiveBoxes: array<vec4f>;
// Morton codes, then (after the sort) in sorted order.
@group(0) @binding(4) var<storage, read_write> lbvhKeys: array<u32>;
// The mesh's own triangle numbers, then (after the sort) the triangle at each sorted position.
@group(0) @binding(5) var<storage, read_write> lbvhValues: array<u32>;
// Handed between climbing threads. [Per inner node, two child slots: (min.xyz, reference), (max.xyz, cost)],
// then [the range end each inner node's first child left, for its second], then [a height per child slot].
@group(0) @binding(6) var<storage, read_write> lbvhScratch: array<atomic<u32>>;
// Per inner node: first sorted position, count | collapse bit, parent. Read only in later dispatches.
@group(0) @binding(8) var<storage, read_write> lbvhNodeInfo: array<u32>;
// Per inner node: 1 if kept, then (after the scan) its place among every mesh's kept nodes. One more at the end.
@group(0) @binding(9) var<storage, read_write> lbvhRank: array<u32>;
@group(0) @binding(10) var<storage, read_write> lbvhOutNodes: array<u32>;
@group(0) @binding(11) var<storage, read_write> lbvhOutTriangles: array<u32>;
@group(0) @binding(12) var<storage, read_write> lbvhOutParents: array<u32>;
@group(0) @binding(13) var<storage, read_write> lbvhStats: array<atomic<u32>>;
@group(0) @binding(14) var<uniform> lbvhParams: LbvhParams;
// [the mesh table] then, at lbvhParams.tilesOffset, [the tile table].
@group(0) @binding(15) var<storage, read> lbvhTables: array<u32>;
// Plain views of lbvhScratch and lbvhStats for dispatches that don't hand words between threads.
@group(0) @binding(16) var<storage, read> lbvhScratchView: array<u32>;
@group(0) @binding(17) var<storage, read> lbvhStatsView: array<u32>;
@group(0) @binding(18) var<storage, read_write> lbvhScratchFill: array<u32>;
// The climb's second round: [how many arrivals], then [an inner node * 2 + side per arrival].
@group(0) @binding(20) var<storage, read_write> lbvhQueue: array<u32>;
// The second round's indirect dispatch: x, y, z workgroups.
@group(0) @binding(21) var<storage, read_write> lbvhContinueArgs: array<u32>;

// ---- Constants (generated from gpu-layout.ts and gpu-lbvh-wgsl.ts) ------------------

const LBVH_WORKGROUP_SIZE: u32 = ${U}u;
const LBVH_SCRATCH_NODE_WORDS: u32 = 16u;
const LBVH_SLOT_WORDS: u32 = ${hc}u;
const LBVH_NODE_INFO_WORDS: u32 = 3u;
// Words of a node's info.
const LBVH_INFO_FIRST: u32 = 0u;    // first sorted position of its triangles
const LBVH_INFO_COUNT: u32 = 1u;    // its triangle count, | LBVH_COLLAPSE_BIT
const LBVH_INFO_PARENT: u32 = 2u;   // its parent's split index, or LBVH_NO_PARENT
// Words of a child slot in lbvhScratch.
const LBVH_SLOT_MIN: u32 = 0u;
const LBVH_SLOT_REFERENCE: u32 = 3u;
const LBVH_SLOT_MAX: u32 = 4u;
const LBVH_SLOT_COST: u32 = 7u;
const LBVH_INDEX_UINT16: u32 = ${K.uint16}u;
const LBVH_INDEX_UINT32: u32 = ${K.uint32}u;
const LBVH_MESH_WORDS: u32 = 16u;
const LBVH_TILE_WORDS: u32 = 2u;
const LBVH_STATS_WORDS: u32 = 32u;
const LBVH_UNWRITTEN: u32 = ${nl(_c)};
const LBVH_MAX_SPINS: u32 = ${gc}u;
const LBVH_LEAF_BIT: u32 = ${nl(el)};
const LBVH_COLLAPSE_BIT: u32 = ${nl(tl)};
const LBVH_COUNT_MASK: u32 = ${nl(0x7fffffff)};
const LBVH_NO_PARENT: u32 = ${nl(a)};
const LBVH_EMPTY_CHILD: u32 = ${nl(i)};
const LBVH_FLOAT_MAX: f32 = 0x1.fffffep+127f;   // ${ds}

const LBVH_NODE_WORDS: u32 = 16u;
const LBVH_LEFT_INDEX: u32 = ${t.leftIndex}u;
const LBVH_RIGHT_INDEX: u32 = ${t.rightIndex}u;
const LBVH_LEFT_COUNT: u32 = ${t.leftCount}u;
const LBVH_RIGHT_COUNT: u32 = ${t.rightCount}u;
const LBVH_CHILD_MAX_OFFSET: u32 = ${t.leftMax-t.leftMin}u;   // from a child's min to its max
const LBVH_CHILD_STRIDE: u32 = ${t.rightMin-t.leftMin}u;      // from the left child's box to the right's
const LBVH_TRIANGLE_WORDS: u32 = 12u;
const LBVH_TRIANGLE_CORNER_STRIDE: u32 = ${n.vertex1-n.vertex0}u;
const LBVH_TRIANGLE_ORIGINAL_INDEX: u32 = ${n.originalIndex}u;
const LBVH_TRIANGLE_FLAGS: u32 = ${n.flags}u;
const LBVH_TRIANGLE_PADDING: u32 = ${n.padding}u;

const LBVH_STAT_CENTROID_MIN: u32 = ${r.centroidMin}u;
const LBVH_STAT_CENTROID_MAX: u32 = ${r.centroidMax}u;
const LBVH_STAT_ROOT_NODE: u32 = ${r.rootNode}u;
const LBVH_STAT_NODE_OFFSET: u32 = ${r.nodeOffset}u;
const LBVH_STAT_NODE_COUNT: u32 = ${r.nodeCount}u;
const LBVH_STAT_LEAF_COUNT: u32 = ${r.leafCount}u;
const LBVH_STAT_MAX_DEPTH: u32 = ${r.maxDepth}u;
const LBVH_STAT_BOUNDS: u32 = ${r.bounds}u;
const LBVH_STAT_INCOMPLETE: u32 = ${r.incomplete}u;
const LBVH_STAT_ROOTS_FINISHED: u32 = ${r.rootsFinished}u;
const LBVH_STAT_BAD_INDICES: u32 = ${r.badIndices}u;
const LBVH_STAT_MESH_MIN: u32 = ${r.meshMin}u;
const LBVH_STAT_MESH_MAX: u32 = ${r.meshMax}u;
// The largest dispatch dimension every device allows.
const LBVH_MAX_WORKGROUPS_PER_DIMENSION: u32 = 65535u;
${st}

// ---- Meshes and tiles -------------------------------------------------------------------

struct LbvhMesh {
    index: u32,
    triangleStart: u32,
    triangleCount: u32,
    innerStart: u32,
    innerCount: u32,
    vertexCount: u32,
    positionOffset: u32,
    positionStride: u32,
    indexFormat: u32,
    indexOffset: u32,
    flagsOffset: u32,
    hasFlags: u32,
    outTriangleStart: u32,
}

fn lbvhMesh(index: u32) -> LbvhMesh {
    let at = index * LBVH_MESH_WORDS;
    return LbvhMesh(
        index,
        lbvhTables[at + ${s.triangleStart}u],
        lbvhTables[at + ${s.triangleCount}u],
        lbvhTables[at + ${s.innerStart}u],
        lbvhTables[at + ${s.innerCount}u],
        lbvhTables[at + ${s.vertexCount}u],
        lbvhTables[at + ${s.positionOffset}u],
        lbvhTables[at + ${s.positionStride}u],
        lbvhTables[at + ${s.indexFormat}u],
        lbvhTables[at + ${s.indexOffset}u],
        lbvhTables[at + ${s.flagsOffset}u],
        lbvhTables[at + ${s.hasFlags}u],
        lbvhTables[at + ${s.outTriangleStart}u],
    );
}

// A workgroup's work: its mesh, and the first of the mesh's triangles (or inner nodes) it covers.
struct LbvhTile {
    mesh: LbvhMesh,
    first: u32,
}

fn lbvhTile(workgroup: vec3u, groups: vec3u) -> LbvhTile {
    let at = lbvhParams.tilesOffset + flatWorkgroupIndex(workgroup, groups) * LBVH_TILE_WORDS;
    return LbvhTile(lbvhMesh(lbvhTables[at]), lbvhTables[at + 1u]);
}

fn lbvhHasTile(workgroup: vec3u, groups: vec3u) -> bool {
    return flatWorkgroupIndex(workgroup, groups) < lbvhParams.tileCount;
}

fn lbvhStatWord(mesh: u32, stat: u32) -> u32 {
    return mesh * LBVH_STATS_WORDS + stat;
}

// The climb's queue of arrivals for its second round, counted after every mesh's stats.
fn lbvhQueueCountWord() -> u32 {
    return lbvhParams.meshCount * LBVH_STATS_WORDS;
}

// The mesh an inner node belongs to: the last whose first inner node is not after it.
fn lbvhMeshOfInner(node: u32) -> LbvhMesh {
    var low = 0u;
    var high = lbvhParams.meshCount;
    while (high - low > 1u) {
        let middle = (low + high) / 2u;
        if (lbvhTables[middle * LBVH_MESH_WORDS + ${s.innerStart}u] <= node) {
            low = middle;
        } else {
            high = middle;
        }
    }
    return lbvhMesh(low);
}

// ---- Geometry -------------------------------------------------------------------------

fn lbvhVertexOf(mesh: LbvhMesh, triangle: u32, corner: u32) -> u32 {
    let entry = mesh.indexOffset + triangle * 3u + corner;
    var vertex = triangle * 3u + corner;
    if (mesh.indexFormat == LBVH_INDEX_UINT32) {
        vertex = lbvhIndices[entry];
    } else if (mesh.indexFormat == LBVH_INDEX_UINT16) {
        vertex = (lbvhIndices[entry >> 1u] >> ((entry & 1u) * 16u)) & 0xffffu;
    }
    return vertex;
}

fn lbvhCorner(mesh: LbvhMesh, vertex: u32) -> vec3f {
    let at = mesh.positionOffset + vertex * mesh.positionStride;
    return vec3f(lbvhPositions[at], lbvhPositions[at + 1u], lbvhPositions[at + 2u]);
}

struct LbvhBox {
    lower: vec3f,
    upper: vec3f,
}

// The box of a mesh's triangle, by the mesh's own triangle number.
fn lbvhPrimitiveBox(mesh: LbvhMesh, triangle: u32) -> LbvhBox {
    let at = (mesh.triangleStart + triangle) * 2u;
    return LbvhBox(lbvhPrimitiveBoxes[at].xyz, lbvhPrimitiveBoxes[at + 1u].xyz);
}

fn lbvhHalfArea(lower: vec3f, upper: vec3f) -> f32 {
    let size = upper - lower;
    return size.x * size.y + size.y * size.z + size.z * size.x;
}

// Float to an integer with the same order, so atomicMin and atomicMax sort floats.
fn lbvhOrderedFromFloat(value: f32) -> u32 {
    let bits = bitcast<u32>(value);
    return select(bits ^ 0x80000000u, ~bits, (bits & 0x80000000u) != 0u);
}

fn lbvhFloatFromOrdered(ordered: u32) -> f32 {
    return bitcast<f32>(select(~ordered, ordered ^ 0x80000000u, (ordered & 0x80000000u) != 0u));
}

// ---- 1. Start: the stats ----------------------------------------------------------------

// One thread per mesh. Every value the later kernels accumulate into starts
// here, so a recorded build can be submitted again and gives the same trees.
@compute @workgroup_size(${U})
fn lbvhStart(@builtin(global_invocation_id) id: vec3u) {
    let mesh = id.x;
    if (mesh == 0u) {
        lbvhRank[lbvhParams.innerTotal] = 0u;   // the end marker of the node scan
        atomicStore(&lbvhStats[lbvhQueueCountWord()], 0u);
    }
    if (mesh >= lbvhParams.meshCount) {
        return;
    }
    for (var at = 0u; at < LBVH_STATS_WORDS; at += 1u) {
        atomicStore(&lbvhStats[lbvhStatWord(mesh, at)], 0u);
    }
    for (var axis = 0u; axis < 3u; axis += 1u) {
        atomicStore(&lbvhStats[lbvhStatWord(mesh, LBVH_STAT_CENTROID_MIN + axis)], 0xffffffffu);
        atomicStore(&lbvhStats[lbvhStatWord(mesh, LBVH_STAT_MESH_MIN + axis)], 0xffffffffu);
    }
}

// ---- 2. Triangle boxes, the centroid bounds and the mesh box -------------------------------

var<workgroup> lbvhGroupMin: array<atomic<u32>, 3>;
// Workgroup memory starts at zero, which is already the smallest ordered value: only the minima need setting.
var<workgroup> lbvhGroupMax: array<atomic<u32>, 3>;
// The same for the triangles' boxes (the mesh box, which tinybvh's Morton codes use).
var<workgroup> lbvhGroupBoxMin: array<atomic<u32>, 3>;
var<workgroup> lbvhGroupBoxMax: array<atomic<u32>, 3>;

@compute @workgroup_size(${U})
fn lbvhBoxes(
    @builtin(workgroup_id) workgroup: vec3u,
    @builtin(num_workgroups) groups: vec3u,
    @builtin(local_invocation_index) localIndex: u32,
) {
    if (!lbvhHasTile(workgroup, groups)) {
        return;   // the whole workgroup: the index is uniform
    }
    if (localIndex < 3u) {
        atomicStore(&lbvhGroupMin[localIndex], 0xffffffffu);
        atomicStore(&lbvhGroupBoxMin[localIndex], 0xffffffffu);
    }
    workgroupBarrier();

    let tile = lbvhTile(workgroup, groups);
    let mesh = tile.mesh;
    let triangle = tile.first + localIndex;
    let hasTriangle = triangle < mesh.triangleCount;
    var centroid = vec3f(0.0);
    var lower = vec3f(LBVH_FLOAT_MAX);
    var upper = vec3f(-LBVH_FLOAT_MAX);
    if (hasTriangle) {
        for (var corner = 0u; corner < 3u; corner += 1u) {
            var vertex = lbvhVertexOf(mesh, triangle, corner);
            if (vertex >= mesh.vertexCount) {
                atomicAdd(&lbvhStats[lbvhStatWord(mesh.index, LBVH_STAT_BAD_INDICES)], 1u);
                vertex = 0u;
            }
            let position = lbvhCorner(mesh, vertex);
            lower = min(lower, position);
            upper = max(upper, position);
        }
        let at = (mesh.triangleStart + triangle) * 2u;
        lbvhPrimitiveBoxes[at] = vec4f(lower, 0.0);
        lbvhPrimitiveBoxes[at + 1u] = vec4f(upper, 0.0);
        centroid = (lower + upper) * 0.5;
    }

    // Reduce in the subgroup, then the workgroup (one mesh), then one global atomic per axis and workgroup.
    // (A thread without a triangle holds the empty box, which changes neither.)
    let lowest = subgroupMin(select(vec3f(LBVH_FLOAT_MAX), centroid, hasTriangle));
    let highest = subgroupMax(select(vec3f(-LBVH_FLOAT_MAX), centroid, hasTriangle));
    let boxLowest = subgroupMin(lower);
    let boxHighest = subgroupMax(upper);
    if (subgroupElect()) {
        for (var axis = 0u; axis < 3u; axis += 1u) {
            atomicMin(&lbvhGroupMin[axis], lbvhOrderedFromFloat(lowest[axis]));
            atomicMax(&lbvhGroupMax[axis], lbvhOrderedFromFloat(highest[axis]));
            atomicMin(&lbvhGroupBoxMin[axis], lbvhOrderedFromFloat(boxLowest[axis]));
            atomicMax(&lbvhGroupBoxMax[axis], lbvhOrderedFromFloat(boxHighest[axis]));
        }
    }
    workgroupBarrier();
    if (localIndex < 3u) {
        atomicMin(&lbvhStats[lbvhStatWord(mesh.index, LBVH_STAT_CENTROID_MIN + localIndex)], atomicLoad(&lbvhGroupMin[localIndex]));
        atomicMax(&lbvhStats[lbvhStatWord(mesh.index, LBVH_STAT_CENTROID_MAX + localIndex)], atomicLoad(&lbvhGroupMax[localIndex]));
        atomicMin(&lbvhStats[lbvhStatWord(mesh.index, LBVH_STAT_MESH_MIN + localIndex)], atomicLoad(&lbvhGroupBoxMin[localIndex]));
        atomicMax(&lbvhStats[lbvhStatWord(mesh.index, LBVH_STAT_MESH_MAX + localIndex)], atomicLoad(&lbvhGroupBoxMax[localIndex]));
    }
}

// ---- 3. Morton codes (HIPRT MortonCode.h) -----------------------------------------------

// Spreads the low 10 bits of v so two zero bits follow each one.
fn lbvhExpandBits(value: u32) -> u32 {
    var v = (value * 0x00010001u) & 0xff0000ffu;
    v = (v * 0x00000101u) & 0x0f00f00fu;
    v = (v * 0x00000011u) & 0xc30c30c3u;
    v = (v * 0x00000005u) & 0x49249249u;
    return v;
}

@compute @workgroup_size(${U})
fn lbvhMorton(
    @builtin(workgroup_id) workgroup: vec3u,
    @builtin(num_workgroups) groups: vec3u,
    @builtin(local_invocation_index) localIndex: u32,
) {
    if (!lbvhHasTile(workgroup, groups)) {
        return;
    }
    let tile = lbvhTile(workgroup, groups);
    let mesh = tile.mesh;
    let triangle = tile.first + localIndex;
    if (triangle >= mesh.triangleCount) {
        return;
    }
    var lower: vec3f;
    var upper: vec3f;
    for (var axis = 0u; axis < 3u; axis += 1u) {
        lower[axis] = lbvhFloatFromOrdered(lbvhStatsView[lbvhStatWord(mesh.index, LBVH_STAT_CENTROID_MIN + axis)]);
        upper[axis] = lbvhFloatFromOrdered(lbvhStatsView[lbvhStatWord(mesh.index, LBVH_STAT_CENTROID_MAX + axis)]);
    }
    // Cubic cells over each mesh's own centroid box: 1024 along its longest
    // side, the same cell size on the others. HIPRT's plain code stretches every
    // axis to 1024 cells, which splits a flat or long mesh across its thin side
    // as often as along its long ones: SAH cost 2.4-2.6 times tinybvh's on slabs,
    // rods and flat grids, against 1.02-1.22 with cubic cells (NOTES, B1).
    let extent = upper - lower;
    let longest = max(extent.x, max(extent.y, extent.z));
    let scale = select(0.0, 1024.0 / longest, longest > 0.0);
    let box = lbvhPrimitiveBox(mesh, triangle);
    let centroid = (box.lower + box.upper) * 0.5;
    let cell = vec3u(clamp((centroid - lower) * scale, vec3f(0.0), vec3f(1023.0)));
    lbvhKeys[mesh.triangleStart + triangle] = lbvhExpandBits(cell.x) * 4u + lbvhExpandBits(cell.y) * 2u + lbvhExpandBits(cell.z);
    lbvhValues[mesh.triangleStart + triangle] = triangle;
}

// ---- 4. The climb (HIPRT EmitTopologyAndFitBounds; Apetrei 2014) -------------------------

// One child of an inner node, as the climbing thread carries it. Positions and
// split indices are the mesh's own; the batch's buffers are reached through
// the mesh's starts.
struct LbvhChild {
    lower: vec3f,
    upper: vec3f,
    reference: u32,   // LBVH_LEAF_BIT | sorted position, or an inner node's split index
    cost: f32,        // SAH cost of the subtree: the cheaper of one leaf and an inner node
    height: u32,      // levels of inner nodes below, 0 if the child ends up a leaf
}

fn lbvhExchangeWord(innerNode: u32) -> u32 {
    return lbvhParams.innerTotal * LBVH_SCRATCH_NODE_WORDS + innerNode;
}

fn lbvhHeightWord(innerNode: u32, side: u32) -> u32 {
    return lbvhParams.innerTotal * (LBVH_SCRATCH_NODE_WORDS + 1u) + innerNode * 2u + side;
}

// One thread per inner node: marks every handed-over word unwritten, with
// plain stores through the fill views (the climb's atomics see them: it is a
// later dispatch).
@compute @workgroup_size(${U})
fn lbvhClear(
    @builtin(workgroup_id) workgroup: vec3u,
    @builtin(num_workgroups) groups: vec3u,
    @builtin(local_invocation_index) localIndex: u32,
) {
    if (!lbvhHasTile(workgroup, groups)) {
        return;
    }
    let tile = lbvhTile(workgroup, groups);
    let local = tile.first + localIndex;
    if (local >= tile.mesh.innerCount) {
        return;
    }
    let node = tile.mesh.innerStart + local;
    let base = node * LBVH_SCRATCH_NODE_WORDS;
    for (var at = 0u; at < LBVH_SCRATCH_NODE_WORDS; at += 1u) {
        lbvhScratchFill[base + at] = LBVH_UNWRITTEN;
    }
    lbvhScratchFill[lbvhExchangeWord(node)] = LBVH_UNWRITTEN;
    lbvhScratchFill[lbvhHeightWord(node, 0u)] = LBVH_UNWRITTEN;
    lbvhScratchFill[lbvhHeightWord(node, 1u)] = LBVH_UNWRITTEN;
}

fn lbvhStoreChild(mesh: LbvhMesh, split: u32, side: u32, child: LbvhChild) {
    let node = mesh.innerStart + split;
    let base = node * LBVH_SCRATCH_NODE_WORDS + side * LBVH_SLOT_WORDS;
    atomicStore(&lbvhScratch[base + LBVH_SLOT_MIN], bitcast<u32>(child.lower.x));
    atomicStore(&lbvhScratch[base + LBVH_SLOT_MIN + 1u], bitcast<u32>(child.lower.y));
    atomicStore(&lbvhScratch[base + LBVH_SLOT_MIN + 2u], bitcast<u32>(child.lower.z));
    atomicStore(&lbvhScratch[base + LBVH_SLOT_REFERENCE], child.reference);
    atomicStore(&lbvhScratch[base + LBVH_SLOT_MAX], bitcast<u32>(child.upper.x));
    atomicStore(&lbvhScratch[base + LBVH_SLOT_MAX + 1u], bitcast<u32>(child.upper.y));
    atomicStore(&lbvhScratch[base + LBVH_SLOT_MAX + 2u], bitcast<u32>(child.upper.z));
    atomicStore(&lbvhScratch[base + LBVH_SLOT_COST], bitcast<u32>(child.cost));
    atomicStore(&lbvhScratch[lbvhHeightWord(node, side)], child.height);
}

// One handed-over word, waiting (bounded) until the clear pass's mark is gone.
fn lbvhWaitScratch(mesh: u32, at: u32) -> u32 {
    var value = atomicLoad(&lbvhScratch[at]);
    for (var spins = 0u; value == LBVH_UNWRITTEN; spins += 1u) {
        if (spins == LBVH_MAX_SPINS) {
            atomicAdd(&lbvhStats[lbvhStatWord(mesh, LBVH_STAT_INCOMPLETE)], 1u);
            break;
        }
        value = atomicLoad(&lbvhScratch[at]);
    }
    return value;
}

// The sibling's slot during the climb: its thread stored it before its exchange, which this thread saw.
fn lbvhWaitChild(mesh: LbvhMesh, split: u32, side: u32) -> LbvhChild {
    let node = mesh.innerStart + split;
    let base = node * LBVH_SCRATCH_NODE_WORDS + side * LBVH_SLOT_WORDS;
    let m = mesh.index;
    return LbvhChild(
        vec3f(bitcast<f32>(lbvhWaitScratch(m, base + LBVH_SLOT_MIN)), bitcast<f32>(lbvhWaitScratch(m, base + LBVH_SLOT_MIN + 1u)), bitcast<f32>(lbvhWaitScratch(m, base + LBVH_SLOT_MIN + 2u))),
        vec3f(bitcast<f32>(lbvhWaitScratch(m, base + LBVH_SLOT_MAX)), bitcast<f32>(lbvhWaitScratch(m, base + LBVH_SLOT_MAX + 1u)), bitcast<f32>(lbvhWaitScratch(m, base + LBVH_SLOT_MAX + 2u))),
        lbvhWaitScratch(m, base + LBVH_SLOT_REFERENCE),
        bitcast<f32>(lbvhWaitScratch(m, base + LBVH_SLOT_COST)),
        lbvhWaitScratch(m, lbvhHeightWord(node, side)),
    );
}

// A single triangle as a child, from its sorted position: what its thread would have handed over.
fn lbvhLeafChild(mesh: LbvhMesh, position: u32) -> LbvhChild {
    let box = lbvhPrimitiveBox(mesh, lbvhValues[mesh.triangleStart + position]);
    return LbvhChild(box.lower, box.upper, LBVH_LEAF_BIT | position, lbvhParams.intersectionCost * lbvhHalfArea(box.lower, box.upper), 0u);
}

// HIPRT findHighestDifferentBit, as a pair: (keys differing, positions differing).
// Bigger means the two neighbours differ in a higher bit. Positions k and k + 1 only.
fn lbvhDelta(mesh: LbvhMesh, position: u32) -> vec2u {
    let at = mesh.triangleStart + position;
    return vec2u(lbvhKeys[at] ^ lbvhKeys[at + 1u], position ^ (position + 1u));
}

fn lbvhLess(a: vec2u, b: vec2u) -> bool {
    return a.x < b.x || (a.x == b.x && a.y < b.y);
}

struct LbvhParent {
    split: u32,
    side: u32,   // 0: the range is the parent's left child
}

// HIPRT findParent for the range [first, end) (end exclusive), which is not the
// whole mesh: the parent splits next to whichever end has the closer neighbour.
fn lbvhFindParent(mesh: LbvhMesh, first: u32, end: u32) -> LbvhParent {
    if (first == 0u || (end != mesh.triangleCount && lbvhLess(lbvhDelta(mesh, end - 1u), lbvhDelta(mesh, first - 1u)))) {
        return LbvhParent(end - 1u, 0u);
    }
    return LbvhParent(first - 1u, 1u);
}

fn lbvhInfoWord(mesh: LbvhMesh, split: u32, word: u32) -> u32 {
    return (mesh.innerStart + split) * LBVH_NODE_INFO_WORDS + word;
}

// Both children are known: the node's box, its SAH cost, and whether it is cheaper as one leaf.
fn lbvhFinishNode(mesh: LbvhMesh, split: u32, first: u32, end: u32, a: LbvhChild, b: LbvhChild) -> LbvhChild {
    let lower = min(a.lower, b.lower);
    let upper = max(a.upper, b.upper);
    let count = end - first;
    let area = lbvhHalfArea(lower, upper);
    let innerCost = lbvhParams.traversalCost * area + a.cost + b.cost;
    var leafCost = LBVH_FLOAT_MAX;
    if (count <= lbvhParams.maxLeaf) {
        leafCost = lbvhParams.intersectionCost * f32(count) * area;
    }
    // The root stays an inner node: the layout's root always has two children.
    let isRoot = first == 0u && end == mesh.triangleCount;
    let collapse = !isRoot && leafCost <= innerCost;
    lbvhNodeInfo[lbvhInfoWord(mesh, split, LBVH_INFO_FIRST)] = first;
    lbvhNodeInfo[lbvhInfoWord(mesh, split, LBVH_INFO_COUNT)] = count | select(0u, LBVH_COLLAPSE_BIT, collapse);
    let height = 1u + max(a.height, b.height);
    return LbvhChild(lower, upper, split, min(innerCost, leafCost), select(height, 0u, collapse));
}

fn lbvhFinishRoot(mesh: LbvhMesh, split: u32, root: LbvhChild) {
    lbvhNodeInfo[lbvhInfoWord(mesh, split, LBVH_INFO_PARENT)] = LBVH_NO_PARENT;
    atomicStore(&lbvhStats[lbvhStatWord(mesh.index, LBVH_STAT_ROOT_NODE)], split);
    atomicStore(&lbvhStats[lbvhStatWord(mesh.index, LBVH_STAT_MAX_DEPTH)], root.height);
    for (var axis = 0u; axis < 3u; axis += 1u) {
        atomicStore(&lbvhStats[lbvhStatWord(mesh.index, LBVH_STAT_BOUNDS + axis)], bitcast<u32>(root.lower[axis]));
        atomicStore(&lbvhStats[lbvhStatWord(mesh.index, LBVH_STAT_BOUNDS + 3u + axis)], bitcast<u32>(root.upper[axis]));
    }
    atomicAdd(&lbvhStats[lbvhStatWord(mesh.index, LBVH_STAT_ROOTS_FINISHED)], 1u);
}

// Whether lane 'lane' is running, from a subgroupBallot mask (bit lane % 32 of word lane / 32).
fn lbvhLaneRunning(running: vec4u, lane: u32) -> bool {
    return ((running[lane / 32u] >> (lane % 32u)) & 1u) == 1u;
}

// Queues a finished node's arrival at its parent for the climb's second round.
// Its data are already in its side of the parent.
fn lbvhQueueArrival(mesh: LbvhMesh, parent: LbvhParent) {
    let at = atomicAdd(&lbvhStats[lbvhQueueCountWord()], 1u);
    lbvhQueue[1u + at] = (mesh.innerStart + parent.split) * 2u + parent.side;
}

// Carries 'child' (the range [first, end)) up from its arrival at 'parent':
// at each node the first thread to arrive stops, and the second (which then
// knows the node's whole range) finishes the node and carries on. Stops early,
// queueing the arrival, once a finished node has 'limit' triangles or more.
// An inner child's data must already be in its side of 'parent'.
fn lbvhClimbFrom(mesh: LbvhMesh, start: LbvhChild, startFirst: u32, startEnd: u32, startParent: LbvhParent, limit: u32) {
    var child = start;
    var first = startFirst;
    var end = startEnd;
    var parent = startParent;
    // The bound only guards against a broken climb: a real one ends at the root.
    for (var step = 0u; step < mesh.triangleCount; step += 1u) {
        let split = parent.split;
        // Leave this side's far end for the sibling's thread; the first to arrive gets "unwritten" back and stops.
        let other = atomicExchange(&lbvhScratch[lbvhExchangeWord(mesh.innerStart + split)], select(first, end, parent.side == 1u));
        if (other == LBVH_UNWRITTEN) {
            return;
        }
        // The sibling's range is [other, split + 1) on the left or [split + 1, other) on the right; one position is a leaf.
        var sibling: LbvhChild;
        if (parent.side == 1u) {
            first = other;
            if (other == split) {
                sibling = lbvhLeafChild(mesh, split);
            } else {
                sibling = lbvhWaitChild(mesh, split, 0u);
            }
        } else {
            end = other;
            if (other == split + 2u) {
                sibling = lbvhLeafChild(mesh, split + 1u);
            } else {
                sibling = lbvhWaitChild(mesh, split, 1u);
            }
        }
        child = lbvhFinishNode(mesh, split, first, end, child, sibling);
        if (first == 0u && end == mesh.triangleCount) {
            lbvhFinishRoot(mesh, split, child);
            return;
        }
        parent = lbvhFindParent(mesh, first, end);
        lbvhNodeInfo[lbvhInfoWord(mesh, split, LBVH_INFO_PARENT)] = parent.split;
        // The node's data go into its side of the parent, for the sibling's thread (if it comes second) and the emit pass.
        lbvhStoreChild(mesh, parent.split, parent.side, child);
        if (end - first >= limit) {
            lbvhQueueArrival(mesh, parent);
            return;
        }
    }
    atomicAdd(&lbvhStats[lbvhStatWord(mesh.index, LBVH_STAT_INCOMPLETE)], 1u);
}

// The climb's first round: one thread per sorted position, up to nodes of
// lbvhParams.climbLimit triangles (see LBVH_FIRST_ROUND_TRIANGLES).
@compute @workgroup_size(${U})
fn lbvhClimb(
    @builtin(workgroup_id) workgroup: vec3u,
    @builtin(num_workgroups) groups: vec3u,
    @builtin(local_invocation_index) localIndex: u32,
    @builtin(subgroup_invocation_id) lane: u32,
    @builtin(subgroup_size) laneCount: u32,
) {
    if (!lbvhHasTile(workgroup, groups)) {
        return;   // the whole workgroup: the index is uniform
    }
    let tile = lbvhTile(workgroup, groups);
    let mesh = tile.mesh;
    let count = mesh.triangleCount;
    let position = tile.first + localIndex;
    let climbs = position < count && count > 1u;
    var child = LbvhChild(vec3f(0.0), vec3f(0.0), LBVH_LEAF_BIT | position, 0.0, 0u);
    var first = position;
    var end = position + 1u;
    var parent = LbvhParent(LBVH_NO_PARENT, 0u);
    if (climbs) {
        child = lbvhLeafChild(mesh, position);
        parent = lbvhFindParent(mesh, first, end);
    }

    // Subgroup step, in uniform control flow (no return above but the whole
    // workgroup's). Sibling leaves are neighbouring positions; when
    // neighbouring lanes hold them, the lower lane finishes their node in
    // registers. Only positions and sides are compared (a workgroup holds one
    // mesh), so this is right for any subgroup size and lane layout.
    let running = subgroupBallot(climbs);
    let positionAbove = subgroupShuffleDown(position, 1u);
    let parentAbove = subgroupShuffleDown(parent.split, 1u);
    let sideAbove = subgroupShuffleDown(parent.side, 1u);
    let lowerAbove = subgroupShuffleDown(child.lower, 1u);
    let upperAbove = subgroupShuffleDown(child.upper, 1u);
    let costAbove = subgroupShuffleDown(child.cost, 1u);
    let positionBelow = subgroupShuffleUp(position, 1u);
    let parentBelow = subgroupShuffleUp(parent.split, 1u);
    let sideBelow = subgroupShuffleUp(parent.side, 1u);
    if (!climbs) {
        return;
    }
    let pairedAbove = parent.side == 0u && lane + 1u < laneCount && lbvhLaneRunning(running, lane + 1u) &&
        positionAbove == position + 1u && parentAbove == parent.split && sideAbove == 1u;
    let pairedBelow = parent.side == 1u && lane > 0u && lbvhLaneRunning(running, lane - 1u) &&
        positionBelow + 1u == position && parentBelow == parent.split && sideBelow == 0u;
    if (pairedBelow) {
        return;   // the lane below holds the left sibling and finishes the node
    }
    if (pairedAbove) {
        // Two leaves: nothing was stored for them, the emit pass reads leaves from their positions.
        let split = parent.split;
        let right = LbvhChild(lowerAbove, upperAbove, LBVH_LEAF_BIT | (position + 1u), costAbove, 0u);
        end = position + 2u;
        child = lbvhFinishNode(mesh, split, first, end, child, right);
        if (first == 0u && end == count) {
            lbvhFinishRoot(mesh, split, child);
            return;
        }
        parent = lbvhFindParent(mesh, first, end);
        lbvhNodeInfo[lbvhInfoWord(mesh, split, LBVH_INFO_PARENT)] = parent.split;
        lbvhStoreChild(mesh, parent.split, parent.side, child);
        if (end - first >= lbvhParams.climbLimit) {
            lbvhQueueArrival(mesh, parent);
            return;
        }
    }
    lbvhClimbFrom(mesh, child, first, end, parent, lbvhParams.climbLimit);
}

// One thread: the second round's dispatch size, from the queue's count.
@compute @workgroup_size(1)
fn lbvhPlanSecondRound() {
    let count = atomicLoad(&lbvhStats[lbvhQueueCountWord()]);
    lbvhQueue[0] = count;
    let workgroups = (count + LBVH_WORKGROUP_SIZE - 1u) / LBVH_WORKGROUP_SIZE;
    let x = min(workgroups, LBVH_MAX_WORKGROUPS_PER_DIMENSION);
    lbvhContinueArgs[0] = x;
    lbvhContinueArgs[1] = select(1u, (workgroups + x - 1u) / x, x > 0u);
    lbvhContinueArgs[2] = 1u;
}

// The climb's second round: one thread per queued arrival, to the root.
@compute @workgroup_size(${U})
fn lbvhClimbOn(
    @builtin(workgroup_id) workgroup: vec3u,
    @builtin(num_workgroups) groups: vec3u,
    @builtin(local_invocation_index) localIndex: u32,
) {
    let at = flatWorkgroupIndex(workgroup, groups) * LBVH_WORKGROUP_SIZE + localIndex;
    if (at >= lbvhQueue[0]) {
        return;
    }
    let arrival = lbvhQueue[1u + at];
    let node = arrival >> 1u;
    let side = arrival & 1u;
    let mesh = lbvhMeshOfInner(node);
    let split = node - mesh.innerStart;
    // Stored by the first round, a dispatch ago.
    let child = lbvhWaitChild(mesh, split, side);
    let first = lbvhNodeInfo[lbvhInfoWord(mesh, child.reference, LBVH_INFO_FIRST)];
    let end = first + (lbvhNodeInfo[lbvhInfoWord(mesh, child.reference, LBVH_INFO_COUNT)] & LBVH_COUNT_MASK);
    lbvhClimbFrom(mesh, child, first, end, LbvhParent(split, side), 0xffffffffu);
}

// ---- 5. Which inner nodes stay ----------------------------------------------------------

// A node stays unless it or an ancestor became a leaf. Only ancestors with at
// most maxLeaf triangles can have, and counts grow on the way up, so the walk
// is short.
fn lbvhKept(mesh: LbvhMesh, split: u32) -> bool {
    if ((lbvhNodeInfo[lbvhInfoWord(mesh, split, LBVH_INFO_COUNT)] & LBVH_COLLAPSE_BIT) != 0u) {
        return false;
    }
    var above = lbvhNodeInfo[lbvhInfoWord(mesh, split, LBVH_INFO_PARENT)];
    for (var guard = 0u; guard <= lbvhParams.maxLeaf && above != LBVH_NO_PARENT; guard += 1u) {
        let info = lbvhNodeInfo[lbvhInfoWord(mesh, above, LBVH_INFO_COUNT)];
        if ((info & LBVH_COUNT_MASK) > lbvhParams.maxLeaf) {
            return true;
        }
        if ((info & LBVH_COLLAPSE_BIT) != 0u) {
            return false;
        }
        above = lbvhNodeInfo[lbvhInfoWord(mesh, above, LBVH_INFO_PARENT)];
    }
    return true;
}

@compute @workgroup_size(${U})
fn lbvhMark(
    @builtin(workgroup_id) workgroup: vec3u,
    @builtin(num_workgroups) groups: vec3u,
    @builtin(local_invocation_index) localIndex: u32,
) {
    if (!lbvhHasTile(workgroup, groups)) {
        return;
    }
    let tile = lbvhTile(workgroup, groups);
    let mesh = tile.mesh;
    let split = tile.first + localIndex;
    if (split >= mesh.innerCount) {
        return;
    }
    // A one-triangle mesh has no inner node but still needs one node, its root.
    lbvhRank[mesh.innerStart + split] = select(select(0u, 1u, lbvhKept(mesh, split)), 1u, mesh.triangleCount == 1u);
}

// ---- 6. The tracer's layout ----------------------------------------------------------------

// Kept nodes are numbered by the scan in split order across the whole batch; a
// mesh's nodes are its run of numbers. Within the run the root swaps with
// whichever node got the run's first number, because a mesh's root is its node 0.
fn lbvhOutputIndex(rank: u32, rootRank: u32) -> u32 {
    if (rank == rootRank) {
        return 0u;
    }
    return select(rank, rootRank, rank == 0u);
}

fn lbvhWriteChild(out: u32, side: u32, lower: vec3f, upper: vec3f, index: u32, count: u32) {
    let box = out + side * LBVH_CHILD_STRIDE;
    lbvhOutNodes[box] = bitcast<u32>(lower.x);
    lbvhOutNodes[box + 1u] = bitcast<u32>(lower.y);
    lbvhOutNodes[box + 2u] = bitcast<u32>(lower.z);
    lbvhOutNodes[box + LBVH_CHILD_MAX_OFFSET] = bitcast<u32>(upper.x);
    lbvhOutNodes[box + LBVH_CHILD_MAX_OFFSET + 1u] = bitcast<u32>(upper.y);
    lbvhOutNodes[box + LBVH_CHILD_MAX_OFFSET + 2u] = bitcast<u32>(upper.z);
    lbvhOutNodes[out + select(LBVH_LEFT_INDEX, LBVH_RIGHT_INDEX, side == 1u)] = index;
    lbvhOutNodes[out + select(LBVH_LEFT_COUNT, LBVH_RIGHT_COUNT, side == 1u)] = count;
}

// A leaf child in the emit pass: the box of the triangle record at its sorted
// position (written by lbvhTriangles, which runs first), the same corners the
// climb's boxes came from.
//
// Indexed triangles hold no corners, and the emit pass has no binding left for
// the primitive boxes (8 storage buffers per stage). So lbvhLeafBoxes, which
// runs first, writes each leaf's box into its own child slot of its parent in
// lbvhScratch: a slot the climb never writes or reads (a leaf hands nothing
// over; its sibling's thread reads it with lbvhLeafChild). The box is the
// triangle's primitive box: min and max over the same corners in the same
// order as below, so the same bits.
fn lbvhLeafBox(mesh: LbvhMesh, split: u32, side: u32, position: u32) -> LbvhBox {
    if (lbvhParams.indexedLeaves == 1u) {
        let slot = lbvhReadChild(mesh, split, side);
        return LbvhBox(slot.lower, slot.upper);
    }
    return lbvhTriangleBox(mesh, position);
}

fn lbvhTriangleBox(mesh: LbvhMesh, position: u32) -> LbvhBox {
    let base = (mesh.outTriangleStart + position) * LBVH_TRIANGLE_WORDS;
    var lower = vec3f(LBVH_FLOAT_MAX);
    var upper = vec3f(-LBVH_FLOAT_MAX);
    for (var corner = 0u; corner < 3u; corner += 1u) {
        let at = base + corner * LBVH_TRIANGLE_CORNER_STRIDE;
        let point = vec3f(bitcast<f32>(lbvhOutTriangles[at]), bitcast<f32>(lbvhOutTriangles[at + 1u]), bitcast<f32>(lbvhOutTriangles[at + 2u]));
        lower = min(lower, point);
        upper = max(upper, point);
    }
    return LbvhBox(lower, upper);
}

// A slot in a later dispatch, when every store has landed: read through the plain view.
fn lbvhReadChild(mesh: LbvhMesh, split: u32, side: u32) -> LbvhChild {
    let base = (mesh.innerStart + split) * LBVH_SCRATCH_NODE_WORDS + side * LBVH_SLOT_WORDS;
    return LbvhChild(
        vec3f(bitcast<f32>(lbvhScratchView[base + LBVH_SLOT_MIN]), bitcast<f32>(lbvhScratchView[base + LBVH_SLOT_MIN + 1u]), bitcast<f32>(lbvhScratchView[base + LBVH_SLOT_MIN + 2u])),
        vec3f(bitcast<f32>(lbvhScratchView[base + LBVH_SLOT_MAX]), bitcast<f32>(lbvhScratchView[base + LBVH_SLOT_MAX + 1u]), bitcast<f32>(lbvhScratchView[base + LBVH_SLOT_MAX + 2u])),
        lbvhScratchView[base + LBVH_SLOT_REFERENCE],
        bitcast<f32>(lbvhScratchView[base + LBVH_SLOT_COST]),
        0u,
    );
}

@compute @workgroup_size(${U})
fn lbvhEmit(
    @builtin(workgroup_id) workgroup: vec3u,
    @builtin(num_workgroups) groups: vec3u,
    @builtin(local_invocation_index) localIndex: u32,
) {
    if (!lbvhHasTile(workgroup, groups)) {
        return;
    }
    let tile = lbvhTile(workgroup, groups);
    let mesh = tile.mesh;
    let split = tile.first + localIndex;
    if (split >= mesh.innerCount) {
        return;
    }
    // The mesh's run of node numbers starts at the scanned value of its first inner node.
    let nodeOffset = lbvhRank[mesh.innerStart];
    if (mesh.triangleCount == 1u) {
        // One triangle: the root holds it on the left and nothing on the right.
        let box = lbvhLeafBox(mesh, 0u, 0u, 0u);
        let out = nodeOffset * LBVH_NODE_WORDS;
        lbvhWriteChild(out, 0u, box.lower, box.upper, 0u, 1u);
        lbvhWriteChild(out, 1u, vec3f(0.0), vec3f(0.0), LBVH_EMPTY_CHILD, 0u);
        lbvhOutParents[nodeOffset] = LBVH_NO_PARENT;
        return;
    }
    if (!lbvhKept(mesh, split)) {
        return;
    }
    let root = lbvhStatsView[lbvhStatWord(mesh.index, LBVH_STAT_ROOT_NODE)];
    let rootRank = lbvhRank[mesh.innerStart + root] - nodeOffset;
    let out = lbvhOutputIndex(lbvhRank[mesh.innerStart + split] - nodeOffset, rootRank);
    // The left child covers [first, split + 1), the right [split + 1, first + count).
    let first = lbvhNodeInfo[lbvhInfoWord(mesh, split, LBVH_INFO_FIRST)];
    let end = first + (lbvhNodeInfo[lbvhInfoWord(mesh, split, LBVH_INFO_COUNT)] & LBVH_COUNT_MASK);
    for (var side = 0u; side < 2u; side += 1u) {
        let leafPosition = select(first, split + 1u, side == 1u);
        let isLeaf = select(split + 1u - first, end - split - 1u, side == 1u) == 1u;
        var child: LbvhChild;
        var index: u32;
        var count: u32;
        if (isLeaf) {
            let box = lbvhLeafBox(mesh, split, side, leafPosition);
            child = LbvhChild(box.lower, box.upper, LBVH_LEAF_BIT | leafPosition, 0.0, 0u);
            index = leafPosition;
            count = 1u;
        } else {
            child = lbvhReadChild(mesh, split, side);
            let info = lbvhNodeInfo[lbvhInfoWord(mesh, child.reference, LBVH_INFO_COUNT)];
            if ((info & LBVH_COLLAPSE_BIT) != 0u) {
                // A subtree's triangles are neighbours in sorted order: the leaf is that run.
                index = lbvhNodeInfo[lbvhInfoWord(mesh, child.reference, LBVH_INFO_FIRST)];
                count = info & LBVH_COUNT_MASK;
            } else {
                index = lbvhOutputIndex(lbvhRank[mesh.innerStart + child.reference] - nodeOffset, rootRank);
                count = 0u;
            }
        }
        lbvhWriteChild((nodeOffset + out) * LBVH_NODE_WORDS, side, child.lower, child.upper, index, count);
    }
    var parent = LBVH_NO_PARENT;
    if (split != root) {
        let above = lbvhNodeInfo[lbvhInfoWord(mesh, split, LBVH_INFO_PARENT)];
        parent = lbvhOutputIndex(lbvhRank[mesh.innerStart + above] - nodeOffset, rootRank);
    }
    lbvhOutParents[nodeOffset + out] = parent;
}

// One thread per mesh: where its nodes landed and how many there are. A binary
// tree has one leaf more than inner nodes; a one-triangle mesh has one of each.
@compute @workgroup_size(${U})
fn lbvhFinish(@builtin(global_invocation_id) id: vec3u) {
    if (id.x >= lbvhParams.meshCount) {
        return;
    }
    let mesh = lbvhMesh(id.x);
    let nodeOffset = lbvhRank[mesh.innerStart];
    // The scanned value after the mesh's last inner node: the next mesh's offset, or the end marker's.
    let nodeCount = lbvhRank[mesh.innerStart + mesh.innerCount] - nodeOffset;
    atomicStore(&lbvhStats[lbvhStatWord(mesh.index, LBVH_STAT_NODE_OFFSET)], nodeOffset);
    atomicStore(&lbvhStats[lbvhStatWord(mesh.index, LBVH_STAT_NODE_COUNT)], nodeCount);
    if (mesh.triangleCount == 1u) {
        let box = lbvhPrimitiveBox(mesh, 0u);
        atomicStore(&lbvhStats[lbvhStatWord(mesh.index, LBVH_STAT_LEAF_COUNT)], 1u);
        atomicStore(&lbvhStats[lbvhStatWord(mesh.index, LBVH_STAT_MAX_DEPTH)], 1u);
        for (var axis = 0u; axis < 3u; axis += 1u) {
            atomicStore(&lbvhStats[lbvhStatWord(mesh.index, LBVH_STAT_BOUNDS + axis)], bitcast<u32>(box.lower[axis]));
            atomicStore(&lbvhStats[lbvhStatWord(mesh.index, LBVH_STAT_BOUNDS + 3u + axis)], bitcast<u32>(box.upper[axis]));
        }
        atomicStore(&lbvhStats[lbvhStatWord(mesh.index, LBVH_STAT_ROOTS_FINISHED)], 1u);
    } else {
        atomicStore(&lbvhStats[lbvhStatWord(mesh.index, LBVH_STAT_LEAF_COUNT)], nodeCount + 1u);
    }
}

// The triangle record of the mesh's triangle 'triangle' at its tree position 'position':
// three corners as they are, the original index and the flags.
//
// With lbvhParams.indexedLeaves (indexed-leaves.ts): a 16-byte indexed
// triangle instead, vec4u(i0, i1, i2, triangle | flags << 28), the mesh's own vertex indices.
fn lbvhWriteTriangle(mesh: LbvhMesh, triangle: u32, position: u32) {
    if (lbvhParams.indexedLeaves == 1u) {
        let base = (mesh.outTriangleStart + position) * 4u;
        for (var corner = 0u; corner < 3u; corner += 1u) {
            lbvhOutTriangles[base + corner] = min(lbvhVertexOf(mesh, triangle, corner), max(mesh.vertexCount, 1u) - 1u);
        }
        var indexedFlags = 0u;
        if (mesh.hasFlags == 1u) {
            indexedFlags = lbvhFlags[mesh.flagsOffset + triangle];
        }
        lbvhOutTriangles[base + 3u] = (triangle & ${nl(c)}) | ((indexedFlags & 3u) << 28u);
        return;
    }
    let base = (mesh.outTriangleStart + position) * LBVH_TRIANGLE_WORDS;
    for (var corner = 0u; corner < 3u; corner += 1u) {
        // A bad index was counted by lbvhBoxes (and the build refused); clamping only keeps the read in range.
        let vertex = min(lbvhVertexOf(mesh, triangle, corner), max(mesh.vertexCount, 1u) - 1u);
        let position3 = lbvhCorner(mesh, vertex);
        let at = base + corner * LBVH_TRIANGLE_CORNER_STRIDE;
        lbvhOutTriangles[at] = bitcast<u32>(position3.x);
        lbvhOutTriangles[at + 1u] = bitcast<u32>(position3.y);
        lbvhOutTriangles[at + 2u] = bitcast<u32>(position3.z);
    }
    var flags = 0u;
    if (mesh.hasFlags == 1u) {
        flags = lbvhFlags[mesh.flagsOffset + triangle];
    }
    lbvhOutTriangles[base + LBVH_TRIANGLE_ORIGINAL_INDEX] = triangle;
    lbvhOutTriangles[base + LBVH_TRIANGLE_FLAGS] = flags;
    lbvhOutTriangles[base + LBVH_TRIANGLE_PADDING] = 0u;
}

// Indexed triangles only (lbvhLeafBox): each sorted position's triangle box
// into its child slot of its parent, the parent found as the climb finds it.
// A one-triangle mesh's leaf is the left child of inner node 0.
@compute @workgroup_size(${U})
fn lbvhLeafBoxes(
    @builtin(workgroup_id) workgroup: vec3u,
    @builtin(num_workgroups) groups: vec3u,
    @builtin(local_invocation_index) localIndex: u32,
) {
    if (!lbvhHasTile(workgroup, groups)) {
        return;
    }
    let tile = lbvhTile(workgroup, groups);
    let mesh = tile.mesh;
    let position = tile.first + localIndex;
    if (position >= mesh.triangleCount) {
        return;
    }
    let parent = lbvhFindParent(mesh, position, position + 1u);
    let box = lbvhPrimitiveBox(mesh, lbvhValues[mesh.triangleStart + position]);
    let base = (mesh.innerStart + parent.split) * LBVH_SCRATCH_NODE_WORDS + parent.side * LBVH_SLOT_WORDS;
    for (var axis = 0u; axis < 3u; axis += 1u) {
        lbvhScratchFill[base + LBVH_SLOT_MIN + axis] = bitcast<u32>(box.lower[axis]);
        lbvhScratchFill[base + LBVH_SLOT_MAX + axis] = bitcast<u32>(box.upper[axis]);
    }
}

// Triangles in tree order, which for the LBVH is sorted order.
@compute @workgroup_size(${U})
fn lbvhTriangles(
    @builtin(workgroup_id) workgroup: vec3u,
    @builtin(num_workgroups) groups: vec3u,
    @builtin(local_invocation_index) localIndex: u32,
) {
    if (!lbvhHasTile(workgroup, groups)) {
        return;
    }
    let tile = lbvhTile(workgroup, groups);
    let mesh = tile.mesh;
    let position = tile.first + localIndex;
    if (position >= mesh.triangleCount) {
        return;
    }
    lbvhWriteTriangle(mesh, lbvhValues[mesh.triangleStart + position], position);
}
`}var il=8,al=256*il;function ol(e){return Math.ceil(e/al)+1}function sl(e){return new Uint32Array([e,Math.ceil(e/al),0,0])}async function cl(e,t){let n=e.createShaderModule({label:`${t} scan`,code:`enable subgroups;

struct ScanParams {
    count: u32,
    tileCount: u32,
    unused0: u32,
    unused1: u32,
}

@group(0) @binding(0) var<storage, read_write> scanData: array<u32>;
// One sum per tile, then the grand total.
@group(0) @binding(1) var<storage, read_write> scanTileSums: array<u32>;
@group(0) @binding(2) var<uniform> scanParams: ScanParams;

const SCAN_ITEMS_PER_THREAD: u32 = ${il}u;
const SCAN_TILE: u32 = ${al}u;
${st}
${ot(1)}

// The exclusive prefix of one tile, written back in place and shifted by
// 'offset': each thread owns 8 neighbouring items, sums them one after another
// and gets the sum of everything before its run from the workgroup scan.
// Works on scanData, or on scanTileSums when 'inTileSums' (WGSL can't pass a
// storage array to a function). Afterwards scanTotals[0] holds the tile's total.
fn scanTileInPlace(order: ScanOrder, localIndex: u32, tileStart: u32, end: u32, offset: u32, inTileSums: bool) {
    let first = tileStart + order.thread * SCAN_ITEMS_PER_THREAD;
    var before: array<u32, ${il}>;
    var sum = 0u;
    for (var item = 0u; item < SCAN_ITEMS_PER_THREAD; item += 1u) {
        let at = first + item;
        var value = 0u;
        if (at < end) {
            if (inTileSums) {
                value = scanTileSums[at];
            } else {
                value = scanData[at];
            }
        }
        before[item] = sum;
        sum += value;
    }
    let runStart = scanExclusive(array<u32, 1>(sum), order, localIndex)[0] + offset;
    for (var item = 0u; item < SCAN_ITEMS_PER_THREAD; item += 1u) {
        let at = first + item;
        if (at < end) {
            if (inTileSums) {
                scanTileSums[at] = runStart + before[item];
            } else {
                scanData[at] = runStart + before[item];
            }
        }
    }
}

@compute @workgroup_size(256)
fn scanReduce(
    @builtin(workgroup_id) workgroup: vec3u,
    @builtin(num_workgroups) groups: vec3u,
    @builtin(local_invocation_index) localIndex: u32,
) {
    let tile = flatWorkgroupIndex(workgroup, groups);
    if (tile >= scanParams.tileCount) {
        return;   // the whole workgroup: tile is uniform
    }
    let order = scanTakeOrder();
    let first = tile * SCAN_TILE + order.thread * SCAN_ITEMS_PER_THREAD;
    var sum = 0u;
    for (var item = 0u; item < SCAN_ITEMS_PER_THREAD; item += 1u) {
        let at = first + item;
        if (at < scanParams.count) {
            sum += scanData[at];
        }
    }
    _ = scanExclusive(array<u32, 1>(sum), order, localIndex);
    if (localIndex == 0u) {
        scanTileSums[tile] = scanTotals[0];
    }
}

@compute @workgroup_size(256)
fn scanAcrossTiles(@builtin(local_invocation_index) localIndex: u32) {
    let order = scanTakeOrder();
    let tileCount = scanParams.tileCount;
    var carry = 0u;
    for (var start = 0u; start < tileCount; start += SCAN_TILE) {
        scanTileInPlace(order, localIndex, start, tileCount, carry, true);
        carry += scanTotals[0];
        // The next round reuses the slot totals.
        workgroupBarrier();
    }
    if (localIndex == 0u) {
        scanTileSums[tileCount] = carry;
    }
}

@compute @workgroup_size(256)
fn scanDownsweep(
    @builtin(workgroup_id) workgroup: vec3u,
    @builtin(num_workgroups) groups: vec3u,
    @builtin(local_invocation_index) localIndex: u32,
) {
    let tile = flatWorkgroupIndex(workgroup, groups);
    if (tile >= scanParams.tileCount) {
        return;
    }
    let order = scanTakeOrder();
    scanTileInPlace(order, localIndex, tile * SCAN_TILE, scanParams.count, scanTileSums[tile], false);
}
`}),r=r=>e.createComputePipelineAsync({label:`${t} ${r}`,layout:`auto`,compute:{module:n,entryPoint:r}}),[i,a,o]=await Promise.all([r(`scanReduce`),r(`scanAcrossTiles`),r(`scanDownsweep`)]);return{reduce:i,tileSums:a,downsweep:o}}function ll(e,t,n,r){let i=t=>e.createBindGroup({label:r,layout:t.getBindGroupLayout(0),entries:[{binding:0,resource:n.data},{binding:1,resource:n.tileSums},{binding:2,resource:n.params}]});return{reduce:i(t.reduce),tileSums:i(t.tileSums),downsweep:i(t.downsweep),count:n.count}}function ul(e,t,n,r){if(n.count===0)return;let i=Math.ceil(n.count/al);e.setPipeline(t.reduce),e.setBindGroup(0,n.reduce),I(e,i,r),e.setPipeline(t.tileSums),e.setBindGroup(0,n.tileSums),e.dispatchWorkgroups(1),e.setPipeline(t.downsweep),e.setBindGroup(0,n.downsweep),I(e,i,r)}var dl=16,fl=8,pl=256*fl;function ml(e){return Math.ceil(e/5)}function hl(e){return Math.ceil(e/pl)}function gl(e){let t=e.reduce((e,t)=>e+hl(t),0),n=new Uint32Array(Math.max(1,t)*4),r=0,i=0,a=0;for(let t of e){let e=hl(t);for(let o=0;o<e;o++,i++){let s=r+o*pl;n.set([s,Math.min(s+pl,r+t),a+o,e],i*4)}r+=t,a+=e*32}return{tiles:n,tileCount:t,offsetWords:a}}function _l(e,t,n){return new Uint32Array([e*5,t,n,0])}async function eu(e,t,n){let r=e.createShaderModule({label:`${n} radix sort`,code:`enable subgroups;

struct SortParams {
    shift: u32,         // the digit's lowest bit
    tileCount: u32,
    tilesOffset: u32,   // where the tile table starts in sortTables, in words
    unused: u32,
}

@group(0) @binding(0) var<storage, read> sortKeysIn: array<u32>;
@group(0) @binding(1) var<storage, read> sortValuesIn: array<u32>;
@group(0) @binding(2) var<storage, read_write> sortKeysOut: array<u32>;
@group(0) @binding(3) var<storage, read_write> sortValuesOut: array<u32>;
// Per segment, digit and tile: the count, then (after the scan) where those keys go.
@group(0) @binding(4) var<storage, read_write> sortOffsets: array<u32>;
// Per tile: first key, end key (exclusive), offsets base, offsets stride (the segment's tile count).
@group(0) @binding(5) var<storage, read> sortTables: array<u32>;
@group(0) @binding(6) var<uniform> sortParams: SortParams;

const SORT_BINS: u32 = 32u;
const SORT_DIGIT_MASK: u32 = 31u;
const SORT_KEYS_PER_THREAD: u32 = ${fl}u;
const SORT_TILE_WORDS: u32 = 4u;
const SORT_WORKGROUP_SIZE: u32 = 256u;
${st}
${ot(dl)}

struct SortTile {
    first: u32,
    end: u32,
    offsetsBase: u32,
    offsetsStride: u32,
}

fn sortTile(tile: u32) -> SortTile {
    let at = sortParams.tilesOffset + tile * SORT_TILE_WORDS;
    return SortTile(sortTables[at], sortTables[at + 1u], sortTables[at + 2u], sortTables[at + 3u]);
}

fn sortDigit(key: u32) -> u32 {
    return (key >> sortParams.shift) & SORT_DIGIT_MASK;
}

// Adds one to digit 'digit' of packed counts: two 16-bit counts per word.
fn sortCountOne(counts: ptr<function, array<u32, SCAN_WORDS>>, digit: u32) {
    (*counts)[digit >> 1u] += 1u << ((digit & 1u) * 16u);
}

fn sortUnpack(counts: array<u32, SCAN_WORDS>, digit: u32) -> u32 {
    return (counts[digit >> 1u] >> ((digit & 1u) * 16u)) & 0xffffu;
}

@compute @workgroup_size(256)
fn sortCount(
    @builtin(workgroup_id) workgroup: vec3u,
    @builtin(num_workgroups) groups: vec3u,
    @builtin(local_invocation_index) localIndex: u32,
) {
    let tileIndex = flatWorkgroupIndex(workgroup, groups);
    if (tileIndex >= sortParams.tileCount) {
        return;   // the whole workgroup: the index is uniform
    }
    let tile = sortTile(tileIndex);
    let order = scanTakeOrder();
    // Counting doesn't care which thread has which key, so the loads go across the tile, side by side.
    var counts: array<u32, SCAN_WORDS>;
    for (var key = 0u; key < SORT_KEYS_PER_THREAD; key += 1u) {
        let at = tile.first + key * SORT_WORKGROUP_SIZE + localIndex;
        if (at < tile.end) {
            sortCountOne(&counts, sortDigit(sortKeysIn[at]));
        }
    }
    _ = scanExclusive(counts, order, localIndex);
    if (localIndex < SORT_BINS) {
        sortOffsets[tile.offsetsBase + localIndex * tile.offsetsStride] = sortUnpack(scanTotals, localIndex);
    }
}

// Where this tile's first key of each digit goes.
var<workgroup> sortTileOffsets: array<u32, 32>;

@compute @workgroup_size(256)
fn sortScatter(
    @builtin(workgroup_id) workgroup: vec3u,
    @builtin(num_workgroups) groups: vec3u,
    @builtin(local_invocation_index) localIndex: u32,
) {
    let tileIndex = flatWorkgroupIndex(workgroup, groups);
    if (tileIndex >= sortParams.tileCount) {
        return;
    }
    let tile = sortTile(tileIndex);
    let order = scanTakeOrder();
    if (localIndex < SORT_BINS) {
        sortTileOffsets[localIndex] = sortOffsets[tile.offsetsBase + localIndex * tile.offsetsStride];
    }

    // Ranking does care: each thread owns 8 neighbouring keys, in the scan's thread order.
    let first = tile.first + order.thread * SORT_KEYS_PER_THREAD;
    var keys: array<u32, ${fl}>;
    var values: array<u32, ${fl}>;
    var counts: array<u32, SCAN_WORDS>;
    for (var key = 0u; key < SORT_KEYS_PER_THREAD; key += 1u) {
        if (first + key < tile.end) {
            keys[key] = sortKeysIn[first + key];
            values[key] = sortValuesIn[first + key];
            sortCountOne(&counts, sortDigit(keys[key]));
        }
    }
    // The scan's barriers also make sortTileOffsets visible.
    var rank = scanExclusive(counts, order, localIndex);
    for (var key = 0u; key < SORT_KEYS_PER_THREAD; key += 1u) {
        if (first + key < tile.end) {
            let digit = sortDigit(keys[key]);
            let destination = sortTileOffsets[digit] + sortUnpack(rank, digit);
            sortCountOne(&rank, digit);
            sortKeysOut[destination] = keys[key];
            sortValuesOut[destination] = values[key];
        }
    }
}
`}),i=t=>e.createComputePipelineAsync({label:`${n} ${t}`,layout:`auto`,compute:{module:r,entryPoint:t}}),[a,o,s]=await Promise.all([i(`sortCount`),i(`sortScatter`),t]);return{count:a,scatter:o,scan:s}}function tu(e,t,n,r,i,a){let o=ml(i),{tileCount:s,offsetWords:c}=r,l=n.paramsOffset+o*n.paramsStride,u=e.limits.maxComputeWorkgroupsPerDimension,d=Array.from({length:o},(r,i)=>{let o=i%2==0,s=(t,r)=>{let s=[{binding:0,resource:{buffer:o?n.keysA:n.keysB}},{binding:4,resource:{buffer:n.offsets,size:Math.max(4,c*4)}},{binding:5,resource:{buffer:n.tables}},{binding:6,resource:{buffer:n.params,offset:n.paramsOffset+i*n.paramsStride,size:16}}];return r&&s.push({binding:1,resource:{buffer:o?n.valuesA:n.valuesB}},{binding:2,resource:{buffer:o?n.keysB:n.keysA}},{binding:3,resource:{buffer:o?n.valuesB:n.valuesA}}),e.createBindGroup({label:`${a} pass ${i}`,layout:t.getBindGroupLayout(0),entries:s})};return{count:s(t.count,!1),scatter:s(t.scatter,!0)}}),f=ll(e,t.scan,{data:{buffer:n.offsets,size:Math.max(4,c*4)},tileSums:{buffer:n.tileSums},params:{buffer:n.params,offset:l,size:16},count:c},`${a} offsets scan`);return{passes:o,resultInA:o%2==0,writeParams(e){for(let t=0;t<o;t++)e.writeBuffer(n.params,n.paramsOffset+t*n.paramsStride,_l(t,s,n.tilesOffset));e.writeBuffer(n.params,l,sl(c))},encode(e){if(s!==0)for(let n of d)e.setPipeline(t.count),e.setBindGroup(0,n.count),I(e,s,u),ul(e,t.scan,f,u),e.setPipeline(t.scatter),e.setBindGroup(0,n.scatter),I(e,s,u)}}}var q={MAP_READ:1,COPY_SRC:4,COPY_DST:8,UNIFORM:64,STORAGE:128,INDIRECT:256};function nu(e){let t=e.maxLeafPrimitives??8;if(!Number.isInteger(t)||t<1||t>8)throw RangeError(`maxLeafPrimitives must be an integer from 1 to 8, got ${t}`);let n=e.traversalCost??1,r=e.intersectionCost??1;if(!(n>0)||!(r>0))throw RangeError(`the SAH costs must be positive`);let i=e.triangleLeading??[];if(!i.every(e=>Number.isInteger(e)&&e>=0))throw RangeError(`triangleLeading must hold non-negative integers`);return{maxLeafPrimitives:t,traversalCost:n,intersectionCost:r,triangleLeaves:rn(e.triangleLeaves,`GPU build`),nodeFormat:ce(e.nodeFormat,`GPU build`),triangleLeading:i}}function ru(e,t){if(e.length!==0&&e.length!==t)throw RangeError(`triangleLeading has ${e.length} entries for ${t} meshes`)}function iu(e,t){let n=`mesh ${t}`,r=P(e);if(N(e)){if(!Number.isInteger(r)||r<1)throw RangeError(`${n}: needs at least one triangle`);if(!Number.isInteger(e.vertexCount)||e.vertexCount<1)throw RangeError(`${n}: needs at least one vertex`);if((e.positionOffsetFloats??0)*4+ou(e)>e.positionBuffer.size)throw RangeError(`${n}: the position buffer is too small for ${e.vertexCount} vertices`);if(e.indexBuffer){let t=e.indexFormat===`uint16`?2:4;if(((e.indexOffset??0)+r*3)*t>e.indexBuffer.size)throw RangeError(`${n}: the index buffer is too small for ${r} triangles`)}if(e.triangleFlagsBuffer&&r*4>e.triangleFlagsBuffer.size)throw RangeError(`${n}: the flags buffer is too small for ${r} triangles`)}else{let{positions:t}=e;if(t.length%3!=0||t.length===0||!Number.isInteger(r)||r<1)throw RangeError(`${n}: needs at least one triangle, with three floats per vertex and three indices per triangle`);j(e,r,n)}if(r>0xfffffff)throw RangeError(`${n}: too many triangles for one tree: ${r}`)}function au(e){return Math.min(e.limits.maxStorageBufferBindingSize,e.limits.maxBufferSize)}function ou(e){return N(e)?((e.vertexCount-1)*(e.positionStrideFloats??3)+3)*4:e.positions.byteLength}function su(e,t){let n=e.maxBatchBytes;if(n!==void 0){if(!(n>0))throw RangeError(`maxBatchBytes must be a positive number of bytes, got ${n}`);return{maxBatchBytes:n,batchBytes:t}}}function cu(e,t,n,r,i){let a=au(e),o=[],s=[],c=[],l=0,u=0,d=hu;return t.forEach((e,t)=>{let f=Math.max(1,P(e)),p=ou(e);if(f>r||f*n>a||p>a){s.push(t);return}let m=i?ed([e]):hu,h=(l+f)*n>a||u+p>a,g=i!==void 0&&c.length>0&&i.batchBytes(gu(d,m))>i.maxBatchBytes;(h||g)&&(o.push(c),c=[],l=0,u=0,d=hu),c.push(t),l+=f,u+=p,d=gu(d,m)}),c.length>0&&o.push(c),{batches:o,tooBig:s}}function lu(e){let t=0,n=0,r=0;for(let i of e)i.problem||(t=Math.max(t,i.nodeOffset+i.nodeCount),n=Math.max(n,(i.parentOffset??i.nodeOffset)+i.nodeCount),r=Math.max(r,i.triangleOffset+i.triangleCount));return{nodeEnd:t,parentEnd:n,triangleEnd:r}}async function uu(e,t,i){let{nodeEnd:a,parentEnd:o,triangleEnd:s}=lu(t.meshes),c=t.nodeFormat===`quantized`,u=n(t.nodeFormat),d=a*u,f=l(t.triangleLeaves),p=s*f,m=t.withoutParents?0:o*4,h=e.createBuffer({label:`${i} readback`,size:Math.max(4,d+p+m),usage:q.MAP_READ|q.COPY_DST});try{let n=e.createCommandEncoder({label:`${i} readback`});n.copyBufferToBuffer(t.nodes,0,h,0,d),n.copyBufferToBuffer(t.triangles,0,h,d,p),m>0&&n.copyBufferToBuffer(t.parents,0,h,d+p,m),e.queue.submit([n.finish()]),await h.mapAsync(1);let a=h.getMappedRange();return t.meshes.map(e=>{if(e.problem)return null;let n=(e.nodeOffset-+!!c)*u,i=d+e.triangleOffset*f,o=d+p+(e.parentOffset??e.nodeOffset)*4,s=a.slice(n,n+r(e.nodeCount,t.nodeFormat));return{nodes:s,...c?{nodeFormat:`quantized`}:{},triangles:a.slice(i,i+e.triangleCount*f),...t.triangleLeaves===`indexed`?{triangleLeaves:`indexed`}:{},parents:t.withoutParents?hs(new Uint32Array(it({nodes:s,nodeFormat:t.nodeFormat,nodeCount:e.nodeCount}).nodes),0,e.nodeCount):new Uint32Array(a.slice(o,o+e.nodeCount*4)),nodeCount:e.nodeCount,triangleCount:e.triangleCount,maxDepth:e.maxDepth,leafCount:e.leafCount,bounds:e.bounds.slice()}})}finally{h.destroy()}}var du=e=>Math.ceil(e/4)*4;function fu(e){let t=e.indexFormat===K.uint16?2:e.indexFormat===K.uint32?4:0;return(e.indexSkip+e.triangleCount*3)*t}function pu(e,t=[]){let n=0,r=0,i=0,a=0,o=0,s=0;return e.map((e,c)=>{let l=P(e),u=t[c]??0;r+=u;let d,f=3,p=K.none,m=0,h;N(e)?(d=e.vertexCount,f=e.positionStrideFloats??3,e.indexBuffer&&(p=e.indexFormat===`uint16`?K.uint16:K.uint32)===K.uint16&&(m=(e.indexOffset??0)%2),h=!!e.triangleFlagsBuffer):(d=e.positions.length/3,e.indices&&(p=e.indices instanceof Uint16Array?K.uint16:K.uint32),h=!!(e.triangleFlags||e.triangleMaterials));let g={geometry:e,triangleStart:n,triangleCount:l,outTriangleStart:r,triangleLeading:u,innerStart:i,innerCount:Math.max(1,l-1),vertexCount:d,positionByteStart:a,positionStride:f,indexFormat:p,indexByteStart:o,indexSkip:m,flagsWordStart:s,hasFlags:h};return n+=l,r+=l,i+=g.innerCount,a+=du(ou(e)),o+=du(fu(g)),s+=h?l:0,g})}function mu(e){let t=[];for(let[n,r]of e.entries())for(let e=0;e<r.triangleCount;e+=U)t.push(n,e);let n=gl(e.map(e=>e.triangleCount)),r=e.length*16,i=r+t.length,a=new Uint32Array(i+n.tiles.length);for(let[t,n]of e.entries()){let e=t*16;a[e+G.triangleStart]=n.triangleStart,a[e+G.triangleCount]=n.triangleCount,a[e+G.innerStart]=n.innerStart,a[e+G.innerCount]=n.innerCount,a[e+G.vertexCount]=n.vertexCount,a[e+G.positionOffset]=n.positionByteStart/4,a[e+G.positionStride]=n.positionStride,a[e+G.indexFormat]=n.indexFormat;let r=n.indexFormat===K.uint16?n.indexByteStart/2:n.indexByteStart/4;a[e+G.indexOffset]=r+n.indexSkip,a[e+G.flagsOffset]=n.flagsWordStart,a[e+G.hasFlags]=+!!n.hasFlags,a[e+G.outTriangleStart]=n.outTriangleStart}return a.set(t,r),a.set(n.tiles,i),{tables:a,tilesOffset:r,tileCount:t.length/2,sortTilesOffset:i,sortTable:n}}var hu={meshes:0,triangles:0,outTriangles:0,inner:0,positionBytes:0,indexBytes:0,flagWords:0,tiles:0,sortTiles:0};function gu(e,t){return{meshes:e.meshes+t.meshes,triangles:e.triangles+t.triangles,outTriangles:e.outTriangles+t.outTriangles,inner:e.inner+t.inner,positionBytes:e.positionBytes+t.positionBytes,indexBytes:e.indexBytes+t.indexBytes,flagWords:e.flagWords+t.flagWords,tiles:e.tiles+t.tiles,sortTiles:e.sortTiles+t.sortTiles}}function _u(e){return e.reduce((e,t)=>gu(e,{meshes:1,triangles:t.triangleCount,outTriangles:t.triangleLeading+t.triangleCount,inner:t.innerCount,positionBytes:du(ou(t.geometry)),indexBytes:du(fu(t)),flagWords:t.hasFlags?t.triangleCount:0,tiles:Math.ceil(t.triangleCount/U),sortTiles:hl(t.triangleCount)}),hu)}function ed(e){return _u(pu(e))}var td=e=>Math.max(16,du(e)),nd=[`outNodes`,`outTriangles`,`outParents`];function rd(e){let t=Object.fromEntries(Object.entries(e).map(([e,t])=>[e,td(t)])),n=0,r=0;for(let[e,i]of Object.entries(t))nd.includes(e)?r+=i:n+=i;return{buffers:t,scratch:n,outputs:r,total:n+r}}function id(e,t,n){for(let r of t){let t=r.geometry;if(N(t))continue;e.writeBuffer(n.positions,r.positionByteStart,t.positions.buffer,t.positions.byteOffset,t.positions.byteLength);let{indices:i}=t,a=j(t,r.triangleCount,`mesh`);if(i){let t=i;if(t instanceof Uint16Array&&t.length%2==1){let e=new Uint16Array(t.length+1);e.set(t),t=e}e.writeBuffer(n.indices,r.indexByteStart,t.buffer,t.byteOffset,t.byteLength)}if(a){let t=a.subarray(0,r.triangleCount);e.writeBuffer(n.flags,r.flagsWordStart*4,t.buffer,t.byteOffset,t.byteLength)}}}function ad(e,t,n){for(let r of t){let t=r.geometry;if(!N(t))continue;let i=(t.positionOffsetFloats??0)*4,a=Math.min(du(ou(t)),t.positionBuffer.size-i);if(e.copyBufferToBuffer(t.positionBuffer,i,n.positions,r.positionByteStart,a),t.indexBuffer){let i=r.indexFormat===K.uint16?2:4,a=((t.indexOffset??0)-r.indexSkip)*i,o=Math.min(du(fu(r)),t.indexBuffer.size-a);e.copyBufferToBuffer(t.indexBuffer,a,n.indices,r.indexByteStart,o)}t.triangleFlagsBuffer&&e.copyBufferToBuffer(t.triangleFlagsBuffer,0,n.flags,r.flagsWordStart*4,r.triangleCount*4)}}function od(e,t,n,r=[]){let i=new Float32Array(n.buffer,n.byteOffset,n.length),a=n[W.nodeCount];return n[W.badIndices]>0&&r.push(`${n[W.badIndices]} triangle corners name a vertex past the last (${e.vertexCount})`),n[W.incomplete]>0&&r.push(`${n[W.incomplete]} handed-over words were still unwritten after the wait`),n[W.rootsFinished]!==1&&r.push(`${n[W.rootsFinished]} threads finished the root, not 1`),(a<1||a>e.innerCount)&&r.push(`the tree has ${a} nodes`),{nodeOffset:n[W.nodeOffset],nodeCount:a,triangleOffset:e.outTriangleStart,triangleCount:e.triangleCount,leafCount:n[W.leafCount],maxDepth:n[W.maxDepth],bounds:i.slice(W.bounds,W.bounds+6),problem:r.length>0?`mesh ${t}: ${r.join(`; `)}`:null}}var sd=7,cd=2**24-1,ld=8,ud=128,dd=127,fd={root:26,failedMerges:28,narrowSubgroups:29,tooDeep:30};if(Math.min(...Object.values(fd))<=Math.max(...Object.values(W))||Math.max(...Object.values(fd))>=32)throw Error(`HPLOC_STAT must sit after LBVH_STAT, inside a mesh's stats block`);var pd={"cubic-30":0,"tinybvh-63":1},md={pairs:0,tinybvh:1};function hd(e){return Math.max(1,Math.ceil(32/e))}var gd=e=>`0x${e.toString(16)}u`;function _d(e){if(!Number.isInteger(e)||e<1||e>32)throw RangeError(`H-PLOC needs 1 to 32 slots per lane, got ${e}`);let t=fd;return`enable subgroups;
${rl()}

// ==== H-PLOC (gpu-hploc-wgsl.ts) ======================================================

struct HplocParams {
    triangleTotal: u32,        // triangles of every mesh together
    innerTotal: u32,           // radix-tree nodes of every mesh together (lbvhParams.innerTotal)
    mortonCodes: u32,          // HPLOC_MORTON
    recordsOffset: u32,        // where the merges' records start in hplocScratch, in words
    listsOffset: u32,          // where the stored clusters start in hplocScratch
    childrenOffset: u32,       // where the merges' children start in hplocLinks
    parentsOffset: u32,        // where every cluster's parent starts in hplocLinks
    treeOrderOffset: u32,      // where the sorted position at each tree position starts in hplocLinks
    tieBreak: u32,             // HPLOC_TIE_BREAK
    leafRunsOffset: u32,       // where each made node's leaf triangles (then, scanned, their first position) start in hplocLinks
    scratchQuads: u32,        // hplocScratch's length in vec4s, which the clear fills
    writeParents: u32,         // 1: hplocEmit writes each node's parent (lbvhOutParents); 0: the batch has no parents output (P9)
    quantizedNodes: u32,      // 1: hplocEmit writes each mesh's frame slot and 32-byte quantized nodes (quantizeOnEmit), 0: 64-byte f32 nodes
    unused0: u32,
    unused1: u32,
    unused2: u32,
}

// Per sorted position: the split metric between it and the next, (high, low).
@group(0) @binding(22) var<storage, read_write> hplocDeltas: array<u32>;
// 'tinybvh-63' only: per triangle, its Morton code's high word, then its low word.
@group(0) @binding(23) var<storage, read_write> hplocCodes: array<u32>;
// Handed between climbing threads: [3 words per radix-tree node][a record per possible made node (one per
// sorted position, see "Numbering")][a stored cluster per sorted position].
@group(0) @binding(24) var<storage, read_write> hplocScratch: array<atomic<u32>>;
// Plain views of hplocScratch, for the clear and for the dispatches after the climb.
@group(0) @binding(25) var<storage, read> hplocScratchView: array<u32>;
@group(0) @binding(26) var<storage, read_write> hplocScratchFill: array<vec4u>;
// Read only in later dispatches, all per sorted position: [the node scan, one more at the end][the leaf-run
// scan, one more][2 children per made node][every cluster's parent: leaves, then made nodes][the sorted position at each tree position].
@group(0) @binding(27) var<storage, read_write> hplocLinks: array<u32>;
@group(0) @binding(28) var<uniform> hplocParams: HplocParams;
// 'tinybvh-63' only: the triangles in order of the low code words (the first sort's result).
@group(0) @binding(29) var<storage, read> hplocValuesIn: array<u32>;

const HPLOC_SLOTS: u32 = ${e}u;
const HPLOC_RADIUS: u32 = 8u;
const HPLOC_THRESHOLD: u32 = 16u;
const HPLOC_MAX_CLUSTERS: u32 = 32u;
const HPLOC_CLIMB_WORDS: u32 = 3u;
const HPLOC_RECORD_WORDS: u32 = 9u;
const HPLOC_LEVEL_BITS: u32 = ${sd}u;
const HPLOC_LEVEL_MASK: u32 = ${gd(127)};
const HPLOC_MAX_LEVEL: u32 = 126u;
const HPLOC_INFO_TRIANGLES_SHIFT: u32 = ${ld}u;
const HPLOC_INFO_COLLAPSE_BIT: u32 = ${gd(ud)};
const HPLOC_INFO_HEIGHT_MASK: u32 = ${gd(dd)};
// A side word: the child's cluster count above bit 8, its level below.
const HPLOC_SIDE_COUNT_SHIFT: u32 = 8u;
const HPLOC_SIDE_LEVEL_MASK: u32 = 0xffu;
// tinybvh's "far" area (BVH_FAR), where every nearest-neighbour search starts.
const HPLOC_FAR: f32 = 1e30f;
const HPLOC_TINYBVH_63: u32 = ${pd[`tinybvh-63`]}u;
const HPLOC_TIES_IN_PAIRS: u32 = ${md.pairs}u;
const HPLOC_NO_LANE: u32 = 0xffffffffu;
// What a merge returns when it could not finish.
const HPLOC_FAILED: u32 = 0xffffffffu;
const HPLOC_STAT_ROOT: u32 = ${t.root}u;
const HPLOC_STAT_FAILED_MERGES: u32 = ${t.failedMerges}u;
const HPLOC_STAT_NARROW_SUBGROUPS: u32 = ${t.narrowSubgroups}u;
const HPLOC_STAT_TOO_DEEP: u32 = ${t.tooDeep}u;

// ---- Where things are -------------------------------------------------------------------

fn hplocExchangeWord(mesh: LbvhMesh, split: u32) -> u32 {
    return (mesh.innerStart + split) * HPLOC_CLIMB_WORDS;
}

fn hplocSideWord(mesh: LbvhMesh, split: u32, side: u32) -> u32 {
    return (mesh.innerStart + split) * HPLOC_CLIMB_WORDS + 1u + side;
}

// Word 'word' of the record of made node 'made' (cluster triangleCount + made, made below triangleCount).
fn hplocRecordWord(mesh: LbvhMesh, made: u32, word: u32) -> u32 {
    return hplocParams.recordsOffset + (mesh.triangleStart + made) * HPLOC_RECORD_WORDS + word;
}

fn hplocListWord(mesh: LbvhMesh, position: u32) -> u32 {
    return hplocParams.listsOffset + mesh.triangleStart + position;
}

fn hplocChildWord(mesh: LbvhMesh, made: u32, side: u32) -> u32 {
    return hplocParams.childrenOffset + (mesh.triangleStart + made) * 2u + side;
}

fn hplocParentWord(mesh: LbvhMesh, cluster: u32) -> u32 {
    if (cluster < mesh.triangleCount) {
        return hplocParams.parentsOffset + mesh.triangleStart + cluster;
    }
    return hplocParams.parentsOffset + hplocParams.triangleTotal + mesh.triangleStart + cluster - mesh.triangleCount;
}

fn hplocLeafRunWord(mesh: LbvhMesh, made: u32) -> u32 {
    return hplocParams.leafRunsOffset + mesh.triangleStart + made;
}

// The node scan's word of made node 'made'.
fn hplocRankWord(mesh: LbvhMesh, made: u32) -> u32 {
    return mesh.triangleStart + made;
}

// The word that holds which sorted position goes to tree position 'treePosition'.
fn hplocTreeOrderWord(mesh: LbvhMesh, treePosition: u32) -> u32 {
    return hplocParams.treeOrderOffset + mesh.triangleStart + treePosition;
}

// ---- 3b. tinybvh's Morton codes ('tinybvh-63') -------------------------------------------

// 21 bits per axis over the mesh's box, each axis stretched to its own extent,
// bit b of axis a at bit 3b + a of a 63-bit code (as tinybvh's BuildHPLOC).
// The low word is sorted first (lbvhKeys), the high word after (hplocGatherHigh).
@compute @workgroup_size(${U})
fn hplocMortonTinybvh(
    @builtin(workgroup_id) workgroup: vec3u,
    @builtin(num_workgroups) groups: vec3u,
    @builtin(local_invocation_index) localIndex: u32,
) {
    if (!lbvhHasTile(workgroup, groups)) {
        return;
    }
    let tile = lbvhTile(workgroup, groups);
    let mesh = tile.mesh;
    let triangle = tile.first + localIndex;
    if (triangle >= mesh.triangleCount) {
        return;
    }
    var lower: vec3f;
    var upper: vec3f;
    for (var axis = 0u; axis < 3u; axis += 1u) {
        lower[axis] = lbvhFloatFromOrdered(lbvhStatsView[lbvhStatWord(mesh.index, LBVH_STAT_MESH_MIN + axis)]);
        upper[axis] = lbvhFloatFromOrdered(lbvhStatsView[lbvhStatWord(mesh.index, LBVH_STAT_MESH_MAX + axis)]);
    }
    let extent = upper - lower;
    let box = lbvhPrimitiveBox(mesh, triangle);
    let centroid = (box.lower + box.upper) * 0.5 - lower;
    let cellsPerAxis = 2097151.0;   // 0x1fffff
    let scaled = clamp(centroid / extent * cellsPerAxis, vec3f(0.0), vec3f(cellsPerAxis));
    let cell = select(vec3u(0u), vec3u(scaled), extent > vec3f(0.0));
    var low = 0u;
    var high = 0u;
    for (var bit = 0u; bit < 21u; bit += 1u) {
        let triple = ((cell.x >> bit) & 1u) | (((cell.y >> bit) & 1u) << 1u) | (((cell.z >> bit) & 1u) << 2u);
        let at = 3u * bit;
        if (at >= 32u) {
            high |= triple << (at - 32u);
        } else {
            low |= triple << at;            // bits past 31 fall off here...
            if (at + 2u >= 32u) {
                high |= triple >> (32u - at);   // ...and land in the high word
            }
        }
    }
    let at = mesh.triangleStart + triangle;
    lbvhKeys[at] = low;
    lbvhValues[at] = triangle;
    hplocCodes[at * 2u] = high;
    hplocCodes[at * 2u + 1u] = low;
}

// Between the two sorts: the high code words in the order the first sort left,
// so the second (stable) sort orders by high word, then low word.
@compute @workgroup_size(${U})
fn hplocGatherHigh(
    @builtin(workgroup_id) workgroup: vec3u,
    @builtin(num_workgroups) groups: vec3u,
    @builtin(local_invocation_index) localIndex: u32,
) {
    if (!lbvhHasTile(workgroup, groups)) {
        return;
    }
    let tile = lbvhTile(workgroup, groups);
    let mesh = tile.mesh;
    let position = tile.first + localIndex;
    if (position >= mesh.triangleCount) {
        return;
    }
    let at = mesh.triangleStart + position;
    let triangle = hplocValuesIn[at];
    lbvhKeys[at] = hplocCodes[(mesh.triangleStart + triangle) * 2u];
    lbvhValues[at] = triangle;
}

// ---- 3c. The split metric -------------------------------------------------------------

// tinybvh's: the xor of neighbouring codes as a 64-bit number (high, low), or
// the xor of their positions when the codes are equal. 30-bit codes have no
// low word, so any difference in code beats any difference in position.
@compute @workgroup_size(${U})
fn hplocDeltasKernel(
    @builtin(workgroup_id) workgroup: vec3u,
    @builtin(num_workgroups) groups: vec3u,
    @builtin(local_invocation_index) localIndex: u32,
) {
    if (!lbvhHasTile(workgroup, groups)) {
        return;
    }
    let tile = lbvhTile(workgroup, groups);
    let mesh = tile.mesh;
    let position = tile.first + localIndex;
    if (position + 1u >= mesh.triangleCount) {
        return;
    }
    let at = mesh.triangleStart + position;
    let high = lbvhKeys[at] ^ lbvhKeys[at + 1u];
    var low = 0u;
    if (hplocParams.mortonCodes == HPLOC_TINYBVH_63) {
        let lowA = hplocCodes[(mesh.triangleStart + lbvhValues[at]) * 2u + 1u];
        let lowB = hplocCodes[(mesh.triangleStart + lbvhValues[at + 1u]) * 2u + 1u];
        low = lowA ^ lowB;
    }
    if (high == 0u && low == 0u) {
        low = position ^ (position + 1u);
    }
    hplocDeltas[at * 2u] = high;
    hplocDeltas[at * 2u + 1u] = low;
}

// ---- 4. Clear ---------------------------------------------------------------------------

// Marks every handed-over word unwritten: the whole scratch buffer, one vec4
// per thread, neighbouring threads on neighbouring words (plain stores; the
// climb is a later dispatch). Per node, as the LBVH clears, the stores were
// strided and took 2.8 ms of Sponza's build; a flat fill writes at full speed.
// (A mesh's root word needs no mark: lbvhStart zeroes it, and no root is cluster 0.)
@compute @workgroup_size(${U})
fn hplocClear(
    @builtin(workgroup_id) workgroup: vec3u,
    @builtin(num_workgroups) groups: vec3u,
    @builtin(local_invocation_index) localIndex: u32,
) {
    let at = flatWorkgroupIndex(workgroup, groups) * LBVH_WORKGROUP_SIZE + localIndex;
    if (at < hplocParams.scratchQuads) {
        hplocScratchFill[at] = vec4u(LBVH_UNWRITTEN);
    }
}

// ---- 5. The climb, with the merges ------------------------------------------------------

// One cluster as the merge holds it.
struct HplocCluster {
    lower: vec3f,
    upper: vec3f,
    id: u32,     // a sorted position (a leaf) below the mesh's triangle count, a made node at or above it
    cost: f32,   // SAH cost of its subtree: the cheaper of one leaf and an inner node
    info: u32,   // triangles << 8 | collapse bit | height
    rep: u32,    // its representative (see "Numbering" at the top)
}

alias HplocSlots = array<HplocCluster, HPLOC_SLOTS>;
alias HplocSlotWords = array<u32, HPLOC_SLOTS>;
alias HplocSlotFloats = array<f32, HPLOC_SLOTS>;
alias HplocSlotBoxes = array<LbvhBox, HPLOC_SLOTS>;

// A node being merged. Its range is [first, end); the left child is [first, split + 1), the right [split + 1, end).
struct HplocNode {
    first: u32,
    split: u32,
    end: u32,
    leftClusters: u32,
    rightClusters: u32,
    leftLevel: u32,
    rightLevel: u32,
    level: u32,   // the node's own: 1 + the higher child's
}

fn hplocDelta(mesh: LbvhMesh, position: u32) -> vec2u {
    let at = (mesh.triangleStart + position) * 2u;
    return vec2u(hplocDeltas[at], hplocDeltas[at + 1u]);
}

// Apetrei's choice of parent for the range [first, end) (as lbvhFindParent, on tinybvh's metric).
fn hplocFindParent(mesh: LbvhMesh, first: u32, end: u32) -> LbvhParent {
    if (first == 0u || (end != mesh.triangleCount && lbvhLess(hplocDelta(mesh, end - 1u), hplocDelta(mesh, first - 1u)))) {
        return LbvhParent(end - 1u, 0u);
    }
    return LbvhParent(first - 1u, 1u);
}

// One handed-over word, waiting (bounded) until the clear pass's mark is gone.
fn hplocWait(mesh: u32, at: u32) -> u32 {
    var value = atomicLoad(&hplocScratch[at]);
    for (var spins = 0u; value == LBVH_UNWRITTEN; spins += 1u) {
        if (spins == LBVH_MAX_SPINS) {
            atomicAdd(&lbvhStats[lbvhStatWord(mesh, LBVH_STAT_INCOMPLETE)], 1u);
            break;
        }
        value = atomicLoad(&hplocScratch[at]);
    }
    return value;
}

// A stored cluster entry, waiting (bounded) until the one the node at 'level' wrote is there.
fn hplocWaitEntry(mesh: u32, at: u32, level: u32) -> u32 {
    var value = atomicLoad(&hplocScratch[at]);
    for (var spins = 0u; (value & HPLOC_LEVEL_MASK) != level; spins += 1u) {
        if (spins == LBVH_MAX_SPINS) {
            atomicAdd(&lbvhStats[lbvhStatWord(mesh, LBVH_STAT_INCOMPLETE)], 1u);
            break;
        }
        value = atomicLoad(&hplocScratch[at]);
    }
    return value;
}

fn hplocLeafCluster(mesh: LbvhMesh, position: u32) -> HplocCluster {
    let box = lbvhPrimitiveBox(mesh, lbvhValues[mesh.triangleStart + position]);
    let cost = lbvhParams.intersectionCost * lbvhHalfArea(box.lower, box.upper);
    return HplocCluster(box.lower, box.upper, position, cost, 1u << HPLOC_INFO_TRIANGLES_SHIFT, position);
}

// A made node, from its record: its maker stored it before the node could be handed on.
// All its words are loaded first, so the loads overlap; only a word still
// unwritten is then waited for (a wait per word would be that many round trips in a row).
fn hplocMadeCluster(mesh: LbvhMesh, cluster: u32) -> HplocCluster {
    let made = cluster - mesh.triangleCount;
    var words: array<u32, 9>;
    for (var word = 0u; word < HPLOC_RECORD_WORDS; word += 1u) {
        words[word] = atomicLoad(&hplocScratch[hplocRecordWord(mesh, made, word)]);
    }
    for (var word = 0u; word < HPLOC_RECORD_WORDS; word += 1u) {
        if (words[word] == LBVH_UNWRITTEN) {
            words[word] = hplocWait(mesh.index, hplocRecordWord(mesh, made, word));
        }
    }
    let lower = vec3f(bitcast<f32>(words[0]), bitcast<f32>(words[1]), bitcast<f32>(words[2]));
    let upper = vec3f(bitcast<f32>(words[3]), bitcast<f32>(words[4]), bitcast<f32>(words[5]));
    return HplocCluster(lower, upper, cluster, bitcast<f32>(words[6]), words[7], words[8]);
}

// Cluster 'index' of a node being merged: the left child's clusters, then the right child's.
fn hplocLoadCluster(mesh: LbvhMesh, node: HplocNode, index: u32) -> HplocCluster {
    let fromLeft = index < node.leftClusters;
    let childFirst = select(node.split + 1u, node.first, fromLeft);
    let childEnd = select(node.end, node.split + 1u, fromLeft);
    let inChild = select(index - node.leftClusters, index, fromLeft);
    // A child of at most the threshold's triangles holds them as they are, in sorted order.
    var cluster = childFirst + inChild;
    if (childEnd - childFirst > HPLOC_THRESHOLD) {
        let level = select(node.rightLevel, node.leftLevel, fromLeft);
        cluster = hplocWaitEntry(mesh.index, hplocListWord(mesh, childFirst + inChild), level) >> HPLOC_LEVEL_BITS;
    }
    if (cluster < mesh.triangleCount) {
        return hplocLeafCluster(mesh, cluster);
    }
    return hplocMadeCluster(mesh, cluster);
}

fn hplocMergedArea(lowerA: vec3f, upperA: vec3f, lowerB: vec3f, upperB: vec3f) -> f32 {
    return lbvhHalfArea(min(lowerA, lowerB), max(upperA, upperB));
}

// The order among pairs at an exactly equal area ('pairs'): nearer first, then a
// pair starting on an even place, then the lower one (hploc-cpu.ts, "Ties":
// without it, equal areas chain the tree). A property of the pair, so both
// clusters agree. With 'tinybvh' the first candidate wins, as in tinybvh.
fn hplocPairRank(a: u32, b: u32) -> u32 {
    let low = min(a, b);
    return (max(a, b) - low) * 64u + (low & 1u) * 32u + low;
}

// Whether 'other', at merged area 'area', is a better neighbour for 'index' than 'nearest' at 'best'.
fn hplocCloser(index: u32, other: u32, area: f32, nearest: u32, best: f32) -> bool {
    return area < best || (hplocParams.tieBreak == HPLOC_TIES_IN_PAIRS && area == best && hplocPairRank(index, other) < hplocPairRank(index, nearest));
}

// Makes a node from clusters a (the first in order) and b: its record (handed
// on, through atomics), children and parents (read in later dispatches only), and
// the SAH collapse decision, B1's rule. Both children are finished subtrees. Its
// number is b's representative, and it keeps a's (see "Numbering" at the top).
fn hplocMakeNode(mesh: LbvhMesh, a: HplocCluster, b: HplocCluster, isRoot: bool) -> HplocCluster {
    let made = b.rep;
    let lower = min(a.lower, b.lower);
    let upper = max(a.upper, b.upper);
    let area = lbvhHalfArea(lower, upper);
    let triangles = (a.info >> HPLOC_INFO_TRIANGLES_SHIFT) + (b.info >> HPLOC_INFO_TRIANGLES_SHIFT);
    let innerCost = lbvhParams.traversalCost * area + a.cost + b.cost;
    var leafCost = LBVH_FLOAT_MAX;
    if (triangles <= lbvhParams.maxLeaf) {
        leafCost = lbvhParams.intersectionCost * f32(triangles) * area;
    }
    // The root stays an inner node: the layout's root always has two children.
    let collapse = !isRoot && leafCost <= innerCost;
    var height = 1u + max(a.info & HPLOC_INFO_HEIGHT_MASK, b.info & HPLOC_INFO_HEIGHT_MASK);
    if (height > HPLOC_INFO_HEIGHT_MASK) {
        atomicAdd(&lbvhStats[lbvhStatWord(mesh.index, HPLOC_STAT_TOO_DEEP)], 1u);
        height = HPLOC_INFO_HEIGHT_MASK;
    }
    let info = (triangles << HPLOC_INFO_TRIANGLES_SHIFT) | select(height, HPLOC_INFO_COLLAPSE_BIT, collapse);
    let cost = min(innerCost, leafCost);
    let id = mesh.triangleCount + made;
    for (var axis = 0u; axis < 3u; axis += 1u) {
        atomicStore(&hplocScratch[hplocRecordWord(mesh, made, axis)], bitcast<u32>(lower[axis]));
        atomicStore(&hplocScratch[hplocRecordWord(mesh, made, 3u + axis)], bitcast<u32>(upper[axis]));
    }
    atomicStore(&hplocScratch[hplocRecordWord(mesh, made, 6u)], bitcast<u32>(cost));
    atomicStore(&hplocScratch[hplocRecordWord(mesh, made, 7u)], info);
    atomicStore(&hplocScratch[hplocRecordWord(mesh, made, 8u)], a.rep);
    hplocLinks[hplocChildWord(mesh, made, 0u)] = a.id;
    hplocLinks[hplocChildWord(mesh, made, 1u)] = b.id;
    hplocLinks[hplocParentWord(mesh, a.id)] = id;
    hplocLinks[hplocParentWord(mesh, b.id)] = id;
    return HplocCluster(lower, upper, id, cost, info, a.rep);
}

// ---- The subgroup's merge: shuffles by cluster number ----

// For each of this lane's slots, the cluster at index 'wanted[slot]', wherever it is.
@diagnostic(off, subgroup_uniformity)
fn hplocGather(clusters: HplocSlots, wanted: HplocSlotWords, laneCount: u32) -> HplocSlots {
    var result: HplocSlots;
    for (var slot = 0u; slot < HPLOC_SLOTS; slot += 1u) {
        let sourceLane = wanted[slot] % laneCount;
        let sourceSlot = wanted[slot] / laneCount;
        for (var offered = 0u; offered < HPLOC_SLOTS; offered += 1u) {
            let lower = subgroupShuffle(clusters[offered].lower, sourceLane);
            let upper = subgroupShuffle(clusters[offered].upper, sourceLane);
            let id = subgroupShuffle(clusters[offered].id, sourceLane);
            let cost = subgroupShuffle(clusters[offered].cost, sourceLane);
            let info = subgroupShuffle(clusters[offered].info, sourceLane);
            let representative = subgroupShuffle(clusters[offered].rep, sourceLane);
            if (offered == sourceSlot) {
                result[slot] = HplocCluster(lower, upper, id, cost, info, representative);
            }
        }
    }
    return result;
}

// The boxes only, for the nearest-neighbour search.
@diagnostic(off, subgroup_uniformity)
fn hplocGatherBoxes(clusters: HplocSlots, wanted: HplocSlotWords, laneCount: u32) -> HplocSlotBoxes {
    var result: HplocSlotBoxes;
    for (var slot = 0u; slot < HPLOC_SLOTS; slot += 1u) {
        let sourceLane = wanted[slot] % laneCount;
        let sourceSlot = wanted[slot] / laneCount;
        for (var offered = 0u; offered < HPLOC_SLOTS; offered += 1u) {
            let lower = subgroupShuffle(clusters[offered].lower, sourceLane);
            let upper = subgroupShuffle(clusters[offered].upper, sourceLane);
            if (offered == sourceSlot) {
                result[slot] = LbvhBox(lower, upper);
            }
        }
    }
    return result;
}

@diagnostic(off, subgroup_uniformity)
fn hplocGatherWords(values: HplocSlotWords, wanted: HplocSlotWords, laneCount: u32) -> HplocSlotWords {
    var result: HplocSlotWords;
    for (var slot = 0u; slot < HPLOC_SLOTS; slot += 1u) {
        let sourceLane = wanted[slot] % laneCount;
        let sourceSlot = wanted[slot] / laneCount;
        for (var offered = 0u; offered < HPLOC_SLOTS; offered += 1u) {
            let value = subgroupShuffle(values[offered], sourceLane);
            if (offered == sourceSlot) {
                result[slot] = value;
            }
        }
    }
    return result;
}

@diagnostic(off, subgroup_uniformity)
fn hplocTotal(flags: HplocSlotWords) -> u32 {
    var total = 0u;
    for (var slot = 0u; slot < HPLOC_SLOTS; slot += 1u) {
        total += subgroupAdd(flags[slot]);
    }
    return total;
}

// The flags as one mask over cluster numbers (at most 32 clusters: bit c is cluster c).
@diagnostic(off, subgroup_uniformity)
fn hplocClusterMask(flags: HplocSlotWords, laneCount: u32) -> u32 {
    var mask = 0u;
    for (var slot = 0u; slot < HPLOC_SLOTS; slot += 1u) {
        // Clusters of slot 'slot' start at slot * laneCount; their lanes are below 32, so they are in the ballot's first word.
        let lanes = subgroupBallot(flags[slot] != 0u).x;
        if (slot * laneCount < 32u) {
            mask |= lanes << (slot * laneCount);
        }
    }
    return mask;
}

// The position of the set bit with 'rank' set bits below it.
fn hplocNthSetBit(mask: u32, rank: u32) -> u32 {
    var remaining = rank;
    var bits = mask;
    var position = 0u;
    for (var width = 16u; width > 0u; width /= 2u) {
        let below = countOneBits(bits & ((1u << width) - 1u));
        if (remaining >= below) {
            remaining -= below;
            bits = bits >> width;
            position += width;
        }
    }
    return position;
}

// The whole subgroup merges one node (tinybvh's BuildHPLOC, the loop over 'n'):
// loads its children's clusters, merges mutual nearest neighbours until it holds
// at most HPLOC_THRESHOLD clusters (the root: one), and stores what is left for
// its parent. Returns the clusters left, or HPLOC_FAILED.
@diagnostic(off, subgroup_uniformity)
fn hplocMerge(mesh: LbvhMesh, node: HplocNode, lane: u32, laneCount: u32) -> u32 {
    let isRoot = node.first == 0u && node.end == mesh.triangleCount;
    var count = node.leftClusters + node.rightClusters;
    var clusters: HplocSlots;
    for (var slot = 0u; slot < HPLOC_SLOTS; slot += 1u) {
        let index = slot * laneCount + lane;
        if (index < count) {
            clusters[slot] = hplocLoadCluster(mesh, node, index);
        }
    }
    let threshold = select(HPLOC_THRESHOLD, 1u, isRoot);
    // Every round merges at least one pair, so HPLOC_MAX_CLUSTERS rounds always suffice.
    for (var mergeRound = 0u; count > threshold && mergeRound < HPLOC_MAX_CLUSTERS; mergeRound += 1u) {
        // 1. Each cluster's nearest neighbour within the radius, by merged area, exact ties
        //    as hplocCloser says. Candidates in tinybvh's order (+1, -1, +2, -2, ...). The
        //    pair (j, j + r) is always measured in that order, so both clusters see the same area.
        var nearest: HplocSlotWords;
        var best: HplocSlotFloats;
        for (var slot = 0u; slot < HPLOC_SLOTS; slot += 1u) {
            let index = slot * laneCount + lane;
            nearest[slot] = select(index - 1u, index + 1u, index + 1u < count);
            best[slot] = HPLOC_FAR;
        }
        for (var radius = 1u; radius <= HPLOC_RADIUS && radius < count; radius += 1u) {
            var upIndex: HplocSlotWords;
            var downIndex: HplocSlotWords;
            for (var slot = 0u; slot < HPLOC_SLOTS; slot += 1u) {
                let index = slot * laneCount + lane;
                upIndex[slot] = index + radius;
                downIndex[slot] = index - radius;   // wraps below 0, where it is not used
            }
            // The pair (index, index + radius) is measured once, by the lower cluster, which
            // passes the area up: the upper one takes it as its pair (index - radius, index).
            let above = hplocGatherBoxes(clusters, upIndex, laneCount);
            var upArea: HplocSlotWords;
            for (var slot = 0u; slot < HPLOC_SLOTS; slot += 1u) {
                let index = slot * laneCount + lane;
                let own = clusters[slot];
                let area = hplocMergedArea(own.lower, own.upper, above[slot].lower, above[slot].upper);
                upArea[slot] = bitcast<u32>(area);
                if (index < count && index + radius < count && hplocCloser(index, index + radius, area, nearest[slot], best[slot])) {
                    best[slot] = area;
                    nearest[slot] = index + radius;
                }
            }
            let downArea = hplocGatherWords(upArea, downIndex, laneCount);
            for (var slot = 0u; slot < HPLOC_SLOTS; slot += 1u) {
                let index = slot * laneCount + lane;
                let area = bitcast<f32>(downArea[slot]);
                if (index < count && index >= radius && hplocCloser(index, index - radius, area, nearest[slot], best[slot])) {
                    best[slot] = area;
                    nearest[slot] = index - radius;
                }
            }
        }

        // 2. Mutual nearest neighbours merge; the new node takes the first one's place.
        let nearestOfNearest = hplocGatherWords(nearest, nearest, laneCount);
        let partner = hplocGather(clusters, nearest, laneCount);
        var keep: HplocSlotWords;
        var makes: HplocSlotWords;
        for (var slot = 0u; slot < HPLOC_SLOTS; slot += 1u) {
            let index = slot * laneCount + lane;
            let mutual = index < count && nearestOfNearest[slot] == index;
            keep[slot] = select(0u, 1u, index < count && !(mutual && index > nearest[slot]));
            makes[slot] = select(0u, 1u, mutual && index < nearest[slot]);
        }
        let kept = hplocTotal(keep);
        let made = hplocTotal(makes);
        if (made == 0u) {
            if (lane == 0u) {
                atomicAdd(&lbvhStats[lbvhStatWord(mesh.index, HPLOC_STAT_FAILED_MERGES)], 1u);
            }
            return HPLOC_FAILED;
        }
        for (var slot = 0u; slot < HPLOC_SLOTS; slot += 1u) {
            if (makes[slot] == 1u) {
                // The last pair of the root's merge makes the root.
                clusters[slot] = hplocMakeNode(mesh, clusters[slot], partner[slot], isRoot && kept == 1u);
            }
        }

        // 3. Close the gaps: kept cluster number k moves to place k, in order.
        let keptMask = hplocClusterMask(keep, laneCount);
        var sources: HplocSlotWords;
        for (var slot = 0u; slot < HPLOC_SLOTS; slot += 1u) {
            let index = slot * laneCount + lane;
            sources[slot] = hplocNthSetBit(keptMask, min(index, kept - 1u));
        }
        clusters = hplocGather(clusters, sources, laneCount);
        count = kept;
    }
    if (count > threshold) {
        if (lane == 0u) {
            atomicAdd(&lbvhStats[lbvhStatWord(mesh.index, HPLOC_STAT_FAILED_MERGES)], 1u);
        }
        return HPLOC_FAILED;
    }

    // 4. What is left, at the start of the node's range, tagged with its level.
    //    Positions past the left child's own clusters may last have been written
    //    by a deeper node that this one never read. WGSL's relaxed atomics don't
    //    order those two writes, so in theory the deeper one could end up last;
    //    the parent would then wait for this level in vain, run out, and the
    //    tree would be refused (never built wrong). No run has seen it.
    for (var slot = 0u; slot < HPLOC_SLOTS; slot += 1u) {
        let index = slot * laneCount + lane;
        if (index < count) {
            atomicStore(&hplocScratch[hplocListWord(mesh, node.first + index)], (clusters[slot].id << HPLOC_LEVEL_BITS) | node.level);
        }
    }
    if (isRoot && lane == 0u) {
        // Cluster 0 is lane 0's slot 0.
        atomicStore(&lbvhStats[lbvhStatWord(mesh.index, HPLOC_STAT_ROOT)], clusters[0].id);
        atomicAdd(&lbvhStats[lbvhStatWord(mesh.index, LBVH_STAT_ROOTS_FINISHED)], 1u);
    }
    return count;
}

// The lowest lane set in a subgroupBallot mask, or HPLOC_NO_LANE.
fn hplocLowestLane(lanes: vec4u) -> u32 {
    for (var word = 0u; word < 4u; word += 1u) {
        if (lanes[word] != 0u) {
            return word * 32u + firstTrailingBit(lanes[word]);
        }
    }
    return HPLOC_NO_LANE;
}

fn hplocWithoutLane(lanes: vec4u, lane: u32) -> vec4u {
    var result = lanes;
    result[lane / 32u] &= ~(1u << (lane % 32u));
    return result;
}

@diagnostic(off, subgroup_uniformity)
fn hplocShuffleNode(node: HplocNode, sourceLane: u32) -> HplocNode {
    return HplocNode(
        subgroupShuffle(node.first, sourceLane),
        subgroupShuffle(node.split, sourceLane),
        subgroupShuffle(node.end, sourceLane),
        subgroupShuffle(node.leftClusters, sourceLane),
        subgroupShuffle(node.rightClusters, sourceLane),
        subgroupShuffle(node.leftLevel, sourceLane),
        subgroupShuffle(node.rightLevel, sourceLane),
        subgroupShuffle(node.level, sourceLane),
    );
}

// One thread per sorted position. Every step, each climbing thread goes up one
// level; then the subgroup merges, one after another, every node that needs it.
@compute @workgroup_size(${U})
@diagnostic(off, subgroup_uniformity)
fn hplocClimb(
    @builtin(workgroup_id) workgroup: vec3u,
    @builtin(num_workgroups) groups: vec3u,
    @builtin(local_invocation_index) localIndex: u32,
    @builtin(subgroup_invocation_id) lane: u32,
    @builtin(subgroup_size) laneCount: u32,
) {
    if (!lbvhHasTile(workgroup, groups)) {
        return;   // the whole workgroup: the index is uniform
    }
    let tile = lbvhTile(workgroup, groups);
    let mesh = tile.mesh;
    let count = mesh.triangleCount;
    if (laneCount * HPLOC_SLOTS < HPLOC_MAX_CLUSTERS) {
        // The device reported a smaller subgroup than this one has; the tree is refused.
        if (subgroupElect()) {
            atomicAdd(&lbvhStats[lbvhStatWord(mesh.index, HPLOC_STAT_NARROW_SUBGROUPS)], 1u);
        }
        return;
    }
    let position = tile.first + localIndex;
    var climbing = position < count && count > 1u;
    // The node this thread carries: its range, how many clusters it holds, and its level.
    var first = position;
    var end = position + 1u;
    var clusters = 1u;
    var level = 0u;

    // The first level, as in the LBVH (lbvhClimb): when the lane above holds this
    // leaf's sibling leaf, this lane takes their node at once, with no handing over.
    // Positions and sides are compared, never lane numbers. Not the root of a
    // two-triangle mesh, which is merged.
    var firstParent = LbvhParent(LBVH_NO_PARENT, 0u);
    if (climbing) {
        firstParent = hplocFindParent(mesh, first, end);
    }
    let climbingAbove = subgroupShuffleDown(select(0u, 1u, climbing), 1u) == 1u;
    let positionAbove = subgroupShuffleDown(position, 1u);
    let parentAbove = subgroupShuffleDown(firstParent.split, 1u);
    let sideAbove = subgroupShuffleDown(firstParent.side, 1u);
    let climbingBelow = subgroupShuffleUp(select(0u, 1u, climbing), 1u) == 1u;
    let positionBelow = subgroupShuffleUp(position, 1u);
    let parentBelow = subgroupShuffleUp(firstParent.split, 1u);
    let sideBelow = subgroupShuffleUp(firstParent.side, 1u);
    let pairIsRoot = count == 2u;
    let pairedAbove = climbing && !pairIsRoot && firstParent.side == 0u && lane + 1u < laneCount && climbingAbove &&
        positionAbove == position + 1u && parentAbove == firstParent.split && sideAbove == 1u;
    let pairedBelow = climbing && !pairIsRoot && firstParent.side == 1u && lane > 0u && climbingBelow &&
        positionBelow + 1u == position && parentBelow == firstParent.split && sideBelow == 0u;
    if (pairedBelow) {
        climbing = false;   // the lane below carries the pair
    }
    if (pairedAbove) {
        end = position + 2u;
        clusters = 2u;
        level = 1u;
    }

    // Lanes without a triangle, and lanes that stopped, stay in the loop to help merge.
    for (var step = 0u; step <= HPLOC_MAX_LEVEL; step += 1u) {
        var node = HplocNode(0u, 0u, 0u, 0u, 0u, 0u, 0u, 0u);
        var merges = false;
        if (climbing) {
            let parent = hplocFindParent(mesh, first, end);
            // This side's count and level first; then leave this side's far end for the sibling's thread.
            atomicStore(&hplocScratch[hplocSideWord(mesh, parent.split, parent.side)], (clusters << HPLOC_SIDE_COUNT_SHIFT) | level);
            let other = atomicExchange(&hplocScratch[hplocExchangeWord(mesh, parent.split)], select(first, end, parent.side == 1u));
            if (other == LBVH_UNWRITTEN) {
                climbing = false;   // the first to arrive: the sibling's thread carries on
            } else {
                let sibling = hplocWait(mesh.index, hplocSideWord(mesh, parent.split, 1u - parent.side));
                let siblingClusters = sibling >> HPLOC_SIDE_COUNT_SHIFT;
                let siblingLevel = sibling & HPLOC_SIDE_LEVEL_MASK;
                if (parent.side == 1u) {
                    first = other;
                    node.leftClusters = siblingClusters;
                    node.leftLevel = siblingLevel;
                    node.rightClusters = clusters;
                    node.rightLevel = level;
                } else {
                    end = other;
                    node.leftClusters = clusters;
                    node.leftLevel = level;
                    node.rightClusters = siblingClusters;
                    node.rightLevel = siblingLevel;
                }
                node.first = first;
                node.split = parent.split;
                node.end = end;
                level = 1u + max(node.leftLevel, node.rightLevel);
                node.level = level;
                if (level > HPLOC_MAX_LEVEL) {
                    atomicAdd(&lbvhStats[lbvhStatWord(mesh.index, HPLOC_STAT_TOO_DEEP)], 1u);
                    climbing = false;
                } else if (end - first > HPLOC_THRESHOLD || (first == 0u && end == count)) {
                    merges = true;
                } else {
                    clusters = end - first;   // a small node holds its triangles as they are
                }
            }
        }
        var waiting = subgroupBallot(merges);
        loop {
            let eventLane = hplocLowestLane(waiting);
            if (eventLane == HPLOC_NO_LANE) {
                break;
            }
            waiting = hplocWithoutLane(waiting, eventLane);
            let merged = hplocShuffleNode(node, eventLane);
            let left = hplocMerge(mesh, merged, lane, laneCount);
            if (lane == eventLane) {
                clusters = left;
                // The root is done; a failed merge stops the climb (the tree is refused).
                if (left == HPLOC_FAILED || (merged.first == 0u && merged.end == count)) {
                    climbing = false;
                }
            }
        }
        if (!subgroupAny(climbing)) {
            break;
        }
    }
}

// ---- 6. Which made nodes stay -----------------------------------------------------------

// The root's cluster number; 0 (the stats' start value) until the root is merged.
fn hplocRootOf(mesh: LbvhMesh) -> u32 {
    return lbvhStatsView[lbvhStatWord(mesh.index, HPLOC_STAT_ROOT)];
}

// A cluster's info word in the dispatches after the climb (LBVH_UNWRITTEN for the number no node got).
fn hplocInfo(mesh: LbvhMesh, cluster: u32) -> u32 {
    if (cluster < mesh.triangleCount) {
        return 1u << HPLOC_INFO_TRIANGLES_SHIFT;
    }
    return hplocScratchView[hplocRecordWord(mesh, cluster - mesh.triangleCount, 7u)];
}

fn hplocTriangles(info: u32) -> u32 {
    return info >> HPLOC_INFO_TRIANGLES_SHIFT;
}

fn hplocCollapsed(info: u32) -> bool {
    return (info & HPLOC_INFO_COLLAPSE_BIT) != 0u;
}

// A child the layout makes a leaf: one triangle, or a collapsed subtree.
fn hplocIsLeaf(mesh: LbvhMesh, cluster: u32) -> bool {
    return cluster < mesh.triangleCount || hplocCollapsed(hplocInfo(mesh, cluster));
}

// A made node stays unless it or an ancestor became a leaf. Only ancestors with
// at most maxLeaf triangles can have, and counts grow on the way up.
fn hplocKept(mesh: LbvhMesh, cluster: u32, root: u32) -> bool {
    if (hplocCollapsed(hplocInfo(mesh, cluster))) {
        return false;
    }
    var current = cluster;
    for (var guard = 0u; guard <= lbvhParams.maxLeaf && current != root; guard += 1u) {
        let above = hplocLinks[hplocParentWord(mesh, current)];
        let info = hplocInfo(mesh, above);
        if (hplocTriangles(info) > lbvhParams.maxLeaf) {
            return true;
        }
        if (hplocCollapsed(info)) {
            return false;
        }
        current = above;
    }
    return true;
}

@compute @workgroup_size(${U})
fn hplocMark(
    @builtin(workgroup_id) workgroup: vec3u,
    @builtin(num_workgroups) groups: vec3u,
    @builtin(local_invocation_index) localIndex: u32,
) {
    if (!lbvhHasTile(workgroup, groups)) {
        return;
    }
    let tile = lbvhTile(workgroup, groups);
    let mesh = tile.mesh;
    let made = tile.first + localIndex;
    if (made >= mesh.triangleCount) {
        return;
    }
    // A one-triangle mesh made no node but still needs one, its root, which holds the triangle.
    var kept = mesh.triangleCount == 1u;
    var leafTriangles = 1u;
    if (!kept) {
        let cluster = mesh.triangleCount + made;
        // The one number no node got has no record.
        kept = hplocInfo(mesh, cluster) != LBVH_UNWRITTEN && hplocKept(mesh, cluster, hplocRootOf(mesh));
        leafTriangles = 0u;
        if (kept) {
            for (var side = 0u; side < 2u; side += 1u) {
                let child = hplocLinks[hplocChildWord(mesh, made, side)];
                if (hplocIsLeaf(mesh, child)) {
                    leafTriangles += hplocTriangles(hplocInfo(mesh, child));
                }
            }
        }
    }
    hplocLinks[hplocRankWord(mesh, made)] = select(0u, 1u, kept);
    hplocLinks[hplocLeafRunWord(mesh, made)] = leafTriangles;
    if (mesh.index + 1u == lbvhParams.meshCount && made + 1u == mesh.triangleCount) {
        // The scans' end markers.
        hplocLinks[hplocParams.triangleTotal] = 0u;
        hplocLinks[hplocParams.leafRunsOffset + hplocParams.triangleTotal] = 0u;
    }
}

// ---- 7. The tracer's layout -----------------------------------------------------------

// ---- Quantized nodes written by the emit (quantizeOnEmit; compressed-nodes.md) ----
// The same frame and words as the quantize pass (gpu-quantize.ts, bvhqQuantize) makes
// from the f32 nodes this emit would write: the frame from the union of the root's
// non-empty children's non-empty axes, each child rounded outward with the margin.
// Mesh m's frame goes to slot (its first kept node's scanned rank + m), its node i to
// the slot i + 1 after that: one frame slot per mesh of the batch, before its nodes.
${dt}

const HPLOC_QUANTIZED_NODE_WORDS: u32 = 8u;

// A mesh's frame, from its root's two children (a one-triangle mesh: the triangle, its right child empty).
fn hplocMeshFrame(mesh: LbvhMesh, root: u32) -> array<BvhqAxis, 3> {
    var lo = vec3f(3.0e38);
    var hi = vec3f(-3.0e38);
    for (var side = 0u; side < 2u; side += 1u) {
        var box: LbvhBox;
        if (mesh.triangleCount == 1u) {
            if (side == 1u) {
                continue;
            }
            box = lbvhPrimitiveBox(mesh, 0u);
        } else {
            box = hplocBoxOf(mesh, hplocLinks[hplocChildWord(mesh, root - mesh.triangleCount, side)]);
        }
        for (var axis = 0u; axis < 3u; axis += 1u) {
            if (!bvhqEmptyAxis(box.lower[axis], box.upper[axis])) {
                lo[axis] = min(lo[axis], box.lower[axis]);
                hi[axis] = max(hi[axis], box.upper[axis]);
            }
        }
    }
    return array<BvhqAxis, 3>(bvhqAxisFrame(lo.x, hi.x), bvhqAxisFrame(lo.y, hi.y), bvhqAxisFrame(lo.z, hi.z));
}

fn hplocWriteFrame(slot: u32, axes: array<BvhqAxis, 3>) {
    var frame = axes;
    let at = slot * HPLOC_QUANTIZED_NODE_WORDS;
    for (var axis = 0u; axis < 3u; axis += 1u) {
        let step = ldexp(1.0, frame[axis].exponent);
        lbvhOutNodes[at + axis] = bitcast<u32>(frame[axis].base * step);
        lbvhOutNodes[at + 4u + axis] = bitcast<u32>(step);
    }
    lbvhOutNodes[at + 3u] = 0u;
    lbvhOutNodes[at + 7u] = 0u;
}

// One child of a quantized node: three axis words and the reference (index | count << 28).
fn hplocWriteQuantizedChild(slot: u32, side: u32, lower: vec3f, upper: vec3f, index: u32, count: u32, axes: array<BvhqAxis, 3>) {
    var frame = axes;
    let at = slot * HPLOC_QUANTIZED_NODE_WORDS + side * 4u;
    if (index == BVHQ_EMPTY_CHILD) {
        lbvhOutNodes[at] = BVHQ_EMPTY_AXIS;
        lbvhOutNodes[at + 1u] = BVHQ_EMPTY_AXIS;
        lbvhOutNodes[at + 2u] = BVHQ_EMPTY_AXIS;
        lbvhOutNodes[at + 3u] = BVHQ_EMPTY_CHILD;
        return;
    }
    for (var axis = 0u; axis < 3u; axis += 1u) {
        lbvhOutNodes[at + axis] = bvhqAxisWord(lower[axis], upper[axis], frame[axis]);
    }
    lbvhOutNodes[at + 3u] = index | (count << 28u);
}

fn hplocBoxOf(mesh: LbvhMesh, cluster: u32) -> LbvhBox {
    if (cluster < mesh.triangleCount) {
        return lbvhPrimitiveBox(mesh, lbvhValues[mesh.triangleStart + cluster]);
    }
    let made = cluster - mesh.triangleCount;
    var lower: vec3f;
    var upper: vec3f;
    for (var axis = 0u; axis < 3u; axis += 1u) {
        lower[axis] = bitcast<f32>(hplocScratchView[hplocRecordWord(mesh, made, axis)]);
        upper[axis] = bitcast<f32>(hplocScratchView[hplocRecordWord(mesh, made, 3u + axis)]);
    }
    return LbvhBox(lower, upper);
}

// A leaf of the layout (one triangle, or a collapsed subtree of at most maxLeaf):
// its triangles go to the tree positions from 'start', depth first.
fn hplocPlaceLeaves(mesh: LbvhMesh, cluster: u32, start: u32) {
    // A subtree of at most maxLeaf (8) triangles needs at most 8 entries.
    var stack: array<u32, 8>;
    stack[0] = cluster;
    var depth = 1u;
    var placed = start;
    while (depth > 0u) {
        depth -= 1u;
        let current = stack[depth];
        if (current < mesh.triangleCount) {
            hplocLinks[hplocTreeOrderWord(mesh, placed)] = current;
            placed += 1u;
        } else if (depth + 2u <= 8u) {
            let made = current - mesh.triangleCount;
            stack[depth] = hplocLinks[hplocChildWord(mesh, made, 1u)];
            stack[depth + 1u] = hplocLinks[hplocChildWord(mesh, made, 0u)];
            depth += 2u;
        }
    }
}

// The output number of a kept made node: its scanned rank within the mesh's run, the root swapped to 0.
fn hplocOutputIndex(mesh: LbvhMesh, cluster: u32, nodeOffset: u32, rootRank: u32) -> u32 {
    return lbvhOutputIndex(hplocLinks[hplocRankWord(mesh, cluster - mesh.triangleCount)] - nodeOffset, rootRank);
}

@compute @workgroup_size(${U})
fn hplocEmit(
    @builtin(workgroup_id) workgroup: vec3u,
    @builtin(num_workgroups) groups: vec3u,
    @builtin(local_invocation_index) localIndex: u32,
) {
    if (!lbvhHasTile(workgroup, groups)) {
        return;
    }
    let tile = lbvhTile(workgroup, groups);
    let mesh = tile.mesh;
    let made = tile.first + localIndex;
    if (made >= mesh.triangleCount) {
        return;
    }
    // The mesh's run of node numbers starts at the scanned value of its first made node.
    let nodeOffset = hplocLinks[hplocRankWord(mesh, 0u)];
    let quantized = hplocParams.quantizedNodes == 1u;
    // Quantized: the mesh's frame slot, then its nodes, after every earlier mesh's frame slot.
    let frameSlot = nodeOffset + mesh.index;
    if (mesh.triangleCount == 1u) {
        // One triangle: the root holds it on the left and nothing on the right.
        let box = lbvhPrimitiveBox(mesh, 0u);
        if (quantized) {
            let frame = hplocMeshFrame(mesh, 0u);
            hplocWriteFrame(frameSlot, frame);
            hplocWriteQuantizedChild(frameSlot + 1u, 0u, box.lower, box.upper, 0u, 1u, frame);
            hplocWriteQuantizedChild(frameSlot + 1u, 1u, vec3f(0.0), vec3f(0.0), LBVH_EMPTY_CHILD, 0u, frame);
        } else {
            let out = nodeOffset * LBVH_NODE_WORDS;
            lbvhWriteChild(out, 0u, box.lower, box.upper, 0u, 1u);
            lbvhWriteChild(out, 1u, vec3f(0.0), vec3f(0.0), LBVH_EMPTY_CHILD, 0u);
        }
        if (hplocParams.writeParents != 0u) {
            lbvhOutParents[nodeOffset] = LBVH_NO_PARENT;
        }
        hplocLinks[hplocTreeOrderWord(mesh, 0u)] = 0u;
        return;
    }
    // Kept nodes are the ones the node scan counted (hplocMark).
    if (hplocLinks[hplocRankWord(mesh, made + 1u)] == hplocLinks[hplocRankWord(mesh, made)]) {
        return;
    }
    let cluster = mesh.triangleCount + made;
    let root = hplocRootOf(mesh);
    let rootRank = hplocLinks[hplocRankWord(mesh, root - mesh.triangleCount)] - nodeOffset;
    let out = hplocOutputIndex(mesh, cluster, nodeOffset, rootRank);
    var frame: array<BvhqAxis, 3>;
    if (quantized) {
        frame = hplocMeshFrame(mesh, root);
        if (out == 0u) {
            hplocWriteFrame(frameSlot, frame);
        }
    }
    // This node's leaves' run of triangle positions, within the mesh's.
    var placed = hplocLinks[hplocLeafRunWord(mesh, made)] - hplocLinks[hplocLeafRunWord(mesh, 0u)];
    for (var side = 0u; side < 2u; side += 1u) {
        let child = hplocLinks[hplocChildWord(mesh, made, side)];
        let box = hplocBoxOf(mesh, child);
        var index: u32;
        var count = 0u;
        if (hplocIsLeaf(mesh, child)) {
            index = placed;
            count = hplocTriangles(hplocInfo(mesh, child));
            hplocPlaceLeaves(mesh, child, index);
            placed += count;
        } else {
            index = hplocOutputIndex(mesh, child, nodeOffset, rootRank);
        }
        if (quantized) {
            hplocWriteQuantizedChild(frameSlot + 1u + out, side, box.lower, box.upper, index, count, frame);
        } else {
            lbvhWriteChild((nodeOffset + out) * LBVH_NODE_WORDS, side, box.lower, box.upper, index, count);
        }
    }
    var parent = LBVH_NO_PARENT;
    if (cluster != root) {
        parent = hplocOutputIndex(mesh, hplocLinks[hplocParentWord(mesh, cluster)], nodeOffset, rootRank);
    }
    if (hplocParams.writeParents != 0u) {
        if (hplocParams.writeParents != 0u) {
        lbvhOutParents[nodeOffset + out] = parent;
    }
    }
}

// The triangle record at each tree position (whose triangle hplocEmit, which runs first, chose):
// neighbouring threads write neighbouring records.
@compute @workgroup_size(${U})
fn hplocTrianglesKernel(
    @builtin(workgroup_id) workgroup: vec3u,
    @builtin(num_workgroups) groups: vec3u,
    @builtin(local_invocation_index) localIndex: u32,
) {
    if (!lbvhHasTile(workgroup, groups)) {
        return;
    }
    let tile = lbvhTile(workgroup, groups);
    let mesh = tile.mesh;
    let treePosition = tile.first + localIndex;
    if (treePosition >= mesh.triangleCount) {
        return;
    }
    let sorted = hplocLinks[hplocTreeOrderWord(mesh, treePosition)];
    lbvhWriteTriangle(mesh, lbvhValues[mesh.triangleStart + sorted], treePosition);
}

// One thread per mesh: where its nodes landed, how many, its depth and box, and the checks.
@compute @workgroup_size(${U})
fn hplocFinish(@builtin(global_invocation_id) id: vec3u) {
    if (id.x >= lbvhParams.meshCount) {
        return;
    }
    let mesh = lbvhMesh(id.x);
    let nodeOffset = hplocLinks[hplocRankWord(mesh, 0u)];
    // The scanned value after the mesh's last position: the next mesh's offset, or the end marker's.
    let nodeCount = hplocLinks[hplocRankWord(mesh, mesh.triangleCount)] - nodeOffset;
    atomicStore(&lbvhStats[lbvhStatWord(mesh.index, LBVH_STAT_NODE_OFFSET)], nodeOffset);
    atomicStore(&lbvhStats[lbvhStatWord(mesh.index, LBVH_STAT_NODE_COUNT)], nodeCount);
    var lower: vec3f;
    var upper: vec3f;
    if (mesh.triangleCount == 1u) {
        let box = lbvhPrimitiveBox(mesh, 0u);
        lower = box.lower;
        upper = box.upper;
        atomicStore(&lbvhStats[lbvhStatWord(mesh.index, LBVH_STAT_LEAF_COUNT)], 1u);
        atomicStore(&lbvhStats[lbvhStatWord(mesh.index, LBVH_STAT_MAX_DEPTH)], 1u);
        atomicStore(&lbvhStats[lbvhStatWord(mesh.index, LBVH_STAT_ROOTS_FINISHED)], 1u);
    } else {
        let root = atomicLoad(&lbvhStats[lbvhStatWord(mesh.index, HPLOC_STAT_ROOT)]);
        if (root < mesh.triangleCount) {
            return;   // no root: rootsFinished stays 0 and the tree is refused
        }
        let box = hplocBoxOf(mesh, root);
        lower = box.lower;
        upper = box.upper;
        atomicStore(&lbvhStats[lbvhStatWord(mesh.index, LBVH_STAT_LEAF_COUNT)], nodeCount + 1u);
        atomicStore(&lbvhStats[lbvhStatWord(mesh.index, LBVH_STAT_MAX_DEPTH)], hplocInfo(mesh, root) & HPLOC_INFO_HEIGHT_MASK);
    }
    for (var axis = 0u; axis < 3u; axis += 1u) {
        atomicStore(&lbvhStats[lbvhStatWord(mesh.index, LBVH_STAT_BOUNDS + axis)], bitcast<u32>(lower[axis]));
        atomicStore(&lbvhStats[lbvhStatWord(mesh.index, LBVH_STAT_BOUNDS + 3u + axis)], bitcast<u32>(upper[axis]));
    }
}
`}var ef=4,tf=64,nf={"cubic-30":[30],"tinybvh-63":[32,31]};function rf(e,t,n={}){let r=n.mortonCodes??`cubic-30`;return cu(e,t,tf,cd,su(n,e=>cf(e,r,n.triangleLeaves,n.parents??!0,n.quantizeOnEmit).total))}function af(e){let{triangles:t,inner:n}=e,r=n*3,i=r+t*9,a=t+1,o=Math.ceil(a/64)*64,s=o+a,c=s+t*2;return{recordsOffset:r,listsOffset:i,scanWords:a,leafRunsOffset:o,childrenOffset:s,parentsOffset:c,treeOrderOffset:c+t*2,scratchQuads:Math.ceil((i+t)/4)}}function of(e){let t=nf[e].map(e=>ml(e)+1),n=1+t.reduce((e,t)=>e+t,0),r=n+1;return{sortRecords:t,rankScanRecord:n,leafRunScanRecord:r,hplocParamsRecord:r+1}}function sf(e,t=`cubic-30`,n=`records`,r=!0,i=!1){let{meshes:a,triangles:o,inner:s}=e,c=af(e),u=e.sortTiles*32;return{positions:e.positionBytes,indices:Math.max(4,e.indexBytes),flags:Math.max(1,e.flagWords)*4,stats:a*128+16,outNodes:i?(s+a)*32:s*64,outTriangles:e.outTriangles*l(n),outParents:r?s*4:4,tables:(e.meshes*16+e.tiles*2+Math.max(1,e.sortTiles)*4)*4,primitiveBoxes:o*32,keysA:o*4,valuesA:o*4,keysB:o*4,valuesB:o*4,sortOffsets:u*4,tileSums:Math.max(ol(u),ol(o+1))*4,codes:t===`tinybvh-63`?o*8:16,deltas:o*8,scratch:c.scratchQuads*16,links:(c.treeOrderOffset+o)*4,params:(of(t).hplocParamsRecord+1)*256}}function cf(e,t=`cubic-30`,n=`records`,r=!0,i=!1){return rd(sf(e,t,n,r,i))}var lf={positions:q.STORAGE|q.COPY_DST,indices:q.STORAGE|q.COPY_DST,flags:q.STORAGE|q.COPY_DST,stats:q.STORAGE|q.COPY_SRC,tables:q.STORAGE|q.COPY_DST,primitiveBoxes:q.STORAGE|q.COPY_DST,keysA:q.STORAGE|q.COPY_DST,valuesA:q.STORAGE|q.COPY_DST,keysB:q.STORAGE|q.COPY_DST,valuesB:q.STORAGE|q.COPY_DST,sortOffsets:q.STORAGE|q.COPY_DST,tileSums:q.STORAGE|q.COPY_DST,codes:q.STORAGE|q.COPY_DST,deltas:q.STORAGE|q.COPY_DST,scratch:q.STORAGE|q.COPY_DST,links:q.STORAGE|q.COPY_DST,params:q.UNIFORM|q.COPY_DST},uf=Object.keys(lf);function df(e,t=`cubic-30`){let n=Object.fromEntries(uf.map(e=>[e,0]));for(let r of e){let{buffers:e}=cf(ed(r),t);for(let t of uf)n[t]=Math.max(n[t],e[t])}return n}var ff=class{mortonCodes;sizes;buffers;destroyed=!1;constructor(e,t,n,r){this.mortonCodes=n,this.sizes=t,this.buffers=Object.fromEntries(uf.map(n=>[n,e.createBuffer({label:`${r} pool ${n}`,size:t[n],usage:lf[n]})]))}get bytes(){return this.destroyed?0:uf.reduce((e,t)=>e+this.sizes[t],0)}get isDestroyed(){return this.destroyed}take(e,t){if(this.destroyed)throw Error(`@pmndrs/bvh: the scratch pool was destroyed`);if(t>this.sizes[e])throw RangeError(`the scratch pool's ${e} holds ${this.sizes[e]} bytes, and this batch needs ${t}; size the pool from every batch`);return this.buffers[e]}destroy(){if(!this.destroyed){this.destroyed=!0;for(let e of uf)this.buffers[e].destroy()}}},pf=[`lbvhStart`,`lbvhBoxes`,`lbvhMorton`,`hplocMortonTinybvh`,`hplocGatherHigh`,`hplocDeltasKernel`,`hplocClear`,`hplocClimb`,`hplocMark`,`hplocEmit`,`hplocTrianglesKernel`,`hplocFinish`],mf={positions:0,indices:1,flags:2,primitiveBoxes:3,keys:4,values:5,rank:9,outNodes:10,outTriangles:11,outParents:12,stats:13,params:14,tables:15,statsView:17,deltas:22,codes:23,scratch:24,scratchView:25,scratchFill:26,links:27,hplocParams:28,valuesIn:29},hf={lbvhStart:[`rank`,`stats`,`params`],lbvhBoxes:[`positions`,`indices`,`primitiveBoxes`,`stats`,`params`,`tables`],lbvhMorton:[`primitiveBoxes`,`keys`,`values`,`params`,`tables`,`statsView`],hplocMortonTinybvh:[`primitiveBoxes`,`keys`,`values`,`codes`,`params`,`tables`,`statsView`],hplocGatherHigh:[`keys`,`values`,`codes`,`valuesIn`,`params`,`tables`],hplocDeltasKernel:[`keys`,`values`,`codes`,`deltas`,`params`,`tables`,`hplocParams`],hplocClear:[`scratchFill`,`hplocParams`],hplocClimb:[`primitiveBoxes`,`values`,`deltas`,`scratch`,`links`,`stats`,`params`,`tables`,`hplocParams`],hplocMark:[`scratchView`,`links`,`statsView`,`params`,`tables`,`hplocParams`],hplocEmit:[`primitiveBoxes`,`values`,`scratchView`,`links`,`outNodes`,`outParents`,`statsView`,`params`,`tables`,`hplocParams`],hplocTrianglesKernel:[`positions`,`indices`,`flags`,`values`,`links`,`outTriangles`,`params`,`tables`,`hplocParams`],hplocFinish:[`primitiveBoxes`,`values`,`scratchView`,`links`,`stats`,`params`,`tables`,`hplocParams`]},gf=new Set([`hplocDeltasKernel`,`hplocClimb`,`hplocEmit`,`hplocTrianglesKernel`,`hplocFinish`]);function _f(e){let t=e.adapterInfo?.subgroupMinSize;return typeof t==`number`&&t>=ef?t:ef}function ep(e){let t=e.mortonCodes??`cubic-30`,n=e.tieBreak??`pairs`;if(!(t in pd))throw RangeError(`unknown Morton codes: ${String(t)}`);if(!(n in md))throw RangeError(`unknown tie break: ${String(n)}`);let r=nu(e),i=e.quantizeOnEmit??!1;if(typeof i!=`boolean`)throw RangeError(`quantizeOnEmit must be a boolean, got ${String(i)}`);if(i&&r.nodeFormat!==`quantized`)throw RangeError(`quantizeOnEmit writes quantized nodes: it needs nodeFormat: 'quantized'`);return{...r,mortonCodes:t,tieBreak:n,quantizeOnEmit:i}}var tp=class e{static isSupported(e){return e.features.has(`subgroups`)}slots;device;label;pipelines=null;sortPipelines=null;constructor(t,n={}){if(!e.isSupported(t))throw Error(`@pmndrs/bvh: the GPU H-PLOC builder needs a device with the "subgroups" feature`);this.device=t,this.label=n.label??`gpu hploc`,this.slots=hd(_f(t))}async prepare(){if(this.pipelines)return;let e=this.device,t=e.createShaderModule({label:this.label,code:_d(this.slots)}),n=cl(e,this.label),[r,...i]=await Promise.all([eu(e,n,this.label),...pf.map(n=>e.createComputePipelineAsync({label:`${this.label} ${n}`,layout:`auto`,compute:{module:t,entryPoint:n}}))]);this.sortPipelines=r,this.pipelines=Object.fromEntries(pf.map((e,t)=>[e,i[t]]))}get ready(){return this.pipelines!==null}async buildMany(e,t={},n){let r=this.createBatch(e,t);try{let e=this.device.createCommandEncoder({label:this.label});return r.encode(e,n),this.device.queue.submit([e.finish()]),await r.finish()}finally{r.destroy()}}async build(e,t={}){let n=await this.buildMany([e],t),r=n.meshes[0].problem;if(r)throw n.destroy(),Error(`@pmndrs/bvh: GPU H-PLOC build refused: ${r}`);return n}createBatch(e,t={},n){if(!this.pipelines||!this.sortPipelines)throw Error(`@pmndrs/bvh: call prepare() before building`);if(e.length===0)throw RangeError(`a batch needs at least one mesh`);let r=ep(t);ru(r.triangleLeading,e.length),e.forEach(iu);let i=rf(this.device,e);if(i.batches.length!==1||i.tooBig.length>0)throw RangeError(`these meshes don't fit one batch on this device (buffers of at most ${au(this.device)} bytes, meshes of at most ${cd} triangles); split them with planGpuHplocBatches`);if(n&&n.mortonCodes!==r.mortonCodes)throw RangeError(`the scratch pool was made for '${n.mortonCodes}' codes, not '${r.mortonCodes}'`);return new np(this.device,this.label,this.pipelines,this.sortPipelines,e,r,n??null,t.parents??!0)}createScratchPool(e,t={}){let n=t.mortonCodes??`cubic-30`;return new ff(this.device,df(e,n),n,this.label)}readLayouts(e){return uu(this.device,e,this.label)}},np=class{meshCount;triangleLeaves;nodeFormat;parents;quantizeOnEmit;device;label;mortonCodes;pipelines;sortPipelines;meshes;tileCount;clearWorkgroups;owned=[];buffers;groups;sorts;rankScan;leafRunScan;finished=!1;destroyed=!1;constructor(e,t,n,r,i,a,o=null,s=!0){this.device=e,this.parents=s,this.label=t,this.mortonCodes=a.mortonCodes,this.pipelines=n,this.sortPipelines=r,this.meshCount=i.length,this.meshes=pu(i,a.triangleLeading);let c=this.meshes[this.meshes.length-1],l=c.triangleStart+c.triangleCount,u=c.innerStart+c.innerCount,{tables:d,tilesOffset:f,tileCount:p,sortTilesOffset:m,sortTable:h}=mu(this.meshes);this.tileCount=p;let g=a.mortonCodes===`tinybvh-63`,_=_u(this.meshes),v=sf(_,a.mortonCodes,a.triangleLeaves,s,a.quantizeOnEmit);if(this.triangleLeaves=a.triangleLeaves,this.nodeFormat=a.nodeFormat,this.quantizeOnEmit=a.quantizeOnEmit,d.byteLength!==v.tables||h.offsetWords*4!==v.sortOffsets)throw Error(`hplocBatchBuffers is out of step with buildTables`);let y=q.STORAGE|q.COPY_SRC|q.COPY_DST,b=(n,r,i,a=!0)=>{let o=e.createBuffer({label:`${t} ${n}`,size:td(r),usage:i});return a&&this.owned.push(o),o},x=e=>o?o.take(e,td(v[e])):b(e,v[e],lf[e]);this.buffers={positions:x(`positions`),indices:x(`indices`),flags:x(`flags`),stats:x(`stats`),outNodes:b(`nodes`,v.outNodes,y,!1),outTriangles:b(`triangles`,v.outTriangles,y,!1),outParents:b(`parents`,v.outParents,y,!1)};let{recordsOffset:S,listsOffset:C,scanWords:w,leafRunsOffset:T,childrenOffset:E,parentsOffset:D,treeOrderOffset:O,scratchQuads:k}=af(_);this.clearWorkgroups=Math.ceil(k/U);let A={tables:x(`tables`),primitiveBoxes:x(`primitiveBoxes`),keysA:x(`keysA`),valuesA:x(`valuesA`),keysB:x(`keysB`),valuesB:x(`valuesB`),sortOffsets:x(`sortOffsets`),tileSums:x(`tileSums`),codes:x(`codes`),deltas:x(`deltas`),scratch:x(`scratch`),links:x(`links`)};e.queue.writeBuffer(A.tables,0,d),id(e.queue,this.meshes,this.buffers);let ee=nf[a.mortonCodes],{sortRecords:te,rankScanRecord:ne,leafRunScanRecord:j,hplocParamsRecord:M}=of(a.mortonCodes),N=x(`params`),P=new ArrayBuffer(48),F=new Uint32Array(P),re=new Float32Array(P);F[0]=this.meshCount,F[1]=p,F[2]=f,F[3]=u,F[4]=a.maxLeafPrimitives,re[5]=a.traversalCost,re[6]=a.intersectionCost,F[7]=64,F[8]=+(a.triangleLeaves===`indexed`);let ie=new Uint32Array([l,u,pd[a.mortonCodes],S,C,E,D,O,md[a.tieBreak],T,k,+!!s,+!!a.quantizeOnEmit,0,0,0]);if(ie.byteLength!==64)throw Error(`HplocParams changed size`);let ae={keysA:A.keysA,valuesA:A.valuesA,keysB:A.keysB,valuesB:A.valuesB,offsets:A.sortOffsets,tileSums:A.tileSums,tables:A.tables,tilesOffset:m,params:N,paramsStride:256},oe=1;if(this.sorts=ee.map((n,i)=>{let a=tu(e,r,{...ae,paramsOffset:oe*256},h,n,`${t} sort ${i}`);return oe+=te[i],a}),g&&this.sorts[0].resultInA)throw Error(`the low-word sort must end in buffers b`);let se=this.sorts[this.sorts.length-1].resultInA,ce=se?A.keysA:A.keysB,le=se?A.valuesA:A.valuesB,ue={positions:{buffer:this.buffers.positions},indices:{buffer:this.buffers.indices},flags:{buffer:this.buffers.flags},primitiveBoxes:{buffer:A.primitiveBoxes},keys:{buffer:A.keysA},values:{buffer:A.valuesA},rank:{buffer:A.links},outNodes:{buffer:this.buffers.outNodes},outTriangles:{buffer:this.buffers.outTriangles},outParents:{buffer:this.buffers.outParents},stats:{buffer:this.buffers.stats},params:{buffer:N,offset:0,size:48},tables:{buffer:A.tables},statsView:{buffer:this.buffers.stats},deltas:{buffer:A.deltas},codes:{buffer:A.codes},scratch:{buffer:A.scratch},scratchView:{buffer:A.scratch},scratchFill:{buffer:A.scratch},links:{buffer:A.links},hplocParams:{buffer:N,offset:M*256,size:64},valuesIn:{buffer:A.valuesB}},de=(e,t)=>gf.has(e)&&t===`keys`?{buffer:ce}:gf.has(e)&&t===`values`?{buffer:le}:ue[t];this.groups=Object.fromEntries(pf.map(r=>[r,e.createBindGroup({label:`${t} ${r}`,layout:n[r].getBindGroupLayout(0),entries:hf[r].map(e=>({binding:mf[e],resource:de(r,e)}))})])),this.rankScan=ll(e,r.scan,{data:{buffer:A.links,offset:0,size:w*4},tileSums:{buffer:A.tileSums},params:{buffer:N,offset:ne*256,size:16},count:w},`${t} rank scan`),this.leafRunScan=ll(e,r.scan,{data:{buffer:A.links,offset:T*4,size:w*4},tileSums:{buffer:A.tileSums},params:{buffer:N,offset:j*256,size:16},count:w},`${t} leaf-run scan`),e.queue.writeBuffer(N,0,P);for(let t of this.sorts)t.writeParams(e.queue);e.queue.writeBuffer(N,ne*256,sl(w)),e.queue.writeBuffer(N,j*256,sl(w)),e.queue.writeBuffer(N,M*256,ie)}encode(e,t,n){if(this.destroyed)throw Error(`@pmndrs/bvh: the batch was destroyed`);ad(e,this.meshes,this.buffers);let r=this.device.limits.maxComputeWorkgroupsPerDimension,i=n?null:e.beginComputePass({label:this.label,timestampWrites:t}),a=(t,r)=>{if(i){r(i);return}let a=e.beginComputePass({label:`${this.label} ${t}`,timestampWrites:n?.(t)});r(a),a.end()},o=(e,t,n)=>{e.setPipeline(this.pipelines[t]),e.setBindGroup(0,this.groups[t]),I(e,n,r)},s=Math.ceil(this.meshCount/U),c=this.mortonCodes===`tinybvh-63`;a(`boxes`,e=>{o(e,`lbvhStart`,s),o(e,`lbvhBoxes`,this.tileCount)}),a(`morton`,e=>o(e,c?`hplocMortonTinybvh`:`lbvhMorton`,this.tileCount)),a(`sort`,e=>{this.sorts[0].encode(e),c&&(o(e,`hplocGatherHigh`,this.tileCount),this.sorts[1].encode(e))}),a(`deltas`,e=>o(e,`hplocDeltasKernel`,this.tileCount)),a(`clear`,e=>o(e,`hplocClear`,this.clearWorkgroups)),a(`climb`,e=>o(e,`hplocClimb`,this.tileCount)),a(`mark`,e=>o(e,`hplocMark`,this.tileCount)),a(`rank`,e=>{ul(e,this.sortPipelines.scan,this.rankScan,r),ul(e,this.sortPipelines.scan,this.leafRunScan,r)}),a(`emit`,e=>o(e,`hplocEmit`,this.tileCount)),a(`triangles`,e=>{o(e,`hplocTrianglesKernel`,this.tileCount),o(e,`hplocFinish`,s)}),i?.end()}async finish(){if(this.finished||this.destroyed)throw Error(`@pmndrs/bvh: the batch was already finished`);let e=this.device,t=this.meshCount*128,n=e.createBuffer({label:`${this.label} stats readback`,size:t,usage:q.MAP_READ|q.COPY_DST});try{let r=e.createCommandEncoder({label:`${this.label} stats`});r.copyBufferToBuffer(this.buffers.stats,0,n,0,t),e.queue.submit([r.finish()]),await n.mapAsync(1);let i=new Uint32Array(n.getMappedRange().slice(0));this.finished=!0;let{outNodes:a,outTriangles:o,outParents:s}=this.buffers,c=this.meshes.map((e,t)=>{let n=i.subarray(t*32,(t+1)*32);return od(e,t,n,ip(n))}),l={nodes:a,...this.quantizeOnEmit?{nodeFormat:`quantized`}:{},triangles:o,triangleLeaves:this.triangleLeaves,parents:s,...this.parents?{}:{withoutParents:!0},meshes:this.quantizeOnEmit?rp(c):c,destroy(){a.destroy(),o.destroy(),s.destroy()}};return this.nodeFormat===`quantized`&&!this.quantizeOnEmit?_t(e,l,this.label):l}finally{n.destroy(),this.destroy()}}get scratchBytes(){return this.destroyed?0:this.owned.reduce((e,t)=>e+t.size,0)}get outputBytes(){let{outNodes:e,outTriangles:t,outParents:n}=this.buffers;return e.size+t.size+n.size}destroy(){if(!this.destroyed){this.destroyed=!0;for(let e of this.owned)e.destroy();this.finished||(this.buffers.outNodes.destroy(),this.buffers.outTriangles.destroy(),this.buffers.outParents.destroy())}}};function rp(e){return e.map((e,t)=>{let n=e.parentOffset??e.nodeOffset;return e.problem||e.nodeCount<1?{...e,nodeOffset:0,nodeCount:0,parentOffset:n}:{...e,nodeOffset:e.nodeOffset+t+1,parentOffset:n}})}function ip(e){let t=[];return e[fd.failedMerges]>0&&t.push(`${e[fd.failedMerges]} merges found no mutual pair (NaN boxes?)`),e[fd.narrowSubgroups]>0&&t.push(`${e[fd.narrowSubgroups]} subgroups were narrower than the device reported`),e[fd.tooDeep]>0&&t.push(`the tree is deeper than H-PLOC allows`),t}var ap=`AGFzbQEAAAABvwEaYAJ/fwBgAn9/AX9gBH9/f38AYAF/AGAAAX9gA39/fwF/YAF/AX9gA39/fwBgBX9/f39/AGAAAGAFf39/f38Bf2ADf35/AX5gBH9/f38Bf2AEf35/fwF/YAZ/f39/f30Bf2AHf39/f39/fwBgBH9/f38BfGAMf39/f39/f31/f39/AGAFf39/fX8Bf2AFf399f38AYAZ/f39/f38Bf2ABfAF/YAF/AXxgAnx/AXxgAn5/AX9gB398f39/f38BfwKvAQUDZW52H2Vtc2NyaXB0ZW5fbm90aWZ5X21lbW9yeV9ncm93dGgAAxZ3YXNpX3NuYXBzaG90X3ByZXZpZXcxCXByb2NfZXhpdAADFndhc2lfc25hcHNob3RfcHJldmlldzEIZmRfY2xvc2UABhZ3YXNpX3NuYXBzaG90X3ByZXZpZXcxCGZkX3dyaXRlAAwWd2FzaV9zbmFwc2hvdF9wcmV2aWV3MQdmZF9zZWVrAA0Da2oJBwABDggABg8DCAAAAAMAAgMCCAIIAAAQBQcAAAAAAwAAABESEwAKBAQEBAQBBQUEBAQEBAQEBAkGAwAAAAABCAAAAAAUAwUKAwYHFRYGBQsGFwoHBgcYCAcZAAUBBgMGBQAGBgMAAwQABAUBcAEfHwUHAQGACICABAYIAX8BQfCbBAsH9gMZBm1lbW9yeQIAGV9faW5kaXJlY3RfZnVuY3Rpb25fdGFibGUBAAp0YnZoX2J1aWxkACwRdGJ2aF9lcnJvcl9kZXRhaWwALQ90YnZoX25vZGVfc2xvdHMALgp0YnZoX25vZGVzAC8TdGJ2aF90cmlhbmdsZV9vcmRlcgAwGnRidmhfdHJpYW5nbGVfb3JkZXJfbGVuZ3RoADERdGJ2aF93cml0ZV9sYXlvdXQAMhR0YnZoX3dyaXRlX2xheW91dF9hcwA0EnRidmhfbGF5b3V0X2Zvcm1hdAA1EXRidmhfbGF5b3V0X25vZGVzADYWdGJ2aF9sYXlvdXRfbm9kZV9jb3VudAA3FXRidmhfbGF5b3V0X3RyaWFuZ2xlcwA4E3RidmhfbGF5b3V0X3BhcmVudHMAORJ0YnZoX2xheW91dF9ib3VuZHMAOhV0YnZoX2xheW91dF9tYXhfZGVwdGgAOxZ0YnZoX2xheW91dF9sZWFmX2NvdW50ADwMdGJ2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SfHK8knxyvJJ8crySfH9CwSABSAD/QzK8knxyvJJ8crySfHK8knx/QsE8AQgA/0MyvJJ8crySfHK8knxyvJJ8f0LBOAEIAP9DMrySfHK8knxyvJJ8crySfH9CwTQBCAD/QzK8knxyvJJ8crySfHK8knx/QsEwAQgA/0MyvJJ8crySfHK8knxyvJJ8f0LBLAEIAP9DMrySfHK8knxyvJJ8crySfH9CwSgBCAD/QzK8knxyvJJ8crySfHK8knx/QsEkAQgA/0MyvJJ8crySfHK8knxyvJJ8f0LBIAEIAP9DMrySfHK8knxyvJJ8crySfH9CwTwAyAD/QzK8knxyvJJ8crySfHK8knx/QsE4AMgA/0MyvJJ8crySfHK8knxyvJJ8f0LBNADIAP9DMrySfHK8knxyvJJ8crySfH9CwTAAyAD/QzK8knxyvJJ8crySfHK8knx/QsEsAMgA/0MyvJJ8crySfHK8knxyvJJ8f0LBKADIAP9DMrySfHK8knxyvJJ8crySfH9CwSQAyAD/QzK8knxyvJJ8crySfHK8knx/QsEgAMgA/0MyvJJ8crySfHK8knxyvJJ8f0LBPACIAP9DMrySfHK8knxyvJJ8crySfH9CwTgAiAD/QzK8knxyvJJ8crySfHK8knx/QsE0AIgA/0MyvJJ8crySfHK8knxyvJJ8f0LBMACIAP9DMrySfHK8knxyvJJ8crySfH9CwSwAiAD/QzK8knxyvJJ8crySfHK8knx/QsEoAIgA/0MyvJJ8crySfHK8knxyvJJ8f0LBJACIAP9DMrySfHK8knxyvJJ8crySfH9CwSAAiAD/QzK8knxyvJJ8crySfHK8knx/QsE8AEgA/0MyvJJ8crySfHK8knxyvJJ8f0LBOABIAP9DMrySfHK8knxyvJJ8crySfH9CwTQASAD/QzK8knxyvJJ8crySfHK8knx/QsEwAEgA/0MyvJJ8crySfHK8knxyvJJ8f0LBLABIAP9DMrySfHK8knxyvJJ8crySfH9CwSgASAD/QzK8knxyvJJ8crySfHK8knx/QsEkAEgA/0MyvJJ8crySfHK8knxyvJJ8f0LBIABIAP9DMrySfHK8knxyvJJ8crySfH9CwRwIAP9DMrySfHK8knxyvJJ8crySfH9CwRgIAP9DMrySfHK8knxyvJJ8crySfH9CwRQIAP9DMrySfHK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AAAAgAAAAIAAAAAA/VEiGv0M////////////////AAAAAP1OIhsgCf0AABAiGf0M////////////////AAAAAP1OIhz95AEiHv0M////////////////AAAAAP0NCAkKCwABAgMAAQIDAAECAyACIAggAUEBaiIJQQJ0aigCAEEFdGoiAv0AAAD9DAAAAIAAAACAAAAAgAAAAAD9USId/Qz///////////////8AAAAA/U4iHyAC/QAAECIh/Qz///////////////8AAAAA/U4iIP3kASIYIBj9DQgJCgsAAQIDAAECAwABAgP9DQABAgMQERITAAECAwABAgMiIiAaIB39DQABAgMQERITAAECAwABAgMgGSAh/Q0AAQIDEBESEwABAgMAAQID/eQBIhr95gEgGiAeIBj9DQQFBgcUFRYXAAECAwABAgMiGP3mASAYICL95gH95AH95AEiGP0fACAY/R8BkpQgACoCMJIgNCA0kmANAiAAIAAoArwBIgJBAmo2ArwBIAYgAkEFdCIIaiIGIBz9CwAQIAYgG/0MAAAAgAAAAIAAAACAAAAAAP1R/QsAACAAKAK4ASIGIAhBIGoiDWoiCiAg/QsAECAKIB/9DAAAAIAAAACAAAAAgAAAAAD9Uf0LAAAgBiAIaiIGQQE2AhwgBiABNgIMIAAoArgBIA1qIgFBATYCHCABIAk2AgwgByACNgIMIAtBADYCAAwCCyAH/QACECEaIAUgB/0AAgD9DP///////////////wAAAAD9TiIYIBj95AH9CwSQASAFIBr9DP///////////////wAAAAD9TiAY/eUB/QwAAIC/AACAvwAAgL8AAIC//Qz///////////////8AAAAA/VIiGP0MAAAAAAAAAAAAAAAAAAAAAP1C/Qyw/n9AsP5/QLD+f0Cw/n9AIBj95wH9Tv0LBIABAn8CQCAALQAGIBJxQQFGIAFBAUtxRQRAIAUgBygCDDYCfCAFIAsoAgAiBjYCeCAHQQxqIQ0MAQsgCygCACEIIAUgBygCDDYCfCAFIAsoAgAiBjYCeCAHQQxqIQ0gCEHRhgNJDQAgBSAFQYABajYCXCAFIAVBkAFqNgJYIAUgBUHAFmo2AlQgBSAFQcAuajYCUCAFIAVBrAFqNgJMIAUgBUH4AGo2AkggBSAFQfwAajYCRCAFIAA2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IQogBSgCWCoCACE0IAUoAlQqAgAhNSABKALEASETIAEoAqgBIRQgBSgCXCEVIAUoAlAhFiAIIQYgByIBIQkDQCATIBQgCUECdGooAgAiDEEFdGoiDiAWKAIAQQJ0aiIQKgIAITYgECoCECE3IBUoAgAhECAKIAFBAnRqIAw2AgAgCiAGQQJ0akEEayAMNgIAIBv9DMrySfHK8knxyvJJ8crySfEgDv0AABD9DP///////////////wAAAAD9TiIe/Qz//////////////////////QwAAAAAAAAAAAAAAAAAAAAAIDQgNyA2kiA1k5T8ACIMQQAgDEEAShsiDCAQTSIXGyIc/VIiHSAbIB39RP1SIRsgGv0MyvJJ8crySfHK8knxyvJJ8SAO/QAAAP0MAAAAgAAAAIAAAACAAAAAAP1R/Qz///////////////8AAAAA/U4iHSAc/VIiHyAaIB/9RP1SIRogGCAe/QzK8knxyvJJ8crySfHK8knxIBz9UiIeIBggHv1E/VIhGCAZIB39DMrySfHK8knxyvJJ8crySfEgHP1SIhwgGSAc/UT9UiEZIAYgDCAQS2shBiABIBdqIQEgCUEBaiIJIAhJDQALCyAFKAJgIC+nIgZBAnRqIAEgB2s2AgAgBkEGdCIBIAUoAmRqIgYgGP0LBBAgBiAZ/QsEACAFKAJkIAFqIgEgG/0LBDAgASAa/QsEICAuIi8gMFINAAsMBAsgDSgCACEGIAsoAgBFBEBBACEJ/QzK8knxyvJJ8crySfHK8knxIhghHP0MyvJJ8crySfHK8knxyvJJ8SEa/QzK8knxyvJJ8crySfHK8knxIRtBACEBDAMLIAAoAqgBIAZBAnRqIQcgACgCxAEhCkEAIQFBACEG/QzK8knxyvJJ8crySfHK8knxIhohG/0MyvJJ8crySfHK8knxyvJJ8SEY/QzK8knxyvJJ8crySfHK8knxIRwDQCAKIAcgBkECdGoiCSgCACIMQQV0aiIIIAUoAnRBAnRqIg4qAgAhNiAOKgIQITcgCP0AAAAhHiAI/QAAECEZIAUoAnAhCCAJIAcgAUECdGoiCSgCADYCACAJIAw2AgAgG/0MyvJJ8crySfHK8knxyvJJ8SAZ/Qz///////////////8AAAAA/U4iHf0M//////////////////////0MAAAAAAAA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IAEoAgg1AgAiAyAArX4gASgCDDUCACIEgKdqIAIgAyAAQQFqrX4gBICnaiABKAIQIABBgAZsaiABKAIUIABBB3RqIAEoAhggASgCHBANC60FBA5/CHsCfgR9/QzK8knxyvJJ8crySfHK8knxIhEhEv0MyvJJ8crySfHK8knxyvJJ8SET/QzK8knxyvJJ8crySfHK8knxIRQgASgCACgCACIEIAEoAgQ1AgAiGCAArX4gASgCCDUCACIZgKdqIgYhAiAEIBggAEEBaq1+IBmAp2oiBCAGSwRAIAEoAhwhDCABKAIQIQ0gASgCDCICKALUASEJIAEoAhgqAgAhGiABKAIUKgIAIRsgAigCxAEhDiACKAKoASEPIAQhByAGIgIhCANAIA4gDyAIQQJ0aigCACIFQQV0aiIKIA0oAgBBAnRqIgMqAgAhHCADKgIQIR0gDCgCACELIAkgAkECdGogBTYCACAJIAdBAnRqQQRrIAU2AgAgFP0MyvJJ8crySfHK8knxyvJJ8SAK/QAAEP0M////////////////AAAAAP1OIhb9DP/////////////////////9DAAAAAAAAAAAAAAAAAAAAAAgGiAdIBySIBuTlPwAIgNBACADQQBKGyIFIAtNIgMbIhX9UiIQIBQgEP1E/VIhFCAT/QzK8knxyvJJ8crySfHK8knxIAr9AAAA/QwAAACAAAAAgAAAAIAAAAAA/VH9DP///////////////wAAAAD9TiIXIBX9UiIQIBMgEP1E/VIhEyASIBb9DMrySfHK8knxyvJJ8crySfEgFf1SIhAgEiAQ/UT9UiESIBEgF/0MyvJJ8crySfHK8knxyvJJ8SAV/VIiECARIBD9RP1SIREgByAFIAtLayEHIAIgA2ohAiAIQQFqIgggBEkNAAsLIAEoAiAgAEECdGogAiAGazYCACAAQQZ0IgIgASgCJGoiACAS/QsEECAAIBH9CwQAIAEoAiQgAmoiACAU/QsEMCAAIBP9CwQgC9kDAwN7B38CfiABKAIAKAIAIgUgASgCBDUCACIMIACtfiABKAIINQIAIg2ApyIKaiIJIAEoAgwoAgBqIQggASgCECEHAkAgAEUNACAAQQRPBED9DAAAAAAAAAAAAAAAAAAAAAAgBf0cACEC/QwAAAAAAAAAAAAAAAAAAAAAIAj9HAAhAyAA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DmpBAnQiAmogsgFCIIg+AgAgAiALaiAENgIAIAYgD2oiAiABKAIINgIIIAIgASkDADcCACACIAEpAxA3AhAgAiABKAIYNgIYIARBAWoiBCAORw0ACyALIA5BAnQiAWoiFCAJIAtqIhEgEiAOEBkgESALIAEgEmoiBCAOEBkgDkEBRwRAIAQgCygCAEECdCIBaigCACEHIAEgEmooAgAhCEEAIQFBASECA0AgCiABIgNBA3RqIAMgAiIBc60gByAEIAsgAUECdGooAgBBAnQiAmooAgAiB3OtQiCGIAggAiASaigCACIIc62EIrEBILEBUBs3AwAgAUEBaiICIA5HDQALCyAOQQxsIAtqIRZBACEBAkAgDkEETwRAIA5BfHEhAUEAIQcDQCARIAdBAnQiAmr9DP/////////////////////9CwIAIAIgFmr9DAEAAAABAAAAAQAAAAEAAAD9CwIAIAdBBGoiByABRw0ACyABIA5GDQELA0AgESABQQJ0IgJqQX82AgAgAiAWakEBNgIAIAFBAWoiASAORw0ACwsgDkEBayEVQQAhBiAOIQICQANAIAYgFUkhBwJAAkAgBgRAIAYiAyEBDAELQQAiAyIBIBVPDQELA0ACQAJAIAEEQCAHQQFxRQ0BIAogA0EDdGopAwAgCiABQQN0akEIaykDAFoNAQsgESADQQJ0aiIEKAIAIQggBCABNgIAIAhBf0YNAyADQQFqIQcgASEEIAghAyAHIQEMAQsgESABQQJ0akEEayIIKAIAIQQgCCADNgIAIARBf0YNAgsgCyAEQQJ0IghqIRAgCCAWaiITKAIAIQggFiABQQJ0IgFqKAIAIgdBAnQiCQRAIBAgCEECdGogASALaiAJ/AoAAAsgByAIaiIJQRBBAUEQIAMgFUYbIAQbIhdLBEADQEEAIQECQCAJQQRPBEAgCUF8cSEBIAn9ESE+/QwAAAAAAQAAAAIAAAADAAAAIUBBACEHA0AgDSAHQQJ0Ighq/QzK8klxyvJJccrySXHK8klx/QsEACANQYABaiAIaiBA/QwBAAAAAQAAAAEAAAABAAAA/a4BIj8gQP0M//////////////////////2uASA/ID79Ov1S/QsEACBA/QwEAAAABAAAAAQAAAAEAAAA/a4BIUAgB0EEaiIHIAFHDQALIAEgCUYNAQsDQCAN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QCAAKAKUASIRIAAoApwBIhUgBEECamxqIQIgESAVIARBAWpsaiEKIBEgBCAVbGohBAwBCyAAKAKUASIKIAAoApwBIhEgAiAEQQJ0aiIVKAIAbGohBCAKIBUoAgggEWxqIQIgCiAVKAIEIBFsaiEKCyAE/QAAACE+IAr9AAAAIT8gBSAC/QAAAP0M////////////////AAAAAP1O/QsE4KkBIAUgP/0M////////////////AAAAAP1O/QsE0KkBIAUgPv0M////////////////AAAAAP1O/QsEwKkBICBBAWsiCiAhSg0AIAH9AAIAIUQgOP0ABABBH/2sASFIIAH9AAIQIkL9GwMhO0EDIQEDQCABIRUgVSAKIhFBAWoiCrKUIFKSIk39EyE/QQAhAkEAIQFBACEEA0AgBUHAqQFqIihBACACIhhBAWoiAiACIBVGIjwbQQR0aiI9IB1qKgIAIVQgGEEEdCAoaiIY/QAEACE+AkACQCAYIB1qKgIAIlMgTV9FBEAgBUHApQFqIAFBBHRqID79CwQAIAFBAWohASBNIFRgDQEMAgsgBUHArQFqIARBBHRqID79CwQAIARBAWohBCBNIFRgDQELIAVBwKUBaiABQQR0aiA/ID4gTSBTkyBUIFOTlf0TID39AAQAID795QH95gH95AEgSP1SIj79CwQAIAVBwK0BaiAEQQR0aiA+/QsEACABQQFqIQEgBEEBaiEECyA8RQ0ACwJAIBEgIEgNACAERQ0AIAX9AATArQEhPgJAIARBAkkEQCA+IT8MAQtBASECAkAgBEECRgRAID4hPwwBCyAEQQFrIgRBAXEhFSAEQX5xIRhBACEEID4hPwNAID4gBUHArQFqIAJBBHRqIij9AAQAIkAgPiBA/UT9UiI+ICj9AAQQIkEgQSA+/UP9UiE+ID8gQCA/IED9Q/1SIj8gQSBBID/9RP1SIT8gAkECaiECIARBAmoiBCAYRw0ACyAVRQ0BCyA+IAVBwK0BaiACQQR0av0ABAAiQCA+IED9RP1SIT4gPyBAID8gQP1D/VIhPwsgOwRAID8gRCA/IET9RP1SIT8gPiBCID4gQv1D/VIhPgsgPiA//eUBIkD9HwIiTSBA/R8AIlSUIFQgQP0fASJUlCBUIE2UkpJDAAAAAF5FDQAgBUGACGogEUEFdGoiAiAC/QAEECJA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8crySfHK8knxyvJJ8f0LBAAgGCAQQQJ0IhBqQQA2AgAgECAZakEANgIAIABBAmohACABQQJqIgEgFEcNAAsgDkUNAQsgEiAAQQV0aiIB/QzK8knxyvJJ8crySfHK8knx/QsEECAB/QzK8knxyvJJ8crySfHK8knx/QsEACAYIABBAnQiAGpBADYCACAAIBlqQQA2AgALIBogHk8NACAMQQFr/REhCUMAAIA/ICAgI5MgE7NDcvl/P5SVIiOV/RMhCiAk/RMhCwNAIBkgCiARKALEASARKAKoASAaQQJ0aigCAEEFdGoiACAXQQJ0aiIBIAH9XAIQ/VYCAAEgC/3lAf3mAf34ASIC/QwAAAAAAAAAAAAAAAAAAAAA/TsgAiAJ/bYB/U4iAv0bASIBQQJ0aiIMIAwoAgBBAWo2AgAgGCAC/RsAIhNBAnRqIgwgDCgCAEEBajYCAAJAIAEgE0YEQCAA/QAAACECIBIgAUEFdGoiASAB/QAEECIDIAD9AAAQIgQgAyAE/UT9Uv0LBBAgASAB/QAEACIDIAL9DAAAAIAAAACAAAAAgAAAAAD9USICIAMgAv1E/VL9CwQADAELIAEhECMAQdABayIPJAAgACIUKAIMQQNsIQECfyARKAKgASIARQRAIBEoApQBIgwgESgCnAEiDiABQQJqbGohACAMIAEgDmxqIQ0gDCAOIAFBAWpsagwBCyARKAKUASIMIBEoApwBIg4gACABQQJ0aiIBKAIAbGohDSAMIAEoAgggDmxqIQAgDCABKAIEIA5sagshASAN/QAAACECIAH9AAAAIQMgDyAA/QAAAP0M////////////////AAAAAP1O/QsEsAEgDyAD/Qz///////////////8AAAAA/U79CwSgASAPIAL9DP///////////////wAAAAD9Tv0LBJABAkAgEEEBayIMIBNKDQAgFP0ABBAhBiAU/QAEACEHIBdBAnQhGyAXQQR0/QAEkBBBH/2sASEIQQMhAQNAICMgDEEBaiIcspQgJJIiIP0TIQNBACEOQQAhAEEAIQ0gAUEBRwRAIAFBAmshFQNAIA9BkAFqIh0gDiIWQQR0aiIf/QAEACECIA5BAWoiDkEEdCAdaiIdIBtqKgIAISECQAJAIBsgH2oqAgAiIiAgX0UEQCAPIABBBHRqIAL9CwQAIABBAWohACAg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EDcCMCAAIAMpAgg3AiggACADKQIANwIgIAMgAikDGDcCGCADIAIpAxA3AhAgAyACKQMINwIIIAMgAikDADcCAAwDCyAAQUBrIQMgACgCTCEEAkAgACgCLCIFIAAoAgwiB08EQCAEIAVPDQEgAiAA/QACMP0LAxAgAiAA/QACIP0LAwAgACADKQIYNwI4IAAgAykCEDcCMCAAIAMpAgg3AiggACADKQIANwIgIAMgAikDGDcCGCADIAIpAxA3AhAgAyACKQMINwIIIAMgAikDADcCACAAKAIsIAdPDQEgAiAA/QACEP0LAxAgAiAA/QACAP0LAwAgACAAKQI4NwIYIAAgACkCMDcCECAAIAApAig3AgggACAAKQIgNwIAIAAgAikDGDcCOCAAIAIpAxA3AjAgACACKQMINwIoIAAgAikDADcCIAwBCyAEIAVJBEAgAiAA/QACEP0LAxAgAiAA/QACAP0LAwAgACADKQIYNwIYIAAgAykCEDcCECAAIAMpAgg3AgggACADKQIANwIAIAMgAikDGDcCGCADIAIpAxA3AhAgAyACKQMINwIIIAMgAikDADcCAAwBCyACIAD9AAIQ/QsDECACIAD9AAIA/QsDACAAIAApAjg3AhggACAAKQIwNwIQIAAgACkCKDcCCCAAIAApAiA3AgAgACACKQMYNwI4IAAgAikDEDcCMCAAIAIpAwg3AiggACACKQMANwIgIAQgACgCLE8NACACIAD9AAIw/QsDECACIAD9AAIg/QsDACAAIAMpAhg3AjggACADKQIQNwIwIAAgAykCCDcCKCAAIAMpAgA3AiAgAyACKQMYNwIYIAMgAikDEDcCECADIAIpAwg3AgggAyACKQMANwIACyABQRRrKAIAIAAoAkxPDQIgAiAD/QACEP0LAxAgAiAD/QACAP0LAwAgAyABQSBrIgEpAhg3AhggAyABKQIQNwIQIAMgASkCCDcCCCADIAEpAgA3AgAgASACKQMYNwIYIAEgAikDEDcCECABIAIpAwg3AgggASACKQMANwIAIAAoAkwgACgCLE8NAiACIAD9AAIw/QsDECACIAD9AAIg/QsDACAAIAMpAhg3AjggACADKQIQNwIwIAAgAykCCDcCKCAAIAMpAgA3AiAgAyACKQMYNwIYIAMgAikDEDcCECADIAIpAwg3AgggAyACKQMANwIAIAAoAiwgACgCDE8NAiACIAD9AAIQ/QsDECACIAD9AAIA/QsDACAAIAApAjg3AhggACAAKQIwNwIQIAAgACkCKDcCCCAAIAApAiA3AgAgACACKQMYNwI4IAAgAikDEDcCMCAAIAIpAwg3AiggACACKQMANwIgDAILIAAgAEEgaiAAQUBrIABB4ABqIAFBIGsQRQwBCyAAQUBrIQMgACgCTCEEAkAgACgCLCIFIAAoAgwiB08EQCAEIAVPDQEgAiAA/QACMP0LAxAgAiAA/QACIP0LAwAgACADKQIYNwI4IAAgAykCEDcCMCAAIAMpAgg3AiggACADKQIANwIgIAMgAikDGDcCGCADIAIpAxA3AhAgAyACKQMINwIIIAMgAikDADcCACAAKAIsIAdPDQEgAiAA/QACEP0LAxAgAiAA/QACAP0LAwAgACAAKQI4NwIYIAAgACkCMDcCECAAIAApAig3AgggACAAKQIgNwIAIAAgAikDGDcCOCAAIAIpAxA3AjAgACACKQMINwIoIAAgAikDADcCIAwBCyAEIAVJBEAgAiAA/QACEP0LAxAgAiAA/QACAP0LAwAgACADKQIYNwIYIAAgAykCEDcCECAAIAMpAgg3AgggACADKQIANwIAIAMgAikDGDcCGCADIAIpAxA3AhAgAyACKQMINwIIIAMgAikDADcCAAwBCyACIAD9AAIQ/QsDECACIAD9AAIA/QsDACAAIAApAjg3AhggACAAKQIwNwIQIAAgACkCKDcCCCAAIAApAiA3AgAgACACKQMYNwI4IAAgAikDEDcCMCAAIAIpAwg3AiggACACKQMANwIgIAQgACgCLE8NACACIAD9AAIw/QsDECACIAD9AAIg/QsDACAAIAMpAhg3AjggACADKQIQNwIwIAAgAykCCDcCKCAAIAMpAgA3AiAgAyACKQMYNwIYIAMgAikDEDcCECADIAIpAwg3AgggAyACKQMANwIACyAAQeAAaiIEIAFGDQBBACEFA0ACQCAEKAIMIgcgAygCDE8NACAEIAT9XQIA/VYCCAIhCCACIAT9AAIQ/QsDACAEIAP9AAIA/QsCACAEIAMpAhg3AhggBCADKQIQNwIQAkADQCAHIANBFGsoAgBPDQEgAyADQSBrIgb9AAIQ/QsCECADIAb9AAIA/QsCACAGIgMgAEcNAAsgACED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KAIADQFBASELIAFBAWoiAUEKRw0ACwwJC0EcIQgMBgsgBiABOgAnQQEhCSAVIQogByEFCyAJIAggCmsiDiAJIA5KGyIJIAxB/////wdzSg0DQT0hCCANIAkgDGoiByAHIA1IGyIBIBZLDQQgAEEgIAEgByAFEF0gACAPIAwQWSAAQTAgASAHIAVBgIAEcxBdIABBMCAJIA5BABBdIAAgCiAOEFkgAEEgIAEgByAFQYDAAHMQXQwBCwsLQQAhCwwDC0E9IQgLQawWIAg2AgALQX8hCwsgBkFAayQAIAsLFgAgAC0AAEEgcUUEQCABIAIgABBQCwtzAQV/IAAoAgAiAywAAEEwayIBQQlLBEBBAA8LA0BBfyEEIAJBzJmz5gBNBEBBfyABIAJBCmwiBWogASAFQf////8Hc0sbIQQLIAAgA0EBaiIFNgIAIAMsAAEhASAEIQIgBSEDIAFBMGsiAUEKSQ0ACyACC7kCAAJAAkACQAJAAkACQAJAAkACQAJAAkAgAUEJaw4SAAgJCggJAQIDBAoJCgoICQUGBwsgAiACKAIAIgFBBGo2AgAgACABKAIANgIADwsgAiACKAIAIgFBBGo2AgAgACABMgEANwMADwsgAiACKAIAIgFBBGo2AgAgACABMwEANwMADwsgAiACKAIAIgFBBGo2AgAgACABMAAANwMADwsgAiACKAIAIgFBBGo2AgAgACABMQAANwMADwsgAiACKAIAQQdqQXhxIgFBCGo2AgAgACABKwMAOQMADwsgACACEGALDwsgAiACKAIAIgFBBGo2AgAgACABNAIANwMADwsgAiACKAIAIgFBBGo2AgAgACABNQIANwMADwsgAiACKAIAQQdqQXhxIgFBCGo2AgAgACABKQMANwMAC4gBAgJ/AX4gAEKAgICAEFoEQANAIAFBAWsiASAAIgQgAEIKgCIAQgp+fadBMHI6AAAgBEL/////nwFWDQALCyAApyECIABCCloEQANAIAFBAWsiASACIgMgAkEKbiICQQpsa0EwcjoAACADQeMASw0ACwsgAgRAIAFBAWsiASACQTByOgAACyABC3IBAX8jAEGAAmsiBSQAAkAgAiADTA0AIARBgMAEcQ0AIAIgA2siA0GAAiADQYACSSICGyIEBEAgBSABIAT8CwALIAJFBEADQCAAIAVBgAIQWSADQYAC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ayELIAdBBGoiByAFTw0BIAtBAE4NAAsLIABBMCALQRJqQRJBABBdIAAgESAQIBFrEFkMAgsgCyEGCyAAQTAgBkEJakEJQQAQXQsgAEEgIAIgCiAEQYDAAHMQXSACIAogAiAKShshCgwBCyATIAVBGnRBH3VBCXFqIQkCQCADQQxLDQAgCS0AACEGQTQgA0ECdGsQUiEYIAZBLUYEQCAYIAGaIBihoJohAQwBCyABIBigIBihIQELIBAgDCgCrAQiByAHQR91IgZzIAZrrSAQEFwiBkYEQCAGQQFrIgZBMDoAACAMKAKsBCEHCyAFQSBxIQ0gBkECayILIAVBD2o6AAAgBkEBa0EtQSsgB0EASBs6AAAgBEEIcUUgA0EATHEhCCAMQZAEaiEHA0AgByIFIAH8AiIGQaAUai0AACANcjoAACABIAa3oUQAAAAAAAAwQKIhAQJAIAdBAWoiByAMQZAEamtBAUcNACABRAAAAAAAAAAAYSAIcQ0AIAVBLjoAASAFQQJqIQcLIAFEAAAAAAAAAABiDQALQX8hCiADQfv///8HIA8gECALayIIamtKDQAgAEEgIAIgA0ECaiAHIAxBkARqIgZrIg0gDUECayADSBsgDSADGyIFIAggD0ECciIDamoiByAEEF0gACAJIAMQWSAAQTAgAiAHIARBgIAEcxBdIAAgBiANEFkgAEEwIAUgDWtBAEEAEF0gACALIAgQWSAAQSAgAiAHIARBgMAAcxBdIAIgByACIAdKGyEKCyAMQbAEaiQAIAoLsgUCBn4DfyABIAEoAgBBB2pBeHEiAUEQajYCACAAIAEpAwAhAyABKQMIIQYjAEEgayIAJAAgBkL///////8/gyECAn4gBkIwiEL//wGDIgSnIghBgfgAa0H9D00EQCACQgSGIANCPIiEIQIgCEGA+ABrrSEEAkAgA0L//////////w+DIgNCgYCAgICAgIAIWgRAIAJCAXwhAgwBCyADQoCAgICAgICACFINACACQgGDIAJ8IQILQgAgAiACQv////////8HViIBGyECIAGtIAR8DAELAkAgAiADhFANACAEQv//AVINACACQgSGIANCPIiEQoCAgICAgIAEhCECQv8PDAELIAhB/ocBSwRAQgAhAkL/DwwBC0GA+ABBgfgAIARQIgkbIgogCGsiAUHwAEoEQEIAIQJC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QCACKAJQQQpGDQAgAigCFCIAIAIoAhBGDQAgAiAAQQFqNgIUIABBCjoAAAwBCyACEGoLIAIoAkwaIAJBADYCTAsLAAsGACAAJAALBAAjAAscAEHoGygCAEUEQEHsGyABNgIAQegbIAA2AgALCwvQCxUAQYAIC5QILSsgICAwWDB4AC0wWCswWCAwWC0weCsweCAweAB2ZWN0b3IAbmFuAC4vdGlueV9idmhfeDg2X2Zsb2F0LmgALi90aW55X2J2aF9iYXNlLmgAaW5mAGJhZF9hcnJheV9uZXdfbGVuZ3RoIHdhcyB0aHJvd24gaW4gLWZuby1leGNlcHRpb25zIG1vZGUATkFOAElORgBCVkg6OkJ1aWxkSFBMT0MoIC4uICksIG5vIG11dHVhbCBuZWFyZXN0IG5laWdoYm9yczsgTmFOIGJvdW5kcz8AQlZIX1ZlcmJvc2U6Ok9wdGltaXplKCAuLiApLCBidmggbWF5IGhhdmUgaG9sZXM7IENvbXBhY3QoKSBmaXJzdC4AQlZIX1ZlcmJvc2U6OlJlZml0KCAuLiApLCBidmggdXNlZCBpbmRleGVkIHRyaXMuAEJWSDo6UHJlcGFyZUhRQnVpbGQoIC4uICksIHplcm8gcHJpbWl0aXZlcy4AQlZIOjpCdWlsZEhRVGFzayggLi4gKSwgdGFzayBzdGFjayBvdmVyZmxvdzsgdHJlZSB0b28gZGVlcC4AQlZIOjpQcmVwYXJlQnVpbGQoIC4uICksIGVtcHR5IHZlcnRleCBzbGljZS4AQlZIX1ZlcmJvc2U6OlJlZml0KCAuLiApLCByZWZpdHRpbmcgYW4gU0JWSC4AQlZIOjpQcmVwYXJlU0lNREJ1aWxkKCAuLiApLCBzdHJpZGUgbXVzdCBiZSBtdWx0aXBsZSBvZiAxNi4AQlZIOjpQcmVwYXJlU0lNREJ1aWxkKCAuLiApLCBwcmltQ291bnQgPT0gMC4AQlZIOjpCdWlsZEhQTE9DKCAuLiApLCBwcmltQ291bnQgPT0gMC4AQlZIOjpQcmVwYXJlQnVpbGQoIC4uICksIHByaW1zID09IDAuAEJWSDo6UHJlcGFyZUhRQnVpbGQoIC4uICksIHByaW1zID09IDAuAEJWSDo6UHJlcGFyZUJ1aWxkKCAuLiApLCBpbmRpY2VzID09IDAuAEJWSDo6UHJlcGFyZUhRQnVpbGQoIC4uICksIGluZGljZXMgPT0gMC4AQlZIOjpDb21wYWN0KCksIGJ2aE5vZGUgPT0gMC4AQlZIX1ZlcmJvc2U6OlJlZml0KCAuLiApLCBidmhOb2RlID09IDAuAEJWSF9WZXJib3NlOjpPcHRpbWl6ZSggLi4gKSwgYnZoTm9kZSA9PSAwLgAobnVsbCkAbGVuZ3RoX2Vycm9yIHdhcyB0aHJvd24gaW4gLWZuby1leGNlcHRpb25zIG1vZGUgd2l0aCBtZXNzYWdlICIlcyIARmF0YWwgZXJyb3IgaW4gJXMsIGxpbmUgJWk6CiVzCgD/////AEGkEAsE/////wBBuBALWf////8AAAAAAQAAAAEAAAABAAAAOAoAABkACwAZGRkAAAAABQAAAAAAAAkAAAAACwAAAAAAAAAAGQAKChkZGQMKBwABAAkLGAAACQYLAAALAAYZAAAAGRkZAEGhEQshDgAAAAAAAAAAGQALDRkZGQANAAACAAkOAAAACQAOAAAOAEHbEQsBDABB5xELFRMAAAAAEwAAAAAJDAAAAAAADAAADABBlRILARAAQaESCxUPAAAABA8AAAAACRAAAAAAABAAABAAQc8SCwESAEHbEgseEQAAAAARAAAAAAkSAAAAAAASAAASAAAaAAAAGhoaAEGSEwsOGgAAABoaGgAAAAAAAAkAQcMTCwEUAEHPEwsVFwAAAAAXAAAAAAkUAAAAAAAUAAAUAEH9EwsBFgBBiRQLJxUAAAAAFQAAAAAJFgAAAAAAFgAAFgAAMDEyMzQ1Njc4OUFCQ0RFRgBBsRQLCCAAAAAAAAAFAEHEFAsBGQBB3BQLChoAAAAbAAAAvAsAQfQUCwECAEGEFQsI//////////8AQcgVCws4CgAA3AsAAPANAQ==`,op=8,sp=3,cp=7,lp=6,up={ok:0,noTriangles:1,outOfMemory:2,indexOutOfRange:3,nothingBuilt:4,badLeafLimit:5,badOrder:6,badTree:7,tooLarge:8,badBuilder:9,badFormat:10,quantizeFailed:11},dp={default:0,hploc:1},fp={indexedTriangles:1,quantizedNodes:2},pp=0xffffffff,mp={1:`a child points past the node pool`,2:`a node is reached twice`,3:`there are more nodes than the triangles allow`,4:`a leaf covers positions past the last triangle`,5:`a position is in more than one leaf`,6:`a position is in no leaf`},hp=256*2**20,gp=null;function _p(e){let t=atob(e),n=new Uint8Array(t.length);for(let e=0;e<t.length;e++)n[e]=t.charCodeAt(e);return n}function em(e,t){let n=new TextDecoder;return{env:{emscripten_notify_memory_growth:()=>{}},wasi_snapshot_preview1:{fd_write:(r,i,a,o)=>{let s=new DataView(e().buffer),c=0;for(let r=0;r<a;r++){let a=s.getUint32(i+r*8,!0),o=s.getUint32(i+r*8+4,!0);t.push(n.decode(new Uint8Array(e().buffer,a,o))),c+=o}return s.setUint32(o,c,!0),0},fd_close:()=>0,fd_seek:()=>70,proc_exit:e=>{throw Error(`tinybvh stopped (exit ${e}): ${t.join(``).trim()||`no message`}`)}}}}function tm(e){let t=[],n=null,r=new WebAssembly.Instance(e,em(()=>n,t)).exports;return n=r.memory,r._initialize(),r}async function nm(e={}){let t=e.releaseAboveBytes??hp;if(!(t>=0))throw RangeError(`createTinyBvhBuilder: releaseAboveBytes must be a number of bytes (or Infinity), got ${t}`);gp??=WebAssembly.compile(_p(ap));let n=await gp,r=tm(n),i=e.formatsInWasm!==!1&&typeof r.tbvh_write_layout_as==`function`,a=0,o=0,s=e=>{let i=r??=tm(n);try{return e(i)}finally{(o=i.memory.buffer.byteLength)>t&&(r=null,a++)}};return{get heapBytes(){return r?r.memory.buffer.byteLength:0},get releases(){return a},get lastBuildHeapBytes(){return o},formatsInWasm:i,build:(e,t={})=>s(n=>sm(n,e,t)),buildLayout:(e,t={})=>s(n=>cm(n,e,t,i))}}function rm(e){let{positions:t,indices:n}=e,r=t.length/3,i=n?n.length/3:r/3;if(!Number.isInteger(r)||!Number.isInteger(i)||i<1)throw RangeError(`tinybvh needs at least one triangle, with three floats per vertex and three indices per triangle`);if(i>0xfffffff)throw RangeError(`too many triangles for one tree: ${i}`);return{vertexCount:r,triangleCount:i}}function im(e,t,n,r){if(t===up.ok)return;let i=e.tbvh_error_detail();switch(t){case up.indexOutOfRange:throw RangeError(`index ${i} is ${n.indices?.[i]??i}, but there are ${r} vertices`);case up.outOfMemory:throw Error(`tinybvh: out of WASM memory`);case up.tooLarge:throw RangeError(`tinybvh: the mesh is too big for 32-bit WebAssembly (one of its arrays would be 4 GB or more)`);case up.badOrder:throw Error(`tinybvh ordered its triangles wrongly: not every triangle exactly once`);case up.badTree:throw Error(`tinybvh's nodes do not form a tree over every triangle: ${mp[i]??`problem ${i}`}`);case up.quantizeFailed:throw RangeError(`tinybvh: node ${i} does not fit the quantized format (a child box outside the root's, or a reference past 28 bits)`);default:throw Error(`tinybvh failed with status ${t}`)}}function am(e,t,n){if(t>pp)throw RangeError(`tinybvh: the ${n} are too big for 32-bit WebAssembly (${t} bytes)`);let r=e.tbvh_alloc(t);if(r===0)throw Error(`tinybvh: out of WASM memory for the ${n}`);return r}function om(e,t,n,r){let i=dp[n.builder??`default`];if(i===void 0)throw RangeError(`unknown tinybvh builder: ${String(n.builder)}`);let{positions:a,indices:o}=t,{vertexCount:s,triangleCount:c}=rm(t),l=am(e,a.length*4,`positions`),u=0;try{o&&(u=am(e,o.length*4,`indices`)),new Float32Array(e.memory.buffer,l,a.length).set(a),o&&new Uint32Array(e.memory.buffer,u,o.length).set(o);let n=performance.now(),d=e.tbvh_build(l,s,u,c,i),f=performance.now()-n;return e.tbvh_free(l),l=0,im(e,d,t,s),r(f)}finally{e.tbvh_release(),l&&e.tbvh_free(l),u&&e.tbvh_free(u)}}function sm(e,t,n){let r=performance.now(),{triangleCount:i}=rm(t);return om(e,t,n,t=>{let n=e.tbvh_node_slots();if(n===0)throw Error(`tinybvh built no tree`);let a=e.tbvh_triangle_order_length();if(a!==i)throw Error(`tinybvh ordered ${a} triangles, expected ${i}`);return{topology:lm(new Uint32Array(e.memory.buffer,e.tbvh_nodes(),n*op),new Uint32Array(e.memory.buffer,e.tbvh_triangle_order(),i).slice()),buildMs:performance.now()-r,wasmBuildMs:t}})}function cm(e,t,n,r){let i=performance.now(),a=n.maxLeafPrimitives??8;if(!Number.isInteger(a)||a<1||a>8)throw RangeError(`maxLeafPrimitives must be an integer from 1 to 8, got ${a}`);let o=rn(n.triangleLeaves,`tinybvh`)===`indexed`,s=ce(n.nodeFormat,`tinybvh`)===`quantized`,c=r?(o?fp.indexedTriangles:0)+(s?fp.quantizedNodes:0):0,{vertexCount:l,triangleCount:u}=rm(t),d=j(t,u,`mesh`);return om(e,t,n,r=>{let s=d?am(e,u*4,`triangle flags`):0;try{d&&new Uint32Array(e.memory.buffer,s,u).set(d.subarray(0,u));let f=performance.now();im(e,c===0?e.tbvh_write_layout(s,a):e.tbvh_write_layout_as(s,a,c),t,l);let p=performance.now()-f,m=e.memory.buffer,h=e.tbvh_layout_node_count(),g=e.tbvh_layout_nodes(),_=e.tbvh_layout_triangles(),v=(c&fp.indexedTriangles)!==0;return{layout:at({...(c&fp.quantizedNodes)===0?{nodes:m.slice(g,g+h*64)}:{nodes:m.slice(g,g+(h+1)*32),nodeFormat:`quantized`},...v?{triangles:m.slice(_,_+u*16),triangleLeaves:`indexed`}:o?{triangles:on(new Uint32Array(m,_,u*12),u,t),triangleLeaves:`indexed`}:{triangles:m.slice(_,_+u*48)},parents:n.parents===!1?new Uint32Array:new Uint32Array(m,e.tbvh_layout_parents(),h).slice(),nodeCount:h,triangleCount:u,maxDepth:e.tbvh_layout_max_depth(),leafCount:e.tbvh_layout_leaf_count(),bounds:new Float32Array(m,e.tbvh_layout_bounds(),lp).slice()},n.nodeFormat,`tinybvh`),buildMs:performance.now()-i,wasmBuildMs:r,layoutMs:p}}finally{s&&e.tbvh_free(s)}})}function lm(e,t){let n=t=>e[t*op+cp]>0;if(n(0))return function(e,t,n){let r=Math.ceil(n/2);return{order:e,children:n===1?Uint32Array.of(t,1,us,0):Uint32Array.of(t,r,t+r,n-r)}}(t,e[sp],e[cp]);let r=e.length/op,i=new Uint32Array(Math.ceil(r/2)*4),a=1,o=[0,0],s=2;for(;s>0;){s-=2;let t=o[s],c=o[s+1],l=e[t*op+sp];for(let u=0;u<2;u++){let d=l+u;if(d>=r)throw RangeError(`tinybvh node ${t} points past the node pool`);let f=c*4+u*2;if(n(d))i[f]=e[d*op+sp],i[f+1]=e[d*op+cp];else{if(a*4>=i.length)throw RangeError(`tinybvh nodes do not form a tree`);let e=a++;i[f]=e,i[f+1]=0,o[s]=d,o[s+1]=e,s+=2}}}return{order:t,children:i.slice(0,a*4)}}var um=1;function dm(e){return e.features.has(`timestamp-query`)}var fm=class e{capacity;querySet;resolveBuffer;readBuffer;used=0;reading=!1;constructor(e,t,n){this.capacity=t,this.querySet=e.createQuerySet({label:`${n} timestamps`,type:`timestamp`,count:t*2}),this.resolveBuffer=e.createBuffer({label:`${n} timestamps resolve`,size:t*16,usage:516}),this.readBuffer=e.createBuffer({label:`${n} timestamps read`,size:t*16,usage:9})}static create(t,n,r=`bvh`){return!dm(t)||n<1?null:new e(t,n,r)}get busy(){return this.used>0||this.reading}writes(){if(this.used>=this.capacity)throw RangeError(`PassTimestamps: more than ${this.capacity} passes`);let e=this.used++*2;return{querySet:this.querySet,beginningOfPassWriteIndex:e,endOfPassWriteIndex:e+1}}resolveInto(e){this.used!==0&&(e.resolveQuerySet(this.querySet,0,this.used*2,this.resolveBuffer,0),e.copyBufferToBuffer(this.resolveBuffer,0,this.readBuffer,0,this.used*16))}reset(){this.reading||(this.used=0)}async read(){let e=this.used;if(e===0)return[];this.reading=!0;try{await this.readBuffer.mapAsync(um,0,e*16);let t=new BigInt64Array(this.readBuffer.getMappedRange(0,e*16).slice(0));this.readBuffer.unmap();let n=[];for(let r=0;r<e;r++)n.push(Math.max(0,Number(t[r*2+1]-t[r*2]))/1e6);return n}finally{this.used=0,this.reading=!1}}destroy(){this.querySet.destroy(),this.resolveBuffer.destroy(),this.readBuffer.destroy()}},pm=256,mm=8,hm=4096,gm=0xffffffff,J={rootLower:0,summedHalfArea:3,rootUpper:4,generation:7,incomplete:8,rootsFinished:9,repairs:10},_m=4,eh={MAP_READ:1,COPY_SRC:4,COPY_DST:8,UNIFORM:64,STORAGE:128},th=1,nh=e=>`0x${e.toString(16)}u`;function rh(){let t=e,n=J;return`enable subgroups;

// ---- Bindings ----------------------------------------------------------------

struct BvhRefitParams {
    nodeWordOffset: u32,     // where node 0 starts in bvhTree, in 32-bit words
    nodeCount: u32,
    leafCount: u32,
    generation: u32,
    levelCount: u32,         // depth levels, for the repair pass
    levelStartsOffset: u32,  // where the level starts begin in bvhTopology
    levelNodesOffset: u32,   // where the nodes in level order begin in bvhTopology
    unused: u32,
}

// The tree, read and written as 32-bit words: boxes are copied as bits, never as floats.
@group(0) @binding(0) var<storage, read_write> bvhTree: array<atomic<u32>>;
// Two vec4s per primitive: (min.xyz, unused), (max.xyz, unused). Empty when min > max.
@group(0) @binding(1) var<storage, read> bvhPrimitiveBoxes: array<vec4f>;
// [parent slot of each node (node * 2 + side), or BVH_NO_PARENT], [each leaf slot],
// then for the repair pass [first index of each level, plus the end] and [nodes, deepest level first].
@group(0) @binding(2) var<storage, read> bvhTopology: array<u32>;
// [arrival counter per node] then [summed inner-node half-area below each child slot].
@group(0) @binding(3) var<storage, read_write> bvhScratch: array<atomic<u32>>;
@group(0) @binding(4) var<storage, read_write> bvhStats: array<atomic<u32>>;
@group(0) @binding(5) var<uniform> bvhParams: BvhRefitParams;

// ---- Constants (generated from gpu-layout.ts) -----------------------------------

const BVH_WORKGROUP_SIZE: u32 = 64u;
const BVH_NODE_WORDS: u32 = 16u;
const BVH_CHILD_STRIDE_WORDS: u32 = 8u;
const BVH_MAX_OFFSET_WORDS: u32 = ${t.leftMax-t.leftMin}u;   // from a child's min to its max
const BVH_LEFT_INDEX: u32 = ${t.leftIndex}u;
const BVH_RIGHT_INDEX: u32 = ${t.rightIndex}u;
const BVH_LEFT_COUNT: u32 = ${t.leftCount}u;
const BVH_RIGHT_COUNT: u32 = ${t.rightCount}u;
const BVH_EMPTY_CHILD: u32 = ${nh(i)};
const BVH_NO_PARENT: u32 = ${nh(a)};
const BVH_UNWRITTEN: u32 = ${nh(gm)};
const BVH_MAX_SPINS: u32 = ${hm}u;
const BVH_PRIMITIVE_VEC4S: u32 = 2u;

// The largest finite f32 (${ds}). An empty box is stored as a point here (see refit-cpu.ts).
const BVH_FLOAT_MAX: f32 = 0x1.fffffep+127f;

const BVH_STAT_ROOT_LOWER: u32 = ${n.rootLower}u;
const BVH_STAT_SUMMED_AREA: u32 = ${n.summedHalfArea}u;
const BVH_STAT_ROOT_UPPER: u32 = ${n.rootUpper}u;
const BVH_STAT_GENERATION: u32 = ${n.generation}u;
const BVH_STAT_INCOMPLETE: u32 = ${n.incomplete}u;
const BVH_STAT_ROOTS_FINISHED: u32 = ${n.rootsFinished}u;
const BVH_STAT_REPAIRS: u32 = ${n.repairs}u;
const BVH_REPAIR_WORKGROUP_SIZE: u32 = ${pm}u;

// ---- Boxes --------------------------------------------------------------------

struct BvhBox {
    lower: vec3f,
    upper: vec3f,
}

fn bvhEmptyBox() -> BvhBox {
    return BvhBox(vec3f(BVH_FLOAT_MAX), vec3f(-BVH_FLOAT_MAX));
}

fn bvhUnion(a: BvhBox, b: BvhBox) -> BvhBox {
    return BvhBox(min(a.lower, b.lower), max(a.upper, b.upper));
}

fn bvhHalfArea(box: BvhBox) -> f32 {
    if (box.lower.x > box.upper.x) {
        return 0.0;
    }
    let size = box.upper - box.lower;
    return size.x * size.y + size.y * size.z + size.z * size.x;
}

fn bvhNodeWord(node: u32) -> u32 {
    return bvhParams.nodeWordOffset + node * BVH_NODE_WORDS;
}

// The first word of a child slot's box (its min.x).
fn bvhSlotWord(slot: u32) -> u32 {
    return bvhNodeWord(slot >> 1u) + (slot & 1u) * BVH_CHILD_STRIDE_WORDS;
}

fn bvhCostWord(slot: u32) -> u32 {
    return bvhParams.nodeCount + slot;
}

// ---- Reading and writing slots ---------------------------------------------------

fn bvhStoreSlot(slot: u32, box: BvhBox, belowArea: f32) {
    var lower = box.lower;
    var upper = box.upper;
    if (box.lower.x > box.upper.x) {
        // Empty: a point at the largest float, which no ray reaches.
        lower = vec3f(BVH_FLOAT_MAX);
        upper = vec3f(BVH_FLOAT_MAX);
    }
    let base = bvhSlotWord(slot);
    atomicStore(&bvhTree[base], bitcast<u32>(lower.x));
    atomicStore(&bvhTree[base + 1u], bitcast<u32>(lower.y));
    atomicStore(&bvhTree[base + 2u], bitcast<u32>(lower.z));
    atomicStore(&bvhTree[base + BVH_MAX_OFFSET_WORDS], bitcast<u32>(upper.x));
    atomicStore(&bvhTree[base + BVH_MAX_OFFSET_WORDS + 1u], bitcast<u32>(upper.y));
    atomicStore(&bvhTree[base + BVH_MAX_OFFSET_WORDS + 2u], bitcast<u32>(upper.z));
    atomicStore(&bvhScratch[bvhCostWord(slot)], bitcast<u32>(belowArea));
}

// One word of the tree, waiting (bounded) until the clear pass's mark is gone.
fn bvhWaitTreeWord(index: u32) -> u32 {
    var value = atomicLoad(&bvhTree[index]);
    for (var spins = 0u; value == BVH_UNWRITTEN; spins += 1u) {
        if (spins == BVH_MAX_SPINS) {
            atomicAdd(&bvhStats[BVH_STAT_INCOMPLETE], 1u);
            break;
        }
        value = atomicLoad(&bvhTree[index]);
    }
    return value;
}

fn bvhWaitCost(slot: u32) -> f32 {
    var value = atomicLoad(&bvhScratch[bvhCostWord(slot)]);
    for (var spins = 0u; value == BVH_UNWRITTEN; spins += 1u) {
        if (spins == BVH_MAX_SPINS) {
            atomicAdd(&bvhStats[BVH_STAT_INCOMPLETE], 1u);
            break;
        }
        value = atomicLoad(&bvhScratch[bvhCostWord(slot)]);
    }
    return bitcast<f32>(value);
}

// A stored box back as a box: the stored form of an empty box is a point at the largest float.
fn bvhStoredBox(lower: vec3f, upper: vec3f) -> BvhBox {
    if (lower.x == BVH_FLOAT_MAX) {
        return bvhEmptyBox();
    }
    return BvhBox(lower, upper);
}

// A sibling's box during the climb, waiting (bounded) for each word to be written.
fn bvhLoadSlot(slot: u32) -> BvhBox {
    let base = bvhSlotWord(slot);
    let lower = vec3f(
        bitcast<f32>(bvhWaitTreeWord(base)),
        bitcast<f32>(bvhWaitTreeWord(base + 1u)),
        bitcast<f32>(bvhWaitTreeWord(base + 2u)),
    );
    let upper = vec3f(
        bitcast<f32>(bvhWaitTreeWord(base + BVH_MAX_OFFSET_WORDS)),
        bitcast<f32>(bvhWaitTreeWord(base + BVH_MAX_OFFSET_WORDS + 1u)),
        bitcast<f32>(bvhWaitTreeWord(base + BVH_MAX_OFFSET_WORDS + 2u)),
    );
    return bvhStoredBox(lower, upper);
}

// A box the repair pass wrote in an earlier level (visible after the level's barrier).
fn bvhReadSlot(slot: u32) -> BvhBox {
    let base = bvhSlotWord(slot);
    let lower = vec3f(
        bitcast<f32>(atomicLoad(&bvhTree[base])),
        bitcast<f32>(atomicLoad(&bvhTree[base + 1u])),
        bitcast<f32>(atomicLoad(&bvhTree[base + 2u])),
    );
    let upper = vec3f(
        bitcast<f32>(atomicLoad(&bvhTree[base + BVH_MAX_OFFSET_WORDS])),
        bitcast<f32>(atomicLoad(&bvhTree[base + BVH_MAX_OFFSET_WORDS + 1u])),
        bitcast<f32>(atomicLoad(&bvhTree[base + BVH_MAX_OFFSET_WORDS + 2u])),
    );
    return bvhStoredBox(lower, upper);
}

// The union of a leaf slot's primitives.
fn bvhLeafBox(slot: u32) -> BvhBox {
    let base = bvhNodeWord(slot >> 1u);
    let isRight = (slot & 1u) == 1u;
    let first = atomicLoad(&bvhTree[base + select(BVH_LEFT_INDEX, BVH_RIGHT_INDEX, isRight)]);
    let count = atomicLoad(&bvhTree[base + select(BVH_LEFT_COUNT, BVH_RIGHT_COUNT, isRight)]);
    var box = bvhEmptyBox();
    for (var primitive = first; primitive < first + count; primitive += 1u) {
        let at = primitive * BVH_PRIMITIVE_VEC4S;
        box = bvhUnion(box, BvhBox(bvhPrimitiveBoxes[at].xyz, bvhPrimitiveBoxes[at + 1u].xyz));
    }
    return box;
}

fn bvhFinishRoot(box: BvhBox, summedArea: f32) {
    atomicStore(&bvhStats[BVH_STAT_ROOT_LOWER], bitcast<u32>(box.lower.x));
    atomicStore(&bvhStats[BVH_STAT_ROOT_LOWER + 1u], bitcast<u32>(box.lower.y));
    atomicStore(&bvhStats[BVH_STAT_ROOT_LOWER + 2u], bitcast<u32>(box.lower.z));
    atomicStore(&bvhStats[BVH_STAT_SUMMED_AREA], bitcast<u32>(summedArea));
    atomicStore(&bvhStats[BVH_STAT_ROOT_UPPER], bitcast<u32>(box.upper.x));
    atomicStore(&bvhStats[BVH_STAT_ROOT_UPPER + 1u], bitcast<u32>(box.upper.y));
    atomicStore(&bvhStats[BVH_STAT_ROOT_UPPER + 2u], bitcast<u32>(box.upper.z));
    atomicStore(&bvhStats[BVH_STAT_GENERATION], bvhParams.generation);
    atomicAdd(&bvhStats[BVH_STAT_ROOTS_FINISHED], 1u);
}

// Dispatches are 2D so very large trees stay under the per-dimension workgroup limit.
fn bvhThreadIndex(id: vec3u, groups: vec3u) -> u32 {
    return id.y * groups.x * BVH_WORKGROUP_SIZE + id.x;
}

// Whether lane 'lane' is running, from a subgroupBallot(true) mask: bit (lane % 32)
// of the mask's word (lane / 32). Indexing the vector by a runtime value is fine
// here: it happens once per thread, not in a loop.
fn bvhLaneRunning(running: vec4u, lane: u32) -> bool {
    let word = running[lane / 32u];
    return ((word >> (lane % 32u)) & 1u) == 1u;
}

// ---- Kernels -------------------------------------------------------------------------

@compute @workgroup_size(64)
fn bvhRefitClear(@builtin(global_invocation_id) id: vec3u, @builtin(num_workgroups) groups: vec3u) {
    let node = bvhThreadIndex(id, groups);
    if (node == 0u) {
        atomicStore(&bvhStats[BVH_STAT_INCOMPLETE], 0u);
        atomicStore(&bvhStats[BVH_STAT_ROOTS_FINISHED], 0u);
        atomicStore(&bvhStats[BVH_STAT_REPAIRS], 0u);
    }
    if (node >= bvhParams.nodeCount) {
        return;
    }
    atomicStore(&bvhScratch[node], 0u);
    let base = bvhNodeWord(node);
    for (var side = 0u; side < 2u; side += 1u) {
        let slot = node * 2u + side;
        atomicStore(&bvhScratch[bvhCostWord(slot)], BVH_UNWRITTEN);
        // The missing right child of a one-primitive tree is never written, so it isn't marked either.
        if (atomicLoad(&bvhTree[base + select(BVH_LEFT_INDEX, BVH_RIGHT_INDEX, side == 1u)]) == BVH_EMPTY_CHILD) {
            continue;
        }
        let box = bvhSlotWord(slot);
        for (var offset = 0u; offset < 3u; offset += 1u) {
            atomicStore(&bvhTree[box + offset], BVH_UNWRITTEN);
            atomicStore(&bvhTree[box + BVH_MAX_OFFSET_WORDS + offset], BVH_UNWRITTEN);
        }
    }
}

@compute @workgroup_size(64)
fn bvhRefitClimb(
    @builtin(global_invocation_id) id: vec3u,
    @builtin(num_workgroups) groups: vec3u,
    @builtin(subgroup_invocation_id) lane: u32,
    @builtin(subgroup_size) laneCount: u32,
) {
    let leaf = bvhThreadIndex(id, groups);
    let hasLeaf = leaf < bvhParams.leafCount;
    var slot = BVH_NO_PARENT;   // no slot: never matches a neighbour's
    var box = bvhEmptyBox();
    if (hasLeaf) {
        slot = bvhTopology[bvhParams.nodeCount + leaf];
        box = bvhLeafBox(slot);
    }

    // Subgroup step. Every thread of the workgroup reaches these calls (no return
    // above), so they run in uniform control flow as WGSL requires. A neighbour
    // lane's value counts only if that lane is running and holds the other side
    // of the same node; nothing here depends on the subgroup size.
    let running = subgroupBallot(true);
    let slotAbove = subgroupShuffleDown(slot, 1u);
    let lowerAbove = subgroupShuffleDown(box.lower, 1u);
    let upperAbove = subgroupShuffleDown(box.upper, 1u);
    let slotBelow = subgroupShuffleUp(slot, 1u);
    if (!hasLeaf) {
        return;
    }
    let isLeft = (slot & 1u) == 0u;
    let abovePaired = isLeft && lane + 1u < laneCount && bvhLaneRunning(running, lane + 1u) && slotAbove == slot + 1u;
    let belowPaired = !isLeft && lane > 0u && bvhLaneRunning(running, lane - 1u) && slotBelow == slot - 1u;

    if (belowPaired) {
        // The lane below holds the left sibling and finishes this node; this lane only stores its box.
        bvhStoreSlot(slot, box, 0.0);
        return;
    }

    var belowArea = 0.0;   // summed inner-node half-area under the current slot
    if (abovePaired) {
        // Finish this node in registers: the right sibling's box came from the lane above.
        bvhStoreSlot(slot, box, 0.0);
        box = bvhUnion(box, BvhBox(lowerAbove, upperAbove));
        belowArea = bvhHalfArea(box);
        let parent = bvhTopology[slot >> 1u];
        if (parent == BVH_NO_PARENT) {
            bvhFinishRoot(box, belowArea);
            return;
        }
        slot = parent;
    }

    // Climb. The bound only guards against a malformed tree: a real climb ends at the root.
    for (var step = 0u; step <= bvhParams.nodeCount; step += 1u) {
        let node = slot >> 1u;
        bvhStoreSlot(slot, box, belowArea);
        if (bvhParams.leafCount == 1u) {
            // A one-primitive tree: the root has only this child.
            bvhFinishRoot(box, bvhHalfArea(box));
            return;
        }
        if (atomicAdd(&bvhScratch[node], 1u) == 0u) {
            return;   // the sibling isn't finished yet; its thread carries on from here
        }
        let sibling = slot ^ 1u;
        box = bvhUnion(box, bvhLoadSlot(sibling));
        belowArea = belowArea + bvhWaitCost(sibling) + bvhHalfArea(box);
        let parent = bvhTopology[node];
        if (parent == BVH_NO_PARENT) {
            bvhFinishRoot(box, belowArea);
            return;
        }
        slot = parent;
    }
    atomicAdd(&bvhStats[BVH_STAT_INCOMPLETE], 1u);
}

// Set by the repair workgroup's first thread, so every thread sees the same answer.
var<workgroup> bvhRepairNeeded: u32;

// Runs as one workgroup after the climb. Normally it returns at once; when a
// climb read gave up, it refits the whole tree level by level, deepest first.
// Within one workgroup, the barrier after each level makes that level's boxes
// visible to the next, so this path needs no cross-workgroup visibility.
@compute @workgroup_size(${pm})
fn bvhRefitRepair(@builtin(local_invocation_index) thread: u32) {
    if (thread == 0u) {
        bvhRepairNeeded = atomicLoad(&bvhStats[BVH_STAT_INCOMPLETE]);
    }
    if (workgroupUniformLoad(&bvhRepairNeeded) == 0u) {
        return;
    }
    if (thread == 0u) {
        atomicAdd(&bvhStats[BVH_STAT_REPAIRS], 1u);
    }
    for (var level = 0u; level < bvhParams.levelCount; level += 1u) {
        let first = bvhTopology[bvhParams.levelStartsOffset + level];
        let end = bvhTopology[bvhParams.levelStartsOffset + level + 1u];
        for (var at = first + thread; at < end; at += BVH_REPAIR_WORKGROUP_SIZE) {
            let node = bvhTopology[bvhParams.levelNodesOffset + at];
            let base = bvhNodeWord(node);
            var nodeBox = bvhEmptyBox();
            var nodeBelowArea = 0.0;
            for (var side = 0u; side < 2u; side += 1u) {
                let slot = node * 2u + side;
                let child = atomicLoad(&bvhTree[base + select(BVH_LEFT_INDEX, BVH_RIGHT_INDEX, side == 1u)]);
                if (child == BVH_EMPTY_CHILD) {
                    continue;
                }
                let count = atomicLoad(&bvhTree[base + select(BVH_LEFT_COUNT, BVH_RIGHT_COUNT, side == 1u)]);
                var box: BvhBox;
                var belowArea = 0.0;
                if (count > 0u) {
                    box = bvhLeafBox(slot);
                } else {
                    // An inner child, finished in an earlier (deeper) level.
                    box = bvhReadSlot(child * 2u);
                    belowArea = bitcast<f32>(atomicLoad(&bvhScratch[bvhCostWord(child * 2u)]));
                    if (atomicLoad(&bvhTree[bvhNodeWord(child) + BVH_RIGHT_INDEX]) != BVH_EMPTY_CHILD) {
                        box = bvhUnion(box, bvhReadSlot(child * 2u + 1u));
                        belowArea += bitcast<f32>(atomicLoad(&bvhScratch[bvhCostWord(child * 2u + 1u)]));
                    }
                    belowArea += bvhHalfArea(box);
                }
                bvhStoreSlot(slot, box, belowArea);
                nodeBox = bvhUnion(nodeBox, box);
                nodeBelowArea += belowArea;
            }
            if (bvhTopology[node] == BVH_NO_PARENT) {
                bvhFinishRoot(nodeBox, nodeBelowArea + bvhHalfArea(nodeBox));
            }
        }
        storageBarrier();
        workgroupBarrier();
    }
}
`}var ih=class{layout;device;label;pipelines=null;compiling=null;constructor(e,t=`bvh refit`){if(!oh.isSupported(e))throw Error(`@pmndrs/bvh: the GPU refit needs a device with the "subgroups" feature`);this.device=e,this.label=t;let n=e=>({type:e});this.layout=e.createBindGroupLayout({label:this.label,entries:[{binding:0,visibility:_m,buffer:n(`storage`)},{binding:1,visibility:_m,buffer:n(`read-only-storage`)},{binding:2,visibility:_m,buffer:n(`read-only-storage`)},{binding:3,visibility:_m,buffer:n(`storage`)},{binding:4,visibility:_m,buffer:n(`storage`)},{binding:5,visibility:_m,buffer:n(`uniform`)}]})}prepare(){return this.compiling??=(async()=>{let e=this.device.createShaderModule({label:this.label,code:rh()}),t=this.device.createPipelineLayout({label:this.label,bindGroupLayouts:[this.layout]}),n=n=>this.device.createComputePipelineAsync({label:`${this.label} ${n}`,layout:t,compute:{module:e,entryPoint:n}}),[r,i,a]=await Promise.all([n(`bvhRefitClear`),n(`bvhRefitClimb`),n(`bvhRefitRepair`)]);this.pipelines={clear:r,climb:i,repair:a}})(),this.compiling}get ready(){return this.pipelines!==null}get compiled(){if(!this.pipelines)throw Error(`@pmndrs/bvh: call prepare() before encode()`);return this.pipelines}};function ah(e,t,n){let r=Math.ceil(t/64);if(r===0)return;let i=Math.min(r,n);e.dispatchWorkgroups(i,Math.ceil(r/i))}var oh=class e{static isSupported(e){return e.features.has(`subgroups`)}device;label;kernels;diagnostics;topology;scratch;stats;params;statsReadback;statsState=`idle`;shape={nodeCount:0,leafCount:0};cachedGroup=null;disposed=!1;latestStats=null;constructor(t,n={}){if(!e.isSupported(t))throw Error(`@pmndrs/bvh: the GPU refit needs a device with the "subgroups" feature`);this.device=t,this.label=n.label??`bvh refit`,this.diagnostics=n.diagnostics??!1,this.kernels=n.kernels??new ih(t,this.label),this.topology=this.createStorage(`topology`,64),this.scratch=this.createStorage(`scratch`,64),this.stats=t.createBuffer({label:`${this.label} stats`,size:64,usage:eh.STORAGE|eh.COPY_SRC}),this.params=t.createBuffer({label:`${this.label} params`,size:32,usage:eh.UNIFORM|eh.COPY_DST}),this.statsReadback=t.createBuffer({label:`${this.label} stats readback`,size:64,usage:eh.MAP_READ|eh.COPY_DST})}prepare(){return this.kernels.prepare()}get ready(){return this.kernels.ready}setShape(e){let t=e.nodeCount,n=e.leafSlots.length;if(e.parentSlots.length<t)throw RangeError(`parentSlots must hold one entry per node`);let r=_s(e.parentSlots,t),i=r.levelStarts.length-1,a=t+n,o=a+r.levelStarts.length,s=Math.max(1,o+t);this.topology.size<s*4&&(this.topology.destroy(),this.topology=this.createStorage(`topology`,s*8));let c=Math.max(1,t*3);this.scratch.size<c*4&&(this.scratch.destroy(),this.scratch=this.createStorage(`scratch`,c*8));let l=new Uint32Array(s);l.set(e.parentSlots.subarray(0,t),0),l.set(e.leafSlots,t),l.set(r.levelStarts,a),l.set(r.levelNodes,o),this.device.queue.writeBuffer(this.topology,0,l);let u=new Uint32Array(mm);u.set([e.nodeWordOffset,t,n,e.generation>>>0,i,a,o]),this.device.queue.writeBuffer(this.params,0,u),this.shape={nodeCount:t,leafCount:n}}setNodeWordOffset(e){this.device.queue.writeBuffer(this.params,0,Uint32Array.of(e))}encode(e,t,n){let r=this.kernels.compiled;if(this.shape.nodeCount===0)return;let i=this.device.limits.maxComputeWorkgroupsPerDimension;e.setBindGroup(0,this.bindGroup(t,n)),e.setPipeline(r.clear),ah(e,this.shape.nodeCount,i),e.setPipeline(r.climb),ah(e,this.shape.leafCount,i),e.setPipeline(r.repair),e.dispatchWorkgroups(1)}pollStats(){this.diagnostics&&this.statsState===`copied`&&(this.statsState=`mapping`,this.statsReadback.mapAsync(th).then(()=>{if(this.disposed)return;let e=new Uint32Array(this.statsReadback.getMappedRange().slice(0));this.statsReadback.unmap(),this.latestStats=sh(e),this.statsState=`idle`},()=>{this.disposed||(this.statsState=`idle`)}))}copyStats(e){this.diagnostics&&this.statsState===`idle`&&this.shape.nodeCount>0&&(e.copyBufferToBuffer(this.stats,0,this.statsReadback,0,64),this.statsState=`copied`)}get memoryBytes(){return this.topology.size+this.scratch.size+this.stats.size+this.params.size+this.statsReadback.size}dispose(){this.disposed||(this.disposed=!0,this.topology.destroy(),this.scratch.destroy(),this.stats.destroy(),this.params.destroy(),this.statsReadback.destroy())}createStorage(e,t){return this.device.createBuffer({label:`${this.label} ${e}`,size:t,usage:eh.STORAGE|eh.COPY_DST})}bindGroup(e,t){let n=this.cachedGroup;if(n&&n.tree===e&&n.boxes===t&&n.topology===this.topology&&n.scratch===this.scratch)return n.group;let r=this.device.createBindGroup({label:this.label,layout:this.kernels.layout,entries:[{binding:0,resource:{buffer:e}},{binding:1,resource:{buffer:t}},{binding:2,resource:{buffer:this.topology}},{binding:3,resource:{buffer:this.scratch}},{binding:4,resource:{buffer:this.stats}},{binding:5,resource:{buffer:this.params}}]});return this.cachedGroup={group:r,tree:e,boxes:t,topology:this.topology,scratch:this.scratch},r}};function sh(e){let t=new Float32Array(e.buffer,e.byteOffset,e.length),n=new Float32Array([t[J.rootLower],t[J.rootLower+1],t[J.rootLower+2],t[J.rootUpper],t[J.rootUpper+1],t[J.rootUpper+2]]),r=t[J.summedHalfArea],i=[n[3]-n[0],n[4]-n[1],n[5]-n[2]],a=n[0]>n[3]?0:i[0]*i[1]+i[1]*i[2]+i[2]*i[0];return{generation:e[J.generation],rootBox:n,summedHalfArea:r,relativeCost:a>0?r/a:0,incomplete:e[J.incomplete],rootsFinished:e[J.rootsFinished],repairs:e[J.repairs]}}var ch={leafTooLarge:1,frontierFull:2,outputFull:4},lh=e=>`0x${(e>>>0).toString(16)}u`,uh=`
struct BvhwMesh {
    srcNode: u32,        // the mesh's root in the source node buffer (binary nodes)
    nodeCount: u32,      // its binary nodes
    srcTriangle: u32,    // its first triangle in the source triangle buffer (units)
    triangleCount: u32,
    dstNode: u32,        // its first wide node in the output (wide nodes); room for nodeCount
    dstTriangle: u32,    // CWBVH: its first triangle in the output's triangle region (units)
    scratchBase: u32,    // its first node in the scratch arrays (the meshes' node counts summed before it)
    mapBase: u32,        // its refit map in the output (words; WIDE_COLLAPSE_NO_MAP: none): (nodeCount + 1) * M slot words, then CWBVH's triangle order
}`,dh=0xffffffff,fh=`
const BVHW_BIG: f32 = 3.0e38;

// 2^e, exactly (e in [-126, 127]): the bits of the f32 itself, not exp2, which may be approximate.
fn bvhwPow2(e: i32) -> f32 {
    return bitcast<f32>(u32(e + 127) << 23u);
}

// The plane exponent: the smallest e in [-126, 126] with lo + 255 * 2^e at or above hi, in f32.
fn bvhwExponent(lo: f32, hi: f32) -> i32 {
    if (!(hi > lo)) {
        return -126;
    }
    var e = clamp(i32(ceil(log2((hi - lo) / 255.0))), -126, 126);
    for (var guard = 0; guard < 4 && e > -126 && lo + 255.0 * bvhwPow2(e - 1) >= hi; guard += 1) {
        e -= 1;
    }
    for (var guard = 0; guard < 8 && e < 126 && lo + 255.0 * bvhwPow2(e) < hi; guard += 1) {
        e += 1;
    }
    return e;
}

// Outward-rounded planes, checked in f32 as the walk decodes them (p + f32(q) * scale): the tightest
// plane the decode allows, searched both ways from the quotient's estimate (the CPU's quantizeMin and
// quantizeMax do the same, so both write the same bytes).
fn bvhwQuantizeMin(value: f32, p: f32, scale: f32) -> u32 {
    var q = u32(clamp(floor((value - p) / scale), 0.0, 255.0));
    for (var guard = 0u; guard < 8u && q > 0u && p + f32(q) * scale > value; guard += 1u) {
        q -= 1u;
    }
    for (var guard = 0u; guard < 8u && q < 255u && p + f32(q + 1u) * scale <= value; guard += 1u) {
        q += 1u;
    }
    return q;
}
fn bvhwQuantizeMax(value: f32, p: f32, scale: f32) -> u32 {
    var q = u32(clamp(ceil((value - p) / scale), 0.0, 255.0));
    for (var guard = 0u; guard < 8u && q < 255u && p + f32(q) * scale < value; guard += 1u) {
        q += 1u;
    }
    for (var guard = 0u; guard < 8u && q > 0u && p + f32(q - 1u) * scale >= value; guard += 1u) {
        q -= 1u;
    }
    return q;
}

fn bvhwEmpty(lo: vec3f, hi: vec3f) -> bool {
    return !all(lo <= hi) || any(abs(lo) > vec3f(BVHW_BIG)) || any(abs(hi) > vec3f(BVHW_BIG));
}
`;function ph(e,t){let n=e===`cwbvh8`?8:4,r=e===`cwbvh8`?3:0,a=e===`cwbvh8`;return`
// ---- GPU wide collapse (${e}; gpu-wide-collapse-wgsl.ts) ----
${uh}

struct BvhwParams {
    meshCount: u32,
    totalNodes: u32,        // binary nodes in the job, all meshes
    frontierCapacity: u32,
    parity: u32,            // bvhwLevel: frontier half read (parity) and written (1 - parity)
    outputNodeWords: u32,   // words of the output's node region (the triangle region follows)
    level: u32,
    pad0: u32,
    pad1: u32,
}

const M: u32 = ${n}u;
const LEAF_LIMIT: u32 = ${r}u;
const NODE_WORDS: u32 = 16u;
const WIDE_WORDS: u32 = ${a?20:16}u;
const UNIT_WORDS: u32 = ${t}u;
const F_STRIDE: u32 = ${n+6}u;
const EMPTY_CHILD: u32 = ${lh(i)};
const LEAF_SLOT: u32 = 0x80000000u;   // a vnode with this bit is a leaf slot: (node << 1) | side
const USED_DONE: u32 = 8u;
const CONTIG: u32 = 2u;
const ASLEAF: u32 = 4u;
const C_LEAF: f32 = 0.8;
const BIG: f32 = 3.0e38;
const CONTROL_HEADER: u32 = 4u;
const COUNTER_WORDS: u32 = 4u;
const PROBLEM_LEAF: u32 = ${ch.leafTooLarge}u;
const PROBLEM_FRONTIER: u32 = ${ch.frontierFull}u;
const PROBLEM_OUTPUT: u32 = ${ch.outputFull}u;
const NO_MAP: u32 = ${lh(dh)};
const MAP_NO_SLOT: u32 = ${lh(fi)};
const MAP_ROOT: u32 = ${lh(pi)};
const SELF_REF: u32 = 0xffffffffu;

@group(0) @binding(0) var<storage, read> bvhwNodes: array<u32>;
@group(0) @binding(1) var<storage, read> bvhwTriangles: array<u32>;
@group(0) @binding(2) var<storage, read> bvhwMeshes: array<BvhwMesh>;
@group(0) @binding(3) var<storage, read_write> bvhwF: array<f32>;
@group(0) @binding(4) var<storage, read_write> bvhwU: array<u32>;
@group(0) @binding(5) var<storage, read_write> bvhwOut: array<u32>;
@group(0) @binding(6) var<storage, read_write> bvhwControl: array<atomic<u32>>;
@group(0) @binding(7) var<storage, read_write> bvhwFrontier: array<vec4u>;
@group(0) @binding(8) var<uniform> bvhwParams: BvhwParams;
@group(0) @binding(9) var<storage, read_write> bvhwIndirect: array<u32>;

// The mesh holding scratch node 'node' (scratch bases ascend with the mesh index).
fn bvhwMeshOf(node: u32) -> u32 {
    var low = 0u;
    var high = bvhwParams.meshCount;
    while (high - low > 1u) {
        let middle = (low + high) / 2u;
        if (bvhwMeshes[middle].scratchBase <= node) {
            low = middle;
        } else {
            high = middle;
        }
    }
    return low;
}

fn bvhwWord(node: u32, word: u32) -> u32 {
    return bvhwNodes[node * NODE_WORDS + word];
}

// Child 'side' of global node 'node': its box (min, max).
fn bvhwChildMin(node: u32, side: u32) -> vec3f {
    let at = node * NODE_WORDS + side * 8u;
    return vec3f(bitcast<f32>(bvhwNodes[at]), bitcast<f32>(bvhwNodes[at + 1u]), bitcast<f32>(bvhwNodes[at + 2u]));
}
fn bvhwChildMax(node: u32, side: u32) -> vec3f {
    let at = node * NODE_WORDS + side * 8u + 4u;
    return vec3f(bitcast<f32>(bvhwNodes[at]), bitcast<f32>(bvhwNodes[at + 1u]), bitcast<f32>(bvhwNodes[at + 2u]));
}
fn bvhwChildIndex(node: u32, side: u32) -> u32 {
    return bvhwWord(node, select(3u, 7u, side == 1u));
}
fn bvhwChildCount(node: u32, side: u32) -> u32 {
    return bvhwWord(node, select(11u, 15u, side == 1u));
}

fn bvhwHalfArea(lo: vec3f, hi: vec3f) -> f32 {
    let e = max(hi - lo, vec3f(0.0));
    return e.x * e.y + e.y * e.z + e.z * e.x;
}

// ---- The dynamic program -----------------------------------------------------------

// The cost of child 'side' of source node 'node' spread over i + 1 slots (i in 0..M-1); a leaf takes
// one slot whatever it is offered. 'scratch' is the mesh's scratch base.
fn bvhwChildCost(node: u32, scratch: u32, side: u32, i: u32) -> f32 {
    let count = bvhwChildCount(node, side);
    if (count > 0u) {
        return bvhwHalfArea(bvhwChildMin(node, side), bvhwChildMax(node, side)) * (C_LEAF + f32(count));
    }
    return bvhwF[(scratch + bvhwChildIndex(node, side)) * F_STRIDE + i];
}

@compute @workgroup_size(64)
fn bvhwCost(@builtin(global_invocation_id) id: vec3u, @builtin(num_workgroups) groups: vec3u) {
    // g: the node in the scratch arrays; node: the same node in the source buffer.
    let g = id.y * groups.x * 64u + id.x;
    if (g >= bvhwParams.totalNodes) {
        return;
    }
    let mesh = bvhwMeshes[bvhwMeshOf(g)];
    let scratch = mesh.scratchBase;
    let node = mesh.srcNode + (g - scratch);
    let info = g * 4u;
    if ((bvhwU[info + 3u] & USED_DONE) != 0u) {
        return;
    }
    // A single-triangle tree's root: nothing to cost (the decode puts its leaf under a root of its own).
    if (bvhwChildIndex(node, 1u) == EMPTY_CHILD) {
        bvhwU[info + 3u] = USED_DONE;
        return;
    }
    var subFirst = array<u32, 2>(0u, 0u);
    var subCount = array<u32, 2>(0u, 0u);
    var flags = array<u32, 2>(0u, 0u);
    for (var side = 0u; side < 2u; side += 1u) {
        let count = bvhwChildCount(node, side);
        let index = bvhwChildIndex(node, side);
        if (count > 0u) {
            subFirst[side] = index;
            subCount[side] = count;
            flags[side] = CONTIG | ASLEAF;
            continue;
        }
        let childInfo = (scratch + index) * 4u;
        if ((bvhwU[childInfo + 3u] & USED_DONE) == 0u) {
            return;   // a child not done yet: try again in the next dispatch
        }
        subFirst[side] = bvhwU[childInfo + 1u];
        subCount[side] = bvhwU[childInfo + 2u];
        flags[side] = bvhwU[childInfo + 3u];
    }
    let lo = min(bvhwChildMin(node, 0u), bvhwChildMin(node, 1u));
    let hi = max(bvhwChildMax(node, 0u), bvhwChildMax(node, 1u));
    let sa = bvhwHalfArea(lo, hi);
    let count = subCount[0] + subCount[1];
    let first = min(subFirst[0], subFirst[1]);
    var nodeFlags = 0u;
    if ((flags[0] & flags[1] & CONTIG) != 0u && first + count == max(subFirst[0] + subCount[0], subFirst[1] + subCount[1])) {
        nodeFlags = CONTIG;
    }
    let f = g * F_STRIDE;
    bvhwF[f + M] = lo.x;
    bvhwF[f + M + 1u] = lo.y;
    bvhwF[f + M + 2u] = lo.z;
    bvhwF[f + M + 3u] = hi.x;
    bvhwF[f + M + 4u] = hi.y;
    bvhwF[f + M + 5u] = hi.z;
    bvhwU[info + 1u] = first;
    bvhwU[info + 2u] = count;
    // tinybvh's CombineLeafs(3), which BVH8_CWBVH::Build runs before the collapse: a subtree of at most
    // LEAF_LIMIT contiguous triangles is one leaf, whatever the costs say.
    if (LEAF_LIMIT > 0u && (nodeFlags & CONTIG) != 0u && count <= LEAF_LIMIT) {
        let leafCost = sa * (C_LEAF + f32(count));
        for (var i = 0u; i < M; i += 1u) {
            bvhwF[f + i] = leafCost;
        }
        bvhwU[info] = 0u;
        bvhwU[info + 3u] = CONTIG | ASLEAF | USED_DONE;
        return;
    }
    var cost: array<f32, ${n}>;
    var dist = 0u;
    for (var i = 2u; i <= M; i += 1u) {
        var best = BIG;
        var bestK = 1u;
        for (var k = 1u; k < i; k += 1u) {
            let c = bvhwChildCost(node, scratch, 0u, k - 1u) + bvhwChildCost(node, scratch, 1u, i - k - 1u);
            if (c < best) {
                best = c;
                bestK = k;
            }
        }
        cost[i - 1u] = best;
        dist |= bestK << (4u * (i - 1u));
    }
    let cNode = sa + cost[M - 1u];
    var cLeaf = BIG;
    if ((nodeFlags & CONTIG) != 0u && count <= LEAF_LIMIT) {
        cLeaf = sa * (C_LEAF + f32(count));
    }
    if (cLeaf < cNode) {
        cost[0] = cLeaf;
        nodeFlags |= ASLEAF;
    } else {
        cost[0] = cNode;
    }
    for (var i = 2u; i <= M; i += 1u) {
        if (cost[0] < cost[i - 1u]) {
            cost[i - 1u] = cost[0];
            dist &= ~(15u << (4u * (i - 1u)));   // 0: a single slot
        }
    }
    for (var i = 0u; i < M; i += 1u) {
        bvhwF[f + i] = cost[i];
    }
    bvhwU[info] = dist;
    bvhwU[info + 3u] = nodeFlags | USED_DONE;
}

// ---- One wide level: decode and pack -------------------------------------------------

// A decoded child: its box, and either an inner binary node (local index) or a leaf range.
struct BvhwTerm {
    lo: vec3f,
    hi: vec3f,
    node: u32,       // inner: the binary node it stands for (mesh-local); leaf: 0xffffffff
    first: u32,      // leaf: mesh-local first triangle
    count: u32,      // leaf: triangles
}

// The vnode (inner binary node, or leaf slot) for child 'side' of local node 'n'.
fn bvhwChildVnode(base: u32, n: u32, side: u32) -> u32 {
    if (bvhwChildCount(base + n, side) > 0u) {
        return LEAF_SLOT | (n << 1u) | side;
    }
    return bvhwChildIndex(base + n, side);
}

// The vnode a decode reference stands for: child 'side' of local node 'n' for (n << 1) | side, or 'src'.
fn bvhwRefVnode(base: u32, src: u32, reference: u32) -> u32 {
    if (reference == SELF_REF) {
        return src;
    }
    return bvhwChildVnode(base, reference >> 1u, reference & 1u);
}

fn bvhwTermOf(base: u32, scratch: u32, vnode: u32) -> BvhwTerm {
    if ((vnode & LEAF_SLOT) != 0u) {
        let n = (vnode & ~LEAF_SLOT) >> 1u;
        let side = vnode & 1u;
        return BvhwTerm(bvhwChildMin(base + n, side), bvhwChildMax(base + n, side), 0xffffffffu, bvhwChildIndex(base + n, side), bvhwChildCount(base + n, side));
    }
    let f = (scratch + vnode) * F_STRIDE;
    let lo = vec3f(bvhwF[f + M], bvhwF[f + M + 1u], bvhwF[f + M + 2u]);
    let hi = vec3f(bvhwF[f + M + 3u], bvhwF[f + M + 4u], bvhwF[f + M + 5u]);
    let info = (scratch + vnode) * 4u;
    if ((bvhwU[info + 3u] & ASLEAF) != 0u) {
        return BvhwTerm(lo, hi, 0xffffffffu, bvhwU[info + 1u], bvhwU[info + 2u]);
    }
    return BvhwTerm(lo, hi, vnode, 0u, 0u);
}

${fh}
fn bvhwOutput(word: u32, value: u32) {
    bvhwOut[word] = value;
}

@compute @workgroup_size(64)
fn bvhwLevel(@builtin(global_invocation_id) id: vec3u) {
    let parity = bvhwParams.parity;
    let length = atomicLoad(&bvhwControl[parity]);
    if (id.x >= length) {
        return;
    }
    let entry = bvhwFrontier[parity * bvhwParams.frontierCapacity + id.x];
    let meshIndex = entry.x;
    let src = entry.y;           // the binary node this wide node stands for (mesh-local), or a leaf slot for a one-leaf root
    let address = entry.z;       // its wide node, mesh-local
    let need = entry.w;          // BVH4: stack entries above it; CWBVH: its depth - 1
    let mesh = bvhwMeshes[meshIndex];
    let base = mesh.srcNode;
    let scratch = mesh.scratchBase;
    let counters = CONTROL_HEADER + meshIndex * COUNTER_WORDS;

    // The decode walk (DecodeWalk): the binary nodes that become this node's children, in order.
    // Tasks and terms are references: child 'side' of binary node 'n' is (n << 1) | side, whose box is at
    // word ref * 8 of the binary nodes (the refit map's slot word); SELF_REF is 'src' itself.
    var terms: array<u32, ${n}>;
    var termCount = 0u;
    if ((src & LEAF_SLOT) == 0u && bvhwChildIndex(base + src, 1u) == EMPTY_CHILD) {
        terms[0] = src << 1u;   // a single-triangle tree: its leaf under the root (tinybvh adds the level)
        termCount = 1u;
    } else {
        var task: array<u32, ${n+2}>;
        var taskSlots: array<u32, ${n+2}>;
        var tasks = 1u;
        task[0] = SELF_REF;
        taskSlots[0] = M;
        loop {
            if (tasks == 0u) {
                break;
            }
            tasks -= 1u;
            let reference = task[tasks];
            let slots = taskSlots[tasks];
            let c = bvhwRefVnode(base, src, reference);
            if ((c & LEAF_SLOT) == 0u && slots > 1u) {
                let k = (bvhwU[(scratch + c) * 4u] >> (4u * (slots - 1u))) & 15u;
                if (k != 0u) {
                    // Right first, so left pops first.
                    task[tasks] = (c << 1u) | 1u;
                    taskSlots[tasks] = slots - k;
                    tasks += 1u;
                    task[tasks] = c << 1u;
                    taskSlots[tasks] = k;
                    tasks += 1u;
                    continue;
                }
            }
            if (termCount < M) {
                terms[termCount] = reference;
                termCount += 1u;
            }
        }
    }

    // The node's corner: the union of its children's boxes, and the plane scale per axis.
    var boxLo: array<vec3f, ${n}>;
    var boxHi: array<vec3f, ${n}>;
    var nodes: array<u32, ${n}>;
    var firsts: array<u32, ${n}>;
    var counts: array<u32, ${n}>;
    var lo = vec3f(BIG);
    var hi = vec3f(-BIG);
    for (var j = 0u; j < termCount; j += 1u) {
        let term = bvhwTermOf(base, scratch, bvhwRefVnode(base, src, terms[j]));
        boxLo[j] = term.lo;
        boxHi[j] = term.hi;
        nodes[j] = term.node;
        firsts[j] = term.first;
        counts[j] = term.count;
        if (!bvhwEmpty(term.lo, term.hi)) {
            lo = min(lo, term.lo);
            hi = max(hi, term.hi);
        }
    }
    let emptyAxis = lo > hi;
    lo = select(lo, vec3f(0.0), emptyAxis);
    hi = select(hi, vec3f(0.0), emptyAxis);
    let exponent = vec3i(bvhwExponent(lo.x, hi.x), bvhwExponent(lo.y, hi.y), bvhwExponent(lo.z, hi.z));
    let scale = vec3f(bvhwPow2(exponent.x), bvhwPow2(exponent.y), bvhwPow2(exponent.z));

    // Slots: BVH4 in decode order; CWBVH by tinybvh's greedy octant assignment.
    var slotOf: array<u32, ${n}>;
    for (var j = 0u; j < M; j += 1u) {
        slotOf[j] = j;
    }
    ${a?`{
        let centroid = (lo + hi) * 0.5;
        var assigned = 0u;     // bit per child
        var taken = 0u;        // bit per slot
        loop {
            var minCost = BIG;
            var minSlot = 8u;
            var minChild = 8u;
            for (var s = 0u; s < 8u; s += 1u) {
                if ((taken & (1u << s)) != 0u) {
                    continue;
                }
                for (var j = 0u; j < termCount; j += 1u) {
                    if ((assigned & (1u << j)) != 0u) {
                        continue;
                    }
                    let d = (boxLo[j] + boxHi[j]) * 0.5 - centroid;
                    let cost = select(d.x, -d.x, (s & 4u) != 0u) + select(d.y, -d.y, (s & 2u) != 0u) + select(d.z, -d.z, (s & 1u) != 0u);
                    if (cost < minCost) {
                        minCost = cost;
                        minSlot = s;
                        minChild = j;
                    }
                }
            }
            if (minSlot == 8u) {
                break;
            }
            taken |= 1u << minSlot;
            assigned |= 1u << minChild;
            slotOf[minChild] = minSlot;
        }
        // Children left over (no finite cost) take the first free slots.
        for (var j = 0u; j < termCount; j += 1u) {
            if ((assigned & (1u << j)) != 0u) {
                continue;
            }
            for (var s = 0u; s < 8u; s += 1u) {
                if ((taken & (1u << s)) == 0u) {
                    taken |= 1u << s;
                    assigned |= 1u << j;
                    slotOf[j] = s;
                    break;
                }
            }
        }
    }`:``}

    // Inner children: one consecutive block of wide nodes (in slot order for CWBVH).
    var innerCount = 0u;
    var leafTriangles = 0u;
    for (var j = 0u; j < termCount; j += 1u) {
        if (nodes[j] != 0xffffffffu) {
            innerCount += 1u;
        } else {
            leafTriangles += counts[j];
            if (counts[j] > ${a?3:8}u) {
                atomicOr(&bvhwControl[2], PROBLEM_LEAF);
            }
        }
    }
    var childBase = 0u;
    if (innerCount > 0u) {
        childBase = atomicAdd(&bvhwControl[counters], innerCount);
        if (childBase + innerCount > mesh.nodeCount + 1u) {
            atomicOr(&bvhwControl[2], PROBLEM_OUTPUT);
            return;
        }
    }
    ${a?`var triangleBase = 0u;
    if (leafTriangles > 0u) {
        triangleBase = atomicAdd(&bvhwControl[counters + 1u], leafTriangles);
    }`:``}
    ${a?`atomicMax(&bvhwControl[counters + 2u], need + 1u);`:`let needHere = need + innerCount;
    atomicMax(&bvhwControl[counters + 2u], needHere);`}

    let out = (mesh.dstNode + address) * WIDE_WORDS;
    if (out + WIDE_WORDS > bvhwParams.outputNodeWords) {
        atomicOr(&bvhwControl[2], PROBLEM_OUTPUT);
        return;
    }
    // Planes, a byte per child, and the children.
    var planes: array<u32, 12>;   // BVH4: x/y/z min, x/y/z max words; CWBVH: two words each
    for (var w = 0u; w < 12u; w += 1u) {
        planes[w] = 0u;
    }
    var inner = 0u;
    var leafOffset = 0u;
    var imask = 0u;
    var meta0 = 0u;
    var meta1 = 0u;
    let mapped = mesh.mapBase != NO_MAP;
    let mapOrder = mesh.mapBase + (mesh.nodeCount + 1u) * M;
    // The refit map's slot words. A loop of its own: the same writes inside the packing loop below broke
    // BVH4's child words on Apple's compiler (Chrome, Metal), though no thread ran them.
    if (mapped) {
        let mapSlots = mesh.mapBase + address * M;
        for (var s = 0u; s < M; s += 1u) {
            bvhwOut[mapSlots + s] = MAP_NO_SLOT;
        }
        for (var j = 0u; j < termCount; j += 1u) {
            // Only the mesh's root can come out as its own child (a combined root of at most 3 triangles).
            bvhwOut[mapSlots + slotOf[j]] = select(terms[j] * 8u, select(MAP_NO_SLOT, MAP_ROOT, src == 0u), terms[j] == SELF_REF);
        }
    }
    // Visit children in slot order, so CWBVH's inner children and leaf triangles follow their slots.
    for (var s = 0u; s < M; s += 1u) {
        var j = M;
        for (var t = 0u; t < termCount; t += 1u) {
            if (slotOf[t] == s) {
                j = t;
            }
        }
        if (j == M) {
            continue;
        }
        var q = array<u32, 6>(255u, 255u, 255u, 0u, 0u, 0u);
        if (!bvhwEmpty(boxLo[j], boxHi[j])) {
            q[0] = bvhwQuantizeMin(boxLo[j].x, lo.x, scale.x);
            q[1] = bvhwQuantizeMin(boxLo[j].y, lo.y, scale.y);
            q[2] = bvhwQuantizeMin(boxLo[j].z, lo.z, scale.z);
            q[3] = bvhwQuantizeMax(boxHi[j].x, lo.x, scale.x);
            q[4] = bvhwQuantizeMax(boxHi[j].y, lo.y, scale.y);
            q[5] = bvhwQuantizeMax(boxHi[j].z, lo.z, scale.z);
        }
        ${a?`for (var k = 0u; k < 6u; k += 1u) {
            planes[k * 2u + (s >> 2u)] |= q[k] << (8u * (s & 3u));
        }
        var metaByte = 0u;
        if (nodes[j] != 0xffffffffu) {
            let childAddress = childBase + inner;
            inner += 1u;
            imask |= 1u << s;
            metaByte = (1u << 5u) | (24u + s);
            let slot = atomicAdd(&bvhwControl[1u - parity], 1u);
            if (slot >= bvhwParams.frontierCapacity) {
                atomicOr(&bvhwControl[2], PROBLEM_FRONTIER);
            } else {
                bvhwFrontier[(1u - parity) * bvhwParams.frontierCapacity + slot] = vec4u(meshIndex, nodes[j], childAddress, need + 1u);
            }
        } else {
            let count = counts[j];
            let unary = select(select(7u, 3u, count == 2u), 1u, count == 1u);
            metaByte = (unary << 5u) | leafOffset;
            // The leaf's triangles, copied into slot order.
            let triangleOut = bvhwParams.outputNodeWords + (mesh.dstTriangle + triangleBase + leafOffset) * UNIT_WORDS;
            for (var k = 0u; k < count * UNIT_WORDS; k += 1u) {
                bvhwOut[triangleOut + k] = bvhwTriangles[(mesh.srcTriangle + firsts[j]) * UNIT_WORDS + k];
            }
            if (mapped) {
                for (var k = 0u; k < count; k += 1u) {
                    bvhwOut[mapOrder + triangleBase + leafOffset + k] = firsts[j] + k;
                }
            }
            leafOffset += count;
        }
        if (s < 4u) {
            meta0 |= metaByte << (8u * s);
        } else {
            meta1 |= metaByte << (8u * (s - 4u));
        }`:`for (var k = 0u; k < 6u; k += 1u) {
            planes[k] |= q[k] << (8u * s);
        }
        var info = 0u;
        if (nodes[j] != 0xffffffffu) {
            let childAddress = childBase + inner;
            inner += 1u;
            info = childAddress;
            let slot = atomicAdd(&bvhwControl[1u - parity], 1u);
            if (slot >= bvhwParams.frontierCapacity) {
                atomicOr(&bvhwControl[2], PROBLEM_FRONTIER);
            } else {
                bvhwFrontier[(1u - parity) * bvhwParams.frontierCapacity + slot] = vec4u(meshIndex, nodes[j], childAddress, needHere - 1u);
            }
        } else {
            info = ${lh(L.leafBit)} | ((counts[j] - 1u) << ${L.countShift}u) | firsts[j];
        }
        bvhwOutput(out + 12u + s, info);`}
    }
    ${a?`bvhwOutput(out, bitcast<u32>(lo.x));
    bvhwOutput(out + 1u, bitcast<u32>(lo.y));
    bvhwOutput(out + 2u, bitcast<u32>(lo.z));
    bvhwOutput(out + 3u, u32(exponent.x + 127) | (u32(exponent.y + 127) << 8u) | (u32(exponent.z + 127) << 16u) | (imask << 24u));
    bvhwOutput(out + 4u, childBase);
    bvhwOutput(out + 5u, triangleBase);
    bvhwOutput(out + 6u, meta0);
    bvhwOutput(out + 7u, meta1);
    // Plane words 8-19: lo x, lo y, lo z, hi x, hi y, hi z, two words each.
    for (var w = 0u; w < 12u; w += 1u) {
        bvhwOutput(out + 8u + w, planes[w]);
    }`:`bvhwOutput(out, bitcast<u32>(lo.x));
    bvhwOutput(out + 1u, bitcast<u32>(lo.y));
    bvhwOutput(out + 2u, bitcast<u32>(lo.z));
    bvhwOutput(out + 3u, planes[0]);
    bvhwOutput(out + 4u, bitcast<u32>(scale.x));
    bvhwOutput(out + 5u, bitcast<u32>(scale.y));
    bvhwOutput(out + 6u, bitcast<u32>(scale.z));
    bvhwOutput(out + 7u, planes[3]);
    bvhwOutput(out + 8u, planes[1]);
    bvhwOutput(out + 9u, planes[4]);
    bvhwOutput(out + 10u, planes[2]);
    bvhwOutput(out + 11u, planes[5]);
    // Child words: empty slots stay 0 (the output is cleared before the collapse).`}
}

// One thread: the frontier just written becomes the next level's indirect dispatch; the one just read is cleared.
@compute @workgroup_size(1)
fn bvhwArgs() {
    let parity = bvhwParams.parity;
    let next = min(atomicLoad(&bvhwControl[1u - parity]), bvhwParams.frontierCapacity);
    bvhwIndirect[0] = (next + 63u) / 64u;
    bvhwIndirect[1] = 1u;
    bvhwIndirect[2] = 1u;
    atomicStore(&bvhwControl[parity], 0u);
}
`}var mh=e=>`0x${(e>>>0).toString(16)}u`;function hh(e){let t=mi(e),n=e===`cwbvh8`,r=dn,i=R;return`
// ---- GPU wide refit pack (${e}; gpu-wide-refit.ts) ----
struct BvhwRefitParams {
    nodeCount: u32,    // wide nodes to pack
    wideWord: u32,     // the first one's word in the target
    pad0: u32,
    pad1: u32,
}

struct BvhwRefitBox {
    lo: vec3f,
    hi: vec3f,
}

@group(0) @binding(0) var<storage, read> bvhwrBinary: array<u32>;
@group(0) @binding(1) var<storage, read> bvhwrSlots: array<u32>;
@group(0) @binding(2) var<storage, read_write> bvhwrWide: array<u32>;
@group(0) @binding(3) var<uniform> bvhwrParams: BvhwRefitParams;

const M: u32 = ${t}u;
const WIDE_WORDS: u32 = ${n?20:16}u;
const NO_SLOT: u32 = ${mh(fi)};
const ROOT_SLOT: u32 = ${mh(pi)};
${fh}
${st}

fn bvhwrVec(word: u32) -> vec3f {
    return vec3f(bitcast<f32>(bvhwrBinary[word]), bitcast<f32>(bvhwrBinary[word + 1u]), bitcast<f32>(bvhwrBinary[word + 2u]));
}

// A slot's box: a child box of the binary nodes (min at 'word', max 4 words on), or the root's (its children's union).
fn bvhwrBoxOf(word: u32) -> BvhwRefitBox {
    if (word == ROOT_SLOT) {
        return BvhwRefitBox(min(bvhwrVec(0u), bvhwrVec(8u)), max(bvhwrVec(4u), bvhwrVec(12u)));
    }
    return BvhwRefitBox(bvhwrVec(word), bvhwrVec(word + 4u));
}

@compute @workgroup_size(64)
fn bvhwRefitPack(
    @builtin(workgroup_id) workgroup: vec3u,
    @builtin(num_workgroups) groups: vec3u,
    @builtin(local_invocation_index) localIndex: u32,
) {
    let node = flatWorkgroupIndex(workgroup, groups) * 64u + localIndex;
    if (node >= bvhwrParams.nodeCount) {
        return;
    }
    // The corner: the union of the children's boxes (an axis no child covers is 0), as the collapse writes it.
    var boxLo: array<vec3f, ${t}>;
    var boxHi: array<vec3f, ${t}>;
    var used = 0u;
    var lo = vec3f(BVHW_BIG);
    var hi = vec3f(-BVHW_BIG);
    for (var s = 0u; s < M; s += 1u) {
        let word = bvhwrSlots[node * M + s];
        if (word == NO_SLOT) {
            continue;
        }
        let box = bvhwrBoxOf(word);
        boxLo[s] = box.lo;
        boxHi[s] = box.hi;
        used |= 1u << s;
        if (!bvhwEmpty(box.lo, box.hi)) {
            lo = min(lo, box.lo);
            hi = max(hi, box.hi);
        }
    }
    let emptyAxis = lo > hi;
    lo = select(lo, vec3f(0.0), emptyAxis);
    hi = select(hi, vec3f(0.0), emptyAxis);
    let exponent = vec3i(bvhwExponent(lo.x, hi.x), bvhwExponent(lo.y, hi.y), bvhwExponent(lo.z, hi.z));
    let scale = vec3f(bvhwPow2(exponent.x), bvhwPow2(exponent.y), bvhwPow2(exponent.z));
    // Planes: lo x, y, z, hi x, y, z (${n?`two words each, a byte per slot`:`one word each, a byte per child`}); an unused slot's are 0.
    var planes: array<u32, 12>;
    for (var w = 0u; w < 12u; w += 1u) {
        planes[w] = 0u;
    }
    for (var s = 0u; s < M; s += 1u) {
        if ((used & (1u << s)) == 0u) {
            continue;
        }
        var q = array<u32, 6>(255u, 255u, 255u, 0u, 0u, 0u);
        if (!bvhwEmpty(boxLo[s], boxHi[s])) {
            q[0] = bvhwQuantizeMin(boxLo[s].x, lo.x, scale.x);
            q[1] = bvhwQuantizeMin(boxLo[s].y, lo.y, scale.y);
            q[2] = bvhwQuantizeMin(boxLo[s].z, lo.z, scale.z);
            q[3] = bvhwQuantizeMax(boxHi[s].x, lo.x, scale.x);
            q[4] = bvhwQuantizeMax(boxHi[s].y, lo.y, scale.y);
            q[5] = bvhwQuantizeMax(boxHi[s].z, lo.z, scale.z);
        }
        for (var k = 0u; k < 6u; k += 1u) {
            ${n?`planes[k * 2u + (s >> 2u)] |= q[k] << (8u * (s & 3u));`:`planes[k] |= q[k] << (8u * s);`}
        }
    }
    let out = bvhwrParams.wideWord + node * WIDE_WORDS;
    bvhwrWide[out + ${n?i.p:r.min}u] = bitcast<u32>(lo.x);
    bvhwrWide[out + ${n?i.p:r.min}u + 1u] = bitcast<u32>(lo.y);
    bvhwrWide[out + ${n?i.p:r.min}u + 2u] = bitcast<u32>(lo.z);
    ${n?`// The exponents, keeping the imask byte; the bases and meta stay.
    let imask = bvhwrWide[out + ${i.exponentsAndImask}u] & 0xff000000u;
    bvhwrWide[out + ${i.exponentsAndImask}u] = u32(exponent.x + 127) | (u32(exponent.y + 127) << 8u) | (u32(exponent.z + 127) << 16u) | imask;
    let planeWords = array<u32, 6>(${i.xMin}u, ${i.yMin}u, ${i.zMin}u, ${i.xMax}u, ${i.yMax}u, ${i.zMax}u);
    for (var k = 0u; k < 6u; k += 1u) {
        bvhwrWide[out + planeWords[k]] = planes[k * 2u];
        bvhwrWide[out + planeWords[k] + 1u] = planes[k * 2u + 1u];
    }`:`bvhwrWide[out + ${r.scale}u] = bitcast<u32>(scale.x);
    bvhwrWide[out + ${r.scale}u + 1u] = bitcast<u32>(scale.y);
    bvhwrWide[out + ${r.scale}u + 2u] = bitcast<u32>(scale.z);
    bvhwrWide[out + ${r.xMin}u] = planes[0];
    bvhwrWide[out + ${r.yMin}u] = planes[1];
    bvhwrWide[out + ${r.zMin}u] = planes[2];
    bvhwrWide[out + ${r.xMax}u] = planes[3];
    bvhwrWide[out + ${r.yMax}u] = planes[4];
    bvhwrWide[out + ${r.zMax}u] = planes[5];
    // The child words stay.`}
}
`}var gh=class{format;device;label;compiled=null;compiling=null;constructor(e,t,n=`wide refit`){this.device=e,this.format=t,this.label=n}prepare(){return this.compiling??=(async()=>{let e=this.device.createShaderModule({label:`${this.label} ${this.format}`,code:hh(this.format)});this.compiled=await this.device.createComputePipelineAsync({label:`${this.label} ${this.format} pack`,layout:`auto`,compute:{module:e,entryPoint:`bvhwRefitPack`}})})(),this.compiling}get pipeline(){return this.compiled}},_h=64,Y={COPY_DST:8,UNIFORM:64,STORAGE:128};function eg(){let e=o;return`
struct MeshRefitParams {
    triangleCount: u32,
    triangleWordOffset: u32,   // where the mesh's first triangle record starts, in words
    vertexCount: u32,
    positionStride: u32,       // floats from one vertex to the next
    positionOffset: u32,       // float index of vertex 0's x
    indexFormat: u32,          // 0: a plain triangle list, 16 or 32: index bits
    indexOffset: u32,          // in indices, not bytes
    boxOrdered: u32,           // 1: slot k's box goes to refitBoxOrder[k] (a CWBVH tree's leaf order), 0: to k
}

@group(0) @binding(0) var<storage, read_write> refitTriangles: array<u32>;
@group(0) @binding(1) var<storage, read> refitPositions: array<f32>;
@group(0) @binding(2) var<storage, read> refitIndices: array<u32>;
// Two per triangle slot, in tree order: (min.xyz, 0), (max.xyz, 0). The refit reads them.
@group(0) @binding(3) var<storage, read_write> refitBoxes: array<vec4f>;
@group(0) @binding(4) var<uniform> refitParams: MeshRefitParams;
// The binary tree's slot of each record (wide trees whose records are in another order); a dummy when boxOrdered is 0.
@group(0) @binding(8) var<storage, read> refitBoxOrder: array<u32>;

const REFIT_WORKGROUP_SIZE: u32 = ${_h}u;
const REFIT_TRIANGLE_WORDS: u32 = 12u;
const REFIT_CORNER_STRIDE: u32 = ${e.vertex1-e.vertex0}u;
const REFIT_ORIGINAL_INDEX: u32 = ${e.originalIndex}u;
const REFIT_INDEX_UINT16: u32 = ${K.uint16}u;
const REFIT_INDEX_UINT32: u32 = ${K.uint32}u;
${st}

// Where record 'slot''s box goes: the binary tree's slot of that triangle.
fn refitBoxSlot(slot: u32) -> u32 {
    if (refitParams.boxOrdered != 0u) {
        return refitBoxOrder[slot];
    }
    return slot;
}

fn refitVertexOf(original: u32, corner: u32) -> u32 {
    let entry = refitParams.indexOffset + original * 3u + corner;
    var vertex = original * 3u + corner;
    if (refitParams.indexFormat == REFIT_INDEX_UINT32) {
        vertex = refitIndices[entry];
    } else if (refitParams.indexFormat == REFIT_INDEX_UINT16) {
        vertex = (refitIndices[entry >> 1u] >> ((entry & 1u) * 16u)) & 0xffffu;
    }
    // The indices were checked when the tree was built; this only keeps a bad buffer's reads in range.
    return min(vertex, max(refitParams.vertexCount, 1u) - 1u);
}

@compute @workgroup_size(${_h})
fn meshRefitTriangles(
    @builtin(workgroup_id) workgroup: vec3u,
    @builtin(num_workgroups) groups: vec3u,
    @builtin(local_invocation_index) localIndex: u32,
) {
    let slot = flatWorkgroupIndex(workgroup, groups) * REFIT_WORKGROUP_SIZE + localIndex;
    if (slot >= refitParams.triangleCount) {
        return;
    }
    let base = refitParams.triangleWordOffset + slot * REFIT_TRIANGLE_WORDS;
    let original = refitTriangles[base + REFIT_ORIGINAL_INDEX];
    var lower = vec3f(0x1.fffffep+127f);
    var upper = vec3f(-0x1.fffffep+127f);
    for (var corner = 0u; corner < 3u; corner += 1u) {
        let at = refitParams.positionOffset + refitVertexOf(original, corner) * refitParams.positionStride;
        let position = vec3f(refitPositions[at], refitPositions[at + 1u], refitPositions[at + 2u]);
        let word = base + corner * REFIT_CORNER_STRIDE;
        refitTriangles[word] = bitcast<u32>(position.x);
        refitTriangles[word + 1u] = bitcast<u32>(position.y);
        refitTriangles[word + 2u] = bitcast<u32>(position.z);
        lower = min(lower, position);
        upper = max(upper, position);
    }
    let boxSlot = refitBoxSlot(slot);
    refitBoxes[boxSlot * 2u] = vec4f(lower, 0.0);
    refitBoxes[boxSlot * 2u + 1u] = vec4f(upper, 0.0);
}
${tg}`}var tg=`
struct MeshRefitIndexedParams {
    vertexBase: u32,           // the mesh's first vertex in the scene's positions
    sceneStride: u32,          // floats per scene vertex: 4 (vec4) or 3 (packed)
    unused0: u32,
    unused1: u32,
}

@group(0) @binding(5) var<storage, read_write> refitScenePositions: array<f32>;
@group(0) @binding(6) var<uniform> refitIndexed: MeshRefitIndexedParams;
@group(0) @binding(7) var<storage, read> refitIndexedTriangles: array<u32>;

@compute @workgroup_size(${_h})
fn meshRefitCopyVertices(
    @builtin(workgroup_id) workgroup: vec3u,
    @builtin(num_workgroups) groups: vec3u,
    @builtin(local_invocation_index) localIndex: u32,
) {
    let vertex = flatWorkgroupIndex(workgroup, groups) * REFIT_WORKGROUP_SIZE + localIndex;
    if (vertex >= refitParams.vertexCount) {
        return;
    }
    let source = refitParams.positionOffset + vertex * refitParams.positionStride;
    let to = (refitIndexed.vertexBase + vertex) * refitIndexed.sceneStride;
    refitScenePositions[to] = refitPositions[source];
    refitScenePositions[to + 1u] = refitPositions[source + 1u];
    refitScenePositions[to + 2u] = refitPositions[source + 2u];
}

@compute @workgroup_size(${_h})
fn meshRefitIndexedBoxes(
    @builtin(workgroup_id) workgroup: vec3u,
    @builtin(num_workgroups) groups: vec3u,
    @builtin(local_invocation_index) localIndex: u32,
) {
    let slot = flatWorkgroupIndex(workgroup, groups) * REFIT_WORKGROUP_SIZE + localIndex;
    if (slot >= refitParams.triangleCount) {
        return;
    }
    let base = refitParams.triangleWordOffset + slot * 4u;
    var lower = vec3f(0x1.fffffep+127f);
    var upper = vec3f(-0x1.fffffep+127f);
    for (var corner = 0u; corner < 3u; corner += 1u) {
        let vertex = min(refitIndexedTriangles[base + corner], max(refitParams.vertexCount, 1u) - 1u);
        let at = (refitIndexed.vertexBase + vertex) * refitIndexed.sceneStride;
        let position = vec3f(refitScenePositions[at], refitScenePositions[at + 1u], refitScenePositions[at + 2u]);
        lower = min(lower, position);
        upper = max(upper, position);
    }
    let boxSlot = refitBoxSlot(slot);
    refitBoxes[boxSlot * 2u] = vec4f(lower, 0.0);
    refitBoxes[boxSlot * 2u + 1u] = vec4f(upper, 0.0);
}
`,ng=class{refit;wide;device;label;trianglePipeline=null;copyPipeline=null;indexedBoxPipeline=null;compiling=null;constructor(e,t=`mesh refit`,n=null){this.device=e,this.label=t,this.refit=new ih(e,t),this.wide=n?new gh(e,n,`${t} wide`):null}prepare(){return this.compiling??=(async()=>{let e=this.device.createShaderModule({label:this.label,code:eg()}),t=t=>this.device.createComputePipelineAsync({label:`${this.label} ${t}`,layout:`auto`,compute:{module:e,entryPoint:t}}),[n,r,i]=await Promise.all([t(`meshRefitTriangles`),t(`meshRefitCopyVertices`),t(`meshRefitIndexedBoxes`),this.refit.prepare(),this.wide?.prepare()]);this.trianglePipeline=n,this.copyPipeline=r,this.indexedBoxPipeline=i})(),this.compiling}get ready(){return this.trianglePipeline!==null&&this.refit.ready&&(!this.wide||this.wide.pipeline!==null)}get triangles(){return this.trianglePipeline}get indexed(){return this.copyPipeline&&this.indexedBoxPipeline?{copy:this.copyPipeline,boxes:this.indexedBoxPipeline}:null}},rg=class{device;label;current;retired=[];constructor(e,t=`refit boxes`){this.device=e,this.label=t,this.current=e.createBuffer({label:t,size:64,usage:Y.STORAGE})}get buffer(){return this.current}get memoryBytes(){return this.current.size+this.retired.reduce((e,t)=>e+t.size,0)}reserve(e){this.current.size>=e||(this.retired.push(this.current),this.current=this.device.createBuffer({label:this.label,size:e,usage:Y.STORAGE}))}releaseRetired(){for(let e of this.retired)e.destroy();this.retired=[]}dispose(){this.releaseRetired(),this.current.destroy()}},ig=class{static isSupported(e){return oh.isSupported(e)}device;label;refit;kernels;params;ownBoxes;boxPool;triangleCount=0;triangleWordOffset=0;group=null;indexed=null;indexedParams;indexedGroups=null;quantized=null;wide=null;order;ordered=!1;constructor(e,t={}){this.device=e,this.label=t.label??`mesh refit`,this.kernels=t.kernels??new ng(e,this.label,t.wideFormat??null),this.refit=new oh(e,{label:this.label,diagnostics:t.diagnostics,kernels:this.kernels.refit}),this.params=e.createBuffer({label:`${this.label} params`,size:32,usage:Y.UNIFORM|Y.COPY_DST}),this.boxPool=t.boxes??null,this.ownBoxes=this.boxPool?null:e.createBuffer({label:`${this.label} boxes`,size:64,usage:Y.STORAGE}),this.indexedParams=e.createBuffer({label:`${this.label} indexed params`,size:16,usage:Y.UNIFORM|Y.COPY_DST}),this.order=e.createBuffer({label:`${this.label} box order`,size:16,usage:Y.STORAGE|Y.COPY_DST})}prepare(){return this.kernels.prepare()}get boxes(){return this.boxPool?this.boxPool.buffer:this.ownBoxes}get ready(){return this.kernels.ready}get latestStats(){return this.refit.latestStats}setTree(e,t={}){let n=pn(t.nodeFormat)?t.nodeFormat:null;if(n){if(!t.wide||t.wide.nodeFormat!==n)throw RangeError(`GpuMeshRefit.setTree: a ${n} target needs its refit map (placement.wide, from wideRefitMap or the GPU collapse)`);if(this.kernels.wide?.format!==n)throw RangeError(`GpuMeshRefit.setTree: the kernels were made for ${this.kernels.wide?.format??`no`} wide format, the target is ${n} (GpuMeshRefitKernels' wideFormat)`);if(t.wide.triangleOrder&&t.wide.triangleOrder.length!==e.triangleCount)throw RangeError(`GpuMeshRefit.setTree: the refit map's triangle order is not the layout's triangle count`)}else if(t.nodeWordOffset!==void 0&&t.nodeFormat!==`f32`&&t.nodeFormat!==`quantized`)throw RangeError(`GpuMeshRefit.setTree: a tree placed at nodeWordOffset ${t.nodeWordOffset} needs placement.nodeFormat, the target's ('f32' or 'quantized'; scenes are quantized by default). meshRefitPlacement(scene, mesh) gives it`);if(e.triangleLeaves===`indexed`&&t.vertexBase===void 0)throw RangeError(`GpuMeshRefit.setTree: an indexed tree needs placement.vertexBase (0 for a tree in its own buffers; meshRefitPlacement gives a scene mesh's)`);this.indexed=e.triangleLeaves===`indexed`?{vertexBase:t.vertexBase,vertexCount:t.vertexCount??null,sceneStride:t.positionLayout===`packed`?3:4}:null,this.indexed&&this.device.queue.writeBuffer(this.indexedParams,0,new Uint32Array([this.indexed.vertexBase,this.indexed.sceneStride,0,0]));let r=!n&&(t.nodeFormat??e.nodeFormat??`f32`)===`quantized`,i=it(e).nodes,a=new Uint32Array(i,0,e.nodeCount*16),o=t.nodeWordOffset??0;if(this.quantized?.job?.destroy(),r){let n=t.nodeWordOffset??8;if(n<8||n%8!=0)throw RangeError(`GpuMeshRefit.setTree: a quantized target's nodeWordOffset (${n}) must be a 32-byte slot after the frame slot`);let r=e.nodeCount*64,a=this.quantized?.shadow??null;(!a||a.size<r)&&(a?.destroy(),a=this.device.createBuffer({label:`${this.label} f32 nodes`,size:Math.max(64,r),usage:Y.STORAGE|Y.COPY_DST})),this.device.queue.writeBuffer(a,0,i,0,r),this.quantized={shadow:a,rootSlot:n/8,nodeCount:e.nodeCount,job:null,jobTarget:null},o=0}else this.quantized&&=(this.quantized.shadow.destroy(),null);this.setWide(e,n?t.wide:null,i,t.nodeWordOffset??0),n&&(o=0),this.refit.setShape({nodeWordOffset:o,nodeCount:e.nodeCount,parentSlots:gs(a,0,e.nodeCount,e.parents),leafSlots:ms(a,0,e.nodeCount),generation:t.generation??0}),this.triangleCount=e.triangleCount;let s=Math.max(64,e.triangleCount*8*4);this.boxPool?this.boxPool.reserve(s):this.ownBoxes.size<s&&(this.ownBoxes.destroy(),this.ownBoxes=this.device.createBuffer({label:`${this.label} boxes`,size:s,usage:Y.STORAGE})),this.triangleWordOffset=t.triangleWordOffset??0}moveTree(e){if(this.quantized){if(e<8||e%8!=0)throw RangeError(`GpuMeshRefit.moveTree: a quantized target's nodeWordOffset (${e}) must be a 32-byte slot after the frame slot`);this.quantized.rootSlot=e/8,this.quantized.job?.destroy(),this.quantized.job=null,this.quantized.jobTarget=null}else if(this.wide){if(e%(fn(this.wide.format)/4)!=0)throw RangeError(`GpuMeshRefit.moveTree: a ${this.wide.format} target's nodeWordOffset (${e}) must be a node's first word`);this.device.queue.writeBuffer(this.wide.params,0,new Uint32Array([this.wide.nodeCount,e,0,0]))}else this.refit.setNodeWordOffset(e)}moveTriangles(e){if(!Number.isInteger(e)||e<0)throw RangeError(`GpuMeshRefit.moveTriangles: triangleWordOffset must be a non-negative integer, got ${e}`);this.triangleWordOffset=e}encode(e,t,n){let r=this.kernels.triangles;if(!r)throw Error(`@pmndrs/bvh: call prepare() before encode()`);if(this.triangleCount===0)return;let i=n.indexBuffer?K[n.indexFormat??`uint32`]:K.none;this.device.queue.writeBuffer(this.params,0,new Uint32Array([this.triangleCount,this.triangleWordOffset,n.vertexCount,n.positionStrideFloats??3,n.positionOffsetFloats??0,i,n.indexOffset??0,+!!this.ordered]));let a=this.device.limits.maxComputeWorkgroupsPerDimension;if(this.indexed){let r=this.kernels.indexed;if(!t.positions)throw Error(`GpuMeshRefit: an indexed tree needs the target positions buffer`);if(this.indexed.vertexCount!==null&&n.vertexCount!==this.indexed.vertexCount)throw RangeError(`GpuMeshRefit: the posed buffer has ${n.vertexCount} vertices, the mesh has ${this.indexed.vertexCount} in the scene's positions`);let i=this.indexedBindGroups(r,t.triangles,t.positions,n.positionBuffer);e.setPipeline(r.copy),e.setBindGroup(0,i.copy),I(e,Math.ceil(n.vertexCount/_h),a),e.setPipeline(r.boxes),e.setBindGroup(0,i.boxes),I(e,Math.ceil(this.triangleCount/_h),a)}else e.setPipeline(r),e.setBindGroup(0,this.bindGroup(r,t.triangles,n.positionBuffer,n.indexBuffer??n.positionBuffer)),I(e,Math.ceil(this.triangleCount/_h),a);this.quantized?(this.refit.encode(e,this.quantized.shadow,this.boxes),this.quantizeJob(t.nodes).dispatch(e)):this.wide?(this.refit.encode(e,this.wide.shadow,this.boxes),this.encodeWidePack(e,t.nodes)):this.refit.encode(e,t.nodes,this.boxes)}encodePackFrom(e,t,n){if(!this.wide)throw Error(`GpuMeshRefit.encodePackFrom: the tree was not placed with a wide nodeFormat`);this.device.queue.writeBuffer(this.wide.shadow,0,n,0,Math.min(n.byteLength,this.wide.shadow.size)),this.encodeWidePack(e,t.nodes)}setWide(e,t,n,r){let i=this.wide;if(!t){i&&(i.shadow.destroy(),i.slots.destroy(),i.params.destroy(),this.wide=null),this.setOrder(null);return}let a=mi(t.nodeFormat);if(r%(fn(t.nodeFormat)/4)!=0)throw RangeError(`GpuMeshRefit.setTree: a ${t.nodeFormat} target's nodeWordOffset (${r}) must be a node's first word`);let o=Math.max(64,e.nodeCount*64),s=Math.max(16,t.nodeCount*a*4),c=(e,t,n,r)=>e&&e.size>=t?e:(e?.destroy(),this.device.createBuffer({label:`${this.label} ${n}`,size:t,usage:r})),l=c(i?.shadow,o,`binary f32 nodes`,Y.STORAGE|Y.COPY_DST),u=c(i?.slots,s,`refit map`,Y.STORAGE|Y.COPY_DST),d=i?.params??this.device.createBuffer({label:`${this.label} wide params`,size:16,usage:Y.UNIFORM|Y.COPY_DST});this.device.queue.writeBuffer(l,0,n,0,e.nodeCount*64),this.device.queue.writeBuffer(u,0,t.slots.buffer,t.slots.byteOffset,t.nodeCount*a*4),this.device.queue.writeBuffer(d,0,new Uint32Array([t.nodeCount,r,0,0])),this.wide={format:t.nodeFormat,shadow:l,slots:u,params:d,nodeCount:t.nodeCount,group:null,groupTarget:null},this.setOrder(t.triangleOrder)}setOrder(e){if(this.ordered=e!==null,!e)return;let t=Math.max(16,e.byteLength);this.order.size<t&&(this.order.destroy(),this.order=this.device.createBuffer({label:`${this.label} box order`,size:t,usage:Y.STORAGE|Y.COPY_DST}),this.group=null,this.indexedGroups=null),this.device.queue.writeBuffer(this.order,0,e.buffer,e.byteOffset,e.byteLength)}encodeWidePack(e,t){let n=this.wide,r=this.kernels.wide?.pipeline;if(!r)throw Error(`@pmndrs/bvh: call prepare() before encode()`);n.group&&n.groupTarget===t||(n.group=this.device.createBindGroup({label:`${this.label} wide pack`,layout:r.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:n.shadow}},{binding:1,resource:{buffer:n.slots}},{binding:2,resource:{buffer:t}},{binding:3,resource:{buffer:n.params}}]}),n.groupTarget=t),e.setPipeline(r),e.setBindGroup(0,n.group),I(e,Math.ceil(n.nodeCount/64),this.device.limits.maxComputeWorkgroupsPerDimension)}quantizeJob(e){let t=this.quantized;return t.job&&t.jobTarget===e||(t.job?.destroy(),t.job=ht(this.device).prepare(t.shadow,e,[{sourceNodeOffset:0,targetRootSlot:t.rootSlot,nodeCount:t.nodeCount}],`${this.label} quantize`),t.jobTarget=e),t.job}get memoryBytes(){let e=this.wide?this.wide.shadow.size+this.wide.slots.size+this.wide.params.size:0;return this.refit.memoryBytes+this.params.size+(this.ownBoxes?.size??0)+this.order.size+(this.quantized?.shadow.size??0)+e}pollStats(){this.refit.pollStats()}copyStats(e){this.refit.copyStats(e)}dispose(){this.refit.dispose(),this.params.destroy(),this.indexedParams.destroy(),this.ownBoxes?.destroy(),this.quantized?.job?.destroy(),this.quantized?.shadow.destroy(),this.quantized=null,this.order.destroy(),this.wide&&=(this.wide.shadow.destroy(),this.wide.slots.destroy(),this.wide.params.destroy(),null)}indexedBindGroups(e,t,n,r){let i=[t,n,r,this.boxes,this.order];if(this.indexedGroups&&this.indexedGroups.key.every((e,t)=>e===i[t]))return this.indexedGroups;let a=this.device.createBindGroup({label:`${this.label} copy vertices`,layout:e.copy.getBindGroupLayout(0),entries:[{binding:1,resource:{buffer:r}},{binding:4,resource:{buffer:this.params}},{binding:5,resource:{buffer:n}},{binding:6,resource:{buffer:this.indexedParams}}]}),o=this.device.createBindGroup({label:`${this.label} indexed boxes`,layout:e.boxes.getBindGroupLayout(0),entries:[{binding:3,resource:{buffer:this.boxes}},{binding:4,resource:{buffer:this.params}},{binding:5,resource:{buffer:n}},{binding:6,resource:{buffer:this.indexedParams}},{binding:7,resource:{buffer:t}},{binding:8,resource:{buffer:this.order}}]});return this.indexedGroups={copy:a,boxes:o,key:i},this.indexedGroups}bindGroup(e,t,n,r){let i=[t,n,r,this.boxes,this.order];if(this.group&&this.group.key.every((e,t)=>e===i[t]))return this.group.group;let a=this.device.createBindGroup({label:this.label,layout:e.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:t}},{binding:1,resource:{buffer:n}},{binding:2,resource:{buffer:r}},{binding:3,resource:{buffer:this.boxes}},{binding:4,resource:{buffer:this.params}},{binding:8,resource:{buffer:this.order}}]});return this.group={group:a,key:i},a}},ag=`
struct BvhWorldBox {
    lower: vec3f,
    upper: vec3f,
}

// Relative padding: 2^-20 of each axis's summed term magnitude (see gpu-instance-box.ts).
const BVH_INSTANCE_BOX_PADDING: f32 = ${2**-20};

fn bvhInstanceWorldBox(row0: vec4f, row1: vec4f, row2: vec4f, objectLower: vec3f, objectUpper: vec3f) -> BvhWorldBox {
    let center = (objectLower + objectUpper) * 0.5;
    let halfExtent = (objectUpper - objectLower) * 0.5;
    let reach = max(abs(objectLower), abs(objectUpper));
    let worldCenter = vec3f(
        dot(row0.xyz, center) + row0.w,
        dot(row1.xyz, center) + row1.w,
        dot(row2.xyz, center) + row2.w,
    );
    let worldHalfExtent = vec3f(
        dot(abs(row0.xyz), halfExtent),
        dot(abs(row1.xyz), halfExtent),
        dot(abs(row2.xyz), halfExtent),
    );
    let magnitude = vec3f(
        dot(abs(row0.xyz), reach) + abs(row0.w),
        dot(abs(row1.xyz), reach) + abs(row1.w),
        dot(abs(row2.xyz), reach) + abs(row2.w),
    );
    let padding = magnitude * BVH_INSTANCE_BOX_PADDING;
    return BvhWorldBox(worldCenter - worldHalfExtent - padding, worldCenter + worldHalfExtent + padding);
}
`,og=m.vertex1-m.vertex0;if(m.vertex2-m.vertex1!==og)throw Error(`triangle corners must be evenly spaced`);function sg(e,t,n={}){let r=e.positions;for(let e=0;e<r.length;e++)if(!Number.isFinite(r[e]))throw RangeError(`vertex ${Math.floor(e/3)} has a non-finite position`);return t.buildLayout(e,n).layout}var cg=1e18,lg=[[Math.fround(.816543519),Math.fround(.272114486),Math.fround(.50912714)],[Math.fround(-.340902179),Math.fround(.931205928),Math.fround(-.129000828)],[Math.fround(-.464902997),Math.fround(-.242553741),Math.fround(.85148865)]],ug=e=>`vec3f(${e.map(e=>e.toPrecision(9)).join(`, `)})`;function dg(e,t,n,r=!1){let i=r?`
            // The hooks may have run another walk (bvhTraceAny, bvhClosestPoint, ...), which reads
            // the frames of the meshes it enters: read this instance's again before its next node.
            bvhEnterMeshNodes(instance.rootNodeOffset);`:``;return`
fn ${e}(${n?`mask: u32`:``}) -> bool {
    let header = bvhTraceTopLevel[0];
    let instanceCount = header.x;
    if (header.y == 0u) {
        return false;
    }
    let firstTopLevelNode = BVH_TOP_HEADER_VEC4S + instanceCount * BVH_TOP_VEC4_PER_RECORD;

    var insideInstance = false;
    var instance: BvhInstance;
    var record = 0u;                        // the instance record being walked
    var placement = bvhQueryIdentity();     // its object-to-world map
    var meshVertexBase = 0u;                // indexed leaves: its mesh's first vertex

    // Child references as the ray walk's, and beside each the score it was pushed with.
    var stack: array<u32, BVH_STACK_SIZE>;
    var scores: array<f32, BVH_STACK_SIZE>;
    var stackSize = 0u;
    var current = bvhMakeReference(0u, 0u);   // the root of the top level

    ${V(`bvhStep`)}
        let count = current >> BVH_REF_COUNT_SHIFT;
        let index = current & BVH_REF_INDEX_MASK;

        if (count == 0u) {
            // An inner node: score both children in world space, enter the lower, push the other.
            var node: BvhNode;
            var left: BvhShapecastBounds;
            var right: BvhShapecastBounds;
            if (insideInstance) {
                node = bvhLoadMeshNode(instance.rootNodeOffset + index);
                left = bvhQueryWorldBounds(placement, node.leftMin, node.leftMax);
                right = bvhQueryWorldBounds(placement, node.rightMin, node.rightMax);
            } else {
                node = bvhLoadTopLevelNode(firstTopLevelNode, index);
                left = BvhShapecastBounds(node.leftMin, node.leftMax);
                right = BvhShapecastBounds(node.rightMin, node.rightMax);
            }
            let leftScore = ${t.bounds}(left);
            var rightScore = -1.0;
            if (node.rightIndex != BVH_EMPTY_CHILD) {
                rightScore = ${t.bounds}(right);
            }
            let leftReference = bvhMakeReference(node.leftIndex, node.leftCount);
            let rightReference = bvhMakeReference(node.rightIndex, node.rightCount);
            let hitLeft = leftScore >= 0.0;
            let hitRight = rightScore >= 0.0;

            if (hitLeft && hitRight) {
                if (leftScore <= rightScore) {
                    stack[stackSize] = rightReference;
                    scores[stackSize] = rightScore;
                    current = leftReference;
                } else {
                    stack[stackSize] = leftReference;
                    scores[stackSize] = leftScore;
                    current = rightReference;
                }
                stackSize += 1u;
                continue;
            }
            if (hitLeft) {
                current = leftReference;
                continue;
            }
            if (hitRight) {
                current = rightReference;
                continue;
            }
            // Neither child: fall through to pop.
        } else if (!insideInstance) {
            // A top-level leaf is one instance (its world box was scored as the child above).
            instance = bvhLoadInstance(index);
            ${n?`if ((bvhInstanceMask(instance) & mask) != 0u) {`:`{`}
                record = index;
                placement = bvhQueryPlacement(instance);
                meshVertexBase = bvhMeshVertexBase(instance.triangleOffset);
                bvhEnterMeshNodes(instance.rootNodeOffset);
                stack[stackSize] = BVH_REF_INSTANCE_MARKER;
                stackSize += 1u;
                insideInstance = true;
                current = bvhMakeReference(0u, 0u);
                continue;
            }
        } else {
            // A mesh leaf: 'count' triangles starting at 'index', handed over in world space.
            for (var i = 0u; i < count; i += 1u) {
                let slot = instance.triangleOffset + index + i;
                let triangle = bvhLoadTriangle(slot, meshVertexBase);
                let candidate = BvhShapecastTriangle(
                    bvhQueryToWorld(placement, triangle.vertex0),
                    bvhQueryToWorld(placement, triangle.vertex1),
                    bvhQueryToWorld(placement, triangle.vertex2),
                    bvhHitInstance(instance, triangle, slot),
                    triangle.originalIndex,
                    placement.mirrored != ((triangle.flags & BVH_TRIANGLE_FLAG_FLIP_FRONT_FACE) != 0u),
                    record,
                    slot,
                );
                if (${t.triangle}(candidate)) {
                    return true;
                }
            }${i}
        }

        // Take the next entry off the stack that the query still wants.
        ${V(`bvhPop`)}
            if (stackSize == 0u) {
                return false;
            }
            stackSize -= 1u;
            let entry = stack[stackSize];
            if (entry == BVH_REF_INSTANCE_MARKER) {
                insideInstance = false;
                continue;
            }
            if (!${t.keep}(scores[stackSize])) {
                continue;
            }
            current = entry;
            break;
        }
    }
    // Never reached: the loop leaves through the returns above, long before its bound (bounded-loop.ts).
    return false;
}
`}var fg=`
// ---- Spatial queries: the shapecast walk's types (query-wgsl.ts) --------------

// A box the walk asks about, in world space: a top-level box as stored, a mesh
// box as the world box around it moved by its instance, padded for the f32 transform's rounding.
struct BvhShapecastBounds {
    min: vec3f,
    max: vec3f,
}

// A triangle the walk hands over, its corners in world space.
struct BvhShapecastTriangle {
    a: vec3f,
    b: vec3f,
    c: vec3f,
    instance: u32,   // its instance's instanceIndex (a merged triangle: its source's), as BvhHit.instance
    triangle: u32,   // the original triangle index in that instance's mesh, as BvhHit.triangle
    mirrored: bool,  // the world-space winding is the reverse of the authored one (a mirrored instance or merged source)
    record: u32,     // where it lies in the scene's buffers: the instance record...
    slot: u32,       // ...and the triangle's slot (for bvhShapecastMaterial)
}

// An instance's object-to-world map, made once per instance entered.
struct BvhQueryPlacement {
    linear: mat3x3f,      // object-to-world, by columns
    absolute: mat3x3f,    // its entries' absolute values, for box half sizes
    translation: vec3f,
    transformed: bool,    // false for a merged mesh, already in world space
    mirrored: bool,       // the map's determinant is negative
}

const BVH_QUERY_BOX_PADDING: f32 = 0.000001;

fn bvhQueryIdentity() -> BvhQueryPlacement {
    let identity = mat3x3f(vec3f(1.0, 0.0, 0.0), vec3f(0.0, 1.0, 0.0), vec3f(0.0, 0.0, 1.0));
    return BvhQueryPlacement(identity, identity, vec3f(0.0), false, false);
}

// The inverse of the instance's world-to-object rows, by the adjugate: column i of the
// inverse of a matrix with rows r0, r1, r2 is the cross of the other two rows over the determinant.
fn bvhQueryPlacement(instance: BvhInstance) -> BvhQueryPlacement {
    if ((instance.flags & BVH_INSTANCE_FLAG_MERGED) != 0u) {
        return bvhQueryIdentity();
    }
    let r0 = instance.worldToObjectRow0;
    let r1 = instance.worldToObjectRow1;
    let r2 = instance.worldToObjectRow2;
    let c0 = cross(r1.xyz, r2.xyz);
    let c1 = cross(r2.xyz, r0.xyz);
    let c2 = cross(r0.xyz, r1.xyz);
    let determinant = dot(r0.xyz, c0);
    let inverseDeterminant = 1.0 / determinant;
    let linear = mat3x3f(c0 * inverseDeterminant, c1 * inverseDeterminant, c2 * inverseDeterminant);
    let absolute = mat3x3f(abs(linear[0]), abs(linear[1]), abs(linear[2]));
    let translation = -(linear * vec3f(r0.w, r1.w, r2.w));
    return BvhQueryPlacement(linear, absolute, translation, true, determinant < 0.0);
}

fn bvhQueryToWorld(placement: BvhQueryPlacement, point: vec3f) -> vec3f {
    if (!placement.transformed) {
        return point;
    }
    return placement.linear * point + placement.translation;
}

fn bvhQueryWorldBounds(placement: BvhQueryPlacement, boxMin: vec3f, boxMax: vec3f) -> BvhShapecastBounds {
    if (!placement.transformed) {
        return BvhShapecastBounds(boxMin, boxMax);
    }
    let local = (boxMin + boxMax) * 0.5;
    let center = placement.linear * local + placement.translation;
    let half = placement.absolute * ((boxMax - boxMin) * 0.5);
    // Padded by the terms' sizes, not the result's: far-off terms that cancel round as large numbers.
    let grown = half + (placement.absolute * abs(local) + abs(placement.translation) + half) * BVH_QUERY_BOX_PADDING;
    return BvhShapecastBounds(center - grown, center + grown);
}

// Squared distance from a point to a box (0 inside it).
fn bvhPointBoxDistanceSq(point: vec3f, boxMin: vec3f, boxMax: vec3f) -> f32 {
    let outside = max(max(boxMin - point, point - boxMax), vec3f(0.0));
    return dot(outside, outside);
}

// A triangle's material, as BvhHit.material: its own (triangleMaterials, or a merged
// triangle's source's) when it has one, else its instance's, else BVH_NO_MATERIAL.
fn bvhShapecastMaterial(triangle: BvhShapecastTriangle) -> u32 {
    let instance = bvhLoadInstance(triangle.record);
    let stored = bvhLoadTriangle(triangle.slot, bvhMeshVertexBase(instance.triangleOffset));
    let triangleCode = bvhTriangleMaterialCode(instance, stored, triangle.slot);
    return bvhMaterialFromCode(select(instance.flags >> BVH_MATERIAL_SHIFT, triangleCode, triangleCode != 0u));
}

// The world-space normal of a shapecast triangle's authored front side, unit length (0 if degenerate).
fn bvhShapecastNormal(triangle: BvhShapecastTriangle) -> vec3f {
    let normal = cross(triangle.b - triangle.a, triangle.c - triangle.a);
    let normalLength = length(normal);
    let unit = select(vec3f(0.0), normal / normalLength, normalLength > 0.0);
    return select(unit, -unit, triangle.mirrored);
}
`;function pg(e,t,n,r,i,a,o){let s=e=>`${r===``?``:`${r}
    `}${a===``?`return ${i}(${e});`:`_ = ${i}(${e});
    return ${a};`}`,c=`fn ${t}(${n}) -> ${o} {
    ${s(e?`BVH_RAY_MASK_ALL`:``)}
}`;return e?`${c}

// As ${t}, but instances whose mask shares no bit with 'mask' are left out.
fn ${t}Masked(${n===``?``:`${n}, `}mask: u32) -> ${o} {
    ${s(`mask`)}
}`:c}function mg(e){return`
// ---- Spatial queries: closest point (bvhClosestPoint) ---------------------------

// The triangle point nearest to a query point, over the whole scene.
struct BvhClosestHit {
    distance: f32,        // world-space distance; negative when nothing is nearer than maxDistance
    instance: u32,        // as BvhHit.instance
    triangle: u32,        // as BvhHit.triangle
    material: u32,        // as BvhHit.material (BVH_NO_MATERIAL for none, and on a miss)
    barycentrics: vec2f,  // weights of corners 1 and 2 of the triangle
    point: vec3f,         // the nearest point, in world space
    normal: vec3f,        // world-space normal of the triangle's authored front side, unit length; 0 on a miss
}

var<private> bvhClosestQuery: vec3f;
var<private> bvhClosestBestSq: f32;
var<private> bvhClosestFound: bool;
var<private> bvhClosestTriangleFound: BvhShapecastTriangle;
var<private> bvhClosestPointFound: BvhTrianglePoint;

const BVH_CLOSEST_MAX_DISTANCE: f32 = ${cg.toExponential()};

fn bvhClosestBounds(bounds: BvhShapecastBounds) -> f32 {
    let distanceSq = bvhPointBoxDistanceSq(bvhClosestQuery, bounds.min, bounds.max);
    return select(-1.0, distanceSq, distanceSq < bvhClosestBestSq);
}

fn bvhClosestKeep(score: f32) -> bool {
    return score < bvhClosestBestSq;
}

fn bvhClosestTriangle(triangle: BvhShapecastTriangle) -> bool {
    let nearest = bvhClosestPointToTriangle(bvhClosestQuery, triangle.a, triangle.b, triangle.c);
    let offset = nearest.point - bvhClosestQuery;
    let distanceSq = dot(offset, offset);
    if (distanceSq < bvhClosestBestSq) {
        bvhClosestBestSq = distanceSq;
        bvhClosestFound = true;
        bvhClosestTriangleFound = triangle;
        bvhClosestPointFound = nearest;
        // On the surface: nothing can be nearer.
        return distanceSq == 0.0;
    }
    return false;
}

${dg(`bvhClosestPointWalk`,{bounds:`bvhClosestBounds`,keep:`bvhClosestKeep`,triangle:`bvhClosestTriangle`},e)}

fn bvhClosestPointStart(point: vec3f, maxDistance: f32) {
    let limit = clamp(maxDistance, 0.0, BVH_CLOSEST_MAX_DISTANCE);
    bvhClosestQuery = point;
    bvhClosestBestSq = limit * limit;
    bvhClosestFound = false;
}

fn bvhClosestPointResult() -> BvhClosestHit {
    if (!bvhClosestFound) {
        return BvhClosestHit(-1.0, 0u, 0u, BVH_NO_MATERIAL, vec2f(0.0), vec3f(0.0), vec3f(0.0));
    }
    let triangle = bvhClosestTriangleFound;
    return BvhClosestHit(
        sqrt(bvhClosestBestSq), triangle.instance, triangle.triangle, bvhShapecastMaterial(triangle),
        bvhClosestPointFound.barycentrics, bvhClosestPointFound.point, bvhShapecastNormal(triangle),
    );
}

// The point of the scene's triangles nearest to 'point' (world space), among those
// nearer than maxDistance (strictly; clamped to BVH_CLOSEST_MAX_DISTANCE). Every triangle
// counts: the triangle filter is not asked. Of triangles at the same distance, one is returned.
${pg(e,`bvhClosestPoint`,`point: vec3f, maxDistance: f32`,`bvhClosestPointStart(point, maxDistance);`,`bvhClosestPointWalk`,`bvhClosestPointResult()`,`BvhClosestHit`)}

// ---- Spatial queries: sphere (bvhIntersectsSphere) ------------------------------

var<private> bvhSphereCenter: vec3f;
var<private> bvhSphereRadiusSq: f32;

fn bvhSphereBounds(bounds: BvhShapecastBounds) -> f32 {
    let distanceSq = bvhPointBoxDistanceSq(bvhSphereCenter, bounds.min, bounds.max);
    return select(-1.0, distanceSq, distanceSq <= bvhSphereRadiusSq);
}

fn bvhSphereKeep(score: f32) -> bool {
    return true;
}

fn bvhSphereTriangle(triangle: BvhShapecastTriangle) -> bool {
    let offset = bvhClosestPointToTriangle(bvhSphereCenter, triangle.a, triangle.b, triangle.c).point - bvhSphereCenter;
    return dot(offset, offset) <= bvhSphereRadiusSq;
}

${dg(`bvhSphereWalk`,{bounds:`bvhSphereBounds`,keep:`bvhSphereKeep`,triangle:`bvhSphereTriangle`},e)}

// Whether any triangle touches the solid sphere (world space; touching counts).
${pg(e,`bvhIntersectsSphere`,`center: vec3f, radius: f32`,`bvhSphereCenter = center;
    bvhSphereRadiusSq = radius * radius;`,`bvhSphereWalk`,``,`bool`)}

// ---- Spatial queries: boxes (bvhIntersectsBox, bvhIntersectsOrientedBox) ---------

var<private> bvhBoxCenter: vec3f;
var<private> bvhBoxHalf: vec3f;          // half size along the box's own axes
var<private> bvhBoxAxes: mat3x3f;        // the box's axes in world space, by columns (orthonormal)
var<private> bvhBoxWorldHalf: vec3f;     // half size of the world box around it

// Whether the triangle's corners, projected on 'axis', miss the box's interval [-radius, radius].
fn bvhBoxSeparatedOn(axis: vec3f, half: vec3f, a: vec3f, b: vec3f, c: vec3f) -> bool {
    let radius = dot(half, abs(axis));
    let pa = dot(axis, a);
    let pb = dot(axis, b);
    let pc = dot(axis, c);
    return min(pa, min(pb, pc)) > radius || max(pa, max(pb, pc)) < -radius;
}

// The separating-axis test of a box centred at the origin with half size 'half' and
// a triangle in the box's frame (Akenine-Moller): the box's 3 face normals, the
// triangle's normal, and the 9 crosses of the box's axes with the triangle's edges.
// Touching counts as overlapping.
fn bvhBoxTriangleOverlap(half: vec3f, a: vec3f, b: vec3f, c: vec3f) -> bool {
    if (any(min(a, min(b, c)) > half) || any(max(a, max(b, c)) < -half)) {
        return false;
    }
    let ab = b - a;
    let bc = c - b;
    let ca = a - c;
    if (bvhBoxSeparatedOn(cross(ab, bc), half, a, b, c)) {
        return false;
    }
    // cross(x, e) = (0, -e.z, e.y); cross(y, e) = (e.z, 0, -e.x); cross(z, e) = (-e.y, e.x, 0).
    if (bvhBoxSeparatedOn(vec3f(0.0, -ab.z, ab.y), half, a, b, c) || bvhBoxSeparatedOn(vec3f(ab.z, 0.0, -ab.x), half, a, b, c) || bvhBoxSeparatedOn(vec3f(-ab.y, ab.x, 0.0), half, a, b, c)) {
        return false;
    }
    if (bvhBoxSeparatedOn(vec3f(0.0, -bc.z, bc.y), half, a, b, c) || bvhBoxSeparatedOn(vec3f(bc.z, 0.0, -bc.x), half, a, b, c) || bvhBoxSeparatedOn(vec3f(-bc.y, bc.x, 0.0), half, a, b, c)) {
        return false;
    }
    if (bvhBoxSeparatedOn(vec3f(0.0, -ca.z, ca.y), half, a, b, c) || bvhBoxSeparatedOn(vec3f(ca.z, 0.0, -ca.x), half, a, b, c) || bvhBoxSeparatedOn(vec3f(-ca.y, ca.x, 0.0), half, a, b, c)) {
        return false;
    }
    return true;
}

// The query box against a world box: the world axes (the box around the query box),
// then the query box's own three axes, as three-mesh-bvh's OrientedBox.intersectsBox.
fn bvhOrientedBoxBounds(bounds: BvhShapecastBounds) -> f32 {
    if (any(bvhBoxCenter - bvhBoxWorldHalf > bounds.max) || any(bvhBoxCenter + bvhBoxWorldHalf < bounds.min)) {
        return -1.0;
    }
    let offset = (bounds.min + bounds.max) * 0.5 - bvhBoxCenter;
    let half = (bounds.max - bounds.min) * 0.5;
    let distance = abs(transpose(bvhBoxAxes) * offset);
    let reach = bvhBoxHalf + transpose(mat3x3f(abs(bvhBoxAxes[0]), abs(bvhBoxAxes[1]), abs(bvhBoxAxes[2]))) * half;
    return select(0.0, -1.0, any(distance > reach));
}

fn bvhOrientedBoxKeep(score: f32) -> bool {
    return true;
}

fn bvhOrientedBoxTriangle(triangle: BvhShapecastTriangle) -> bool {
    let toBox = transpose(bvhBoxAxes);
    return bvhBoxTriangleOverlap(bvhBoxHalf, toBox * (triangle.a - bvhBoxCenter), toBox * (triangle.b - bvhBoxCenter), toBox * (triangle.c - bvhBoxCenter));
}

${dg(`bvhOrientedBoxWalk`,{bounds:`bvhOrientedBoxBounds`,keep:`bvhOrientedBoxKeep`,triangle:`bvhOrientedBoxTriangle`},e)}

fn bvhOrientedBoxStart(center: vec3f, halfSize: vec3f, rotation: mat3x3f) {
    bvhBoxCenter = center;
    bvhBoxHalf = halfSize;
    bvhBoxAxes = rotation;
    bvhBoxWorldHalf = mat3x3f(abs(rotation[0]), abs(rotation[1]), abs(rotation[2])) * halfSize;
}

// Whether any triangle touches the solid box centred at 'center' with half size 'halfSize'
// along its axes, the columns of 'rotation' (orthonormal; fold a scale into halfSize).
// Touching counts.
${pg(e,`bvhIntersectsOrientedBox`,`center: vec3f, halfSize: vec3f, rotation: mat3x3f`,`bvhOrientedBoxStart(center, halfSize, rotation);`,`bvhOrientedBoxWalk`,``,`bool`)}

// Whether any triangle touches the solid axis-aligned box [boxMin, boxMax] (world space).
${pg(e,`bvhIntersectsBox`,`boxMin: vec3f, boxMax: vec3f`,`bvhOrientedBoxStart((boxMin + boxMax) * 0.5, (boxMax - boxMin) * 0.5, mat3x3f(vec3f(1.0, 0.0, 0.0), vec3f(0.0, 1.0, 0.0), vec3f(0.0, 0.0, 1.0)));`,`bvhOrientedBoxWalk`,``,`bool`)}
${hg(e)}`}function hg(e){let[t,n,r]=lg.map(ug),i=e=>{let t=t=>`bvhInsideVote(bvhRayCrossings${e?`Masked`:``}(point, ${t}${e?`, mask`:``}))`;return`${t(`BVH_INSIDE_DIRECTION_0`)}
        + ${t(`BVH_INSIDE_DIRECTION_1`)}
        + ${t(`BVH_INSIDE_DIRECTION_2`)}`},a=e=>{let t=t=>`bvhInsideRuleVote(bvhRayCrossings${e?`Masked`:``}(point, ${t}${e?`, mask`:``}), winding)`;return`let first = ${t(`BVH_INSIDE_DIRECTION_0`)};
    if (first == ${t(`BVH_INSIDE_DIRECTION_1`)}) {
        return first;
    }
    return ${t(`BVH_INSIDE_DIRECTION_2`)};`},o=e?`

// As bvhInsideVotes, over the instances whose mask shares a bit with 'mask'.
fn bvhInsideVotesMasked(point: vec3f, mask: u32) -> vec2u {
    return ${i(!0)};
}

// As bvhIsInsideByRule, over the instances whose mask shares a bit with 'mask'.
fn bvhIsInsideByRuleMasked(point: vec3f, winding: bool, mask: u32) -> bool {
    ${a(!0)}
}

// As bvhIsInside, over the instances whose mask shares a bit with 'mask'.
fn bvhIsInsideMasked(point: vec3f, mask: u32) -> bool {
    return bvhIsInsideByRuleMasked(point, false, mask);
}`:``;return`
// ---- Spatial queries: inside test (bvhRayCrossings, bvhInsideVotes, bvhIsInside) ----

// A ray's crossings with the scene's triangles, at t >= 0 (world space).
struct BvhRayCrossings {
    count: u32,     // every triangle the ray crosses
    winding: i32,   // +1 per triangle left through its authored front side, -1 per one entered through it
}

// The inside test's rays (INSIDE_TEST_DIRECTIONS): along no axis or diagonal, the same f32 values as the CPU's.
const BVH_INSIDE_DIRECTION_0: vec3f = ${t};
const BVH_INSIDE_DIRECTION_1: vec3f = ${n};
const BVH_INSIDE_DIRECTION_2: vec3f = ${r};
// Votes (of three) that make a point inside.
const BVH_INSIDE_MAJORITY: u32 = 2u;

var<private> bvhCrossingSetup: BvhRaySetup;
var<private> bvhCrossingCount: u32;
var<private> bvhCrossingWinding: i32;

fn bvhCrossingBounds(bounds: BvhShapecastBounds) -> f32 {
    let entry = bvhBoxEntry(bounds.min, bounds.max, bvhCrossingSetup, 0.0, BVH_BOX_MISS);
    return select(-1.0, entry, entry < BVH_BOX_MISS);
}

fn bvhCrossingKeep(score: f32) -> bool {
    return true;
}

fn bvhCrossingTriangle(triangle: BvhShapecastTriangle) -> bool {
    let hit = bvhIntersectWatertight(BvhTriangle(triangle.a, 0u, triangle.b, 0u, triangle.c, 0u), bvhCrossingSetup, 0.0, BVH_BOX_MISS);
    if (hit.hit) {
        bvhCrossingCount += 1u;
        // frontFacing is against the world winding; a mirrored triangle's authored side is the other one.
        bvhCrossingWinding += select(1, -1, hit.frontFacing != triangle.mirrored);
    }
    return false;
}

${dg(`bvhCrossingWalk`,{bounds:`bvhCrossingBounds`,keep:`bvhCrossingKeep`,triangle:`bvhCrossingTriangle`},e)}

fn bvhRayCrossingsStart(origin: vec3f, direction: vec3f) {
    bvhCrossingSetup = bvhMakeRaySetup(origin, direction);
    bvhCrossingCount = 0u;
    bvhCrossingWinding = 0;
}

// Every triangle the ray from 'origin' along 'direction' crosses at t >= 0 (world space; the
// triangle filter is not asked): how many, and their signed sum. The walk cannot stop early.
${pg(e,`bvhRayCrossings`,`origin: vec3f, direction: vec3f`,`bvhRayCrossingsStart(origin, direction);`,`bvhCrossingWalk`,`BvhRayCrossings(bvhCrossingCount, bvhCrossingWinding)`,`BvhRayCrossings`)}

// One ray's vote: (odd crossings, non-zero winding), each 1 for inside.
fn bvhInsideVote(crossings: BvhRayCrossings) -> vec2u {
    return vec2u(crossings.count & 1u, select(0u, 1u, crossings.winding != 0));
}

// One ray's vote by one rule: odd crossings (parity), or a non-zero winding.
fn bvhInsideRuleVote(crossings: BvhRayCrossings, winding: bool) -> bool {
    return select((crossings.count & 1u) == 1u, crossings.winding != 0, winding);
}

// The inside test's votes for 'point' over its three rays: x by parity, y by winding
// (each 0 to 3; 2 or more is inside). Three full ray walks.
fn bvhInsideVotes(point: vec3f) -> vec2u {
    return ${i(!1)};
}

// Whether at least two of the three rays vote 'point' inside, by the winding rule when
// 'winding', else by parity: bvhInsideVotes(point) by that rule >= 2u, but the third ray
// is cast only when the first two disagree (two walks for most points, three at most).
fn bvhIsInsideByRule(point: vec3f, winding: bool) -> bool {
    ${a(!1)}
}

// Whether 'point' is inside the scene's closed surfaces: odd crossings on at least two of
// three rays (parity; bvhIsInsideByRule(point, true) for the winding rule).
fn bvhIsInside(point: vec3f) -> bool {
    return bvhIsInsideByRule(point, false);
}${o}
`}var gg=`
// ---- Default triangle filter: every triangle blocks (trace/triangle-filter.ts) ----
fn bvhTrianglePasses(candidate: BvhCandidate) -> bool {
    return false;
}
`;function X(e,t,n,r=1){let i=e.split(t).length-1;if(i!==r)throw Error(`@pmndrs/bvh: the counted walk is out of step with the walk: expected ${r} of "${t}", found ${i}`);return e.split(t).join(n)}function _g(e,t,n){let r=t===`closest`,i=r?`bvhWalkClosest`:`bvhWalkAny`,a=r?`BvhHit`:`bool`,o=n?`ray: BvhRay, rayMask: u32`:`ray: BvhRay`,s=X(e,`fn ${i}(${o}) -> ${a} {`,`fn ${i}Counted(${o}) -> BvhWalkCounts {
    var counts = BvhWalkCounts();
    var hitInThisInstance = false;`),c=`    ${V(`bvhStep`)}
        let count = current >> BVH_REF_COUNT_SHIFT;`;s=X(s,c,c.replace(`
`,`
        counts.steps += 1u;
`));let l=e.includes(`node = bvhLoadMeshNodeFolded(`)?`node = bvhLoadMeshNodeFolded(instance.rootNodeOffset + index);`:`node = bvhLoadMeshNode(instance.rootNodeOffset + index);`;return s=X(s,l,`${l}
                counts.meshNodes += 1u;`),s=X(s,`node = bvhLoadTopLevelNode(firstTopLevelNode, index);`,`node = bvhLoadTopLevelNode(firstTopLevelNode, index);
                counts.topLevelNodes += 1u;`),s=X(s,`stack[stackSize] = BVH_REF_INSTANCE_MARKER;`,`stack[stackSize] = BVH_REF_INSTANCE_MARKER;
                counts.instanceEntries += 1u;
                hitInThisInstance = false;`),s=X(s,`let triangle = bvhLoadTriangle(slot, meshVertexBase);`,`let triangle = bvhLoadTriangle(slot, meshVertexBase);
                counts.triangleTests += 1u;`),r?(s=X(s,`result = BvhHit(triangleHit.t`,`if (!hitInThisInstance) { counts.instancesWithHit += 1u; hitInThisInstance = true; }
                    result = BvhHit(triangleHit.t`),s=X(s,`return result;`,`return bvhCountedFinishClosest(counts, result);`),s=X(s,`return bvhFinishClosest(result, hitRecord, hitSlot);`,`return bvhCountedFinishClosest(counts, bvhFinishClosest(result, hitRecord, hitSlot));`,2)):(s=X(s,`return true;`,`counts.instancesWithHit += 1u;
                return bvhCountedFinishAny(counts, true);`),s=X(s,`return false;`,`return bvhCountedFinishAny(counts, false);`,3)),s}var e_=e=>`0x${e.toString(16)}u`,t_=`
// ---- Contract types (see docs/api/platform.md) ------------------------------

struct BvhHit {
    t: f32,              // distance along the ray; negative means no hit
    instance: u32,       // platform instance index
    triangle: u32,       // triangle index within the instance's mesh
    barycentrics: vec2f, // weights of vertices 1 and 2
    frontFace: bool,     // true on the side the mesh was authored as front (also when mirrored)
    material: u32,       // the triangle's material, else the instance's (a merged hit: its source's), BVH_NO_MATERIAL for none
    normal: vec3f,       // world-space geometric normal of the authored front side, unit length; 0 on a miss
}

// BvhHit.material of a hit on an instance given no material, and of a miss.
const BVH_NO_MATERIAL: u32 = ${e_(D)};

// What the triangle filter (bvhTrianglePasses, trace/triangle-filter.ts) is
// told about a candidate hit on a flagged triangle. A struct, so fields can be
// added later without breaking filters. Function-scope only: bool is not
// host-shareable, and this never lives in a buffer.
struct BvhCandidate {
    instance: u32,       // platform instance index (BvhHit.instance)
    triangle: u32,       // original triangle index within the instance's mesh
    t: f32,              // distance along the ray, in world units
    barycentrics: vec2f, // weights of vertices 1 and 2
    frontFace: bool,     // the authored front side, also when mirrored
    query: u32,          // BVH_QUERY_CLOSEST or BVH_QUERY_ANY
    rayMask: u32,        // the trace's mask; all ones without one or with masks off
}

// BvhCandidate.query, the query that asks the filter.
const BVH_QUERY_CLOSEST: u32 = 0u;
const BVH_QUERY_ANY: u32 = 1u;

// The ray mask of bvhTraceClosest/bvhTraceAny: every instance is visible.
const BVH_RAY_MASK_ALL: u32 = ${e_(0xffffffff)};

// ---- Memory layout (generated from gpu-layout.ts) ---------------------------

// One BVH node holds both child boxes. A child with count > 0 is a leaf of
// 'count' primitives starting at 'index'; count == 0 means an inner node at 'index'.
struct BvhNode {
    leftMin: vec3f,  leftIndex: u32,
    leftMax: vec3f,  rightIndex: u32,
    rightMin: vec3f, leftCount: u32,
    rightMax: vec3f, rightCount: u32,
}

// The world-to-object transform is a 3x4 matrix stored as three rows.
struct BvhInstance {
    worldToObjectRow0: vec4f,
    worldToObjectRow1: vec4f,
    worldToObjectRow2: vec4f,
    rootNodeOffset: u32,   // where this mesh's nodes start, in nodes
    triangleOffset: u32,   // where this mesh's triangles start, in triangles
    instanceIndex: u32,    // platform instance index
    flags: u32,            // INSTANCE_FLAG bits 0-3, the mask in 8-15, material + 1 in 16-31 (0: none)
}

// Mesh trees and the top level use the same 64-byte node.
const BVH_VEC4_PER_NODE: u32 = 4u;

// The top-level buffer is [header][instance records][top-level nodes], and is
// read as vec4u so no integer ever passes through a float register.
const BVH_TOP_VEC4_PER_RECORD: u32 = 4u;
const BVH_TOP_HEADER_VEC4S: u32 = 4u;

// ---- Traversal constants -----------------------------------------------------

// Stack entries are child references: the index in the low bits, the leaf
// primitive count in the top bits (0 means an inner node).
const BVH_REF_COUNT_SHIFT: u32 = 28u;
const BVH_REF_INDEX_MASK: u32 = ${e_(te)};
// Pushed on entering an instance. Cannot collide with a real reference: leaves hold at most 8 primitives.
const BVH_REF_INSTANCE_MARKER: u32 = ${e_(0xffffffff)};
// The right child of a node in a tree with a single primitive.
const BVH_EMPTY_CHILD: u32 = ${e_(f)};

// Both levels together must fit; the builder checks depth against this.
const BVH_STACK_SIZE: u32 = 64u;

// Returned by the box test for "no hit". Far larger than any scene distance.
const BVH_BOX_MISS: f32 = 3.0e38;

// Rounding in (box - origin) * (1 / direction) can put a ray that touches a
// box a few ulps outside its slab interval. Growing the exit distance by this
// much keeps such rays (Ize, "Robust BVH Ray Traversal"). About 3 f32 steps.
const BVH_BOX_EXIT_PADDING: f32 = 1.0000004;

// The caller's tMax as the box tests take it, before the walk has a hit of its own
// (pmndrs/bvh#4): 1 + 2^-12. A ray traced again with tMax at a hit's t must find that
// hit, but the triangle test's t is off from the planes of the boxes around it by up to
// a few ulps times (the depth of the triangle's corners / t): a big wall hit close by
// rounds well past BVH_BOX_EXIT_PADDING. Only boxes the ray enters within 0.025% past
// tMax cost a visit, and the triangle test keeps [tMin, tMax] exact. A hit of the
// walk's own narrows the boxes to its t unpadded (what lies there is only a tie).
const BVH_RAY_TMAX_PADDING: f32 = 1.000244140625;

// The lower side's twin (pmndrs/bvh#7): the box tests take the caller's tMin lowered by
// 2^-12 of its magnitude (boxNearest = tMin - |tMin| * this), for the whole walk. A ray
// traced again with tMin at a hit's t must find that hit, but a box around the triangle
// can exit a few ulps times (the depth of its corners / t) before that t, past what
// BVH_BOX_EXIT_PADDING covers. Only boxes the ray leaves within 0.025% before tMin cost a
// visit, and the triangle test keeps [tMin, tMax] exact. tMin 0 stays 0.
const BVH_RAY_TMIN_PADDING: f32 = 0.000244140625;
`,n_=`
// ---- Ray and triangle geometry (binding-free; also triangleGeometryWgsl()) ----

struct BvhRay {
    origin: vec3f,
    tMin: f32,
    direction: vec3f,   // normalized
    tMax: f32,
}

// A triangle is its three corners, stored as they are so that a corner shared
// by two triangles has the same bits in both (the watertight test needs that).
struct BvhTriangle {
    vertex0: vec3f, originalIndex: u32,
    vertex1: vec3f, flags: u32,
    vertex2: vec3f, padding: u32,   // 0, or the source instance in a merged mesh
}

// Direction components smaller than this are treated as this, so 1/direction
// stays finite and 0 * (1/direction) can never produce a NaN.
const BVH_MIN_DIRECTION: f32 = 1.0e-30;

// ---- Rays ----------------------------------------------------------------------------

// A ray in the space of the level being walked (world space at the top level,
// an instance's object space inside it), with everything the tests reuse
// precomputed once instead of per box or per triangle.
struct BvhRaySetup {
    // The direction is not stored: the tests use only these precomputed forms of
    // it. It is not normalized in object space, so t stays in world units.
    origin: vec3f,
    inverseDirection: vec3f,   // for the box test
    // Watertight triangle test: the permute-and-shear that maps a point (relative
    // to the ray origin) into the space where the ray runs along +z'. A point p
    // becomes (dot(p, shearRowX), dot(p, shearRowY), dot(p, shearRowZ)).
    shearRowX: vec3f,
    shearRowY: vec3f,
    shearRowZ: vec3f,
}

fn bvhSafeInverse(direction: vec3f) -> vec3f {
    let magnitude = max(abs(direction), vec3f(BVH_MIN_DIRECTION));
    let directionSign = select(vec3f(1.0), vec3f(-1.0), direction < vec3f(0.0));
    return 1.0 / (magnitude * directionSign);
}

fn bvhMakeRaySetup(origin: vec3f, direction: vec3f) -> BvhRaySetup {
    // The axis the ray runs along most becomes z'; x' is the axis after it
    // (x -> y -> z -> x) and y' the one after that. Swapping x' and y' when the
    // ray points the negative way keeps triangle winding, so the sign of the
    // determinant still tells front from back.
    //
    // The axes are unit vectors picked with select(), never a vector indexed by
    // a per-ray value: a runtime index into a vector can push it into slow
    // per-thread scratch memory (T0.10 part C measured that on NVIDIA).
    let magnitude = abs(direction);
    let zIsX = magnitude.x > magnitude.y && magnitude.x > magnitude.z;
    let zIsY = !zIsX && magnitude.y > magnitude.z;
    let axisZ = select(select(vec3f(0.0, 0.0, 1.0), vec3f(0.0, 1.0, 0.0), zIsY), vec3f(1.0, 0.0, 0.0), zIsX);
    var axisX = axisZ.zxy;   // the next axis: x for z, y for x, z for y
    var axisY = axisX.zxy;
    // Each of these dot products has one product with 1 and two with 0, so it is
    // the direction's component exactly, as the indexed version was.
    let directionZ = dot(direction, axisZ);
    if (directionZ < 0.0) {
        let swapped = axisX;
        axisX = axisY;
        axisY = swapped;
    }
    let shearX = dot(direction, axisX) / directionZ;
    let shearY = dot(direction, axisY) / directionZ;
    let shearZ = 1.0 / directionZ;
    // The rows hold only 0, 1 and the shear factors. A row times a corner is then
    // a[x'] - shearX * a[z'] (and so on) with exactly the old rounding: products
    // with 0 and 1 are exact. A corner shared by two triangles is transformed the
    // same way in both, which is what keeps the test watertight.
    return BvhRaySetup(
        origin,
        bvhSafeInverse(direction),
        axisX - shearX * axisZ,
        axisY - shearY * axisZ,
        shearZ * axisZ,
    );
}

struct BvhTriangleHit {
    hit: bool,
    t: f32,
    barycentrics: vec2f,   // weights of vertices 1 and 2
    // True when the ray runs against the triangle's winding normal, in the
    // space the test ran in (object space).
    frontFacing: bool,
}

fn bvhNoTriangleHit() -> BvhTriangleHit {
    return BvhTriangleHit(false, 0.0, vec2f(0.0), true);
}

// One edge function of the watertight test: for the edge from 'start' to 'end'
// (corners already sheared into the 2-D space where the ray is the origin), the
// scaled barycentric weight of the corner opposite it, end.x * start.y - end.y * start.x.
//
// Two triangles that share an edge walk it in opposite directions, and their
// values must be exact negatives of each other, or a ray can slip between
// them. Written plainly, that holds only if both products are rounded on their
// own. A shader compiler may fuse one product into the subtraction (an FMA),
// and which product it fuses changes the rounding, so the two triangles can
// round the same edge to the same sign. Dawn compiles for Metal in relaxed math
// mode, which allows that fusing: about 0.1% of the oracle's shared-edge rays
// slipped through on an Apple M5 Pro while NVIDIA and Intel let none through.
//
// So the two corners are put in a fixed order first (by x, then y). Both
// triangles then run the same arithmetic on the same operands and get the same
// bits, whatever the compiler fuses, and the one that walks the edge the other
// way negates the result, which is exact. A shared corner has the same sheared
// bits in every triangle (bvhMakeRaySetup), so both triangles agree on the order.
fn bvhEdgeFunction(start: vec2f, end: vec2f) -> f32 {
    let reversed = start.x > end.x || (start.x == end.x && start.y > end.y);
    let first = select(start, end, reversed);
    let second = select(end, start, reversed);
    // An edge that shears to a single point runs along the ray; exactly, its
    // value is 0. A fused x * y - y * x would give the rounding error instead,
    // with the same sign in both triangles (neither negates, as neither is reversed).
    let ordered = select(second.x * first.y - second.y * first.x, 0.0, all(first == second));
    return select(ordered, -ordered, reversed);
}

// How far from zero, relative to its two products, a plainly written edge
// function must be for its sign to be trusted (bvhIntersectWatertight). Its
// rounding error is at most about 3 * 2^-24 of the products' magnitudes; 2^-20 leaves room.
const BVH_EDGE_SIGN_MARGIN: f32 = 9.5367431640625e-7;
// Below this the products may be subnormal, where the error is no longer relative: the ordered form decides.
const BVH_EDGE_SIGN_FLOOR: f32 = 1.0e-30;

// Woop, Benthin and Wald, "Watertight Ray/Triangle Intersection" (2013).
// Triangles store three corners. The three edge functions are computed from
// the same corner bits for both triangles that share an edge, with opposite
// signs (bvhEdgeFunction), so a ray cannot pass between them. A zero counts as
// inside for both, so a ray exactly on an edge hits both neighbours rather than neither.
fn bvhIntersectWatertight(triangle: BvhTriangle, setup: BvhRaySetup, tMin: f32, tMax: f32) -> BvhTriangleHit {
    // Corners relative to the ray origin.
    let a = triangle.vertex0 - setup.origin;
    let b = triangle.vertex1 - setup.origin;
    let c = triangle.vertex2 - setup.origin;

    // Shear and scale into the space where the ray runs along +z' through the origin
    // (see bvhMakeRaySetup for why these are dot products with rows).
    let ax = dot(a, setup.shearRowX);
    let ay = dot(a, setup.shearRowY);
    let bx = dot(b, setup.shearRowX);
    let by = dot(b, setup.shearRowY);
    let cx = dot(c, setup.shearRowX);
    let cy = dot(c, setup.shearRowY);

    // Edge functions: the (scaled) barycentric weights of corners 0, 1 and 2,
    // from the edges opposite them (b to c, c to a, a to b).
    let projectedA = vec2f(ax, ay);
    let projectedB = vec2f(bx, by);
    let projectedC = vec2f(cx, cy);
    // First the three edge functions written plainly, all at once. However the
    // compiler rounds or fuses them, each is within a few ulp of its two products
    // of the exact value, so one that is clearly away from zero has the exact
    // sign, in this triangle and in the neighbour that shares the edge. Only a
    // triangle with an edge function too close to zero to trust takes the
    // ordered form (bvhEdgeFunction), whose bits the two neighbours share. Near
    // the margin one neighbour may take the plain form and the other the ordered
    // one: both still have the exact sign there, so they agree.
    let firstProducts = vec3f(cx, ax, bx) * vec3f(by, cy, ay);
    let secondProducts = vec3f(cy, ay, by) * vec3f(bx, cx, ax);
    var weights = firstProducts - secondProducts;
    // Written as "not all clearly away from zero", so a NaN (products that overflowed) takes the ordered form too.
    if (!all(abs(weights) > max((abs(firstProducts) + abs(secondProducts)) * BVH_EDGE_SIGN_MARGIN, vec3f(BVH_EDGE_SIGN_FLOOR)))) {
        weights = vec3f(bvhEdgeFunction(projectedB, projectedC), bvhEdgeFunction(projectedC, projectedA), bvhEdgeFunction(projectedA, projectedB));
    }
    let weight0 = weights.x;
    let weight1 = weights.y;
    let weight2 = weights.z;
    if ((weight0 < 0.0 || weight1 < 0.0 || weight2 < 0.0) && (weight0 > 0.0 || weight1 > 0.0 || weight2 > 0.0)) {
        return bvhNoTriangleHit();   // the weights disagree in sign: outside the triangle
    }

    let determinant = weight0 + weight1 + weight2;
    if (determinant == 0.0) {
        return bvhNoTriangleHit();   // edge-on
    }
    // z' of each corner, scaled by 1 / direction along z'.
    let scaledT = weight0 * dot(a, setup.shearRowZ) + weight1 * dot(b, setup.shearRowZ) + weight2 * dot(c, setup.shearRowZ);
    let inverseDeterminant = 1.0 / determinant;
    let t = scaledT * inverseDeterminant;
    if (t < tMin || t > tMax) {
        return bvhNoTriangleHit();
    }
    // With the axis swap in bvhMakeRaySetup the determinant is positive for a front hit.
    return BvhTriangleHit(true, t, vec2f(weight1, weight2) * inverseDeterminant, determinant > 0.0);
}

// The walk's watertight test on one triangle: a hit within [ray.tMin, ray.tMax],
// t in the units of ray.direction, barycentrics the weights of b and c, and
// frontFacing true when the ray runs against the winding normal cross(b - a, c - a).
// Building the ray setup costs a few divisions: a kernel testing many triangles
// against one ray should keep bvhMakeRaySetup's result and call bvhIntersectWatertight.
fn bvhIntersectRayTriangle(ray: BvhRay, a: vec3f, b: vec3f, c: vec3f) -> BvhTriangleHit {
    return bvhIntersectWatertight(BvhTriangle(a, 0u, b, 0u, c, 0u), bvhMakeRaySetup(ray.origin, ray.direction), ray.tMin, ray.tMax);
}

// A point on a triangle, with its barycentric weights of corners b and c (a's is 1 - x - y).
struct BvhTrianglePoint {
    point: vec3f,
    barycentrics: vec2f,
}

// The parameter (0 to 1) of the point of segment start-end nearest to 'point'; 0 for a zero-length segment.
fn bvhSegmentParameter(point: vec3f, start: vec3f, end: vec3f) -> f32 {
    let edge = end - start;
    let lengthSq = dot(edge, edge);
    if (lengthSq <= 0.0) {
        return 0.0;
    }
    return clamp(dot(point - start, edge) / lengthSq, 0.0, 1.0);
}

// The nearest point on a triangle's three edges: what a triangle degenerate in f32
// (a segment or a point) has instead of a face.
fn bvhClosestPointOnEdges(point: vec3f, a: vec3f, b: vec3f, c: vec3f) -> BvhTrianglePoint {
    let onAB = bvhSegmentParameter(point, a, b);
    let onAC = bvhSegmentParameter(point, a, c);
    let onBC = bvhSegmentParameter(point, b, c);
    var best = BvhTrianglePoint(a + (b - a) * onAB, vec2f(onAB, 0.0));
    let fromAC = BvhTrianglePoint(a + (c - a) * onAC, vec2f(0.0, onAC));
    let fromBC = BvhTrianglePoint(b + (c - b) * onBC, vec2f(1.0 - onBC, onBC));
    let offset = best.point - point;
    var bestSq = dot(offset, offset);
    let offsetAC = fromAC.point - point;
    if (dot(offsetAC, offsetAC) < bestSq) {
        best = fromAC;
        bestSq = dot(offsetAC, offsetAC);
    }
    let offsetBC = fromBC.point - point;
    if (dot(offsetBC, offsetBC) < bestSq) {
        best = fromBC;
    }
    return best;
}

// The point of triangle a, b, c nearest to 'point' (three's Triangle.closestPointToPoint,
// Ericson's "Real-Time Collision Detection" 5.1.5: the corner, edge or face region
// 'point' projects into), in its order. A sliver, thinner than about 1:3000 (the sine of
// its angle at a below about 3e-4: BVH_SLIVER_SINE_SQ), and a segment or a point, give the nearest point
// of their three edges instead: in f32 the regions' differences of products cancel for
// them and pick a wrong region (or divide by zero), while the edges are off by at most
// the sliver's height. Never NaN.
const BVH_SLIVER_SINE_SQ: f32 = 1.0e-7;

fn bvhClosestPointToTriangle(point: vec3f, a: vec3f, b: vec3f, c: vec3f) -> BvhTrianglePoint {
    let ab = b - a;
    let ac = c - a;
    let normal = cross(ab, ac);
    if (dot(normal, normal) <= BVH_SLIVER_SINE_SQ * dot(ab, ab) * dot(ac, ac)) {
        return bvhClosestPointOnEdges(point, a, b, c);
    }
    let ap = point - a;
    let d1 = dot(ab, ap);
    let d2 = dot(ac, ap);
    if (d1 <= 0.0 && d2 <= 0.0) {
        return BvhTrianglePoint(a, vec2f(0.0, 0.0));
    }
    let bp = point - b;
    let d3 = dot(ab, bp);
    let d4 = dot(ac, bp);
    if (d3 >= 0.0 && d4 <= d3) {
        return BvhTrianglePoint(b, vec2f(1.0, 0.0));
    }
    let vc = d1 * d4 - d3 * d2;
    if (vc <= 0.0 && d1 >= 0.0 && d3 <= 0.0 && d1 - d3 > 0.0) {
        let v = d1 / (d1 - d3);
        return BvhTrianglePoint(a + ab * v, vec2f(v, 0.0));
    }
    let cp = point - c;
    let d5 = dot(ab, cp);
    let d6 = dot(ac, cp);
    if (d6 >= 0.0 && d5 <= d6) {
        return BvhTrianglePoint(c, vec2f(0.0, 1.0));
    }
    let vb = d5 * d2 - d1 * d6;
    if (vb <= 0.0 && d2 >= 0.0 && d6 <= 0.0 && d2 - d6 > 0.0) {
        let w = d2 / (d2 - d6);
        return BvhTrianglePoint(a + ac * w, vec2f(0.0, w));
    }
    let va = d3 * d6 - d5 * d4;
    if (va <= 0.0 && d4 - d3 >= 0.0 && d5 - d6 >= 0.0 && (d4 - d3) + (d5 - d6) > 0.0) {
        let w = (d4 - d3) / ((d4 - d3) + (d5 - d6));
        return BvhTrianglePoint(b + (c - b) * w, vec2f(1.0 - w, w));
    }
    // va + vb + vc is |ab x ac|^2 (Lagrange's identity), positive for any triangle past the sliver test; kept as a guard.
    if (va + vb + vc <= 0.0) {
        return bvhClosestPointOnEdges(point, a, b, c);
    }
    let denominator = 1.0 / (va + vb + vc);
    let v = vb * denominator;
    let w = vc * denominator;
    return BvhTrianglePoint(a + ab * v + ac * w, vec2f(v, w));
}

`,r_=`            var node: BvhNode;
            if (insideInstance) {
                node = bvhLoadMeshNode(instance.rootNodeOffset + index);
            } else {
                node = bvhLoadTopLevelNode(firstTopLevelNode, index);
            }

            // Only a tree with a single primitive has an empty child, and it is the right one.
            let leftEntry = bvhBoxEntry(node.leftMin, node.leftMax, setup, boxNearest, boxFarthest);
            var rightEntry = BVH_BOX_MISS;
            if (node.rightIndex != BVH_EMPTY_CHILD) {
                rightEntry = bvhBoxEntry(node.rightMin, node.rightMax, setup, boxNearest, boxFarthest);
            }
`,i_=`            var node: BvhNode;
            var leftEntry: f32;
            var rightEntry = BVH_BOX_MISS;
            // Only a tree with a single primitive has an empty child, and it is the right one.
            if (insideInstance) {
                node = bvhLoadMeshNodeFolded(instance.rootNodeOffset + index);
                leftEntry = bvhFoldedEntry(node.leftMin, node.leftMax, boxNearest, boxFarthest);
                if (node.rightIndex != BVH_EMPTY_CHILD) {
                    rightEntry = bvhFoldedEntry(node.rightMin, node.rightMax, boxNearest, boxFarthest);
                }
            } else {
                node = bvhLoadTopLevelNode(firstTopLevelNode, index);
                leftEntry = bvhBoxEntry(node.leftMin, node.leftMax, setup, boxNearest, boxFarthest);
                if (node.rightIndex != BVH_EMPTY_CHILD) {
                    rightEntry = bvhBoxEntry(node.rightMin, node.rightMax, setup, boxNearest, boxFarthest);
                }
            }
`,a_=`
// 2^-21: the folded decode's pad, a fraction of |offset| (see quantizedDecode).
const BVH_FOLD_PAD: f32 = 4.76837158203125e-7;
const BVH_FOLD_PAD_MAX: f32 = 1.0e38;

var<private> bvhFoldScale: vec3f;
var<private> bvhFoldNear: vec3f;
var<private> bvhFoldFar: vec3f;
var<private> bvhFoldFlip: vec3<bool>;

fn bvhEnterMeshNodesFolded(rootNodeOffset: u32, setup: BvhRaySetup) {
    bvhEnterMeshNodes(rootNodeOffset);
    let offset = (bvhMeshFrameOrigin - setup.origin) * setup.inverseDirection;
    let pad = min(abs(offset) * BVH_FOLD_PAD, vec3f(BVH_FOLD_PAD_MAX));
    bvhFoldScale = bvhMeshFrameStep * setup.inverseDirection;
    bvhFoldNear = offset - pad;
    bvhFoldFar = offset + pad;
    bvhFoldFlip = setup.inverseDirection < vec3f(0.0);
}

// The ray's distances to a child's near planes (min planes, max where the direction is negative).
fn bvhFoldNearSides(planes: vec3u) -> vec3f {
    let q = select(planes & vec3u(0xffffu), planes >> vec3u(16u), bvhFoldFlip);
    return fma(vec3f(q), bvhFoldScale, bvhFoldNear);
}

fn bvhFoldFarSides(planes: vec3u) -> vec3f {
    let q = select(planes >> vec3u(16u), planes & vec3u(0xffffu), bvhFoldFlip);
    return fma(vec3f(q), bvhFoldScale, bvhFoldFar);
}

// A node whose child boxes are distances along the ray: min the near sides, max the far sides.
fn bvhLoadMeshNodeFolded(nodeIndex: u32) -> BvhNode {
    let base = nodeIndex * BVH_QUANTIZED_VEC4_PER_NODE;
    let left = bvhTraceNodes[base];
    let right = bvhTraceNodes[base + 1u];
    let rightEmpty = right.w == BVH_EMPTY_CHILD;
    return BvhNode(
        bvhFoldNearSides(left.xyz), left.w & BVH_REF_INDEX_MASK,
        bvhFoldFarSides(left.xyz), select(right.w & BVH_REF_INDEX_MASK, BVH_EMPTY_CHILD, rightEmpty),
        bvhFoldNearSides(right.xyz), left.w >> BVH_REF_COUNT_SHIFT,
        bvhFoldFarSides(right.xyz), select(right.w >> BVH_REF_COUNT_SHIFT, 0u, rightEmpty),
    );
}

// bvhBoxEntry's interval test on distances already taken: near and far sides per axis.
fn bvhFoldedEntry(nearSides: vec3f, farSides: vec3f, tMin: f32, tMax: f32) -> f32 {
    let tEnter = max(max(nearSides.x, max(nearSides.y, nearSides.z)), tMin);
    let tExit = min(min(farSides.x, min(farSides.y, farSides.z)) * BVH_BOX_EXIT_PADDING, tMax);
    return select(BVH_BOX_MISS, tEnter, tEnter <= tExit);
}
`;function o_(e,t,n=`far`,r=!1,i=`function`){let a=e===`closest`,o=i===`private`?a?`bvhStackClosest`:`bvhStackAny`:`stack`,s=i===`private`?`// The stack is the module-private ${o}.`:`var stack: array<u32, BVH_STACK_SIZE>;`,c=a?`leftEntry < rightEntry || leftEntry == boxNearest`:n===`near`?`leftEntry <= rightEntry`:n===`larger`?`bvhBoxHalfArea(node.leftMin, node.leftMax) >= bvhBoxHalfArea(node.rightMin, node.rightMax)`:`leftEntry > rightEntry`,l=t?`, rayMask: u32`:``,u=t?`rayMask`:`BVH_RAY_MASK_ALL`,d=a?`BVH_QUERY_CLOSEST`:`BVH_QUERY_ANY`,f=a?`bvhWalkClosest`:`bvhWalkAny`,p=a?`BvhHit`:`bool`,m=a?`result`:`false`,h=a?`var result = BvhHit(-1.0, 0u, 0u, vec2f(0.0), true, BVH_NO_MATERIAL, vec3f(0.0));
    var hitRecord = 0u;     // instance record of the closest hit
    var hitSlot = 0u;       // its triangle, in the scene's triangle buffer`:``,g=a?`bvhFinishClosest(result, hitRecord, hitSlot)`:`false`,_=a?`var instanceRecord = 0u;   // the record of the instance being walked`:``,v=a?`instanceRecord = index;`:``,y=a?`var farthest = ray.tMax;   // hits beyond this are not interesting any more
    var boxFarthest = ray.tMax * BVH_RAY_TMAX_PADDING;   // the box tests' farthest (BVH_RAY_TMAX_PADDING)
    let boxNearest = ray.tMin - abs(ray.tMin) * BVH_RAY_TMIN_PADDING;   // the box tests' nearest (BVH_RAY_TMIN_PADDING)`:`let farthest = ray.tMax;
    let boxFarthest = ray.tMax * BVH_RAY_TMAX_PADDING;   // the box tests' farthest (BVH_RAY_TMAX_PADDING)
    let boxNearest = ray.tMin - abs(ray.tMin) * BVH_RAY_TMIN_PADDING;   // the box tests' nearest (BVH_RAY_TMIN_PADDING)`,b=a?`// The test ran in object space, where the winding is the one the mesh was
                    // authored with, so frontFacing is the authored side even for a mirrored
                    // instance (DECISIONS 2026-11-04); a merged mesh's triangle from a mirrored
                    // source carries the flip bit instead (see hitInstance above).
                    result = BvhHit(triangleHit.t, hitInstance, triangle.originalIndex, triangleHit.barycentrics, frontFace, BVH_NO_MATERIAL, vec3f(0.0));
                    hitRecord = instanceRecord;
                    hitSlot = slot;
                    farthest = triangleHit.t;
                    boxFarthest = triangleHit.t * BVH_BOX_EXIT_PADDING;`:`return true;`;return`
fn ${f}(ray: BvhRay${l}) -> ${p} {
    ${h}
    let header = bvhTraceTopLevel[0];
    let instanceCount = header.x;
    let topLevelNodeCount = header.y;
    if (topLevelNodeCount == 0u) {
        return ${m};
    }
    let firstTopLevelNode = BVH_TOP_HEADER_VEC4S + instanceCount * BVH_TOP_VEC4_PER_RECORD;

    let worldSetup = bvhMakeRaySetup(ray.origin, ray.direction);
    var setup = worldSetup;

    var insideInstance = false;
    var instance: BvhInstance;
    var meshVertexBase = 0u;   // indexed leaves: the instance's mesh's first vertex (0 for records)
    ${_}
    ${y}

    ${s}
    var stackSize = 0u;
    var current = bvhMakeReference(0u, 0u);   // the root of the top level

    ${V(`bvhStep`)}
        let count = current >> BVH_REF_COUNT_SHIFT;
        let index = current & BVH_REF_INDEX_MASK;

        if (count == 0u) {
            // An inner node: test both children, then go to one and push the other.
${r?i_:r_}            let leftReference = bvhMakeReference(node.leftIndex, node.leftCount);
            let rightReference = bvhMakeReference(node.rightIndex, node.rightCount);
            let hitLeft = leftEntry < BVH_BOX_MISS;
            let hitRight = rightEntry < BVH_BOX_MISS;

            if (hitLeft && hitRight) {
                // Closest-hit visits the nearer child first; any-hit the farther one (anyHitOrder
                // 'far'), the nearer ('near') or the larger ('larger'); see above.
                if (${c}) {
                    ${o}[stackSize] = rightReference;
                    current = leftReference;
                } else {
                    ${o}[stackSize] = leftReference;
                    current = rightReference;
                }
                stackSize += 1u;
                continue;
            }
            if (hitLeft) {
                current = leftReference;
                continue;
            }
            if (hitRight) {
                current = rightReference;
                continue;
            }
            // Neither child is hit: fall through to pop.
        } else if (!insideInstance) {
            // A top-level leaf is one instance. Move the ray into its object space
            // and start at the root of its mesh tree.
            instance = bvhLoadInstance(index);
            ${v}
            ${t?`// A masked trace skips an instance whose mask shares no bit with the
            // ray's, before entering its tree (it falls through to pop).
            if ((bvhInstanceMask(instance) & rayMask) != 0u) {`:`{`}
                setup = bvhMakeRaySetup(
                    bvhTransformPoint(instance, ray.origin),
                    bvhTransformDirection(instance, ray.direction),
                );
                meshVertexBase = bvhMeshVertexBase(instance.triangleOffset);
                ${r?`bvhEnterMeshNodesFolded(instance.rootNodeOffset, setup);`:`bvhEnterMeshNodes(instance.rootNodeOffset);`}
                ${o}[stackSize] = BVH_REF_INSTANCE_MARKER;
                stackSize += 1u;
                insideInstance = true;
                current = bvhMakeReference(0u, 0u);
                continue;
            }
        } else {
            // A mesh leaf: 'count' triangles starting at 'index'.
            for (var i = 0u; i < count; i += 1u) {
                let slot = instance.triangleOffset + index + i;
                let triangle = bvhLoadTriangle(slot, meshVertexBase);
                let triangleHit = bvhIntersectWatertight(triangle, setup, ray.tMin, farthest);
                if (!triangleHit.hit) {
                    continue;
                }
                // A merged mesh (mergeStaticInstances, static-merge.ts) holds several source
                // instances in world space: its triangles name their source instance (records:
                // the padding word; indexed: the group's side table), and the flip bit marks
                // those of a mirrored source, whose world-space winding is the reverse of the
                // authored one. Elsewhere this is the instance's index and the side as tested.
                let hitInstance = bvhHitInstance(instance, triangle, slot);
                let frontFace = triangleHit.frontFacing != ((triangle.flags & BVH_TRIANGLE_FLAG_FLIP_FRONT_FACE) != 0u);
                // A flagged triangle asks the filter first (triangle-filter.ts). A ray
                // that passes records nothing and leaves 'farthest' alone, so what
                // lies behind the triangle is still found.
                if ((triangle.flags & BVH_TRIANGLE_FLAG_FILTER) != 0u) {
                    let candidate = BvhCandidate(
                        hitInstance, triangle.originalIndex, triangleHit.t, triangleHit.barycentrics,
                        frontFace, ${d}, ${u},
                    );
                    if (bvhTrianglePasses(candidate)) {
                        continue;
                    }
                }
                ${b}
            }
        }

        // Nothing left to descend into here: take the next entry off the stack.
        ${V(`bvhPop`)}
            if (stackSize == 0u) {
                return ${g};
            }
            stackSize -= 1u;
            let entry = ${o}[stackSize];
            if (entry == BVH_REF_INSTANCE_MARKER) {
                // The instance's tree is finished; go back to the world-space ray.
                insideInstance = false;
                setup = worldSetup;
                continue;
            }
            current = entry;
            break;
        }
    }
    // Never reached: the loop leaves through the return above, long before its bound (bounded-loop.ts).
    return ${g};
}
`}var s_=`
fn bvhLoadMeshNode(nodeIndex: u32) -> BvhNode {
    let base = nodeIndex * BVH_VEC4_PER_NODE;
    let a = bvhTraceNodes[base];
    let b = bvhTraceNodes[base + 1u];
    let c = bvhTraceNodes[base + 2u];
    let d = bvhTraceNodes[base + 3u];
    return BvhNode(
        a.xyz, bitcast<u32>(a.w),
        b.xyz, bitcast<u32>(b.w),
        c.xyz, bitcast<u32>(c.w),
        d.xyz, bitcast<u32>(d.w),
    );
}

// f32 nodes need no frame.
fn bvhEnterMeshNodes(rootNodeOffset: u32) {}
`,c_=`
const BVH_QUANTIZED_VEC4_PER_NODE: u32 = 2u;

var<private> bvhMeshFrameOrigin: vec3f;
var<private> bvhMeshFrameStep: vec3f;

fn bvhEnterMeshNodes(rootNodeOffset: u32) {
    let at = (rootNodeOffset - 1u) * BVH_QUANTIZED_VEC4_PER_NODE;
    bvhMeshFrameOrigin = bitcast<vec3f>(bvhTraceNodes[at].xyz);
    bvhMeshFrameStep = bitcast<vec3f>(bvhTraceNodes[at + 1u].xyz);
}

fn bvhDecodeMin(planes: vec3u) -> vec3f {
    return bvhMeshFrameOrigin + vec3f(planes & vec3u(0xffffu)) * bvhMeshFrameStep;
}

fn bvhDecodeMax(planes: vec3u) -> vec3f {
    return bvhMeshFrameOrigin + vec3f(planes >> vec3u(16u)) * bvhMeshFrameStep;
}

fn bvhLoadMeshNode(nodeIndex: u32) -> BvhNode {
    let base = nodeIndex * BVH_QUANTIZED_VEC4_PER_NODE;
    let left = bvhTraceNodes[base];
    let right = bvhTraceNodes[base + 1u];
    // A missing right child keeps BVH_EMPTY_CHILD as its reference, which the walk tests.
    let rightEmpty = right.w == BVH_EMPTY_CHILD;
    return BvhNode(
        bvhDecodeMin(left.xyz), left.w & BVH_REF_INDEX_MASK,
        bvhDecodeMax(left.xyz), select(right.w & BVH_REF_INDEX_MASK, BVH_EMPTY_CHILD, rightEmpty),
        bvhDecodeMin(right.xyz), left.w >> BVH_REF_COUNT_SHIFT,
        bvhDecodeMax(right.xyz), select(right.w >> BVH_REF_COUNT_SHIFT, 0u, rightEmpty),
    );
}
`,l_=`
const BVH_VEC4_PER_TRIANGLE: u32 = 3u;

fn bvhLoadTriangle(triangleIndex: u32, vertexBase: u32) -> BvhTriangle {
    let base = triangleIndex * BVH_VEC4_PER_TRIANGLE;
    let a = bvhTraceTriangles[base];
    let b = bvhTraceTriangles[base + 1u];
    let c = bvhTraceTriangles[base + 2u];
    return BvhTriangle(a.xyz, bitcast<u32>(a.w), b.xyz, bitcast<u32>(b.w), c.xyz, bitcast<u32>(c.w));
}

// Records need no vertex base.
fn bvhMeshVertexBase(triangleOffset: u32) -> u32 {
    return 0u;
}

fn bvhHitInstance(instance: BvhInstance, triangle: BvhTriangle, slot: u32) -> u32 {
    return select(instance.instanceIndex, triangle.padding, (instance.flags & BVH_INSTANCE_FLAG_MERGED) != 0u);
}

// The triangle's material code (material + 1, 0: none), flags bits 16-31: its mesh's
// triangleMaterials, or in a merged mesh its source's.
fn bvhTriangleMaterialCode(instance: BvhInstance, triangle: BvhTriangle, slot: u32) -> u32 {
    return triangle.flags >> BVH_MATERIAL_SHIFT;
}
`,u_={group:0,firstBinding:0};function d_(e,t,n,r){if(e===void 0||e===`exact`)return`exact`;if(e!==`folded`)throw RangeError(`${r}: quantizedDecode must be 'exact' or 'folded', got ${String(e)}`);if(t!==`quantized`)throw RangeError(`${r}: quantizedDecode: 'folded' needs nodeFormat: 'quantized' (f32 nodes have nothing to fold)`);if(n===`larger`)throw RangeError(`${r}: quantizedDecode: 'folded' can't be used with anyHitOrder: 'larger' (folded nodes carry distances, not boxes to compare)`);return`folded`}var f_=`
// Half a box's surface area: any-hit's 'larger' order enters the child with the larger one first.
fn bvhBoxHalfArea(boxMin: vec3f, boxMax: vec3f) -> f32 {
    let size = boxMax - boxMin;
    return size.x * size.y + size.y * size.z + size.z * size.x;
}
`,p_=`
// The instance mask: 8 bits at bits 8-15 of the instance flags (gpu-layout.ts).
const BVH_INSTANCE_MASK_SHIFT: u32 = 8u;
const BVH_INSTANCE_MASK_ALL: u32 = ${e_(255)};

fn bvhInstanceMask(instance: BvhInstance) -> u32 {
    return (instance.flags >> BVH_INSTANCE_MASK_SHIFT) & BVH_INSTANCE_MASK_ALL;
}
`,m_=`
// Nearest hit; flagged triangles the filter lets through are skipped. Walks with all-ones, so an instance whose mask is 0 is never hit (as in DXR).
fn bvhTraceClosest(ray: BvhRay) -> BvhHit {
    return bvhWalkClosest(ray, BVH_RAY_MASK_ALL);
}

// True if anything blocks the ray (the filter has the same say as above). Stops at the first blocker found.
fn bvhTraceAny(ray: BvhRay) -> bool {
    return bvhWalkAny(ray, BVH_RAY_MASK_ALL);
}

// As bvhTraceClosest, but instances whose mask shares no bit with 'mask' are skipped.
fn bvhTraceClosestMasked(ray: BvhRay, mask: u32) -> BvhHit {
    return bvhWalkClosest(ray, mask);
}

// As bvhTraceAny, but instances whose mask shares no bit with 'mask' are skipped.
fn bvhTraceAnyMasked(ray: BvhRay, mask: u32) -> bool {
    return bvhWalkAny(ray, mask);
}
`,h_=`
// Nearest hit; flagged triangles the filter lets through are skipped. (Ray masks are compiled out.)
fn bvhTraceClosest(ray: BvhRay) -> BvhHit {
    return bvhWalkClosest(ray);
}

// True if anything blocks the ray (the filter has the same say as above). Stops at the first blocker found.
fn bvhTraceAny(ray: BvhRay) -> bool {
    return bvhWalkAny(ray);
}
`,g_=null;async function __(e,t={}){g_??=nm().then(e=>e);let n=sg(e,await g_,{maxLeafPrimitives:t.maxLeafPrimitives,triangleLeaves:t.triangleLeaves,nodeFormat:t.nodeFormat,...t.parents===!1?{parents:!1}:{}});if(!t.wideNodes)return n;if(n.nodeFormat===`quantized`)throw RangeError(`buildMeshBvhAsync: wideNodes collapses f32 trees; leave nodeFormat at f32`);return{...n,wide:li(n,t.wideNodes)}}var e1=256*2**20;function t1(){return typeof DOMException<`u`?new DOMException(`the BVH build was cancelled`,`AbortError`):Object.assign(Error(`the BVH build was cancelled`),{name:`AbortError`})}function n1(e){return e instanceof Error?e:Error(String(e))}function r1(e,t){return`${e} could not be loaded${t?` (${t})`:``}. A bundler may not have shipped the worker file, or a dev server refused it. Under Vite: keep @pmndrs/bvh out of optimizeDeps (optimizeDeps.exclude), and for a linked checkout outside the project add its folder to server.fs.allow. esbuild ships no worker files: add them as entry points (docs: Workers, "Bundlers and dev servers")`}function i1(e,t){let n=setTimeout(e,t);return n.unref?.(),n}function a1(){return new Worker(new URL(`/camellia/assets/mesh-bvh-worker-De4a1BG7.js`,``+import.meta.url),{type:`module`})}function o1(e,t){let n=new Set,r=e=>{let r=e.buffer;if(!(r instanceof ArrayBuffer)||(r.detached??r.byteLength===0))return e;if(e.byteOffset!==0||e.byteLength!==r.byteLength){let t=e.slice();return n.add(t.buffer),t}return t&&n.add(r),e};return{geometry:{positions:r(e.positions),indices:e.indices?r(e.indices):e.indices,triangleFlags:e.triangleFlags?r(e.triangleFlags):e.triangleFlags,...e.triangleMaterials?{triangleMaterials:e.triangleMaterials}:{}},transfer:[...n]}}function s1(e={}){let t=e.worker??`auto`,n=e.size??function(){let e=typeof navigator<`u`&&navigator.hardwareConcurrency>0?navigator.hardwareConcurrency:2;return Math.max(1,Math.min(4,e-1))}();if(!Number.isInteger(n)||n<1)throw RangeError(`a worker pool needs a size of at least 1, got ${n}`);let r=e.recycleAboveBytes??e1;if(!(r>=0))throw RangeError(`a worker pool's recycleAboveBytes must be a number of bytes (or Infinity), got ${r}`);let i=e.idleTimeoutMs??1/0;if(!(i>=0))throw RangeError(`a worker pool's idleTimeoutMs must be a number of milliseconds (or Infinity), got ${i}`);let a=0,o=0,s=null,c=t===`never`||typeof Worker>`u`;if(c&&t===`always`)throw Error(`@pmndrs/bvh/worker: a worker was required, but this environment has no Worker`);let l=t===`never`?`worker: 'never'`:c?`this environment has no Worker`:null,u=[],d=[],f=0,p=!1,m=new Set,h=0,g=!1,_=1,v=(t,n,r={})=>{if(!e.onBuild)return;let i={phase:n,id:t.id,geometry:t.geometry,triangleCount:t.triangleCount,inWorker:t.inWorker,ms:n===`queued`?0:performance.now()-t.queuedAt,...r};try{e.onBuild(i)}catch(e){setTimeout(()=>{throw e},0)}},y=(e,t)=>{e.started=!0,e.inWorker=t,v(e,`started`);try{e.onStart?.()}catch(e){setTimeout(()=>{throw e},0)}},b=(e,t)=>{if(!e.settled){if(e.settled=!0,e.onAbort&&e.signal?.removeEventListener(`abort`,e.onAbort),`bvh`in t)v(e,`finished`,{outcome:`built`}),e.resolve(t.bvh);else{let n=t.error.name===`AbortError`||g;v(e,`finished`,{outcome:n?`cancelled`:`failed`,error:t.error.message}),e.reject(t.error)}}},x=e=>{f++,m.add(e),setTimeout(()=>{e.settled?(m.delete(e),f--,h++,D()):(y(e,!1),p=!0,__(e.geometry,e.options).then(t=>b(e,{bvh:t}),t=>b(e,{error:n1(t)})).finally(()=>{m.delete(e),f--,h++,D()}))},0)},S=e=>{let t=d.indexOf(e);t>=0&&d.splice(t,1),e.idleTimer!==null&&clearTimeout(e.idleTimer),e.idleTimer=null,e.worker.terminate()},C=()=>{if(i===1/0||g)return;for(let e of d){let t=e.ready&&e.job===null;!t&&e.idleTimer!==null?(clearTimeout(e.idleTimer),e.idleTimer=null):t&&e.idleTimer===null&&(e.idleTimer=i1(()=>{e.idleTimer=null,!g&&e.job===null&&d.includes(e)&&(S(e),o++)},i))}let e=c&&f===0&&!u.some(e=>!e.settled);!e&&s!==null?(clearTimeout(s),s=null):e&&s===null&&p&&(s=i1(()=>{s=null,g||f>0||u.some(e=>!e.settled)||(function(){let e=g_!==null;return g_=null,e}()&&o++,p=!1)},i))},w=e=>{if(t===`always`){for(let t of d.splice(0))t.worker.terminate(),t.job&&(h++,b(t.job,{error:Error(e)})),t.job=null;for(let t of u.splice(0))b(t,{error:Error(e)})}else{c=!0,l=e;for(let e of[...d])e.job===null&&S(e)}},T=e=>{e.worker.onmessage=t=>{if(`ready`in t.data){e.ready=!0,D();return}let n=e.job;if(!n||t.data.id!==e.nextId-1)return;e.job=null,h++;let i=t.data;b(n,`error`in i?{error:Error(i.error)}:{bvh:i.bvh}),c?S(e):(i.heapBytes??0)>r&&(S(e),a++),D()},e.worker.onerror=t=>{t.preventDefault?.(),e.ready?(S(e),e.job&&(h++,b(e.job,{error:Error(`@pmndrs/bvh/worker: a BVH worker failed: ${t.message||`it stopped while building`}`)})),e.job=null,D()):(w(`@pmndrs/bvh/worker: ${r1(`a BVH worker`,t.message)}`),D())}},E=(e,t)=>{e.job=t;try{let n=o1(t.geometry,t.transferInput),r={id:e.nextId++,geometry:n.geometry,options:t.options};e.worker.postMessage(r,n.transfer),y(t,!0)}catch(n){e.job=null,h++,b(t,{error:Error(`@pmndrs/bvh/worker: the build's input could not be sent to a worker: ${n1(n).message}`)})}};function D(){g||(O(),C())}function O(){for(;u.length>0;){if(u[0].settled){u.shift();continue}if(c){if(f>0)return;x(u.shift());continue}let e=d.find(e=>e.ready&&e.job===null),t;if(e)E(e,u.shift());else{if(d.filter(e=>!e.ready).length>=u.filter(e=>!e.settled).length||d.length>=n)return;try{t={worker:a1(),job:null,nextId:1,ready:!1,idleTimer:null}}catch(e){w(`@pmndrs/bvh/worker: a worker could not be started: ${n1(e).message}`);continue}T(t),d.push(t)}}}return{get usesWorkers(){return!c},get inlineReason(){return l},get size(){return c?1:n},get stats(){return{queued:u.filter(e=>!e.settled).length,running:f+d.filter(e=>e.job!==null).length,workers:d.length,finished:h,recycled:a,idleEnded:o}},build(t,n={},r={}){if(g)return Promise.reject(Error(`@pmndrs/bvh/worker: the pool was disposed`));if(r.signal?.aborted)return Promise.reject(t1());let i=0;try{i=ma(t)}catch{i=0}return new Promise((a,o)=>{let s={id:_++,queuedAt:performance.now(),triangleCount:i,onStart:r.onStart,inWorker:!1,started:!1,geometry:t,options:n,transferInput:r.transferInput??e.transferInput??!1,signal:r.signal,resolve:a,reject:o,settled:!1};r.signal&&(s.onAbort=()=>b(s,{error:t1()}),r.signal.addEventListener(`abort`,s.onAbort,{once:!0})),u.push(s),v(s,`queued`,{inWorker:!c}),D()})},dispose(){if(g)return;g=!0,s!==null&&clearTimeout(s);let e=Error(`@pmndrs/bvh/worker: the pool was disposed`);for(let t of d.splice(0))t.idleTimer!==null&&clearTimeout(t.idleTimer),t.worker.terminate(),t.job&&b(t.job,{error:e});for(let t of m)b(t,{error:e});for(let t of u.splice(0))b(t,{error:e})}}}function c1(e){l1(e);let t=e.slots.length,n=new Float32Array(t*6);for(let r=0;r<t;r++)ts(e.meshBounds.subarray(r*6,r*6+6),e.objectToWorld.subarray(r*16,r*16+16),n,r*6);return n}function l1(e){let t=e.merged;if(t)for(let n=0;n<t.length;n++)t[n]&&!fo(e.objectToWorld.subarray(n*16,n*16+16))&&mo(e.slots[n],`top-level shape`)}function u1(e){let t=_a(c1(e),{...ha,maxLeafPrimitives:1}),n=new Uint32Array(t.nodes,0,t.nodeCount*64/4),r=new Float32Array(t.nodes,0,n.length),i=Uint32Array.from(t.order,t=>e.slots[t]);return{shape:{nodes:t.nodes,nodeCount:t.nodeCount,maxDepth:t.maxDepth,recordSlots:i,parentSlots:gs(n,0,t.nodeCount,t.parents),leafSlots:ms(n,0,t.nodeCount),relativeCost:ic(r,n,0,t.nodeCount)},parents:t.parents}}var d1=4,f1=class{kept=new Map;build(e,t){let{shape:n,parents:r}=u1(e);this.kept.set(t,{nodes:n.nodes.slice(0,n.nodeCount*64),parents:r,nodeCount:n.nodeCount,recordSlots:n.recordSlots.slice(),builtCost:n.relativeCost});for(let e of this.kept.keys()){if(this.kept.size<=d1)break;this.kept.delete(e)}return n}check(e,t,n,r){l1(e);let i=this.kept.get(n);if(!i||i.nodeCount===0)return{shape:this.build(e,r),relativeCost:0,builtCost:0};let a=0;for(let t of e.slots)a=Math.max(a,t);let o=new Int32Array(a+1).fill(-1);e.slots.forEach((e,t)=>o[e]=t);let s=i.recordSlots.length,c=new Float32Array(s*8),l=new Float32Array(6);for(let t=0;t<s;t++){let n=i.recordSlots[t],r=n<o.length?o[n]:-1,a=t*8;r<0||e.visible[r]===0?(c.set([1/0,1/0,1/0],a),c.set([-1/0,-1/0,-1/0],a+4)):(ts(e.meshBounds.subarray(r*6,r*6+6),e.objectToWorld.subarray(r*16,r*16+16),l,0),c.set(l.subarray(0,3),a),c.set(l.subarray(3,6),a+4))}let u=i.nodes.slice(0),d=ac(new Float32Array(u),new Uint32Array(u),0,i.nodeCount,i.parents,c),f=nc(d.rootBox),p=f>0?d.summedHalfArea/f:0;return{shape:i.builtCost>0&&p>t*i.builtCost?this.build(e,r):null,relativeCost:p,builtCost:i.builtCost}}};function p1(e={}){let t=e.worker===`never`?null:m1();return t===null?h1():g1(t,e.warn??(e=>console.warn(e)))}function m1(){if(typeof Worker>`u`)return null;try{return new Worker(new URL(`/camellia/assets/top-level-worker-BcIVcyDI.js`,``+import.meta.url),{type:`module`})}catch{return null}}function h1(){let e=new f1;return{usesWorker:!1,request:(t,n,r,i)=>new Promise((a,o)=>{setTimeout(()=>{try{let o=performance.now();a({...t===`build`?{shape:e.build(n,i.next),relativeCost:0,builtCost:0}:e.check(n,r,i.current,i.next),workerMs:performance.now()-o})}catch(e){o(e instanceof Error?e:Error(String(e)))}},0)}),dispose:()=>{}}}function g1(e,t){let n=new Map,r=[],i=!1,a=null,o=1,s=e=>{for(let t of n.values())t.reject(Error(e));n.clear();for(let t of r)t.reject(Error(e));r=[]},c=t=>{var n,r;return e.postMessage(t,(n=t.input,r=[n.slots.buffer,n.visible.buffer,n.objectToWorld.buffer,n.meshBounds.buffer],n.merged&&r.push(n.merged.buffer),r))};return e.onmessage=e=>{if(`ready`in e.data){i=!0;for(let e of r)n.set(e.message.id,e),c(e.message);r=[];return}let t=e.data,a=n.get(t.id);a&&(n.delete(t.id),`error`in t?a.reject(Error(t.error)):a.resolve(t))},e.onerror=n=>{if(n.preventDefault?.(),i)s(`top-level worker failed: ${n.message}`);else{e.terminate(),t(`@pmndrs/bvh: ${r1(`the top-level worker`,n.message)}; building top levels on the main thread`),a=h1();for(let e of r){let{mode:t,input:n,ratio:r,generation:i,currentGeneration:o}=e.message;a.request(t,n,r,{current:o,next:i}).then(e.resolve,e.reject)}r=[]}},{get usesWorker(){return a===null},request(e,t,s,l){return a?a.request(e,t,s,l):new Promise((a,u)=>{let d={id:o++,mode:e,input:t,ratio:s,generation:l.next,currentGeneration:l.current};i?(n.set(d.id,{resolve:a,reject:u}),c(d)):r.push({message:d,resolve:a,reject:u})})},dispose(){e.terminate(),s(`the top-level builder was disposed`)}}}var _1=64,e0=0xffffffff,t0={objectToWorldRow0:0,worldToObjectRow0:12,meshSlot:24,instanceIndex:25,flags:26,live:27},n0={COPY_SRC:4,COPY_DST:8,UNIFORM:64,STORAGE:128},r0=e=>`0x${(e>>>0).toString(16)}u`,i0=~(w.contributesToGi|w.visible)>>>0,a0=`
// Seven vec4 per instance slot (top-level-gpu.ts, TOP_LEVEL_INSTANCE_ENTRY_WORD).
@group(0) @binding(5) var<storage, read> bvhGatherInstances: array<vec4u>;

const BVH_GATHER_ENTRY_VEC4S: u32 = 7u;

fn bvhGatherSourceInstance(slot: u32) -> BvhGatherInstance {
    if (slot >= bvhGatherParams.instanceCapacity) {
        return BvhGatherInstance(0u, 0u, 0u, false);
    }
    let ids = bvhGatherInstances[slot * BVH_GATHER_ENTRY_VEC4S + 6u];
    return BvhGatherInstance(ids.x, ids.y, ids.z, ids.w != 0u);
}

fn bvhGatherSourceTransform(slot: u32) -> BvhGatherTransform {
    let entryBase = slot * BVH_GATHER_ENTRY_VEC4S;
    // World-to-object, inverted on the CPU in doubles: the same bits the CPU top level writes, kept as integers.
    return BvhGatherTransform(
        bitcast<vec4f>(bvhGatherInstances[entryBase]),
        bitcast<vec4f>(bvhGatherInstances[entryBase + 1u]),
        bitcast<vec4f>(bvhGatherInstances[entryBase + 2u]),
        bvhGatherInstances[entryBase + 3u],
        bvhGatherInstances[entryBase + 4u],
        bvhGatherInstances[entryBase + 5u],
    );
}
`,o0=`
// The table this class keeps, for its own records (merged static groups): seven vec4 per slot.
@group(0) @binding(5) var<storage, read> bvhGatherInstances: array<vec4u>;
// One bit per source slot: set while the slot's instance is in a merged static group's mesh, so its record stays empty.
@group(0) @binding(6) var<storage, read> bvhGatherMergedSources: array<u32>;

const BVH_GATHER_ENTRY_VEC4S: u32 = 7u;

fn bvhGatherOwnInstance(slot: u32) -> BvhGatherInstance {
    if (slot >= bvhGatherParams.instanceCapacity) {
        return BvhGatherInstance(0u, 0u, 0u, false);
    }
    let ids = bvhGatherInstances[slot * BVH_GATHER_ENTRY_VEC4S + 6u];
    return BvhGatherInstance(ids.x, ids.y, ids.z, ids.w != 0u);
}

fn bvhGatherOwnTransform(slot: u32) -> BvhGatherTransform {
    let entryBase = slot * BVH_GATHER_ENTRY_VEC4S;
    return BvhGatherTransform(
        bitcast<vec4f>(bvhGatherInstances[entryBase]),
        bitcast<vec4f>(bvhGatherInstances[entryBase + 1u]),
        bitcast<vec4f>(bvhGatherInstances[entryBase + 2u]),
        bvhGatherInstances[entryBase + 3u],
        bvhGatherInstances[entryBase + 4u],
        bvhGatherInstances[entryBase + 5u],
    );
}

fn bvhGatherSourceMerged(slot: u32) -> bool {
    let word = slot >> 5u;
    return word < arrayLength(&bvhGatherMergedSources) && (bvhGatherMergedSources[word] & (1u << (slot & 31u))) != 0u;
}

// A record's instance: its own table's (odd keys) or the source's (even keys), not live while merged.
fn bvhGatherRecordInstance(key: u32) -> BvhGatherInstance {
    let slot = key >> 1u;
    if ((key & 1u) != 0u) {
        return bvhGatherOwnInstance(slot);
    }
    var instance = bvhGatherSourceInstance(slot);
    if (bvhGatherSourceMerged(slot)) {
        instance.live = false;
    }
    return instance;
}

fn bvhGatherRecordTransform(key: u32) -> BvhGatherTransform {
    let slot = key >> 1u;
    if ((key & 1u) != 0u) {
        return bvhGatherOwnTransform(slot);
    }
    return bvhGatherSourceTransform(slot);
}
`;function s0(e,t={}){let n=e!==void 0&&t.mergedRecords===!0,r=n?`bvhGatherRecordInstance`:`bvhGatherSourceInstance`,i=n?`bvhGatherRecordTransform`:`bvhGatherSourceTransform`;return`${ag}
struct BvhGatherParams {
    recordCount: u32,
    meshCapacity: u32,
    instanceCapacity: u32,
    unused: u32,
}

// One instance as the gather reads it first: bvhGatherSourceInstance(slot).
struct BvhGatherInstance {
    meshSlot: u32,
    // BvhHit.instance.
    instanceIndex: u32,
    // INSTANCE_FLAG bits 0-3 (mirrored when the determinant is negative), the mask in bits 8-15, materialCode in bits 16-31.
    flags: u32,
    // False for a slot with no instance, or a singular transform: rays never see it.
    live: bool,
}

// A traced instance's rows: bvhGatherSourceTransform(slot). xyz the linear part's row, w the translation.
struct BvhGatherTransform {
    objectToWorld0: vec4f,
    objectToWorld1: vec4f,
    objectToWorld2: vec4f,
    // The bits of the walk's record (the f32 rows, bitcast<vec4u>): copied into it as they are, never through a float register.
    worldToObject0: vec4u,
    worldToObject1: vec4u,
    worldToObject2: vec4u,
}

// The tracer's top level: [header][instance records][nodes], as vec4u so no
// integer passes through a float register.
@group(0) @binding(0) var<storage, read_write> bvhGatherTopLevel: array<vec4u>;
// Two vec4u per mesh slot: (boundsMin bits, rootNodeOffset), (boundsMax bits, triangleOffset).
@group(0) @binding(1) var<storage, read> bvhGatherMeshes: array<vec4u>;
// The instance slot each record holds.
@group(0) @binding(2) var<storage, read> bvhGatherRecordSlots: array<u32>;
// The refit's input: two vec4f per record, (min.xyz, 0), (max.xyz, 0).
@group(0) @binding(3) var<storage, read_write> bvhGatherBoxes: array<vec4f>;
@group(0) @binding(4) var<uniform> bvhGatherParams: BvhGatherParams;

const BVH_GATHER_WORKGROUP_SIZE: u32 = ${_1}u;
const BVH_GATHER_HEADER_VEC4S: u32 = 4u;
const BVH_GATHER_RECORD_VEC4S: u32 = 4u;
const BVH_GATHER_BOX_VEC4S: u32 = 2u;
const BVH_GATHER_MESH_ABSENT: u32 = ${r0(e0)};
const BVH_GATHER_FLOAT_MAX: f32 = 0x1.fffffep+127f;   // ${ds}
// Visible and contributing: both bits set, or rays never see the instance.
const BVH_GATHER_FLAG_TRACED: u32 = ${w.contributesToGi|w.visible}u;
const BVH_GATHER_FLAG_MIRRORED: u32 = ${w.mirrored}u;
// The mask bits of an instance every ray sees.
const BVH_GATHER_MASK_ALL: u32 = ${r0(65280)};
const BVH_GATHER_FLAGS_KEPT: u32 = ${r0(i0)};
${e??a0}${n?o0:``}
@compute @workgroup_size(${_1})
fn bvhTopLevelGather(@builtin(global_invocation_id) id: vec3u, @builtin(num_workgroups) groups: vec3u) {
    // 2D dispatch, so very many instances stay under the per-dimension workgroup limit.
    let record = id.y * groups.x * BVH_GATHER_WORKGROUP_SIZE + id.x;
    if (record >= bvhGatherParams.recordCount) {
        return;
    }
    let slot = bvhGatherRecordSlots[record];
    let recordBase = BVH_GATHER_HEADER_VEC4S + record * BVH_GATHER_RECORD_VEC4S;
    let boxBase = record * BVH_GATHER_BOX_VEC4S;

    // Rays see the instance only if it is live, traced (visible and contributing) and its mesh tree is placed.
    let instance = ${r}(slot);
    var traced = instance.live && (instance.flags & BVH_GATHER_FLAG_TRACED) == BVH_GATHER_FLAG_TRACED && instance.meshSlot < bvhGatherParams.meshCapacity;
    var meshLower = vec4u(0u);
    var meshUpper = vec4u(0u);
    if (traced) {
        meshLower = bvhGatherMeshes[instance.meshSlot * 2u];
        meshUpper = bvhGatherMeshes[instance.meshSlot * 2u + 1u];
        traced = meshLower.w != BVH_GATHER_MESH_ABSENT;
    }
    if (!traced) {
        // An empty box: the refit stores it where no ray reaches, so the record is never entered.
        bvhGatherTopLevel[recordBase] = vec4u(0u);
        bvhGatherTopLevel[recordBase + 1u] = vec4u(0u);
        bvhGatherTopLevel[recordBase + 2u] = vec4u(0u);
        bvhGatherTopLevel[recordBase + 3u] = vec4u(0u, 0u, instance.instanceIndex, 0u);
        bvhGatherBoxes[boxBase] = vec4f(vec3f(BVH_GATHER_FLOAT_MAX), 0.0);
        bvhGatherBoxes[boxBase + 1u] = vec4f(vec3f(-BVH_GATHER_FLOAT_MAX), 0.0);
        return;
    }

    let transform = ${i}(slot);
    bvhGatherTopLevel[recordBase] = transform.worldToObject0;
    bvhGatherTopLevel[recordBase + 1u] = transform.worldToObject1;
    bvhGatherTopLevel[recordBase + 2u] = transform.worldToObject2;
    // The flags as packed on the CPU (mirrored, merged, mask bits 8-15, material bits 16-31), plus the traced bits.
    let flags = (instance.flags & BVH_GATHER_FLAGS_KEPT) | BVH_GATHER_FLAG_TRACED;
    bvhGatherTopLevel[recordBase + 3u] = vec4u(meshLower.w, meshUpper.w, instance.instanceIndex, flags);

    let box = bvhInstanceWorldBox(transform.objectToWorld0, transform.objectToWorld1, transform.objectToWorld2, bitcast<vec3f>(meshLower.xyz), bitcast<vec3f>(meshUpper.xyz));
    bvhGatherBoxes[boxBase] = vec4f(box.lower, 0.0);
    bvhGatherBoxes[boxBase + 1u] = vec4f(box.upper, 0.0);
}
`}var c0=[{binding:0,visibility:4,buffer:{type:`storage`}},{binding:1,visibility:4,buffer:{type:`read-only-storage`}},{binding:2,visibility:4,buffer:{type:`read-only-storage`}},{binding:3,visibility:4,buffer:{type:`storage`}},{binding:4,visibility:4,buffer:{type:`uniform`}}],l0=[{binding:5,visibility:4,buffer:{type:`read-only-storage`}},{binding:6,visibility:4,buffer:{type:`read-only-storage`}}],u0=0x7fffffff;function d0(e,t,n=`GpuTopLevel`){let r=f0(e,n),i=e.slots.slice(),a=Float64Array.from(e.objectToWorld.subarray(0,r*16)),o=new Uint8Array(r),s=new Float32Array(r*6),c=w.contributesToGi|w.visible,l=new Float64Array(12);for(let n=0;n<r;n++){let r=es(a,l,n*16)!==0;o[n]=r&&(e.flags[n]&c)===c?1:0,t(e.meshSlots[n],s,n*6)}return{slots:i,visible:o,objectToWorld:a,meshBounds:s}}function f0(e,t){let n=e.slots.length,r={meshSlots:e.meshSlots.length,flags:e.flags.length,instanceIndices:e.instanceIndices.length};for(let[e,i]of Object.entries(r))if(i!==n)throw RangeError(`${t}: the instance snapshot has ${n} slots and ${i} ${e}`);if(e.objectToWorld.length!==n*16)throw RangeError(`${t}: the instance snapshot has ${n} slots and ${e.objectToWorld.length} objectToWorld numbers (16 each)`);if(new Set(e.slots).size!==n)throw RangeError(`${t}: the instance snapshot names a slot more than once`);return n}function p0(e,t,n,r,i=new Float64Array(12)){let a=t0,o=e.objectToWorld,s=e.merged===!0;s&&!fo(o)&&mo(e.instanceIndex,`GpuTopLevel`);let c=T(e.mask,e.instanceIndex),l=O(e.material,e.instanceIndex);if(s&&l!==0)throw RangeError(`instance ${e.instanceIndex}: a merged record has no material of its own (its triangles carry their sources')`);for(let e=0;e<3;e++){let n=r+a.objectToWorldRow0+e*4;t[n]=o[e],t[n+1]=o[4+e],t[n+2]=o[8+e],t[n+3]=o[12+e]}let u=es(o,i),d=u!==0;for(let e=0;e<12;e++)t[r+a.worldToObjectRow0+e]=d?i[e]:0;return n[r+a.meshSlot]=e.meshSlot,n[r+a.instanceIndex]=s?rs:e.instanceIndex>>>0,n[r+a.flags]=((e.contributesToGi===!1?0:w.contributesToGi)|(e.visible===!1?0:w.visible)|(u<0?w.mirrored:0)|(s?w.merged:0)|c<<8|l<<16)>>>0,n[r+a.live]=+!!d,d}var m0=class e{static isSupported(e){return oh.isSupported(e)}counters={shapesBuilt:0,qualityChecks:0,qualityRebuilds:0,lastBuildMs:0,lastSnapshotMs:0,refits:0,refitGaveUp:0,refitRepairs:0};device;label;buildIn;warn;rebuildCostRatio;qualityCheckIntervalMs;builder=null;refit;gatherPipeline=null;compiling=null;topLevelBuffer;retired=[];recordSlots;primitiveBoxes;meshTable;meshMirror;meshDirtyLow=1/0;meshDirtyHigh=-1;meshTableGrown=!0;gatherParamsDirty=!0;instanceTable;instanceSource;mergedRecords;mergedSourceWords=new Uint32Array(4);mergedSources=null;mergedSourcesDirty=!1;shapeKeys=new Set;swappedSinceUpdate=!1;gatherSourceLayout;instanceWords;instanceFloats;transforms;occupied=new Set;dirtyLow=1/0;dirtyHigh=-1;instanceTableGrown=!1;gatherParams;gatherGroup=null;meshBounds=new Float32Array(96);scratch=new Float64Array(12);current={recordCount:0,nodeCount:0,maxDepth:0,generation:0};arrived=null;inFlight=null;buildQueued=!1;lastRequestTime=-1/0;nextGeneration=1;buildFailure=null;buildAfterFailedSnapshot=!1;snapshotFailureWarned=!1;idleWaiters=[];seenStats=null;warnedGaveUp=!1;qualityRebuildsPaused=!1;instanceSetChanged=!1;instancesChanged=!1;bufferVersion=0;disposed=!1;latestRelativeCost=0;constructor(t,n={}){if(!e.isSupported(t))throw Error(`@pmndrs/bvh: the GPU top level needs the "subgroups" feature; use the CPU top level (buildTopLevel) without it`);this.device=t,this.label=n.label??`bvh`,this.buildIn=n.buildIn??`worker`,this.warn=n.warn??(e=>console.warn(e)),this.rebuildCostRatio=n.rebuildCostRatio??1.25,this.qualityCheckIntervalMs=n.qualityCheckIntervalMs??250,this.instanceSource=n.instanceSource??null,this.mergedRecords=this.instanceSource!==null&&n.mergedRecords===!0,this.gatherSourceLayout=this.instanceSource?t.createBindGroupLayout({label:`${this.label} top level gather`,entries:[...c0,...this.mergedRecords?l0:[]]}):null,this.refit=new oh(t,{label:`${this.label} top level refit`,diagnostics:n.diagnostics??!1}),this.topLevelBuffer=this.createTopLevelBuffer(64),t.queue.writeBuffer(this.topLevelBuffer,0,new Uint32Array(16)),this.recordSlots=this.createStorage(`top level record slots`,64),this.primitiveBoxes=this.createStorage(`top level instance boxes`,64),this.meshMirror=new Uint32Array(128).fill(e0),this.meshTable=this.createStorage(`top level mesh table`,this.meshMirror.byteLength),this.instanceWords=new Uint32Array(448),this.instanceFloats=new Float32Array(this.instanceWords.buffer),this.transforms=new Float64Array(256),this.instanceTable=this.instanceSource&&!this.mergedRecords?null:this.createStorage(`top level instances`,this.instanceWords.byteLength),this.mergedRecords&&(this.mergedSources=this.createStorage(`top level merged source slots`,this.mergedSourceWords.byteLength)),this.gatherParams=t.createBuffer({label:`${this.label} top level gather params`,size:16,usage:n0.UNIFORM|n0.COPY_DST})}get buffer(){return this.topLevelBuffer}get version(){return this.bufferVersion}get instanceCount(){return this.current.recordCount}get maxDepth(){return this.current.maxDepth}get building(){return this.buildPending||this.arrived!==null}get memoryBytes(){return this.topLevelBuffer.size+this.recordSlots.size+this.primitiveBoxes.size+this.meshTable.size+(this.instanceTable?.size??0)+(this.mergedSources?.size??0)+this.gatherParams.size+this.refit.memoryBytes}whenIdle(){return this.buildPending?new Promise(e=>this.idleWaiters.push(e)):Promise.resolve()}prepare(){return this.builder??=p1({worker:this.buildIn===`main`?`never`:`auto`,warn:this.warn}),this.compiling??=(async()=>{let e=this.instanceSource,t=this.device.createShaderModule({label:`${this.label} top level gather`,code:s0(e?.wgsl,{mergedRecords:this.mergedRecords})}),n=e?this.device.createPipelineLayout({label:`${this.label} top level gather`,bindGroupLayouts:[this.gatherSourceLayout,...e.bindGroupLayouts]}):`auto`,[r]=await Promise.all([this.device.createComputePipelineAsync({label:`${this.label} top level gather`,layout:n,compute:{module:t,entryPoint:`bvhTopLevelGather`}}),this.refit.prepare()]);this.gatherPipeline=r})(),this.compiling}get ready(){return this.gatherPipeline!==null&&this.refit.ready}setMeshBounds(e,t){if((e+1)*6>this.meshBounds.length){let t=new Float32Array(Math.max((e+1)*6,this.meshBounds.length*2));t.set(this.meshBounds),this.meshBounds=t}for(let n=0;n<6;n++)this.meshBounds[e*6+n]=t[n]}setMeshTree(e,t){if(t&&this.setMeshBounds(e,t.bounds),(e+1)*8>this.meshMirror.length){let t=this.meshMirror.length/8;for(;t<=e;)t*=2;let n=new Uint32Array(t*8).fill(e0);n.set(this.meshMirror),this.meshMirror=n,this.retired.push(this.meshTable),this.meshTable=this.createStorage(`top level mesh table`,n.byteLength),this.meshTableGrown=!0,this.gatherParamsDirty=!0}let n=e*8;if(t===null)this.meshMirror.fill(e0,n,n+8);else{let e=new Float32Array(this.meshMirror.buffer,n*4,8);e.set([t.bounds[0],t.bounds[1],t.bounds[2]],0),e.set([t.bounds[3],t.bounds[4],t.bounds[5]],4),this.meshMirror[n+3]=t.nodeOffset,this.meshMirror[n+7]=t.triangleOffset}this.meshDirtyLow=Math.min(this.meshDirtyLow,e),this.meshDirtyHigh=Math.max(this.meshDirtyHigh,e)}setInstance(e,t){if(this.checkLive(),this.checkOwnTable(`setInstance`),!Number.isInteger(e)||e<0)throw RangeError(`instance slot must be a non-negative integer, got ${e}`);if(t===null){if(!this.occupied.delete(e))return;let t=e*28;this.instanceWords.fill(0,t,t+28),this.markDirty(e),this.instanceSetChanged=!0}else{this.occupied.has(e)&&this.isMerged(e)&&!fo(t.objectToWorld)&&mo(this.instanceWords[e*28+t0.instanceIndex],`GpuTopLevel.setInstance`),this.ensureInstanceCapacity(e),p0(t,this.instanceFloats,this.instanceWords,e*28,this.scratch);for(let n=0;n<16;n++)this.transforms[e*16+n]=t.objectToWorld[n];this.occupied.has(e)||(this.occupied.add(e),this.instanceSetChanged=!0),this.markDirty(e)}}setTransform(e,t){if(this.checkLive(),this.checkOwnTable(`setTransform`),!this.occupied.has(e))throw RangeError(`GpuTopLevel.setTransform: slot ${e} holds no instance`);let n=e*28,r=this.instanceWords,i=t0;this.isMerged(e)&&mo(r[n+i.instanceIndex],`GpuTopLevel.setTransform`);let a=r[n+i.flags],o=k(a);p0({meshSlot:r[n+i.meshSlot],instanceIndex:r[n+i.instanceIndex],objectToWorld:t,visible:(a&w.visible)!==0,contributesToGi:(a&w.contributesToGi)!==0,mask:a>>>8&255,material:o===0xffffffff?void 0:o},this.instanceFloats,r,n,this.scratch);for(let n=0;n<16;n++)this.transforms[e*16+n]=t[n];this.markDirty(e)}setSourceSlotMerged(e,t){if(this.checkLive(),!this.mergedRecords)throw Error(`@pmndrs/bvh: GpuTopLevel.setSourceSlotMerged needs an instanceSource and mergedRecords: true`);if(!Number.isInteger(e)||e<0||e>0x7fffffff)throw RangeError(`source slot must be an integer from 0 to ${u0}, got ${e}`);let n=e>>>5;if(n>=this.mergedSourceWords.length){if(!t)return;let e=this.mergedSourceWords.length;for(;e<=n;)e*=2;let r=new Uint32Array(e);r.set(this.mergedSourceWords),this.mergedSourceWords=r,this.mergedSources&&this.retired.push(this.mergedSources),this.mergedSources=this.createStorage(`top level merged source slots`,r.byteLength)}let r=1<<(e&31),i=this.mergedSourceWords[n];this.mergedSourceWords[n]=t?i|r:i&~r,this.mergedSourceWords[n]!==i&&(this.mergedSourcesDirty=!0,this.instancesChanged=!0)}isSourceSlotMerged(e){let t=e>>>5;return t<this.mergedSourceWords.length&&!!(this.mergedSourceWords[t]&1<<(e&31))}inShape(e,t=`own`){let n=this.mergedRecords?e*2+ +(t===`own`):e;return!this.mergedRecords&&t===`source`!=(this.instanceSource!==null)?!1:this.shapeKeys.has(n)}swapArrivedShape(e){if(this.checkLive(),!this.arrived)return null;let t=this.arrived;this.arrived=null;try{return this.swap(t,e),this.swappedSinceUpdate=!0,null}catch(e){return this.qualityRebuildsPaused=!0,e}}isMerged(e){return this.occupied.has(e)?(this.instanceWords[e*28+t0.flags]&w.merged)!==0:!1}update(e,t){this.checkLive();for(let e of this.retired)e.destroy();this.retired=[],this.refit.pollStats(),this.collectDiagnostics();let n=this.instancesChanged||this.instanceSetChanged||t.instancesChanged===!0||t.instanceSetChanged===!0,r=this.instanceSetChanged||t.instanceSetChanged===!0||this.buildAfterFailedSnapshot&&n,i=this.meshDirtyHigh>=0||this.meshTableGrown,a=this.instancesChanged||t.instancesChanged===!0||i||r;this.instanceSetChanged=!1,this.instancesChanged=!1,(r||i)&&(this.qualityRebuildsPaused=!1);let o=performance.now()-this.lastRequestTime>=this.qualityCheckIntervalMs;r?this.request(`build`):a&&o&&this.current.recordCount>0&&!this.qualityRebuildsPaused&&this.request(`check`);let s=a;if(i){if(this.meshTableGrown)this.device.queue.writeBuffer(this.meshTable,0,this.meshMirror),this.meshTableGrown=!1;else{let e=this.meshDirtyLow*8,t=(this.meshDirtyHigh+1-this.meshDirtyLow)*8;this.device.queue.writeBuffer(this.meshTable,e*4,this.meshMirror,e,t)}this.meshDirtyLow=1/0,this.meshDirtyHigh=-1,s=!0}this.writeInstanceTable(),this.mergedSourcesDirty&&this.mergedSources&&(this.device.queue.writeBuffer(this.mergedSources,0,this.mergedSourceWords),this.mergedSourcesDirty=!1,s=!0);let c=this.buildFailure;this.buildFailure=null,c??=this.swapArrivedShape(t.deepestMesh),this.swappedSinceUpdate&&(this.swappedSinceUpdate=!1,s=!0),this.writeGatherParams();try{this.checkStack(this.current.maxDepth,t.deepestMesh)}catch(e){c??=e}let l=s&&this.current.recordCount>0;if(l&&this.encodeRefit(e,t.timestampWrites),c)throw c;return l}dispose(){if(!this.disposed){this.disposed=!0,this.builder?.dispose(),this.refit.dispose();for(let e of[...this.retired,this.topLevelBuffer,this.recordSlots,this.primitiveBoxes,this.meshTable,this.instanceTable,this.mergedSources,this.gatherParams])e?.destroy();this.retired=[];for(let e of this.idleWaiters.splice(0))e()}}markDirty(e){this.dirtyLow=Math.min(this.dirtyLow,e),this.dirtyHigh=Math.max(this.dirtyHigh,e),this.instancesChanged=!0}ensureInstanceCapacity(e){let t=this.instanceWords.length/28;if(e<t)return;let n=t;for(;n<=e;)n*=2;let r=new Uint32Array(n*28);r.set(this.instanceWords),this.instanceWords=r,this.instanceFloats=new Float32Array(r.buffer);let i=new Float64Array(n*16);i.set(this.transforms),this.transforms=i,this.instanceTable&&this.retired.push(this.instanceTable),this.instanceTable=this.createStorage(`top level instances`,r.byteLength),this.instanceTableGrown=!0,this.gatherParamsDirty=!0}writeInstanceTable(){if(this.instanceTable){if(this.instanceTableGrown)this.device.queue.writeBuffer(this.instanceTable,0,this.instanceWords),this.instanceTableGrown=!1;else if(this.dirtyHigh>=0){let e=this.dirtyLow*28,t=(this.dirtyHigh+1-this.dirtyLow)*28;this.device.queue.writeBuffer(this.instanceTable,e*4,this.instanceWords,e,t)}this.dirtyLow=1/0,this.dirtyHigh=-1}}get buildPending(){return this.inFlight===`build`||this.buildQueued}request(e){this.inFlight===null?this.send(e):e===`build`&&(this.buildQueued=!0)}snapshot(){if(this.instanceSource){let e=d0(this.instanceSource.snapshot(),(e,t,n)=>{(e+1)*6<=this.meshBounds.length&&t.set(this.meshBounds.subarray(e*6,e*6+6),n)});return this.mergedRecords?this.withOwnRecords(e):e}return this.ownTableInput()}withOwnRecords(e){let t=this.ownTableInput(),n=e.slots.length,r=n+t.slots.length,i=new Uint32Array(r),a=new Uint8Array(r),o=new Uint8Array(r);e.slots.forEach((t,n)=>{if(t>0x7fffffff)throw RangeError(`GpuTopLevel: with mergedRecords, source slots must be at most ${u0}, got ${t}`);i[n]=t*2,a[n]=this.isSourceSlotMerged(t)?0:e.visible[n]}),t.slots.forEach((e,t)=>i[n+t]=e*2+1),a.set(t.visible,n),t.merged&&o.set(t.merged,n);let s=new Float64Array(r*16);s.set(e.objectToWorld),s.set(t.objectToWorld,n*16);let c=new Float32Array(r*6);return c.set(e.meshBounds),c.set(t.meshBounds,n*6),{slots:i,visible:a,objectToWorld:s,meshBounds:c,...t.merged?{merged:o}:{}}}ownTableInput(){let e=Uint32Array.from([...this.occupied].sort((e,t)=>e-t)),t=e.length,n=new Uint8Array(t),r=new Uint8Array(t),i=new Float64Array(t*16),a=new Float32Array(t*6),o=t0,s=w.contributesToGi|w.visible,c=!1;return e.forEach((e,t)=>{let l=e*28,u=this.instanceWords[l+o.flags];n[t]=+(this.instanceWords[l+o.live]!==0&&(u&s)===s),u&w.merged&&(r[t]=1,c=!0),i.set(this.transforms.subarray(e*16,e*16+16),t*16);let d=this.instanceWords[l+o.meshSlot];(d+1)*6<=this.meshBounds.length&&a.set(this.meshBounds.subarray(d*6,d*6+6),t*6)}),{slots:e,visible:n,objectToWorld:i,meshBounds:a,...c?{merged:r}:{}}}send(e){let t=performance.now(),n;this.lastRequestTime=t,e===`build`&&(this.buildAfterFailedSnapshot=!1);try{n=this.snapshot()}catch(t){let n=Error(`@pmndrs/bvh: the top level's instance snapshot failed, so no shape was built: ${t instanceof Error?t.message:String(t)}`);return this.buildFailure??=n,e===`build`&&(this.buildAfterFailedSnapshot=!0),this.snapshotFailureWarned||(this.snapshotFailureWarned=!0,this.warn(`${n.message} (asked for again at the next update that reports a change)`)),!1}this.snapshotFailureWarned=!1,this.counters.lastSnapshotMs=performance.now()-t,this.lastRequestTime=performance.now(),e===`check`&&this.counters.qualityChecks++;let r=this.nextGeneration++;return this.inFlight=e,this.builder??=p1({worker:this.buildIn===`main`?`never`:`auto`,warn:this.warn}),this.builder.request(e,n,this.rebuildCostRatio,{current:this.current.generation,next:r}).then(t=>this.finish(e,r,t),t=>{this.disposed||(this.buildFailure=Error(`@pmndrs/bvh: building the top level failed: ${t instanceof Error?t.message:String(t)}`),this.finish(e,r,null))}),!0}finish(e,t,n){if(!this.disposed&&(this.inFlight=null,n&&(e===`check`&&(this.latestRelativeCost=n.relativeCost),n.shape&&(this.arrived={shape:n.shape,generation:t},this.counters.lastBuildMs=n.workerMs,e===`check`&&this.counters.qualityRebuilds++)),!(this.buildQueued&&(this.buildQueued=!1,this.send(`build`)))))for(let e of this.idleWaiters.splice(0))e()}checkStack(e,t){let n=e+1+t;if(e>0&&n>64)throw RangeError(`@pmndrs/bvh: the trace stack holds 64 entries, but this scene can need ${n} (top level ${e} + 1 + deepest mesh tree ${t}).`)}swap(e,t){let{shape:n,generation:r}=e;this.checkStack(n.maxDepth,t);let i=n.recordSlots.length,a=n.nodeCount,o=64+i*64;this.ensureTopLevelBytes(o+a*64);let s=new Uint32Array(16);s[A.instanceCount]=i,s[A.nodeCount]=a,s[A.maxDepth]=n.maxDepth,this.device.queue.writeBuffer(this.topLevelBuffer,0,s),a>0&&this.device.queue.writeBuffer(this.topLevelBuffer,o,n.nodes,0,a*64);let c=new Uint32Array(Math.max(1,i));c.set(n.recordSlots),this.recordSlots.size<c.byteLength&&(this.retired.push(this.recordSlots),this.recordSlots=this.createStorage(`top level record slots`,c.byteLength*2)),this.device.queue.writeBuffer(this.recordSlots,0,c);let l=Math.max(1,i)*8*4;this.primitiveBoxes.size<l&&(this.retired.push(this.primitiveBoxes),this.primitiveBoxes=this.createStorage(`top level instance boxes`,l*2)),this.refit.setShape({nodeWordOffset:o/4,nodeCount:a,parentSlots:n.parentSlots,leafSlots:n.leafSlots,generation:r});let u=i!==this.current.recordCount;this.current={recordCount:i,nodeCount:a,maxDepth:n.maxDepth,generation:r},this.shapeKeys=new Set(n.recordSlots),u&&(this.gatherParamsDirty=!0),this.counters.shapesBuilt++}collectDiagnostics(){let e=this.refit.latestStats;e&&e!==this.seenStats&&(this.seenStats=e,e.generation===this.current.generation&&(this.latestRelativeCost=e.relativeCost),e.incomplete!==0&&(this.counters.refitGaveUp+=e.incomplete,this.counters.refitRepairs+=e.repairs,this.warnedGaveUp||(this.warnedGaveUp=!0,this.warn(`@pmndrs/bvh: the top-level refit gave up waiting for a box on this GPU and refit the tree again in a slower pass (the result is correct). Counted in GpuTopLevel.counters.`))))}encodeRefit(e,t){let n=this.gatherPipeline;if(!n||!this.refit.ready)throw Error(`@pmndrs/bvh: call GpuTopLevel.prepare() before update()`);let r=e.beginComputePass({label:`${this.label} top level refit`,...t?{timestampWrites:t}:{}});if(r.setPipeline(n),r.setBindGroup(0,this.gatherBindGroup(n)),this.instanceSource){let e=this.instanceSource.bindGroups();if(e.length!==this.instanceSource.bindGroupLayouts.length)throw r.end(),RangeError(`@pmndrs/bvh: the instance source gave ${e.length} bind groups for its ${this.instanceSource.bindGroupLayouts.length} layouts`);e.forEach((e,t)=>r.setBindGroup(t+1,e))}let i=Math.ceil(this.current.recordCount/_1),a=Math.min(i,this.device.limits.maxComputeWorkgroupsPerDimension);r.dispatchWorkgroups(a,Math.ceil(i/a)),this.refit.encode(r,this.topLevelBuffer,this.primitiveBoxes),r.end(),this.refit.copyStats(e),this.counters.refits++}gatherBindGroup(e){let t=[this.topLevelBuffer,this.meshTable,this.recordSlots,this.primitiveBoxes,this.gatherParams];this.instanceTable&&t.push(this.instanceTable),this.mergedSources&&t.push(this.mergedSources);let n=this.gatherGroup;if(n&&n.buffers.every((e,n)=>e===t[n]))return n.group;let r=this.device.createBindGroup({label:`${this.label} top level gather`,layout:this.gatherSourceLayout??e.getBindGroupLayout(0),entries:t.map((e,t)=>({binding:t,resource:{buffer:e}}))});return this.gatherGroup={group:r,buffers:t},r}writeGatherParams(){this.gatherParamsDirty&&=(this.device.queue.writeBuffer(this.gatherParams,0,new Uint32Array([this.current.recordCount,this.meshMirror.length/8,this.instanceWords.length/28,0])),!1)}ensureTopLevelBytes(e){if(e<=this.topLevelBuffer.size)return;let t=this.device.limits,n=Math.min(t.maxStorageBufferBindingSize,t.maxBufferSize);if(e>n){let r=t.maxStorageBufferBindingSize<=t.maxBufferSize?`maxStorageBufferBindingSize`:`maxBufferSize`;throw RangeError(`@pmndrs/bvh: the top level needs ${r} >= ${e}, the device allows ${n}`)}this.retired.push(this.topLevelBuffer);let r=Math.floor(n/16)*16;this.topLevelBuffer=this.createTopLevelBuffer(Math.min(r,Math.max(e,this.topLevelBuffer.size*2))),this.bufferVersion++}createTopLevelBuffer(e){return this.device.createBuffer({label:`${this.label} trace top level`,size:Math.ceil(e/16)*16,usage:n0.STORAGE|n0.COPY_DST|n0.COPY_SRC})}createStorage(e,t){return this.device.createBuffer({label:`${this.label} ${e}`,size:Math.ceil(t/16)*16,usage:n0.STORAGE|n0.COPY_DST})}checkLive(){if(this.disposed)throw Error(`@pmndrs/bvh: the GPU top level was disposed`)}checkOwnTable(e){if(this.instanceSource&&!this.mergedRecords)throw Error(`@pmndrs/bvh: GpuTopLevel.${e}: this top level reads its instances from its instanceSource (your own table); change them there, and pass instancesChanged (moves, hides) or instanceSetChanged (adds, removals) to update`)}},h0=128,g0=1,_0=32,ev=65535,tv=class e{device;format;unitBytes;label;cost;level;args;constructor(e,t,n,r,i,a,o){this.device=e,this.format=t,this.unitBytes=n,this.label=r,this.cost=i,this.level=a,this.args=o}static async create(t,n){let r=n.triangleLeaves===`indexed`?16:48,i=n.label??`wide collapse`,a=t.createShaderModule({label:i,code:ph(n.format,r/4)}),o=e=>t.createComputePipelineAsync({label:`${i} ${e}`,layout:`auto`,compute:{module:a,entryPoint:e}}),[s,c,l]=await Promise.all([o(`bvhwCost`),o(`bvhwLevel`),o(`bvhwArgs`)]);return new e(t,n.format,r,i,s,c,l)}encode(e,t,n,r){if(r.length===0)throw RangeError(`GpuWideCollapse: a job needs a mesh`);let i=this.device,a=this.format===`cwbvh8`,o=a?8:4,s=fn(this.format),c=[],l=(e,t,n)=>{let r=i.createBuffer({label:`${this.label} ${e}`,size:Math.max(16,Math.ceil(t/16)*16),usage:n});return c.push(r),r},u=0,d=0,f=0,p=1,m=[],h=0,g=r.map(e=>{if(!e.refitMap)return-1;let t=h;return h+=(e.nodeCount+1)*o+(a?e.triangleCount:0),t});r.forEach(e=>{m.push({dstNode:d,dstTriangle:a?f:-1,triangleCount:e.triangleCount,map:-1}),d+=e.nodeCount+1,a&&(f+=e.triangleCount)});let _=d*s,v=(_+f*this.unitBytes)/4,y=new Uint32Array(r.length*8);r.forEach((e,t)=>{let n=g[t]<0?dh:v+g[t];y.set([e.srcNode,e.nodeCount,e.srcTriangle,e.triangleCount,m[t].dstNode,Math.max(0,m[t].dstTriangle),u,n],t*8),m[t].map=g[t],u+=e.nodeCount,p=Math.max(p,e.maxDepth)});let b=d,x=l(`meshes`,y.byteLength,136);i.queue.writeBuffer(x,0,y);let S=l(`costs`,u*(o+6)*4,h0),C=l(`info`,u*4*4,136),w=i.createBuffer({label:`${this.label} output`,size:Math.max(16,(v+h)*4),usage:140}),T=h>0?l(`map readback`,h*4,9):null,E=l(`control`,(4+r.length*4)*4,140),D=l(`frontier`,2*b*16,136),O=l(`indirect`,16,392),k=l(`readback`,(4+r.length*4)*4,9),A=new Uint32Array(4+r.length*4);A[0]=r.length,r.forEach((e,t)=>A[4+t*4]=1),i.queue.writeBuffer(E,0,A);let ee=new Uint32Array(r.length*4);r.forEach((e,t)=>ee.set([t,0,0,0],t*4)),i.queue.writeBuffer(D,0,ee),i.queue.writeBuffer(O,0,new Uint32Array([Math.ceil(r.length/64),1,1,0]));let te=p+1,ne=(e,t)=>{let n=l(`params ${t}`,_0,72);return i.queue.writeBuffer(n,0,new Uint32Array([r.length,u,b,e,_/4,t,0,0])),n},j=ne(0,0),M=(e,t)=>i.createBindGroup({layout:e.getBindGroupLayout(0),entries:Object.entries(t).map(([e,t])=>({binding:Number(e),resource:{buffer:t}}))}),N=M(this.cost,{0:t,2:x,3:S,4:C,8:j});e.clearBuffer(C),e.clearBuffer(w);let P=e.beginComputePass({label:`${this.label} (${this.format})`}),F=Math.ceil(u/64),re=Math.min(F,ev),ie=Math.ceil(F/re);P.setPipeline(this.cost),P.setBindGroup(0,N);for(let e=0;e<p;e++)P.dispatchWorkgroups(re,ie);for(let e=0;e<te;e++){let r=ne(e%2,e);P.setPipeline(this.level);let i={0:t,2:x,3:S,4:C,5:w,6:E,7:D,8:r};a&&(i[1]=n),P.setBindGroup(0,M(this.level,i)),P.dispatchWorkgroupsIndirect(O,0),P.setPipeline(this.args),P.setBindGroup(0,M(this.args,{6:E,8:r,9:O})),P.dispatchWorkgroups(1)}P.end(),e.copyBufferToBuffer(E,0,k,0,k.size),T&&e.copyBufferToBuffer(w,v*4,T,0,h*4);let ae=this.format,oe=!1;return{output:w,nodeRegionBytes:_,format:ae,async counts(){let[e,t]=await Promise.all([k.mapAsync(g0).then(()=>{let e=new Uint32Array(k.getMappedRange().slice(0));return k.unmap(),e}),T?.mapAsync(g0).then(()=>{let e=new Uint32Array(T.getMappedRange().slice(0));return T.unmap(),e})??null]),n=e[2];if(n!==0){let e=Object.entries(ch).filter(([,e])=>(n&e)!==0).map(([e])=>e);throw Error(`GpuWideCollapse (${ae}): ${e.join(`, `)}`)}return m.map((n,i)=>{let o=4+i*4,s=e[o+1];if(a&&s!==n.triangleCount)throw Error(`GpuWideCollapse: mesh ${i}'s leaves hold ${s} of ${n.triangleCount} triangles`);let c=e[o],l={dstNode:n.dstNode,nodeCount:c,dstTriangle:n.dstTriangle,triangleCount:n.triangleCount,stackNeed:e[o+2]};if(n.map<0||!t)return l;let u=mi(ae),d=n.map+(r[i].nodeCount+1)*u,f={nodeFormat:ae,nodeCount:c,slots:t.slice(n.map,n.map+c*u),triangleOrder:a?t.slice(d,d+n.triangleCount):null};return{...l,refitMap:f}})},destroy(){if(!oe){oe=!0,w.destroy();for(let e of c)e.destroy()}}}}},nv=class{static isSupported(e){return ig.isSupported(e)}device;label;kernels;boxPool;meshes=new Map;nextShapeGeneration=1;refits=0;driftRebuilds=0;constructor(e,t={}){this.device=e,this.label=`${t.label??`bvh`} mesh refit`,this.kernels=new ng(e,this.label,t.wideFormat??null),this.boxPool=t.refitBoxes===`shared`?new rg(e,`${this.label} boxes`):null}prepare(){return this.kernels.prepare()}get counts(){let e=0;for(let t of this.meshes.values())t.placement&&e++;return{refitting:e,refits:this.refits,driftRebuilds:this.driftRebuilds}}get memoryBytes(){let e=this.boxPool?.memoryBytes??0;for(let t of this.meshes.values())e+=t.refit.memoryBytes;return e}has(e){return this.meshes.has(e)}deformBox(e){return this.meshes.get(e)?.deformBox??null}setDeformBox(e,t){let n=this.meshes.get(e);if(!n)return!1;for(let e=0;e<6;e++)n.deformBox[e]=t[e];return!0}meshAdded(e,t,n,r=null){this.meshes.set(e,{flags:r,flagsBuffer:null,slot:e,refit:new ig(this.device,{label:`${this.label} ${e}`,diagnostics:!0,kernels:this.kernels,...this.boxPool?{boxes:this.boxPool}:{}}),triangleCount:t,deformBox:Float32Array.from(n),vertices:null,placement:null,builtCost:0,shapeGeneration:0,refitDue:!1,driftSince:-1,nextStatsFrame:0,sampleFrame:0,judgedStats:null,rebuilding:!1,rebuildAsked:!1})}meshRemoved(e){let t=this.meshes.get(e);t&&(t.refit.dispose(),t.flagsBuffer?.destroy(),this.meshes.delete(e))}unposed(e){let t=this.meshes.get(e);t&&(t.vertices=null,t.refitDue=!1,t.driftSince=-1)}posed(e,t){let n=this.meshes.get(e);n&&(n.vertices=t,n.refitDue=!0)}treePlaced(e,t,n,r=null){let i=this.meshes.get(e);if(!i)return;if(i.rebuilding=!1,i.driftSince=-1,i.nextStatsFrame=0,!n||this.kernels.wide&&!r){i.placement=null;return}i.shapeGeneration=this.nextShapeGeneration++,i.refit.setTree(n,{...t,generation:i.shapeGeneration,...r?{wide:r}:{}});let a=it(n).nodes,o=new Uint32Array(a,0,n.nodeCount*16);i.builtCost=ic(new Float32Array(a,0,n.nodeCount*16),o,0,n.nodeCount),i.placement=t,i.refitDue=i.vertices!==null}treeMoved(e,t){let n=this.meshes.get(e);n?.placement&&(t.nodeWordOffset!==n.placement.nodeWordOffset&&n.refit.moveTree(t.nodeWordOffset),t.triangleWordOffset!==n.placement.triangleWordOffset&&n.refit.moveTriangles(t.triangleWordOffset),n.placement=t)}encodePackFrom(e,t,n,r){let i=this.meshes.get(n);if(!i?.placement||!this.kernels.ready||!this.kernels.wide)return!1;let a=e.beginComputePass({label:`${this.label} cpu pose pack`});return i.refit.encodePackFrom(a,{nodes:t},r),a.end(),!0}treeReleased(e){let t=this.meshes.get(e);t&&(t.placement=null)}pollStats(){this.boxPool?.releaseRetired();for(let e of this.meshes.values())e.refit.pollStats()}encode(e,t,n,r){if(!this.kernels.ready)return!1;let i=[];for(let e of this.meshes.values())e.refitDue&&e.placement&&e.vertices&&i.push(e);if(i.length===0)return!1;let a=e.beginComputePass({label:this.label,...r?{timestampWrites:r}:{}});for(let e of i)e.refit.encode(a,t,e.vertices),e.refitDue=!1,this.refits++;a.end();for(let t of i)n<t.nextStatsFrame||(t.refit.copyStats(e),t.sampleFrame=n,t.nextStatsFrame=n+15);return!0}requestRebuild(e){let t=this.meshes.get(e);return!t?.vertices||!t.placement?!1:(t.rebuildAsked=!0,!0)}rebuildDue(e){let t=null;for(let n of this.meshes.values())if(this.readDrift(n),!n.rebuilding&&n.placement&&n.vertices){if(n.rebuildAsked)return n.slot;n.driftSince<0||e-n.driftSince<60||(!t||n.driftSince<t.driftSince)&&(t=n)}return t?.slot??null}rebuildGeometry(e){let t=this.meshes.get(e);return t?.vertices?(t.flags&&!t.flagsBuffer&&(t.flagsBuffer=this.device.createBuffer({label:`${this.label} ${e} flags`,size:t.flags.byteLength,usage:140}),this.device.queue.writeBuffer(t.flagsBuffer,0,t.flags.buffer,t.flags.byteOffset,t.flags.byteLength)),{...t.vertices,triangleCount:t.triangleCount,...t.flagsBuffer?{triangleFlagsBuffer:t.flagsBuffer}:{}}):null}rebuildStarted(e,t){let n=this.meshes.get(e);n&&(n.driftSince=-1,n.rebuildAsked=!1,t&&(n.rebuilding=!0,this.driftRebuilds++))}rebuildRefused(e){let t=this.meshes.get(e);t&&(t.rebuilding=!1)}driftRatio(e){let t=this.meshes.get(e),n=t?.refit.latestStats;return!t||!n||n.generation!==t.shapeGeneration||!(t.builtCost>0)?NaN:n.relativeCost/t.builtCost}dispose(){for(let e of this.meshes.values())e.refit.dispose(),e.flagsBuffer?.destroy();this.meshes.clear(),this.boxPool?.dispose()}readDrift(e){let t=e.refit.latestStats;t&&t!==e.judgedStats&&(e.judgedStats=t,t.generation===e.shapeGeneration&&e.builtCost>0&&(t.relativeCost>1.1*e.builtCost?e.driftSince<0&&(e.driftSince=e.sampleFrame):e.driftSince=-1))}},rv=class{trees;users;destroyed=!1;adopted=!1;claimed=!1;resolveLetGo=()=>{};letGo=new Promise(e=>this.resolveLetGo=e);constructor(e,t){this.trees=e,this.users=t,t===0&&this.destroy()}get nodes(){return this.trees.nodes}get triangles(){return this.trees.triangles}get nodeFormat(){return this.trees.nodeFormat??`f32`}get meshes(){return this.trees.meshes}get bytes(){return this.destroyed||this.adopted?0:this.trees.nodes.size+this.trees.triangles.size+this.trees.parents.size}claim(){this.claimed=!0}get unclaimedBytes(){return this.claimed?0:this.bytes}get isDestroyed(){return this.destroyed}get isAdopted(){return this.adopted}release(){this.destroyed||(this.users--,this.users<=0&&this.destroy())}markAdopted(){this.destroyed||this.adopted||(this.adopted=!0,this.trees.parents.destroy(),this.resolveLetGo())}destroy(){this.destroyed||(this.destroyed=!0,this.resolveLetGo(),this.adopted||this.trees.destroy())}},iv=class{static isSupported(e){return tp.isSupported(e)}device;hploc;label;buildOptions;queue=[];busy=!1;pool=null;poolOwner=null;current=null;constructor(e,t={}){this.buildOptions={...t.triangleLeaves===`indexed`?{triangleLeaves:`indexed`}:{},...t.maxLeafPrimitives===void 0?{}:{maxLeafPrimitives:t.maxLeafPrimitives}},this.device=e,this.label=`${t.label??`bvh`} mesh trees`,this.hploc=t.hploc??new tp(e,{label:this.label})}prepare(){return this.hploc.prepare()}get queuedBatches(){return this.queue.length}build(e,t={}){let n=e.map(e=>e.geometry),r=rf(this.device,n,{maxBatchBytes:t.maxBatchBytes,...this.buildOptions,quantizeOnEmit:t.quantizeOnEmit===!0,parents:t.parents!==!1}),i=Math.min(this.device.limits.maxStorageBufferBindingSize,this.device.limits.maxBufferSize),a=r.tooBig.map(t=>({slot:e[t].slot,generation:e[t].generation,reason:`too big for a GPU build on this device (buffers of at most ${i} bytes)`}));if(t.maxBatchBytes!==void 0&&t.maxBatchBytes!==1/0)return this.enqueue(a,r.batches.map(t=>t.map(t=>e[t])),t);let o=this.device.createCommandEncoder({label:this.label}),s=[],c=[],l=t.timestamps?fm.create(this.device,r.batches.length,this.label):null,u=0;for(let n of r.batches){let r=n.map(t=>e[t]);try{let e=this.hploc.createBatch(r.map(e=>e.geometry),this.batchOptions(r,t)),n=l?.writes();e.encode(o,n),u+=e.scratchBytes+e.outputBytes,s.push({members:r,finish:()=>e.finish(),pass:n?n.beginningOfPassWriteIndex/2:null})}catch(e){c.push({members:r,reason:`the GPU mesh tree build could not start: ${sv(e)}`})}}l?.resolveInto(o);let d=performance.now();this.device.queue.submit([o.finish()]);for(let{members:e}of s)t.onBatchStart?.(e);let f=av(l),p=s.map(async({members:e,finish:n,pass:r})=>{let i=f.then(e=>r===null?null:e[r]??null);return(await this.collect(e,n,d,t,i)).result});for(let{members:e,reason:t}of c)p.push(Promise.resolve({built:[],refused:ov(e,t),buildMs:0,failure:t}));return{notBuilt:a,batches:p,buildingBytes:u}}enqueue(e,t,n){let r={},i=[],a=t.map(e=>new Promise(t=>{i.push({members:e,options:n,owner:r,resolve:t})}));this.queue.push(...i),this.pump();let o=()=>this.bytesOf(r);return{notBuilt:e,batches:a,get buildingBytes(){return o()},readsGeometryLater:new Set(i.filter(e=>this.queue.includes(e)).flatMap(e=>e.members.map(e=>e.slot)))}}bytesOf(e){let t=0;return this.pool&&this.poolOwner===e&&(t+=this.pool.bytes),this.current?.owner===e&&(t+=this.current.bytes()),t}pump(){if(this.busy)return;let e=this.queue.shift();e&&(this.busy=!0,this.run(e))}async run(e){let t=null,n;try{let r=await this.start(e);n=r.result,t=r.outputs}catch(t){let r=`the GPU mesh tree build failed: ${sv(t)}`;n={built:[],refused:ov(e.members,r),buildMs:0,failure:r}}this.queue.length===0?(this.pool?.destroy(),this.pool=null,this.poolOwner=null):this.poolOwner=this.queue[0].owner,t||(this.current=null),e.resolve(n),e.options.onMemoryChange?.(),t&&await t.letGo,this.current=null,this.busy=!1,this.pump()}start(e){let{members:t,options:n,owner:r}=e,i=e=>Promise.resolve({result:{built:[],refused:ov(t,e),buildMs:0,failure:e},outputs:null});if(n.cancelled?.())return i(`the GPU mesh tree build was cancelled`);let a=null;try{let e=t.map(e=>e.geometry),i=this.poolFor(e);this.poolOwner=r,a=this.hploc.createBatch(e,this.batchOptions(t,n),i);let o=a;this.current={owner:r,bytes:()=>o.outputBytes},n.onMemoryChange?.();let s=this.device.createCommandEncoder({label:this.label}),c=n.timestamps?fm.create(this.device,1,this.label):null;a.encode(s,c?.writes()),c?.resolveInto(s);let l=performance.now();this.device.queue.submit([s.finish()]),n.onBatchStart?.(t);let u=av(c).then(e=>e[0]??null);return this.collect(t,()=>o.finish(),l,n,u,e=>this.current={owner:r,bytes:()=>e.unclaimedBytes})}catch(e){return a?.destroy(),this.current=null,i(`the GPU mesh tree build could not start: ${sv(e)}`)}}batchOptions(e,t){return{...this.buildOptions,...t.parents===!1?{parents:!1}:{},...t.quantizeOnEmit?{nodeFormat:`quantized`,quantizeOnEmit:!0}:{},...e.some(e=>(e.triangleLeading??0)>0)?{triangleLeading:e.map(e=>e.triangleLeading??0)}:{}}}poolFor(e){if(this.pool){let t=df([e],this.pool.mortonCodes),n=this.pool.sizes;if(Object.keys(t).every(e=>t[e]<=n[e]))return this.pool;this.pool.destroy(),this.pool=null}return this.pool=this.hploc.createScratchPool([e,...this.queue.map(e=>e.members.map(e=>e.geometry))]),this.pool}async collect(e,t,n,r,i,a){let o;try{o=await t()}catch(t){let r=`the GPU mesh tree build failed: ${sv(t)}`;return{result:{built:[],refused:ov(e,r),buildMs:performance.now()-n,gpuMs:await i,failure:r},outputs:null}}let s=performance.now()-n,c=await i,l=o.meshes.filter(e=>e.problem===null).length,u=new rv(o,l);a?.(u);let d=[];r.readLayouts&&(d=await this.hploc.readLayouts(o).catch(()=>[]));let f=[],p=[];return o.meshes.forEach((t,n)=>{let{slot:r,generation:i}=e[n];t.problem===null?f.push({slot:r,generation:i,outputs:u,tree:t,layout:d[n]??null}):p.push({slot:r,generation:i,reason:t.problem})}),{result:{built:f,refused:p,buildMs:s,gpuMs:c,failure:null},outputs:u}}};function av(e){return e?e.read().catch(()=>[]).finally(()=>e.destroy()):Promise.resolve([])}function ov(e,t){return e.map(({slot:e,generation:n})=>({slot:e,generation:n,reason:t}))}function sv(e){return e instanceof Error?e.message:String(e)}var cv=class{free=[];capacityUnits;usedUnits=0;constructor(e){this.capacityUnits=e,e>0&&this.free.push({offset:0,size:e})}get capacity(){return this.capacityUnits}get used(){return this.usedUnits}get highWaterMark(){let e=this.free[this.free.length-1];return e&&e.offset+e.size===this.capacityUnits?e.offset:this.capacityUnits}allocate(e){if(!(e>0)||!Number.isInteger(e))throw RangeError(`allocation size must be a positive integer, got ${e}`);let t=this.free.findIndex(t=>t.size>=e);if(t<0)return null;let n=this.free[t],r=n.offset;return n.size===e?this.free.splice(t,1):(n.offset+=e,n.size-=e),this.usedUnits+=e,r}reserve(e,t){if(!(t>0)||!Number.isInteger(t)||!Number.isInteger(e)||e<0)throw RangeError(`reserve needs a non-negative offset and a positive size, got [${e}, ${e+t})`);let n=this.free.findIndex(n=>n.offset<=e&&e+t<=n.offset+n.size);if(n<0)throw RangeError(`reserve of [${e}, ${e+t}) is not inside one free range`);let r=this.free[n],i=[{offset:r.offset,size:e-r.offset},{offset:e+t,size:r.offset+r.size-(e+t)}].filter(e=>e.size>0);this.free.splice(n,1,...i),this.usedUnits+=t}release(e,t){if(e<0||e+t>this.capacityUnits)throw RangeError(`release of [${e}, ${e+t}) is outside the capacity ${this.capacityUnits}`);let n=this.free.findIndex(t=>t.offset>e);n<0&&(n=this.free.length);let r=this.free[n-1],i=this.free[n];if(r&&r.offset+r.size>e||i&&e+t>i.offset)throw RangeError(`release of [${e}, ${e+t}) overlaps a free range: double release?`);this.usedUnits-=t;let a=r!==void 0&&r.offset+r.size===e,o=i!==void 0&&e+t===i.offset;a&&o?(r.size+=t+i.size,this.free.splice(n,1)):a?r.size+=t:o?(i.offset=e,i.size+=t):this.free.splice(n,0,{offset:e,size:t})}grow(e){if(e<this.capacityUnits)throw RangeError(`a range allocator cannot shrink`);let t=e-this.capacityUnits;if(t===0)return;let n=this.free[this.free.length-1];n&&n.offset+n.size===this.capacityUnits?n.size+=t:this.free.push({offset:this.capacityUnits,size:t}),this.capacityUnits=e}capacityToFit(e){return this.highWaterMark+e}},lv={COPY_SRC:4,COPY_DST:8,STORAGE:128},uv=class{device;label;unitBytes;current;allocator;retired=[];retiredBytes=0;version=0;constructor(e,t,n,r){this.device=e,this.label=t,this.unitBytes=n,this.allocator=new cv(r),this.current=this.createBuffer(r)}get buffer(){return this.current}get byteLength(){return this.current.size}get retiredByteLength(){return this.retiredBytes}get usedBytes(){return this.allocator.used*this.unitBytes}allocate(e){return this.allocator.allocate(e)}release(e,t){this.allocator.release(e,t)}reserve(e,t){this.allocator.reserve(e,t)}grow(e,t,n,r=0){let{limitUnits:i,minimumUnits:a}=this.checkGrowth(t),o=Math.min(i,Math.max(Math.ceil(a*(1+r)),this.allocator.capacity*2)),s=this.createBuffer(o),c=[...n].sort((e,t)=>e.offset-t.offset),l=-1,u=-1,d=()=>{l<0||e.copyBufferToBuffer(this.current,l*this.unitBytes,s,l*this.unitBytes,(u-l)*this.unitBytes)};for(let e of c)e.offset===u?u+=e.count:(d(),l=e.offset,u=e.offset+e.count);d(),this.retire(this.current),this.current=s,this.allocator.grow(o),this.version++}checkGrowth(e){let t=this.device.limits,n=Math.min(t.maxStorageBufferBindingSize,t.maxBufferSize),r=Math.floor(n/this.unitBytes),i=this.allocator.capacityToFit(e);if(i>r){let e=t.maxStorageBufferBindingSize<=t.maxBufferSize?`maxStorageBufferBindingSize`:`maxBufferSize`;throw RangeError(`@pmndrs/bvh: the ${this.label} buffer needs ${e} >= ${i*this.unitBytes} bytes, the device allows ${n}`)}return{limitUnits:r,minimumUnits:i}}adopt(e,t){if(this.allocator.used>0)throw Error(`@pmndrs/bvh: the ${this.label} storage can only adopt a buffer while it holds nothing`);let n=lv.STORAGE|lv.COPY_SRC|lv.COPY_DST;if((e.usage&n)!==n)throw Error(`@pmndrs/bvh: an adopted ${this.label} buffer needs STORAGE, COPY_SRC and COPY_DST usage`);let r=new cv(Math.floor(e.size/this.unitBytes));for(let e of t)e.count>0&&r.reserve(e.offset,e.count);this.retire(this.current),this.current=e,this.allocator=r,this.version++}compact(e,t,n=0){let r=t.reduce((e,t)=>e+t.count,0);if(r!==this.allocator.used)throw Error(`@pmndrs/bvh: compacting the ${this.label} storage needs every range in use (${this.allocator.used} units), got ${r}`);let i=r+Math.max(0,n),a=this.createBuffer(i),o=new cv(i),s=new Map,c=[...t].filter(e=>e.count>0).sort((e,t)=>e.offset-t.offset),l=0,u=null,d=()=>{u&&e.copyBufferToBuffer(this.current,u.from*this.unitBytes,a,u.to*this.unitBytes,u.count*this.unitBytes)};for(let e of c)s.set(e.offset,l),o.reserve(l,e.count),u&&u.from+u.count===e.offset?u.count+=e.count:(d(),u={from:e.offset,to:l,count:e.count}),l+=e.count;return d(),this.retire(this.current),this.current=a,this.allocator=o,this.version++,s}write(e,t,n){ArrayBuffer.isView(t)?this.device.queue.writeBuffer(this.current,e*this.unitBytes,t.buffer,t.byteOffset,n??t.byteLength):this.device.queue.writeBuffer(this.current,e*this.unitBytes,t,0,n??t.byteLength)}releaseRetired(){for(let e of this.retired)e.destroy();this.retired=[],this.retiredBytes=0}destroy(){this.releaseRetired(),this.current.destroy()}retire(e){this.retired.push(e),this.retiredBytes+=e.size}createBuffer(e){return this.device.createBuffer({label:this.label,size:Math.max(1,e)*this.unitBytes,usage:lv.STORAGE|lv.COPY_DST|lv.COPY_SRC})}},dv=64,fv={COPY_DST:8,UNIFORM:64,STORAGE:128};function pv(){return`
struct BvhMergedParams {
    triangleWordOffset: u32,
    triangleCount: u32,
    sourceCount: u32,
    sideWordOffset: u32,   // indexed: where the group's side table starts, in words
}

@group(0) @binding(0) var<storage, read_write> bvhMergedTriangles: array<u32>;
@group(0) @binding(1) var<storage, read> bvhMergedSources: array<vec4u>;
@group(0) @binding(2) var<uniform> bvhMergedParams: BvhMergedParams;
// Each merged triangle's material code (material + 1, 0: none), 16 bits, two to a word, by geometry triangle.
@group(0) @binding(3) var<storage, read> bvhMergedMaterials: array<u32>;

fn bvhMergedMaterialCode(merged: u32) -> u32 {
    return (bvhMergedMaterials[merged >> 1u] >> ((merged & 1u) * 16u)) & 0xffffu;
}

const BVH_MERGED_WORKGROUP_SIZE: u32 = ${dv}u;
const BVH_MERGED_TRIANGLE_WORDS: u32 = 12u;
${st.replace(`fn flatWorkgroupIndex`,`fn bvhMergedWorkgroupIndex`)}

@compute @workgroup_size(${dv})
fn bvhMergedIdentity(
    @builtin(workgroup_id) workgroup: vec3u,
    @builtin(num_workgroups) groups: vec3u,
    @builtin(local_invocation_index) localIndex: u32,
) {
    let slot = bvhMergedWorkgroupIndex(workgroup, groups) * BVH_MERGED_WORKGROUP_SIZE + localIndex;
    if (slot >= bvhMergedParams.triangleCount) {
        return;
    }
    let base = bvhMergedParams.triangleWordOffset + slot * BVH_MERGED_TRIANGLE_WORDS;
    let merged = bvhMergedTriangles[base + ${m.originalIndex}u];
    // The last source whose first triangle is at or before this one.
    var low = 0u;
    var high = bvhMergedParams.sourceCount;
    while (high - low > 1u) {
        let middle = (low + high) / 2u;
        if (bvhMergedSources[middle].x <= merged) {
            low = middle;
        } else {
            high = middle;
        }
    }
    let source = bvhMergedSources[low];
    bvhMergedTriangles[base + ${m.originalIndex}u] = merged - source.x;
    bvhMergedTriangles[base + ${m.padding}u] = source.y;
    bvhMergedTriangles[base + ${m.flags}u] = bvhMergedTriangles[base + ${m.flags}u] | source.z | (bvhMergedMaterialCode(merged) << 16u);
}

// The indexed twin (writeMergedIndexedIdentity): word 3 of a 16-byte triangle becomes the
// source triangle with the flip flag added (bit 29), and the group's side table, at
// sideWordOffset, gets the slot's source number and material (source | material << 16).
// The source table and the header are written by the CPU: they don't depend on tree order.
@compute @workgroup_size(${dv})
fn bvhMergedIdentityIndexed(
    @builtin(workgroup_id) workgroup: vec3u,
    @builtin(num_workgroups) groups: vec3u,
    @builtin(local_invocation_index) localIndex: u32,
) {
    let slot = bvhMergedWorkgroupIndex(workgroup, groups) * BVH_MERGED_WORKGROUP_SIZE + localIndex;
    if (slot >= bvhMergedParams.triangleCount) {
        return;
    }
    let word = bvhMergedParams.triangleWordOffset + slot * 4u + 3u;
    let idFlags = bvhMergedTriangles[word];
    let merged = idFlags & ${h}u;
    var low = 0u;
    var high = bvhMergedParams.sourceCount;
    while (high - low > 1u) {
        let middle = (low + high) / 2u;
        if (bvhMergedSources[middle].x <= merged) {
            low = middle;
        } else {
            high = middle;
        }
    }
    let source = bvhMergedSources[low];
    let flags = (idFlags >> 28u) | (source.z & 2u);
    bvhMergedTriangles[word] = (merged - source.x) | (flags << 28u);
    bvhMergedTriangles[bvhMergedParams.sideWordOffset + slot] = low | (bvhMergedMaterialCode(merged) << 16u);
}
`}function mv(e){let t=e.sourceMaterials,n=new Uint32Array(Math.max(1,Math.ceil(t.length/2)));for(let e=0;e<t.length;e++)n[e>>1]|=t[e]<<(e&1)*16;return n}function hv(e){let t=new Uint32Array(Math.max(1,e.sources.length)*4);return e.sources.forEach((e,n)=>{t[n*4]=e.firstTriangle,t[n*4+1]=e.instanceIndex,t[n*4+2]=e.mirrored?2:0}),t}var gv=class{device;label;pipeline=null;indexedPipeline=null;compiling=null;retired=[];constructor(e,t=`bvh`){this.device=e,this.label=`${t} merged identity`}prepare(){return this.compiling??=(async()=>{let e=this.device.createShaderModule({label:this.label,code:pv()});[this.pipeline,this.indexedPipeline]=await Promise.all([`bvhMergedIdentity`,`bvhMergedIdentityIndexed`].map(t=>this.device.createComputePipelineAsync({label:this.label,layout:`auto`,compute:{module:e,entryPoint:t}})))})(),this.compiling}get ready(){return this.pipeline!==null}get pendingBytes(){return this.retired.reduce((e,t)=>e+t.size,0)}encode(e,t,n,r,i,a){let o=a?this.indexedPipeline:this.pipeline;if(!o)throw Error(`@pmndrs/bvh: call GpuMergedIdentity.prepare() before encode()`);if(i!==n.sourceInstances.length)throw RangeError(`the merged tree has ${i} triangles, its group ${n.sourceInstances.length}`);let s=hv(n),c=this.device.createBuffer({label:`${this.label} sources`,size:s.byteLength,usage:fv.STORAGE|fv.COPY_DST});this.device.queue.writeBuffer(c,0,s);let l=mv(n),u=this.device.createBuffer({label:`${this.label} materials`,size:l.byteLength,usage:fv.STORAGE|fv.COPY_DST});this.device.queue.writeBuffer(u,0,l);let d=this.device.createBuffer({label:`${this.label} params`,size:16,usage:fv.UNIFORM|fv.COPY_DST});if(a){this.writeIndexedTables(t,n,r,i,a.vertexBase);let e=(r-1-Math.ceil(i/4))*4;this.device.queue.writeBuffer(d,0,new Uint32Array([r*4,i,n.sources.length,e]))}else this.device.queue.writeBuffer(d,0,new Uint32Array([r*12,i,n.sources.length,0]));this.retired.push(c,d,u);let f=e.beginComputePass({label:this.label});f.setPipeline(o),f.setBindGroup(0,this.device.createBindGroup({label:this.label,layout:o.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:t}},{binding:1,resource:{buffer:c}},{binding:2,resource:{buffer:d}},{binding:3,resource:{buffer:u}}]})),I(f,Math.ceil(i/dv),this.device.limits.maxComputeWorkgroupsPerDimension),f.end()}writeIndexedTables(e,t,n,r,i){let a=Math.ceil(r/4),o=Math.ceil(t.sources.length/4),s=n-1-a-o;if(s<0)throw RangeError(`the merged group at ${n} has no room for its side tables`);let c=new Uint32Array(o*4);t.sources.forEach((e,t)=>c[t]=e.instanceIndex),this.device.queue.writeBuffer(e,s*16,c);let l=new Uint32Array(4);l[g.vertexBase]=i,l[g.sideTableDistance]=1+a,l[g.sourceTableDistance]=1+a+o,this.device.queue.writeBuffer(e,(n-1)*16,l)}releaseRetired(){for(let e of this.retired)e.destroy();this.retired=[]}dispose(){this.releaseRetired()}},_v=47,ey=1/8,ty=3e4,ny=1024,ry=2,iy=4,ay=[0,0,0,0,0,0],oy=2048,sy={COPY_SRC:4,COPY_DST:8,STORAGE:128};function cy(e,t){let n=e.triangleMaterials;return{positions:t?e.positions:e.positions.slice(),indices:t||!e.indices?e.indices:e.indices.slice(),triangleFlags:e.triangleFlags?e.triangleFlags.slice():e.triangleFlags,...n?{triangleMaterials:ArrayBuffer.isView(n)?n.slice():Array.from(n)}:{}}}function Z(e){return-1-e}var ly=class{ranges=[];get units(){return this.ranges.reduce((e,t)=>e+t.count,0)}get all(){return this.ranges}add(e,t){if(t<=0)return;let n=e.allocate(t);n!==null&&this.ranges.push({offset:n,count:t})}take(e){if(e<=0)return null;let t=this.ranges.findIndex(t=>t.count>=e);if(t<0)return null;let n=this.ranges[t],r=n.offset;return n.offset+=e,n.count-=e,n.count===0&&this.ranges.splice(t,1),r}giveBack(e,t){this.ranges.push({offset:e,count:t})}shrink(e,t){let n=this.units-Math.max(0,t);for(;n>0&&this.ranges.length>0;){let t=this.ranges[this.ranges.length-1],r=Math.min(n,t.count);e.release(t.offset+t.count-r,r),t.count-=r,t.count===0&&this.ranges.pop(),n-=r}}},uy=class{bySource=new Map;add(e,t){let n=this.bySource.get(e)??[];n.push(t),this.bySource.set(e,n)}flush(e,t,n,r){if(this.bySource.size===0)return[];let i=ht(e),a=[...this.bySource].map(([e,t])=>i.prepare(e,n,t,r));this.bySource.clear();let o=t.beginComputePass({label:r});for(let e of a)e.dispatch(o);return o.end(),a}},dy=class{next=0;free=[];take(){return this.free.length>0?(this.free.sort((e,t)=>t-e),this.free.pop()):this.next++}isFree(e){return e>=this.next||this.free.includes(e)}takeThis(e){if(e>=this.next){for(let t=this.next;t<e;t++)this.free.push(t);this.next=e+1}else this.free.splice(this.free.indexOf(e),1)}give(e){this.free.push(e)}};function fy(e){let t=new Float32Array([1/0,1/0,1/0,-1/0,-1/0,-1/0]);for(let n=0;n<e.length;n+=3)for(let r=0;r<3;r++){let i=e[n+r];i<t[r]&&(t[r]=i),i>t[3+r]&&(t[3+r]=i)}return t}function Q(e){return e instanceof Error?e.message:String(e)}var py=class e{static async create(t,n={}){let r=new e(t,n);return await r.prepare(),r}device;topLevelPath;gpuTreeOutputs;label;warn;onTree;onBuild;onTrianglesWritten;trianglesWritten=new Map;pool;ownsPool;transferGeometry;copyMergedGeometry;mergeStatic;gpuMaxDepth;refine;refinementHold;firstTrees;firstTreesReady=!1;noGpuReason;nodes;triangles;triangleLeaves;positionLayout;triangleBytes;nodeFormat;nodeBytes;wideFormat;wideCollapse=null;wideRuns=new Map;nodeLeading;quantizeJobsToRelease=[];batchQuantize;trimAsked=!1;trimWhenRefined;trims=0;triangleTrimAsked=!1;triangleTrims=0;compactPoseLayouts;parentsForRefitOnly;weld;indexed;positions;appPositions;quantizeOnEmit;releasePositionsAtUpdate=[];olderPositions=new Map;gpuTopLevel;instanceSource;sourceChanges={moved:!1,setChanged:!1};cpuTopLevel;cpuTopLevelStale=!0;cpuTopLevelInstanceCount=0;retiredTopLevel=[];identity;deforming;posesSkipped=0;posesSkippedWarned=!1;cpuPoseLayoutWarned=!1;cpuPoses=0;pendingCpuPoses=new Set;deepestMeshStale=!0;deepestMesh=0;retiredStaging=[];meshSlots=new dy;instanceSlots=new dy;meshes=new Map;instances=new Map;placed=new Map;groups=new Map;nextGroup=0;groupRecords=new Map;firstGroups=[];members=new Map;sourceEmptied=new Set;regroupAsked=new Set;unmerged=0;regroups=0;combined=0;combineDirty=!1;versionsBuilding=new Set;regroupsFailed=0;replacedGroups=[];sourceChangeWarned=!1;updateSnapshot=null;inUpdate=!1;snapshotFailureWarned=!1;mergedTreesToPlace=null;newMeshes=[];dirtyInstances=new Set;arrived=[];pendingTinybvh=0;liveOutputs=new Set;outputsToRelease=[];buildsRunning=new Set;gpuReadsGeometryLater=new Set;maxBatchBytes;reserve={nodes:new ly,triangles:new ly};reserveNodesPerTriangle=1;encoderWritesStorage=!1;releaseAtUpdate=[];outputsWaitingForUpdate=new Set;gpuBatches=0;gpuBuildMs=0;gpuBuildTimestampMs=null;timestamps;bracketPipeline=null;buildFailure=null;builtWaiters=[];refinedWaiters=[];gpuTreesBuilt=0;gpuTreesRefused=0;swaps=0;lastGpuBuildMs=0;updates=0;loadStartedAt=null;firstTreesAt=null;tinybvhTreesAt=null;peakBytes=0;versionBase=0;traceBuffersCache=null;prepared=!1;disposed=!1;constructor(e,t){this.device=e,this.label=t.label??`bvh`,this.warn=t.warn??(e=>console.warn(e)),this.onTree=t.onTree??null,this.onBuild=t.onBuild??null,this.onTrianglesWritten=t.onTrianglesWritten??null,this.gpuTreeOutputs=t.gpuTreeOutputs??`copy`;let n=t.gpuMaxBatchBytes??268435456;if(!(n>0))throw RangeError(`gpuMaxBatchBytes must be a positive number of bytes (Infinity: no cap), got ${n}`);if(this.maxBatchBytes=n===1/0?void 0:n,this.transferGeometry=t.transferGeometry??!1,this.copyMergedGeometry=t.copyMergedGeometry??!1,this.appPositions=t.positionsBuffer??null,this.appPositions&&t.mergeStaticInstances===!0)throw RangeError(`SceneTrees: positionsBuffer can't merge static instances (a merged group's world-space vertices are not in the app's buffer); leave mergeStaticInstances out or false`);this.instanceSource=t.instanceSource??null,this.mergeStatic=t.mergeStaticInstances??(!this.appPositions&&!this.instanceSource),this.gpuMaxDepth=t.gpuMaxDepth??_v,this.timestamps=t.timestamps??!1,this.refine=t.refine??t.holdRefinements===!0,this.refinementHold=t.holdRefinements?()=>!0:null;let r=t.workers;r&&`build`in r?(this.pool=r,this.ownsPool=!1):(this.pool=s1({idleTimeoutMs:ty,...r??{}}),this.ownsPool=!0);let i=pn(t.nodeFormat)?t.nodeFormat:null;if(t.gpuFirstTrees===!1?(this.firstTrees=null,this.noGpuReason=`GPU first trees are off (gpuFirstTrees: false)`):t.firstTreeBuilder?(this.firstTrees=t.firstTreeBuilder,this.noGpuReason=null):iv.isSupported(e)?(this.firstTrees=new iv(e,{label:this.label,triangleLeaves:t.triangleLeaves,...i===`cwbvh8`?{maxLeafPrimitives:3}:{}}),this.noGpuReason=null):(this.firstTrees=null,this.noGpuReason=`the device has no subgroups, so there is no GPU builder (tinybvh is the fallback)`),this.triangleLeaves=t.triangleLeaves??`records`,this.triangleLeaves!==`records`&&this.triangleLeaves!==`indexed`)throw RangeError(`triangleLeaves must be 'records' or 'indexed', got ${String(this.triangleLeaves)}`);this.positionLayout=t.positionLayout??`vec4`;let a=this.triangleLeaves===`indexed`;if(this.indexed=a,this.gpuTreeOutputs!==`copy`&&this.gpuTreeOutputs!==`adopt`)throw RangeError(`gpuTreeOutputs must be 'copy' or 'adopt', got ${String(this.gpuTreeOutputs)}`);if(this.appPositions){if(!a)throw RangeError(`SceneTrees: positionsBuffer needs triangleLeaves: 'indexed' (records carry their corners)`);if(t.weld===!0)throw RangeError(`SceneTrees: positionsBuffer can't weld (the trees must name the app's own vertices); leave weld out or false`);if((this.appPositions.usage&sy.STORAGE)===0)throw RangeError(`SceneTrees: positionsBuffer needs STORAGE usage`)}if(this.weld=t.weld??!this.appPositions,this.triangleBytes=a?16:48,this.nodeFormat=t.nodeFormat??`quantized`,this.wideFormat=i,this.nodeFormat!==`f32`&&this.nodeFormat!==`quantized`&&!i)throw RangeError(`nodeFormat must be 'f32', 'quantized', 'bvh4' or 'cwbvh8', got ${String(this.nodeFormat)}`);if(i&&this.gpuTreeOutputs===`adopt`)throw RangeError(`SceneTrees: nodeFormat: '${i}' needs gpuTreeOutputs: 'copy' (the wide collapse writes its own nodes)`);if(this.quantizeOnEmit=this.nodeFormat===`quantized`&&(t.gpuQuantizeOnEmit??!0),this.nodeFormat===`quantized`&&this.gpuTreeOutputs===`adopt`&&!this.quantizeOnEmit)throw RangeError(`SceneTrees: gpuTreeOutputs: 'adopt' with quantized nodes needs gpuQuantizeOnEmit (an adopted batch's nodes are the storage); leave it out or true`);this.nodeBytes=i?fn(i):this.nodeFormat===`quantized`?32:64;let o=t.quantizeJobs??`batched`;if(o!==`per-tree`&&o!==`batched`)throw RangeError(`quantizeJobs must be 'per-tree' or 'batched', got ${String(o)}`);this.batchQuantize=o===`batched`,this.trimWhenRefined=t.trimWhenRefined??this.gpuTreeOutputs===`adopt`;let s=t.deformingLayouts??`compact`;if(s!==`full`&&s!==`compact`)throw RangeError(`deformingLayouts must be 'full' or 'compact', got ${String(s)}`);this.compactPoseLayouts=s===`compact`;let c=t.parents??`refit`;if(c!==`always`&&c!==`refit`)throw RangeError(`parents must be 'always' or 'refit', got ${String(c)}`);this.parentsForRefitOnly=c===`refit`,this.nodeLeading=+(this.nodeFormat===`quantized`),this.nodes=new uv(e,`${this.label} trace nodes`,this.nodeBytes,ny),this.triangles=new uv(e,`${this.label} trace triangles`,this.triangleBytes,a?oy*3:oy),this.positions=a&&!this.appPositions?new uv(e,`${this.label} trace positions`,y(this.positionLayout)*4,oy):null,this.topLevelPath=t.topLevel!==`cpu`&&m0.isSupported(e)?`gpu`:`cpu`,this.gpuTopLevel=this.topLevelPath===`gpu`?new m0(e,{label:this.label,buildIn:this.pool.usesWorkers?`worker`:`main`,diagnostics:t.diagnostics,warn:this.warn,...this.instanceSource?{instanceSource:this.mergeStatic?this.sharedSnapshotSource(this.instanceSource):this.instanceSource,mergedRecords:this.mergeStatic}:{}}):null,this.cpuTopLevel=this.createTopLevelBuffer(64),e.queue.writeBuffer(this.cpuTopLevel,0,new Uint32Array(16)),this.identity=new gv(e,this.label);let l=t.refitBoxes??`shared`;if(l!==`per-mesh`&&l!==`shared`)throw RangeError(`refitBoxes must be 'per-mesh' or 'shared', got ${String(l)}`);this.deforming=nv.isSupported(e)?new nv(e,{label:this.label,refitBoxes:l,wideFormat:i}):null}async prepare(){await Promise.all([this.prepareFirstTrees(),this.gpuTopLevel?.prepare(),this.firstTrees?this.identity.prepare():void 0,this.deforming?.prepare()]),this.prepared=!0}async prepareFirstTrees(){if(this.firstTrees)try{if(await this.firstTrees.prepare(),this.wideFormat){if(!(this.firstTrees instanceof iv))throw Error(`nodeFormat '${this.wideFormat}' collapses GPU first trees on the GPU, which needs the built-in H-PLOC builder`);this.wideCollapse=await tv.create(this.device,{format:this.wideFormat,triangleLeaves:this.triangleLeaves,label:`${this.label} wide collapse`})}this.firstTreesReady=!0}catch(e){this.firstTrees=null,this.noGpuReason=`the GPU builder could not be compiled: ${Q(e)}`,this.warn(`@pmndrs/bvh: ${this.noGpuReason}; mesh trees come from tinybvh only`)}}get buffers(){return{nodes:this.nodes.buffer,triangles:this.triangles.buffer,topLevel:this.topLevelBuffer,positions:this.positions?.buffer??this.appPositions}}get version(){return this.versionBase+this.nodes.version+this.triangles.version+(this.positions?.version??0)+(this.gpuTopLevel?.version??0)}get traceBuffers(){let e=this.version;if(this.traceBuffersCache?.version!==e){let{nodes:t,triangles:n,topLevel:r,positions:i}=this.buffers;this.traceBuffersCache={version:e,buffers:{nodes:t,triangles:n,topLevel:r,positions:i,triangleLeaves:this.triangleLeaves,positionLayout:this.positionLayout,nodeFormat:this.nodeFormat,byteLength:t.size+n.size+r.size+(i?.size??0),destroy:()=>{}}}}return this.traceBuffersCache.buffers}get topLevelBuffer(){return this.gpuTopLevel?this.gpuTopLevel.buffer:this.cpuTopLevel}addMesh(e,t={}){this.checkLive();let n=ma(e);M(e.triangleFlags,n,`SceneTrees.addMesh`);let r=ne(e.triangleMaterials,n,`SceneTrees.addMesh`);if(n===0)throw RangeError(`SceneTrees.addMesh: the mesh has no triangles`);let i=t.deforming!==void 0&&t.deforming!==!1,a=this.appVerticesOf(e,t,i);t.handle!==void 0&&this.checkChosenHandle(t.handle);let o=i&&this.deforming&&(e.triangleFlags||e.triangleMaterials)?j(e,n,`SceneTrees.addMesh`):null,s;t.handle===void 0?s=this.meshSlots.take():this.meshSlots.isFree(t.handle)?this.meshSlots.takeThis(s=t.handle):this.moveGroupTableSlot(s=t.handle);let c=this.newMeshSlot(s,-1,e,n,i,r);c.vertices=a,this.meshes.set(s,c);let l=typeof t.deforming==`object`?t.deforming.bounds:c.bounds;return c.deforming&&this.deforming&&this.deforming.meshAdded(s,n,l,o),this.gpuTopLevel?.setMeshBounds(s,c.deforming&&this.deforming?l:c.bounds),this.newMeshes.push(s),s}checkChosenHandle(e){let t=Math.floor(Math.min(this.device.limits.maxStorageBufferBindingSize,this.device.limits.maxBufferSize)/32);if(!Number.isInteger(e)||e<0||e>=t)throw RangeError(`SceneTrees.addMesh: handle must be an integer from 0 to ${t-1} (the mesh table's binding), got ${e}`);if(!this.meshSlots.isFree(e)&&!this.groupAtTableSlot(e))throw RangeError(`SceneTrees.addMesh: handle ${e} is in use`)}groupAtTableSlot(e){for(let t of this.groups.values())if(t.tableSlot===e)return t}moveGroupTableSlot(e){let t=this.groupAtTableSlot(e);t.tableSlot=this.meshSlots.take();let n=Z(t.id),r=this.placed.get(n);this.gpuTopLevel?.setMeshTree(e,null),this.gpuTopLevel?.setMeshBounds(t.tableSlot,r?.bounds??this.meshes.get(n).bounds),r&&this.gpuTopLevel?.setMeshTree(t.tableSlot,r),this.dirtyInstances.add(t.instanceSlot),this.cpuTopLevelStale=!0}appVerticesOf(e,t,n){let r=t.vertexBase;if(!this.appPositions){if(r!==void 0)throw RangeError(`SceneTrees.addMesh: vertexBase needs the scene to have a positionsBuffer`);return null}if(n)throw RangeError(`SceneTrees.addMesh: a scene with a positionsBuffer can't take deforming meshes (their refit writes the pose into the scene's own positions)`);if(r===void 0||!Number.isInteger(r)||r<0)throw RangeError(`SceneTrees.addMesh: with a positionsBuffer, vertexBase must be a non-negative integer, got ${String(r)}`);let i=e.positions.length/3,a=y(this.positionLayout)*4;if((r+i)*a>this.appPositions.size)throw RangeError(`SceneTrees.addMesh: vertices ${r} to ${r+i-1} don't fit the positionsBuffer (${this.appPositions.size} bytes, ${a} per vertex)`);return{offset:r,count:Math.max(1,i)}}setPose(e,t){this.checkLive();let n=this.meshes.get(e);if(!n||n.group>=0)throw RangeError(`SceneTrees.setPose: no mesh ${e}`);if(!n.deforming)throw RangeError(`SceneTrees.setPose: mesh ${e} was not added as deforming`);if(!this.deforming)this.posesSkipped++,this.posesSkippedWarned||(this.posesSkippedWarned=!0,this.warn(`@pmndrs/bvh: SceneTrees.setPose was skipped: the device has no subgroups, so there is no GPU refit and the mesh is traced in the pose its tree was built in. Give the pose on the CPU with SceneTrees.setPoseCpu(mesh, positions) instead (deformingCounts.posesSkipped counts the skipped poses).`));else if(this.deforming.posed(e,t),n.cpuPose&&(n.cpuPose.positions=null,this.pendingCpuPoses.delete(e),n.cpuPose.moved)){n.cpuPose.moved=!1;let t=this.deforming.deformBox(e);t&&this.moveTopLevelBox(e,t)}}setPoseCpu(e,t){this.checkLive();let n=this.meshes.get(e);if(!n||n.group>=0)throw RangeError(`SceneTrees.setPoseCpu: no mesh ${e}`);if(!n.deforming||!n.cpuPose)throw RangeError(`SceneTrees.setPoseCpu: mesh ${e} was not added as deforming`);if(t.length!==n.cpuPose.vertexCount*3)throw RangeError(`SceneTrees.setPoseCpu: mesh ${e} has ${n.cpuPose.vertexCount} vertices, the pose ${t.length/3}`);n.cpuPose.positions=t,this.pendingCpuPoses.add(e),this.deforming?.unposed(e)}setDeformBounds(e,t){this.checkLive();let n=this.meshes.get(e);if(!n||n.group>=0)throw RangeError(`SceneTrees.setDeformBounds: no mesh ${e}`);if(!n.deforming)throw RangeError(`SceneTrees.setDeformBounds: mesh ${e} was not added as deforming`);for(let e=0;e<3;e++)if(!(t[e]<=t[e+3]))throw RangeError(`SceneTrees.setDeformBounds: [${Array.from(t).join(`, `)}] is not a box`);this.deforming?.setDeformBox(e,t)&&this.moveTopLevelBox(e,t)}get deformingCounts(){return{...this.deforming?.counts??{refitting:0,refits:0,driftRebuilds:0},posesSkipped:this.posesSkipped,cpuPoses:this.cpuPoses}}driftRatio(e){return this.deforming?.driftRatio(e)??NaN}newMeshSlot(e,t,n,r,i=!1,a=null){let o=this.retiredGenerations.get(e)??0,s=this.triangleLeaves===`indexed`&&this.weld&&!i?ln(n):n;return t>=0&&s!==n&&s.triangleFlags&&(s={...s,triangleFlags:s.triangleFlags.slice()}),{slot:e,deforming:i,generation:o+1,group:t,merge:null,geometry:s,weldedArrays:s!==n,vertices:null,triangleCount:r,bounds:fy(n.positions),materialCodes:this.triangleLeaves===`indexed`?a:null,cpuPose:i?{indices:n.indices?n.indices.slice():null,vertexCount:n.positions.length/3,layout:null,wide:null,wideMap:null,positions:null,moved:!1}:null,gpu:`none`,tinybvh:`none`,fallbackReason:null,mergedInto:null,users:0,startedAt:0,abort:null,ownTree:!1}}retiredGenerations=new Map;removeMesh(e){this.checkLive();let t=this.meshes.get(e);if(!t||t.group>=0)throw RangeError(`SceneTrees.removeMesh: no mesh ${e}`);if(t.users>0)throw RangeError(`SceneTrees.removeMesh: mesh ${e} is still used by ${t.users} instance(s)`);t.abort?.abort();let n=this.placed.get(e);n&&(this.releaseAtUpdate.push(n),this.forgetTree(e)),t.vertices&&this.positions&&this.releasePositionsAtUpdate.push(t.vertices);for(let t of this.olderPositions.get(e)??[])this.releasePositionsAtUpdate.push(t);this.olderPositions.delete(e),this.deforming?.meshRemoved(e),this.pendingCpuPoses.delete(e),this.meshes.delete(e),this.newMeshes=this.newMeshes.filter(t=>t!==e),this.retiredGenerations.set(e,t.generation),this.gpuTopLevel?.setMeshBounds(e,ay),this.meshSlots.give(e),this.cpuTopLevelStale=!0,this.reconcileReserve(),this.notifyWaiters()}replaceMesh(e,t,n={}){this.checkLive();let r=this.meshes.get(e),i=`SceneTrees.replaceMesh`;if(!r||r.group>=0)throw RangeError(`${i}: no mesh ${e}`);let a=ma(t);M(t.triangleFlags,a,i);let o=ne(t.triangleMaterials,a,i);if(a===0)throw RangeError(`${i}: the mesh has no triangles`);let s=n.deforming,c=s===void 0?r.deforming:s!==!1,l=this.appVerticesOf(t,n,c),u=c&&this.deforming&&(t.triangleFlags||t.triangleMaterials)?j(t,a,i):null;for(let t of[...this.members.values()])t.mesh===e&&this.leave(t,`changed`);r.mergedInto=null,r.abort?.abort(),this.retirePositions(r);let d=this.newMeshSlot(e,-1,t,a,c,o);d.generation=r.generation+1,d.users=r.users,d.vertices=l,this.meshes.set(e,d),this.deforming&&(r.deforming&&this.deforming.meshRemoved(e),c&&this.deforming.meshAdded(e,a,typeof s==`object`?s.bounds:d.bounds,u)),this.pendingCpuPoses.delete(e);let f=c&&this.deforming&&typeof s==`object`?s.bounds:d.bounds,p=this.placed.get(e)?.bounds;this.gpuTopLevel?.setMeshBounds(e,p?Array.from({length:6},(e,t)=>t<3?Math.min(p[t],f[t]):Math.max(p[t],f[t])):f),this.newMeshes.includes(e)||this.newMeshes.push(e),this.reconcileReserve()}retirePositions(e){if(this.positions&&e.vertices){if(this.placed.get(e.slot)?.generation===e.generation){let t=this.olderPositions.get(e.slot)??[];t.push(e.vertices),this.olderPositions.set(e.slot,t)}else this.releasePositionsAtUpdate.push(e.vertices)}}addInstance(e){this.checkLive(),this.checkOwnInstances(`addInstance`);let t=this.meshes.get(e.mesh);if(!t||t.group>=0)throw RangeError(`SceneTrees.addInstance: no mesh ${e.mesh}`);let n=this.instanceSlots.take(),r=T(e.mask,e.instanceIndex??n);return hy(e.material),this.unmergeAway(e.mesh),this.instances.set(n,{slot:n,mesh:e.mesh,objectToWorld:Float64Array.from({length:16},(t,n)=>e.objectToWorld[n]),instanceIndex:e.instanceIndex??n,visible:e.visible!==!1,contributesToGi:e.contributesToGi!==!1,mask:r,material:e.material??null,static:e.static===!0}),t.users++,t.users===1&&(this.deepestMeshStale=!0),this.dirtyInstances.add(n),this.cpuTopLevelStale=!0,n}setTransform(e,t){let n=this.instanceState(e,`setTransform`),r=this.members.get(e);r&&this.leave(r,`changed`);for(let e=0;e<16;e++)n.objectToWorld[e]=t[e];this.dirtyInstances.add(e),this.cpuTopLevelStale=!0}setInstance(e,t){let n=this.instanceState(e,`setInstance`),r=t.mask===void 0?n.mask:T(t.mask,n.instanceIndex),i=t.visible??n.visible,a=t.contributesToGi??n.contributesToGi;t.material!==void 0&&t.material!==null&&hy(t.material);let o=t.material===void 0?n.material:t.material,s=this.members.get(e);s&&(r!==n.mask||i!==n.visible||a!==n.contributesToGi||o!==n.material)&&this.leave(s,`changed`),n.material=o,n.mask=r,n.visible=i,n.contributesToGi=a,this.dirtyInstances.add(e),this.cpuTopLevelStale=!0}removeInstance(e){let t=this.instanceState(e,`removeInstance`),n=this.members.get(e);n&&this.leave(n,`removed`),this.instances.delete(e);let r=this.meshes.get(t.mesh);r&&(r.users--,r.users===0&&(this.deepestMeshStale=!0)),this.dirtyInstances.add(e),this.cpuTopLevelStale=!0,this.notifyWaiters()}instanceState(e,t){this.checkLive(),this.checkOwnInstances(t);let n=this.instances.get(e);if(!n)throw RangeError(`SceneTrees.${t}: no instance ${e}`);return n}get building(){return this.meshesWaitingForFirstTree()>0||this.newMeshes.length>0||(this.gpuTopLevel?.building??!1)}get refining(){return this.pendingTinybvh>0||this.arrived.some(e=>e.source===`tinybvh`)}get gpuFirstTrees(){return{enabled:this.firstTrees!==null,reason:this.firstTrees?null:this.noGpuReason}}get usesWorkers(){return this.pool.usesWorkers}get counts(){let e=0,t=0,n=0;for(let r of this.placed.values())r.app?n++:r.source===`gpu`?e++:t++;let r=0;for(let e of this.meshes.values())e.group<0&&r++;return{meshes:r,instances:this.instances.size,mergedGroups:this.groups.size,mergedInstances:this.members.size,unmerged:this.unmerged,regroups:this.regroups,groupsCombined:this.combined,regroupsFailed:this.regroupsFailed,onGpuTrees:e,onTinybvhTrees:t,onAppTrees:n,waitingForFirstTree:this.meshesWaitingForFirstTree(),tinybvhBuilding:this.pendingTinybvh,gpuTreesBuilt:this.gpuTreesBuilt,gpuTreesRefused:this.gpuTreesRefused,swaps:this.swaps,lastGpuBuildMs:this.lastGpuBuildMs,gpuBatches:this.gpuBatches,gpuBuildMs:this.gpuBuildMs,gpuBuildTimestampMs:this.gpuBuildTimestampMs}}get timeline(){let e=e=>e===null||this.loadStartedAt===null?null:e-this.loadStartedAt;return{firstTreesMs:e(this.firstTreesAt),tinybvhTreesMs:e(this.tinybvhTreesAt)}}meshStatus(e){let t=this.meshes.get(e);if(!t||t.group>=0)throw RangeError(`SceneTrees.meshStatus: no mesh ${e}`);return this.statusOf(t)}instanceStatus(e){let t=this.members.get(e);if(!this.instanceSource&&!this.instances.has(e)&&!t)throw RangeError(`SceneTrees.instanceStatus: no instance ${e}`);return{mergedInto:t?t.group:null,leaving:t?.leaving??null}}get mergedGroups(){return[...this.groups.keys()]}groupStatus(e){let t=this.groups.get(e);if(!t)throw RangeError(`SceneTrees.groupStatus: no merged group ${e}`);let n=this.meshes.get(Z(e)),r=t.placed??n.merge,i=t.attempts>=ry&&this.versionFailed(t,n);return{...this.statusOf(n),sourceInstances:r.merge.sources.map(e=>e.instanceIndex),nextVersionFailed:i}}statusOf(e){let t=this.placed.get(e.slot);return{builtBy:t?my(t):null,fallbackReason:e.fallbackReason,mergedInto:e.mergedInto,placement:t?{nodeOffset:t.nodeOffset,nodeCount:t.nodeCount,triangleOffset:t.triangleOffset,triangleCount:t.triangleCount}:null,maxDepth:t?.maxDepth??0,deforming:e.deforming}}get memory(){let e=this.nodes.byteLength,t=this.triangles.byteLength,n=this.gpuTopLevel?this.gpuTopLevel.memoryBytes:this.cpuTopLevel.size,r=this.deforming?.memoryBytes??0,i=this.positions?.byteLength??0,a=0;for(let e of this.liveOutputs)a+=e.bytes;let o=this.nodes.retiredByteLength+this.triangles.retiredByteLength+(this.positions?.retiredByteLength??0)+this.retiredTopLevel.reduce((e,t)=>e+t.size,0)+this.identity.pendingBytes,s=e+t+n+i+r,c=0;for(let e of this.buildsRunning)c+=e.buildingBytes;let l=a+c+o,u=s+l;u>this.peakBytes&&(this.peakBytes=u);let d=this.reserve.nodes.units*this.nodeBytes,f=this.reserve.triangles.units*this.triangleBytes;return{nodes:e,nodesInUse:this.nodes.usedBytes-d,triangles:t,trianglesInUse:this.triangles.usedBytes-f,topLevel:n,positions:i,meshRefits:r,gpuBuildOutputs:a,gpuBuilding:c,reserved:d+f,retired:o,resident:s,transient:l,total:u,peak:this.peakBytes}}samplePeak(){this.memory}async whenBuilt(){(this.meshesWaitingForFirstTree()>0||this.newMeshes.length>0||this.regroupsToStart())&&await new Promise(e=>this.builtWaiters.push(e)),await this.gpuTopLevel?.whenIdle()}async whenRefined(){(this.pendingTinybvh>0||this.newMeshes.length>0)&&await new Promise(e=>this.refinedWaiters.push(e)),await this.whenBuilt()}setHoldRefinements(e){this.refinementHold=e?()=>!0:null}releaseRefinements(e){let t=this.refinementHold;if(!t)return;if(!e){this.refinementHold=null;return}let n=e=>{let t=this.meshes.get(e)?.group??-1;return t>=0?-1-t:e};this.refinementHold=r=>t(r)&&!e(n(r))}rebuild(e){this.checkLive();let t=this.meshes.get(e);if(!t||t.group>=0)throw RangeError(`SceneTrees.rebuild: no mesh ${e}`);if(!t.deforming)throw RangeError(`SceneTrees.rebuild: mesh ${e} was not added as deforming (only a deforming mesh's tree changes with its pose)`);return!this.deforming||!this.firstTreesReady||!this.firstTrees?!1:this.deforming.requestRebuild(e)}placeTree(e,t){this.checkLive();let n=this.meshes.get(e);if(!n||n.group>=0)throw RangeError(`SceneTrees.placeTree: no mesh ${e}`);if(n.mergedInto!==null)throw RangeError(`SceneTrees.placeTree: mesh ${e} was merged away into static group ${n.mergedInto}; it has no tree of its own`);let r=`SceneTrees.placeTree (mesh ${e})`;if(this.wideFormat)throw RangeError(`${r}: the experimental ${this.wideFormat} scenes take only the trees they build and collapse themselves`);if(t.triangleCount!==n.triangleCount)throw RangeError(`${r}: the tree has ${t.triangleCount} triangles, the mesh ${n.triangleCount}`);let i=t.triangleLeaves??`records`;if(i!==this.triangleLeaves)throw RangeError(`${r}: the tree has ${i} triangles, the scene holds ${this.triangleLeaves}`);let a=t.nodeFormat??`f32`;if(a===`quantized`&&this.nodeFormat===`f32`)throw RangeError(`${r}: a quantized tree needs a quantized scene (this one is f32)`);if(a===`quantized`&&n.deforming)throw RangeError(`${r}: a deforming mesh needs an f32 tree (its refit keeps an f32 copy)`);if(this.triangleLeaves===`indexed`&&this.weld&&!n.deforming)throw RangeError(`${r}: this indexed scene welds each mesh's vertices, which an app's indexed tree doesn't know; make the scene with weld: false`);if(t.maxDepth>this.gpuMaxDepth)throw RangeError(`${r}: the tree is ${t.maxDepth} levels deep, more than gpuMaxDepth (${this.gpuMaxDepth})`);this.newMeshes.includes(e)&&(n.ownTree=!0),n.abort?.abort(),this.arrived=this.arrived.filter(t=>t.source!==`tinybvh`||t.slot!==e),this.arrived.push({source:`tinybvh`,slot:e,generation:n.generation,bvh:t,app:!0}),this.notifyWaiters()}placeMergedTrees(e){this.checkLive();let t=`SceneTrees.placeMergedTrees`;if(this.updates>0||!this.mergeStatic)return!1;if(this.wideFormat&&e.length>0)throw RangeError(`${t}: the experimental ${this.wideFormat} scenes take only the trees they build and collapse themselves`);return e.forEach(({tree:e},n)=>{let r=e.triangleLeaves??`records`;if(r!==this.triangleLeaves)throw RangeError(`${t}: group ${n}'s tree has ${r} triangles, the scene holds ${this.triangleLeaves}`);if((e.nodeFormat??`f32`)===`quantized`&&this.nodeFormat===`f32`)throw RangeError(`${t}: group ${n}'s tree is quantized, and this scene is f32`);if(this.indexed&&this.weld)throw RangeError(`${t}: this indexed scene welds each group's vertices, which a baked indexed tree doesn't know; make the scene with weld: false`);if(e.maxDepth>this.gpuMaxDepth)throw RangeError(`${t}: group ${n}'s tree is ${e.maxDepth} levels deep, more than gpuMaxDepth (${this.gpuMaxDepth})`)}),this.mergedTreesToPlace=e.length>0?[...e]:null,!0}placeMergedTreesNow(){let e=this.mergedTreesToPlace;if(this.mergedTreesToPlace=null,!e)return;let t=this.firstGroups.map(e=>({id:e,group:this.meshes.get(Z(e)).merge.merge})),n=(()=>{if(e.length!==t.length)return`${e.length} trees for ${t.length} merged groups`;for(let[n,{group:r}]of t.entries()){let{tree:t,geometryHash:i}=e[n],a=r.sourceInstances.length;if(t.triangleCount!==a)return`group ${n} has ${a} triangles, its tree ${t.triangleCount}`;let o=un(r.geometry);if(o[0]!==i[0]||o[1]!==i[1])return`group ${n}'s world-space geometry is not the one its tree was baked from (other meshes, transforms or static instances)`}return null})();n===null?t.forEach(({id:t},n)=>{let r=this.meshes.get(Z(t));r.ownTree=!0;let{tree:i}=e[n],a=this.indexed?i:{...i,triangles:i.triangles.slice(0)};this.arrived.push({source:`tinybvh`,slot:r.slot,generation:r.generation,bvh:a,app:!0})}):this.warn(`SceneTrees.placeMergedTrees: the trees don't match the static groups the first update merged (${n}); building the groups instead`)}update(e,t={}){if(this.checkLive(),!this.prepared)throw Error(`@pmndrs/bvh: SceneTrees is not prepared; make it with SceneTrees.create`);if(!this.instanceSource&&(t.instancesChanged||t.instanceSetChanged))throw RangeError(`SceneTrees.update: instancesChanged and instanceSetChanged are for a scene with an instanceSource; this one learns of changes from addInstance, setTransform, setInstance and removeInstance`);if(t.staticChanged&&t.staticChanged.length>0&&!this.instanceSource)throw RangeError(`SceneTrees.update: staticChanged is for a scene with an instanceSource; this one learns of changes to merged instances from setTransform, setInstance and removeInstance`);t.instancesChanged&&(this.sourceChanges.moved=!0),t.instanceSetChanged&&(this.sourceChanges.setChanged=!0),(t.instancesChanged||t.instanceSetChanged)&&(this.cpuTopLevelStale=!0);let n=t.timestampWrites;n?.beginningOfPassWriteIndex!==void 0&&this.timestampPass(e,{querySet:n.querySet,beginningOfPassWriteIndex:n.beginningOfPassWriteIndex}),this.inUpdate=!0;try{return this.updateNow(e,t)}finally{this.inUpdate=!1,this.updateSnapshot=null,n?.endOfPassWriteIndex!==void 0&&this.timestampPass(e,{querySet:n.querySet,endOfPassWriteIndex:n.endOfPassWriteIndex})}}timestampPass(e,t){this.bracketPipeline??=this.device.createComputePipeline({label:`${this.label} update timestamp`,layout:`auto`,compute:{module:this.device.createShaderModule({label:`${this.label} update timestamp`,code:`@compute @workgroup_size(1) fn bvhUpdateTimestamp() {}`}),entryPoint:`bvhUpdateTimestamp`}});let n=e.beginComputePass({label:`${this.label} update timestamp`,timestampWrites:t});n.setPipeline(this.bracketPipeline),n.dispatchWorkgroups(1),n.end()}updateNow(e,t){this.updates++,this.encoderWritesStorage=!1;for(let e of this.quantizeJobsToRelease.splice(0))e.destroy();for(let e of this.releaseAtUpdate.splice(0))this.nodes.release(e.nodeOffset-this.nodeLeading,e.nodeCount+this.nodeLeading),this.triangles.release(e.triangleOffset-e.triangleLeading,e.triangleCount+e.triangleLeading);for(let e of this.releasePositionsAtUpdate.splice(0))this.positions?.release(e.offset,e.count);this.deforming?.pollStats(),this.nodes.releaseRetired(),this.triangles.releaseRetired(),this.positions?.releaseRetired();for(let e of this.retiredTopLevel.splice(0))e.destroy();for(let e of this.retiredStaging.splice(0))e.destroy();this.identity.releaseRetired();for(let e of this.outputsToRelease)this.releaseOutputs(e);this.outputsToRelease=[];let n=null;if(this.mergeStatic){try{this.instanceSource&&this.followSource(t.staticChanged,this.sourceChanges.setChanged);let e=this.planMerges();this.updates===1&&(this.firstGroups=e,this.placeMergedTreesNow())}catch(e){n=e}n??=this.startRegroups();try{this.combineGroups()}catch(e){n??=e}}if(this.newMeshes.length>0){this.loadStartedAt??=performance.now();try{this.startBuilds(e)}catch(e){n=e}}this.buildFailure&&=(n??=this.buildFailure,null),this.gpuTopLevel&&(n??=this.gpuTopLevel.swapArrivedShape(this.deepestPlacedMesh()));let r=this.takeArrived();if(r.length>0)try{this.placeTrees(e,r),this.cpuTopLevelStale=!0}catch(e){n??=e}for(let e of this.replacedGroups.splice(0))this.removeGroup(e);if(this.dissolveGroups(),this.regroupsToStart()){n??=this.startRegroups();try{this.startBuilds(e)}catch(e){n??=e}}this.notifyWaiters(),(this.trimAsked||this.trimWhenRefined)&&this.quiet()&&this.trimNodes(e),this.triangleTrimAsked&&this.quiet()&&this.reserve.triangles.units===0&&this.packTriangles(e),this.writeCpuPoses(e);let i=this.deforming?.encode(e,{nodes:this.nodes.buffer,triangles:this.triangles.buffer,positions:this.positions?.buffer??null},this.updates,t.meshRefitTimestampWrites)??!1;i&&(this.encoderWritesStorage=!0),this.startDriftRebuild(),this.reportTrianglesWritten(e),this.syncInstances();let a=!1;try{a=this.updateTopLevel(e,t.topLevelTimestampWrites)}catch(e){n??=e}if(this.noteTimeline(),this.samplePeak(),n!==null)throw n;return{topLevelPass:a,meshRefitPass:i}}trim(){this.checkLive(),this.trimAsked=!0}get trimCount(){return this.trims}trimTriangles(){this.checkLive(),this.triangleTrimAsked=!0}get triangleTrimCount(){return this.triangleTrims}quiet(){return this.buildsRunning.size===0&&this.arrived.length===0&&this.newMeshes.length===0&&this.pendingTinybvh===0&&this.reserve.nodes.units===0&&this.outputsWaitingForUpdate.size===0}trimNodes(e){if(this.placed.size===0||this.nodes.byteLength<=Math.max(this.nodeBytes,this.nodes.usedBytes)){this.placed.size>0&&(this.trimAsked=!1);return}let t=[...this.placed.values()].map(e=>({offset:e.nodeOffset-this.nodeLeading,count:e.nodeCount+this.nodeLeading}));if(this.nodes.usedBytes!==t.reduce((e,t)=>e+t.count,0)*this.nodeBytes)return;this.trimAsked=!1;let n=this.nodes.compact(e,t);this.encoderWritesStorage=!0,this.trims++,this.movePlacedTrees(e=>({...e,nodeOffset:n.get(e.nodeOffset-this.nodeLeading)+this.nodeLeading}))}packTriangles(e){if(this.placed.size===0||this.triangles.byteLength<=Math.max(this.triangleBytes,this.triangles.usedBytes)){this.placed.size>0&&(this.triangleTrimAsked=!1);return}let t=[...this.placed.values()].map(e=>({offset:e.triangleOffset-e.triangleLeading,count:e.triangleCount+e.triangleLeading}));if(this.triangles.usedBytes!==t.reduce((e,t)=>e+t.count,0)*this.triangleBytes)return;this.triangleTrimAsked=!1;let n=this.triangles.compact(e,t);this.encoderWritesStorage=!0,this.triangleTrims++,this.movePlacedTrees(e=>({...e,triangleOffset:n.get(e.triangleOffset-e.triangleLeading)+e.triangleLeading}))}movePlacedTrees(e){for(let[t,n]of[...this.placed]){let r=e(n);(r.nodeOffset!==n.nodeOffset||r.triangleOffset!==n.triangleOffset)&&(this.placed.set(t,r),this.gpuTopLevel?.setMeshTree(this.tableSlot(t),r),this.deforming?.treeMoved(t,{...this.refitPlacement(t,r)}))}this.cpuTopLevelStale=!0}dispose(){if(!this.disposed){this.disposed=!0;for(let e of this.meshes.values())e.abort?.abort();this.ownsPool&&this.pool.dispose(),this.gpuTopLevel?.dispose(),this.identity.dispose(),this.deforming?.dispose();for(let e of this.quantizeJobsToRelease.splice(0))e.destroy();this.nodes.destroy(),this.triangles.destroy(),this.positions?.destroy(),this.cpuTopLevel.destroy();for(let e of this.retiredTopLevel.splice(0))e.destroy();for(let e of this.retiredStaging.splice(0))e.destroy();for(let e of this.liveOutputs)e.destroy();this.liveOutputs.clear();for(let e of this.wideRuns.values())e.destroy();this.wideRuns.clear();for(let e of this.builtWaiters.splice(0))e();for(let e of this.refinedWaiters.splice(0))e()}}planMerges(){let e=new Set(this.newMeshes),t=[...this.meshes.values()].filter(t=>t.group<0&&t.geometry!==null&&e.has(t.slot)&&t.gpu===`none`&&t.tinybvh===`none`&&!this.placed.has(t.slot));if(t.length===0||this.instanceSource&&this.updates>1&&!this.sourceChanges.setChanged)return[];let n=new Map(t.map((e,t)=>[e.slot,t])),r=e=>!this.meshes.get(e).deforming,i=[];if(this.instanceSource){let e=this.mergeSnapshot();if(!e?.static)return[];for(let t=0;t<e.slots.length;t++){let a=e.meshSlots[t],o=n.get(a);if(o===void 0)continue;let s=e.slots[t],c=e.flags[t],l=k(c),u=e.objectToWorld.slice(t*16,t*16+16);i.push({key:s,flags:c,objectToWorld:u,instance:{meshIndex:o,instanceIndex:e.instanceIndices[t],objectToWorld:u,visible:(c&w.visible)!==0,contributesToGi:(c&w.contributesToGi)!==0,mask:c>>>8&255,material:l===0xffffffff?void 0:l,static:e.static[t]!==0&&s<=0x7fffffff&&r(a)&&!this.members.has(s)}})}}else for(let e of this.instances.values()){let t=n.get(e.mesh);t!==void 0&&i.push({key:e.slot,flags:0,objectToWorld:null,instance:{meshIndex:t,instanceIndex:e.instanceIndex,objectToWorld:e.objectToWorld,visible:e.visible,contributesToGi:e.contributesToGi,mask:e.mask,material:e.material??void 0,static:e.static&&r(e.mesh)&&!this.members.has(e.slot)}})}if(!i.some(e=>e.instance.static))return[];let a;try{a=is(t.map(e=>e.geometry),i.map(e=>e.instance),{triangleLeaves:this.triangleLeaves})}catch(e){if(!this.instanceSource)throw e;return this.warn(`@pmndrs/bvh: SceneTrees: the instance source's static instances could not be merged: ${Q(e)}`),[]}let o=[];for(let e of a.groups){let n=e.sources.map(e=>i[e.inputIndex].key),{id:r}=this.newGroup({merge:e,keys:n});e.sources.forEach((e,a)=>{let o=i[e.inputIndex],s=t[e.meshIndex].slot;this.members.set(n[a],{key:n[a],mesh:s,leaveMesh:s,instanceIndex:e.instanceIndex,group:r,flags:o.flags,objectToWorld:o.objectToWorld,leaving:null}),this.instanceSource?this.setSourceEmptied(n[a],!0):this.dirtyInstances.add(n[a])}),o.push(r)}return a.meshNeeded.forEach((e,n)=>{if(e)return;let r=t[n],i=a.groups.findIndex(e=>e.sources.some(e=>e.meshIndex===n));i<0||(this.copyMergedGeometry&&(r.geometry=cy(r.geometry,r.weldedArrays)),r.mergedInto=o[i],this.newMeshes=this.newMeshes.filter(e=>e!==r.slot),this.arrived=this.arrived.filter(e=>e.slot!==r.slot))}),o}newGroup(e,t=[]){let n=this.nextGroup++,r=Z(n),i={id:n,tableSlot:this.meshSlots.take(),instanceSlot:this.instanceSlots.take(),mask:e.merge.mask,placed:null,dissolving:!1,replaces:t,replacedBy:null,failedGeneration:0,attempts:0};this.groups.set(n,i),this.groupRecords.set(i.instanceSlot,n),this.combineDirty=!0;let a=this.newMeshSlot(r,n,e.merge.geometry,e.merge.sourceInstances.length);return a.merge=e,this.meshes.set(r,a),this.gpuTopLevel?.setMeshBounds(i.tableSlot,a.bounds),this.newMeshes.push(r),this.dirtyInstances.add(i.instanceSlot),i}combineGroups(){if(!this.combineDirty)return;this.combineDirty=!1;for(let e of this.groups.values())if(e.replaces.length>0)return;let e=new Map;for(let t of this.groups.values()){if(!this.settled(t))continue;let n=t.placed.merge.sourceInstances.length,r=`${t.mask}/${Math.floor(Math.log2(Math.max(1,n))/2)}`;e.set(r,[...e.get(r)??[],t])}for(let t of e.values()){if(t.length<iy)continue;let e=t.slice(0,iy),n=e.reduce((e,t)=>e+t.placed.merge.sourceInstances.length,0),r=e.reduce((e,t)=>e+t.placed.merge.sources.length,0);if(n>0xfffffff||this.indexed&&r>65536)continue;let i=as(e.map(e=>({group:e.placed.merge}))),a=this.newGroup({merge:i,keys:e.flatMap(e=>e.placed.keys)},e.map(e=>e.id));for(let t of e)t.replacedBy=a.id;return}}settled(e){if(e.dissolving||e.replacedBy!==null||e.replaces.length>0||this.regroupAsked.has(e.id))return!1;let t=this.meshes.get(Z(e.id));return!this.hasCurrentTree(t)||e.placed!==t.merge||t.gpu===`building`||t.tinybvh===`building`||this.arrived.some(e=>e.slot===t.slot)?!1:e.placed.keys.every(e=>!this.members.get(e)?.leaving)}cancelCombination(e){for(let t of e.replaces){let e=this.groups.get(t);e&&(e.replacedBy=null)}e.replaces=[],this.removeGroup(e)}leave(e,t,n=e.leaveMesh){if(e.leaving===`removed`)return;t===`changed`&&(e.leaveMesh=n,this.unmergeAway(n));let r=this.groups.get(e.group);if(this.combineDirty=!0,r&&(r.attempts=Math.min(r.attempts,1)),this.regroupAsked.add(e.group),e.leaving===t)return;e.leaving=t;let i=this.groups.get(e.group)?.replacedBy;i!=null&&this.cancelCombination(this.groups.get(i)),this.instanceSource||this.dirtyInstances.add(e.key),this.regroupAsked.add(e.group),this.cpuTopLevelStale=!0}unmergeAway(e){let t=this.meshes.get(e);!t||t.group>=0||(t.mergedInto=null,t.geometry===null||this.hasCurrentTree(t)||this.treeComing(t)||this.newMeshes.push(e))}membersOf(e){let t=[];for(let n of this.members.values())n.group===e&&t.push(n);return t}versionFailed(e,t){return e.placed===null||this.hasCurrentTree(t)||e.placed===t.merge?!1:t.gpu!==`building`&&t.tinybvh!==`building`&&!this.treeComing(t)}noteFailedVersions(){for(let e of this.versionsBuilding){let t=this.groups.get(e),n=this.meshes.get(Z(t.id));n&&n.generation!==t.failedGeneration&&this.versionFailed(t,n)&&(t.failedGeneration=n.generation,t.attempts++,this.regroupsFailed++,t.attempts===1&&this.warn(`@pmndrs/bvh: SceneTrees: merged group ${t.id}'s next version got no tree (${n.fallbackReason??`its builds failed`}); it is tried once more, and rays see the group as it was meanwhile`),this.regroupAsked.add(t.id))}}startRegroups(){let e=null;this.noteFailedVersions();for(let t of[...this.regroupAsked]){let n=this.groups.get(t),r=n&&this.meshes.get(Z(t));if(!n||!r){this.regroupAsked.delete(t);continue}let i=this.versionFailed(n,r);if(this.hasCurrentTree(r)||i){if(i&&n.attempts>=ry)this.regroupAsked.delete(t);else try{let e=r.merge,a=e.keys.map(e=>!this.members.get(e)?.leaving);if(!a.some(Boolean))n.dissolving=!0;else if(i||!a.every(Boolean)){let t=new Set(e.merge.sources.filter((e,t)=>a[t])),i=as([{group:e.merge,keep:e=>t.has(e)}]);this.newGroupVersion(n,r,{merge:i,keys:e.keys.filter((e,t)=>a[t])})}this.regroupAsked.delete(t)}catch(n){e??=Error(`@pmndrs/bvh: SceneTrees: merged group ${t}'s next version could not start (tried again at the next update): ${Q(n)}`)}}}return e}newGroupVersion(e,t,n){let r=this.newMeshSlot(t.slot,e.id,n.merge.geometry,n.merge.sourceInstances.length);t.abort?.abort(),this.retirePositions(t),r.generation=t.generation+1,r.merge=n,this.versionsBuilding.add(e.id),this.meshes.set(t.slot,r);let i=this.placed.get(t.slot)?.bounds;this.gpuTopLevel?.setMeshBounds(e.tableSlot,i?Array.from({length:6},(e,t)=>t<3?Math.min(i[t],r.bounds[t]):Math.max(i[t],r.bounds[t])):r.bounds),this.newMeshes.includes(t.slot)||this.newMeshes.push(t.slot),this.reconcileReserve()}groupTreeWaits(e,t){if(this.placed.get(e.slot)?.generation===e.generation)return!1;let n=this.groups.get(e.group);if(n.replaces.length>0&&this.gpuTopLevel&&!this.gpuTopLevel.inShape(n.instanceSlot,`own`))return!0;let r=new Set(e.merge.keys);for(let n of this.membersOf(e.group))if(!r.has(n.key)&&!this.leaverReady(n,t))return!0;return!1}leaverReady(e,t){if(e.leaving===`removed`)return!0;let n=this.meshes.get(e.leaveMesh);return n&&!this.hasCurrentTree(n)&&!t.has(n.slot)&&this.treeComing(n)?!1:!this.gpuTopLevel||this.gpuTopLevel.inShape(e.key,this.instanceSource?`source`:`own`)}treeComing(e){return this.newMeshes.includes(e.slot)||e.gpu===`building`||e.tinybvh===`building`?!0:this.arrived.some(t=>t.slot===e.slot&&t.generation===e.generation)}finishLeave(e){this.members.delete(e.key),this.unmerged++,this.instanceSource?this.setSourceEmptied(e.key,!1):this.dirtyInstances.add(e.key);let t=this.meshes.get(e.mesh);t&&(e.leaving===`removed`||e.leaveMesh!==e.mesh)&&(t.mergedInto=null),this.cpuTopLevelStale=!0}dissolveGroups(){for(let e of[...this.groups.values()]){if(!e.dissolving)continue;let t=this.membersOf(e.id);if(t.every(e=>this.leaverReady(e,new Set))){for(let e of t)this.finishLeave(e);this.removeGroup(e)}}}removeGroup(e){let t=Z(e.id),n=this.meshes.get(t);n.abort?.abort();let r=this.placed.get(t);r&&(this.releaseAtUpdate.push(r),this.forgetTree(t)),n.vertices&&this.positions&&this.releasePositionsAtUpdate.push(n.vertices);for(let e of this.olderPositions.get(t)??[])this.releasePositionsAtUpdate.push(e);this.olderPositions.delete(t),this.meshes.delete(t),this.newMeshes=this.newMeshes.filter(e=>e!==t),this.retiredGenerations.set(t,n.generation),this.gpuTopLevel?.setMeshBounds(e.tableSlot,ay),this.meshSlots.give(e.tableSlot),this.groups.delete(e.id),this.groupRecords.delete(e.instanceSlot),this.versionsBuilding.delete(e.id),this.combineDirty=!0,this.dirtyInstances.add(e.instanceSlot),this.regroupAsked.delete(e.id),this.cpuTopLevelStale=!0,this.reconcileReserve(),this.notifyWaiters()}followSource(e,t){let n=[];for(let t=0;t<(e?.length??0);t++){let r=this.members.get(e[t]);r&&!r.leaving&&n.push(r)}if(n.length===0&&(!t||this.members.size===0))return;let r=this.mergeSnapshot();if(!r){for(let e of n)this.leave(e,`changed`);return}let i=new Map;r.slots.forEach((e,t)=>i.set(e,t));for(let e of n){let t=i.get(e.key);t===void 0?this.leave(e,`removed`):this.leave(e,`changed`,r.meshSlots[t])}if(t){for(let e of[...this.members.values()]){let t=i.get(e.key);t===void 0?this.leave(e,`removed`):(e.leaving===`changed`&&r.meshSlots[t]!==e.leaveMesh&&this.leave(e,`changed`,r.meshSlots[t]),e.leaving||r.meshSlots[t]===e.mesh&&r.instanceIndices[t]===e.instanceIndex&&r.flags[t]===e.flags&&(r.static?.[t]??0)!==0&&e.objectToWorld.every((e,n)=>r.objectToWorld[t*16+n]===e)||(this.sourceChangeWarned||(this.sourceChangeWarned=!0,this.warn(`@pmndrs/bvh: SceneTrees: source slot ${e.key} was merged and changed without staticChanged naming it; it leaves its group, and rays saw it where it merged until now`)),this.leave(e,`changed`,r.meshSlots[t])))}for(let e=0;e<r.slots.length;e++)this.members.has(r.slots[e])||this.unmergeAway(r.meshSlots[e])}}startBuilds(e){let t=performance.now(),n=this.newMeshes.map(e=>this.meshes.get(e)).filter(e=>e.geometry!==null);this.positions&&this.placePositions(n,e),this.newMeshes=[];for(let e of n)e.ownTree&&(e.geometry=null,e.startedAt=t);let r=n.filter(e=>!e.ownTree),i=this.firstTreesReady?this.firstTrees:null;for(let e of r)e.startedAt=t,e.gpu=i?`building`:`none`,e.tinybvh=this.refine||!i?`building`:`none`,i||(e.fallbackReason=this.noGpuReason??`the GPU builder is not ready`);if(i&&r.length>0){let e=e=>({slot:e.slot,generation:e.generation,geometry:e.geometry,...this.adoptLeading(e.slot,e.triangleCount)}),t=r.filter(e=>!e.deforming).map(e),n=r.filter(e=>e.deforming).map(e);t.length>0&&this.startGpuBuilds(i,t,{readLayouts:!1,rebuild:!1}),n.length>0&&this.startGpuBuilds(i,n,{readLayouts:!0,rebuild:!1})}let a=[...r].sort((e,t)=>t.triangleCount-e.triangleCount);for(let e of a)(this.refine||!i)&&this.startTinybvhBuild(e)}adoptLeading(e,t){return this.gpuTreeOutputs===`adopt`&&this.indexed?{triangleLeading:this.leadingOf(e,t)}:{}}startGpuBuilds(e,t,n){let r=this.quantizeOnEmit&&!n.readLayouts,i=this.buildReporter(`gpu`,n.rebuild,t),a=(e,t,r)=>{i.finished(e,t,`refused`,r),n.rebuild?this.deforming?.rebuildRefused(e):this.gpuRefused(e,t,r)},o;try{o=e.build(t,{readLayouts:n.readLayouts,...this.parentsForRefitOnly?{parents:!1}:{},...r?{quantizeOnEmit:!0}:{},maxBatchBytes:this.maxBatchBytes,cancelled:()=>this.disposed,onMemoryChange:()=>this.samplePeak(),timestamps:this.timestamps,onBatchStart:e=>{for(let{slot:t,generation:n}of e)i.started(t,n)}})}catch(e){this.warn(`@pmndrs/bvh: the GPU mesh tree build failed, so ${n.rebuild?`the mesh keeps its refit tree`:`the meshes wait for tinybvh`}: ${Q(e)}`);for(let{slot:n,generation:r}of t)a(n,r,`the GPU build failed: ${Q(e)}`);return!1}for(let{slot:e,generation:t,reason:n}of o.notBuilt)a(e,t,n);for(let e of o.readsGeometryLater??[])this.gpuReadsGeometryLater.add(e);let s=o.batches.length;s>0&&this.buildsRunning.add(o),this.samplePeak();for(let e of o.batches)e.then(e=>{--s===0&&(this.samplePeak(),this.buildsRunning.delete(o)),this.gpuBatchFinished(e,n.rebuild,this.maxBatchBytes!==void 0,i,r?`quantized`:`f32`)});return o.batches.length>0}buildReporter(e,t,n){let r=this.onBuild;if(!r)return{started:()=>{},finished:()=>{}};let i=performance.now(),a=new Map,o=(n,o,s)=>{let c=a.get(n);c&&c.generation===o&&!this.disposed&&(c.phase=s.phase,r({mesh:c.mesh,group:c.group,builder:e,rebuild:t,triangleCount:c.triangleCount,ms:s.phase===`requested`?0:performance.now()-i,...s}))};for(let{slot:e,generation:t}of n){let n=this.currentState(e,t);n&&(a.set(e,{generation:t,mesh:n.group>=0?null:e,group:n.group>=0?n.group:null,triangleCount:n.triangleCount,phase:`requested`}),o(e,t,{phase:`requested`}))}let s=(e,t)=>{a.get(e)?.phase===`requested`&&o(e,t,{phase:`started`})};return{started:s,finished:(t,n,r,i,c)=>{a.get(t)?.phase!==`finished`&&(r===`built`&&s(t,n),o(t,n,{phase:`finished`,outcome:r,...i===void 0?{}:{reason:i},...e===`gpu`?{gpuMs:c??null}:{}}))}}}startDriftRebuild(){let e=this.deforming,t=this.firstTreesReady?this.firstTrees:null;if(!e||!t)return;let n=e.rebuildDue(this.updates);if(n===null)return;let r=this.meshes.get(n);if(!r||r.gpu===`building`||r.tinybvh===`building`)return;let i=e.rebuildGeometry(n);if(!i)return;let a=this.startGpuBuilds(t,[{slot:n,generation:r.generation,geometry:i,...this.adoptLeading(n,r.triangleCount)}],{readLayouts:!0,rebuild:!0});e.rebuildStarted(n,a)}gpuBatchFinished(e,t,n,r,i){if(!this.wideFormat||this.disposed||e.built.length===0||!this.wideCollapse){this.finishGpuBatch(e,t,n,r,i,null);return}let a=this.wideCollapse,o=new Map;for(let t of e.built)o.set(t.outputs,[...o.get(t.outputs)??[],t]);let s=[...o].map(([e,t])=>{let n=this.device.createCommandEncoder({label:`${this.label} wide collapse`}),r=a.encode(n,e.nodes,e.triangles,t.map(e=>({srcNode:e.tree.nodeOffset,nodeCount:e.tree.nodeCount,srcTriangle:e.tree.triangleOffset,triangleCount:e.tree.triangleCount,maxDepth:e.tree.maxDepth,refitMap:this.deformingSlot(e.slot)})));return this.device.queue.submit([n.finish()]),r.counts().then(n=>({outputs:e,trees:t,run:r,counts:n,error:null}),n=>({outputs:e,trees:t,run:r,counts:null,error:Q(n)}))});Promise.all(s).then(a=>{if(this.disposed){for(let e of a)e.run.destroy();this.finishGpuBatch(e,t,n,r,i,null);return}let o=new Map,s=[];for(let e of a)e.counts?(this.wideRuns.set(e.outputs,e.run),e.trees.forEach((t,n)=>o.set(t,{run:e.run,count:e.counts[n]}))):(e.run.destroy(),s.push(e.error??`the collapse failed`));s.length>0&&this.warn(`@pmndrs/bvh: the GPU wide collapse failed (${s[0]}), so those meshes wait for tinybvh`),this.finishGpuBatch(e,t,n,r,i,o)})}finishGpuBatch(e,t,n,r,i,a){this.lastGpuBuildMs=e.buildMs,e.failure===null&&(this.gpuBatches++,this.gpuBuildMs+=e.buildMs,typeof e.gpuMs==`number`&&(this.gpuBuildTimestampMs=(this.gpuBuildTimestampMs??0)+e.gpuMs));let o=new Set(e.built.map(e=>e.outputs));for(let e of o)e.claim(),this.disposed?e.destroy():this.liveOutputs.add(e);if(this.disposed)return;let s=e.gpuMs??null,c=(e,n,i)=>{r.finished(e,n,`refused`,i,s),t?this.deforming?.rebuildRefused(e):this.gpuRefused(e,n,i)};for(let{slot:t,generation:n,reason:r}of e.refused)c(t,n,r);e.failure&&this.warn(`@pmndrs/bvh: ${e.failure}, so ${t?`the mesh keeps its refit tree`:`the meshes wait for tinybvh`}`);for(let n of e.built){let e=n.outputs.nodeFormat===`f32`&&this.nodeFormat===`quantized`&&this.gpuTreeOutputs===`copy`;if(n.outputs.nodeFormat!==i&&!e){let e=`the first-tree builder returned ${n.outputs.nodeFormat} nodes; SceneTrees asked for ${i} GPU trees`;this.currentState(n.slot,n.generation)&&(this.warn(`@pmndrs/bvh: ${e}`),c(n.slot,n.generation,e)),this.releaseOutputs(n.outputs);continue}let o=this.currentState(n.slot,n.generation);if(!o||n.tree.maxDepth>this.gpuMaxDepth){o?c(n.slot,n.generation,`the GPU tree is ${n.tree.maxDepth} levels deep, more than gpuMaxDepth (${this.gpuMaxDepth})`):r.finished(n.slot,n.generation,`cancelled`,this.goneReason(n.slot),s),this.releaseOutputs(n.outputs);continue}let l=a?.get(n);if(a&&(!l||l.count.stackNeed>ta[this.wideFormat]))c(n.slot,n.generation,l?`the GPU-collapsed tree needs ${l.count.stackNeed} stack entries, more than the mesh walk has`:`the GPU wide collapse failed`),this.releaseOutputs(n.outputs);else if(o.deforming&&!n.layout){let e=`the GPU tree came without its layout (the readback failed, or the first-tree builder ignored readLayouts), which a deforming mesh's refit needs`;this.warn(`@pmndrs/bvh: mesh ${n.slot}: ${e}, so ${t?`the mesh keeps its refit tree`:`the mesh waits for tinybvh`}`),c(n.slot,n.generation,e),this.releaseOutputs(n.outputs)}else if(r.finished(n.slot,n.generation,`built`,void 0,s),this.gpuReadsGeometryLater.delete(n.slot),!this.refine&&!t&&o.tinybvh===`none`&&(o.geometry=null),t||(o.gpu=`built`),this.gpuTreesBuilt++,l){let e={...n,tree:{...n.tree,nodeCount:l.count.nodeCount}};this.arrived.push({source:`gpu`,slot:n.slot,generation:n.generation,built:e,rebuild:t,wide:l})}else this.arrived.push({source:`gpu`,slot:n.slot,generation:n.generation,built:n,rebuild:t})}n&&this.storeBetweenUpdates(o),this.reconcileReserve(),this.samplePeak(),this.notifyWaiters()}gpuRefused(e,t,n){let r=this.currentState(e,t);r&&(r.gpu=`refused`,r.fallbackReason=n,this.gpuTreesRefused++,this.reconcileReserve(),!this.refine&&r.tinybvh===`none`&&r.geometry!==null&&!this.disposed&&(r.tinybvh=`building`,this.startTinybvhBuild(r),this.notifyWaiters()))}startTinybvhBuild(e){let t=e.geometry,n=e.generation;e.geometry=null,e.abort=new AbortController,this.pendingTinybvh++;let r=this.buildReporter(`tinybvh`,!1,[{slot:e.slot,generation:n}]),i=this.gpuReadsGeometryLater.delete(e.slot),a=e.merge?.merge.geometry,o=a!==void 0&&[t.positions,t.indices,t.triangleFlags].some(e=>e&&(e===a.positions||e===a.indices||e===a.triangleFlags)),s=(e.group>=0&&!o||this.transferGeometry)&&!i&&!o,c=t=>{this.pendingTinybvh--;let i=this.disposed?void 0:this.currentState(e.slot,n);if(i){i.abort=null;let a;if(t&&this.hasAppTree(e.slot,n))r.finished(e.slot,n,`cancelled`,`the app placed the mesh's tree`),t=null;else if(t&&this.wideFormat){let{wide:o,...s}=t,c=o?.nodeFormat===this.wideFormat?o:li(s,this.wideFormat);if(c.stackNeed>ta[this.wideFormat]){let a=`the ${this.wideFormat} tree needs ${c.stackNeed} stack entries, more than the mesh walk has (${ta[this.wideFormat]})`;i.fallbackReason=i.fallbackReason?`${i.fallbackReason}; ${a}`:a,this.warn(`@pmndrs/bvh: ${a}, so it is not used`),r.finished(e.slot,n,`refused`,a),t=null}else a={binary:s,tree:c},t={...s,nodes:c.nodes,nodeCount:c.nodeCount,triangles:gi(s.triangles,this.triangleBytes,c.triangleOrder),maxDepth:c.stackNeed},r.finished(e.slot,n,`built`)}else if(t&&t.maxDepth>this.gpuMaxDepth){let a=`tinybvh's tree is ${t.maxDepth} levels deep, more than gpuMaxDepth (${this.gpuMaxDepth})`;i.fallbackReason=i.fallbackReason?`${i.fallbackReason}; ${a}`:a,this.warn(`@pmndrs/bvh: ${a}, so it is not used`),r.finished(e.slot,n,`refused`,a),t=null}else t&&r.finished(e.slot,n,`built`);i.tinybvh=t?`built`:`failed`,t&&this.arrived.push({source:`tinybvh`,slot:e.slot,generation:n,bvh:t,...a?{wide:a}:{}})}else r.finished(e.slot,n,`cancelled`,this.goneReason(e.slot));this.notifyWaiters()};this.pool.build(t,this.tinybvhOptions(e.slot),{signal:e.abort.signal,transferInput:s,onStart:()=>r.started(e.slot,n)}).then(c,t=>{let i=t instanceof Error&&t.name===`AbortError`;!this.disposed&&!i&&(this.buildFailure=Error(`@pmndrs/bvh: building a mesh tree with tinybvh failed: ${Q(t)}`)),r.finished(e.slot,n,i?`cancelled`:`failed`,Q(t)),c(null)})}hasAppTree(e,t){let n=this.placed.get(e);return n?.app===!0&&n.generation===t||this.arrived.some(n=>n.source===`tinybvh`&&n.app===!0&&n.slot===e&&n.generation===t)}goneReason(e){return this.meshes.has(e)?`the mesh was given new geometry (replaceMesh)`:`the mesh was removed`}hasCurrentTree(e){return this.placed.get(e.slot)?.generation===e.generation}currentState(e,t){let n=this.meshes.get(e);return n&&n.generation===t?n:void 0}holdsRefinement(e){return this.refinementHold!==null&&this.refinementHold(e)}meshesWaitingForFirstTree(){let e=0,t=this.gpuTreeOutputs===`adopt`&&this.nothingStored(),n=t&&this.loadBatchBuilding();for(let r of this.meshes.values()){if(r.mergedInto!==null||!this.inUse(r)||this.hasCurrentTree(r))continue;let i=this.tinybvhTreeWaits(r,r.gpu===`building`,t,n),a=n&&this.deformingSlot(r.slot);this.arrived.some(e=>e.slot===r.slot&&e.generation===r.generation&&(e.source===`gpu`?!a:e.app===!0||!i))||(r.gpu===`building`||r.tinybvh===`building`)&&e++}return e}tinybvhTreeWaits(e,t,n,r){return this.outputsWaitingForUpdate.size>0&&e.gpu===`building`&&!this.hasCurrentTree(e)?!1:t&&this.holdsRefinement(e.slot)||n&&(e.gpu===`building`||r)}deformingSlot(e){return this.meshes.get(e)?.deforming??!1}nothingStored(){return this.placed.size===0&&!this.arrived.some(e=>e.source===`gpu`&&e.stored!==void 0)}loadBatchBuilding(){for(let e of this.meshes.values())if(e.gpu===`building`&&!e.deforming)return!0;return!1}regroupsToStart(){for(let e of this.regroupAsked){let t=this.meshes.get(Z(e));if(t&&this.hasCurrentTree(t))return!0}return!1}notifyWaiters(){if(this.builtWaiters.length>0&&this.newMeshes.length===0&&!this.regroupsToStart()&&this.meshesWaitingForFirstTree()===0)for(let e of this.builtWaiters.splice(0))e();if(this.pendingTinybvh===0&&this.newMeshes.length===0)for(let e of this.refinedWaiters.splice(0))e()}takeArrived(){let e=[],t=[],n=new Set,r=new Set,i=new Set(this.arrived.filter(e=>e.source===`gpu`&&!e.rebuild&&this.currentState(e.slot,e.generation)).map(e=>e.slot)),a=this.gpuTreeOutputs===`adopt`&&this.nothingStored(),o=a&&this.loadBatchBuilding();for(let s of this.arrived){let c=this.currentState(s.slot,s.generation);if(!c||s.source!==`tinybvh`)continue;let l=this.placed.get(s.slot),u=c.gpu===`building`||l?.source===`gpu`&&l.generation===s.generation||i.has(s.slot);!s.app&&this.tinybvhTreeWaits(c,u,a,o)?t.push(s):(e.push(s),n.add(s.slot),s.app&&r.add(s.slot))}for(let i of this.arrived){if(i.source!==`gpu`)continue;if(o&&!i.rebuild&&this.deformingSlot(i.slot)&&this.currentState(i.slot,i.generation)){t.push(i);continue}let a=this.placed.get(i.slot),s=n.has(i.slot)||a?.source===`tinybvh`&&a.generation===i.generation,c=this.currentState(i.slot,i.generation);c&&(i.rebuild||!s)?e.push(i):(c&&s&&c.fallbackReason===null&&!r.has(i.slot)&&!a?.app&&(c.fallbackReason=`tinybvh's tree arrived before the GPU's`),i.rebuild&&this.deforming?.rebuildRefused(i.slot),i.stored?(this.nodes.release(i.stored.nodeOffset-this.nodeLeading,i.built.tree.nodeCount+this.nodeLeading),this.triangles.release(i.stored.triangleOffset-i.stored.triangleLeading,i.built.tree.triangleCount+i.stored.triangleLeading)):this.outputsToRelease.push(i.built.outputs))}let s=new Set(e.map(e=>e.slot)),c=new Set;for(let t of e){let e=this.meshes.get(t.slot);e?.merge&&this.groupTreeWaits(e,s)&&c.add(t.slot)}if(c.size>0){for(let n of e)c.has(n.slot)&&t.push(n);e.splice(0,e.length,...e.filter(e=>!c.has(e.slot)))}for(let t of e){if(t.source!==`tinybvh`||t.app)continue;let e=this.meshes.get(t.slot);!this.hasCurrentTree(e)&&e.gpu===`building`&&e.fallbackReason===null&&(e.fallbackReason=`tinybvh's tree arrived before the GPU's`)}return this.arrived=t,e}releaseTree(e){let t=this.placed.get(e);t&&(this.nodes.release(t.nodeOffset-this.nodeLeading,t.nodeCount+this.nodeLeading),this.triangles.release(t.triangleOffset-t.triangleLeading,t.triangleCount+t.triangleLeading),this.forgetTree(e))}forgetTree(e){this.placed.delete(e),this.deepestMeshStale=!0,this.gpuTopLevel?.setMeshTree(this.tableSlot(e),null),this.deforming?.treeReleased(e)}releaseOutputs(e){e.release(),e.isDestroyed&&(this.liveOutputs.delete(e),this.wideRuns.get(e)?.destroy(),this.wideRuns.delete(e))}placeTrees(e,t){let n=new Map;for(let e of t){let t=this.placed.get(e.slot);t&&n.set(e.slot,{builtBy:my(t),generation:t.generation})}if(this.gpuTreeOutputs===`adopt`){let r=this.adoptableBatch(t);if(r){this.adoptLoadBatch(e,r,n);let i=new Set(r);this.arrived.push(...t.filter(e=>!i.has(e)));return}}this.reconcileReserve(new Set(t.map(e=>e.slot)));let r=t.map(t2),i=t.flatMap((e,t)=>e.source===`gpu`&&e.stored?[]:[t]),a=i.map(e=>r[e].nodeCount+this.nodeLeading),o=i.map(e=>this.leadingOf(t[e].slot,r[e].triangleCount)),s=i.map((e,t)=>r[e].triangleCount+o[t]),c=i.map(e=>t[e].source===`gpu`),l=[...n.keys()],u=l.map(e=>this.placed.get(e)),d,f;for(let e of u)this.nodes.release(e.nodeOffset-this.nodeLeading,e.nodeCount+this.nodeLeading),this.triangles.release(e.triangleOffset-e.triangleLeading,e.triangleCount+e.triangleLeading);try{d=gy(this.nodes,this.reserve.nodes,a,c),f=gy(this.triangles,this.reserve.triangles,s,c);try{d===null&&this.nodes.checkGrowth($(a)),f===null&&this.triangles.checkGrowth($(s))}catch(e){throw d?.undo(),f?.undo(),e}}catch(e){for(let e of u)this.nodes.reserve(e.nodeOffset-this.nodeLeading,e.nodeCount+this.nodeLeading),this.triangles.reserve(e.triangleOffset-e.triangleLeading,e.triangleCount+e.triangleLeading);throw this.arrived.push(...t),e}for(let e of l)this.forgetTree(e);let p=i.filter((e,t)=>c[t]).map(e=>r[e]),m=this.grow(e,d===null?a:null,f===null?s:null,p,t),h=d?.offsets??m.nodeOffsets,g=f?.offsets??m.triangleOffsets;m.grew&&(this.encoderWritesStorage=!0);let _=new Map(i.map((e,t)=>[e,t])),v=this.maxBatchBytes===void 0?null:this.device.createCommandEncoder({label:`${this.label} waiting batch copy`}),y=[],b=this.pendingQuantize(),x=this.pendingQuantize();if(t.forEach((t,i)=>{let a=r[i];if(t.source===`gpu`&&t.stored){this.recordPlacement(t,a,t.stored.nodeOffset,t.stored.triangleOffset,n.get(t.slot)??null,t.stored.triangleLeading);return}let s=_.get(i),c=h[s]+this.nodeLeading,l=g[s]+o[s],u=this.meshes.get(t.slot);t.source===`tinybvh`?(this.writeTinybvhNodes(t.bvh,c),this.indexed?this.writeIndexedTree(u,t.bvh,l,o[s]):(u.merge&&ss(t.bvh.triangles,u.merge.merge,0,t.bvh.triangleCount),this.triangles.write(l,t.bvh.triangles,a.triangleCount*48))):v?(this.copyGpuTree(v,t,a,c,l,x),y.push(t.built.outputs)):(this.copyGpuTree(e,t,a,c,l,b),this.outputsToRelease.push(t.built.outputs),this.encoderWritesStorage=!0),this.recordPlacement(t,a,c,l,n.get(t.slot)??null,o[s])}),b&&this.quantizeJobsToRelease.push(...b.flush(this.device,e,this.nodes.buffer,`${this.label} quantize`)),v&&y.length>0){x&&this.quantizeJobsToRelease.push(...x.flush(this.device,v,this.nodes.buffer,`${this.label} quantize`)),this.device.queue.submit([v.finish()]);for(let e of y)this.releaseOutputs(e)}this.reconcileReserve()}pendingQuantize(){return this.batchQuantize&&this.nodeFormat===`quantized`?new uy:null}copyGpuTree(e,t,n,r,i,a=null){let{outputs:o,tree:s}=t.built;if(t.wide){let{run:a,count:c}=t.wide;e.copyBufferToBuffer(a.output,c.dstNode*this.nodeBytes,this.nodes.buffer,r*this.nodeBytes,n.nodeCount*this.nodeBytes);let l=this.triangleBytes;c.dstTriangle>=0?e.copyBufferToBuffer(a.output,a.nodeRegionBytes+c.dstTriangle*l,this.triangles.buffer,i*l,n.triangleCount*l):e.copyBufferToBuffer(o.triangles,s.triangleOffset*l,this.triangles.buffer,i*l,n.triangleCount*l),this.writeGpuTreeIdentity(e,t.slot,i,n.triangleCount);return}if(o.nodeFormat===`quantized`)e.copyBufferToBuffer(o.nodes,(s.nodeOffset-1)*32,this.nodes.buffer,(r-1)*32,(n.nodeCount+1)*32);else if(this.nodeFormat===`quantized`&&a)a.add(o.nodes,{sourceNodeOffset:s.nodeOffset,targetRootSlot:r,nodeCount:n.nodeCount});else if(this.nodeFormat===`quantized`){let t=ht(this.device).prepare(o.nodes,this.nodes.buffer,[{sourceNodeOffset:s.nodeOffset,targetRootSlot:r,nodeCount:n.nodeCount}],`${this.label} quantize`);t.encode(e),this.quantizeJobsToRelease.push(t)}else e.copyBufferToBuffer(o.nodes,s.nodeOffset*64,this.nodes.buffer,r*64,n.nodeCount*64);let c=this.triangleBytes;e.copyBufferToBuffer(o.triangles,s.triangleOffset*c,this.triangles.buffer,i*c,n.triangleCount*c),this.writeGpuTreeIdentity(e,t.slot,i,n.triangleCount)}writeGpuTreeIdentity(e,t,n,r){let i=this.meshes.get(t),a=i.vertices?.offset??0;if(i.merge)this.identity.encode(e,this.triangles.buffer,i.merge.merge,n,r,this.indexed?{vertexBase:a}:void 0);else if(this.indexed){let e=this.leadingOf(t,r),o=new Uint32Array(e*4);S(o,e,a,i.materialCodes),this.triangles.write(n-e,o)}}grow(e,t,n,r,i){if(!t&&!n)return{nodeOffsets:null,triangleOffsets:null,grew:!1};let a=$(r.map(e=>e.nodeCount+this.nodeLeading)),o=$(r.map(e=>e.triangleCount));o>0&&(this.reserveNodesPerTriangle=a/o);let s=this.reserveTarget(new Set(i.map(e=>e.slot))),c=[...this.placed.values()].map(e=>({offset:e.nodeOffset-this.nodeLeading,count:e.nodeCount+this.nodeLeading})),l=[...this.placed.values()].map(e=>({offset:e.triangleOffset-e.triangleLeading,count:e.triangleCount+e.triangleLeading}));for(let e of[...i,...this.arrived])e.source===`gpu`&&e.stored&&(c.push({offset:e.stored.nodeOffset-this.nodeLeading,count:e.built.tree.nodeCount+this.nodeLeading}),l.push({offset:e.stored.triangleOffset-e.stored.triangleLeading,count:e.built.tree.triangleCount+e.stored.triangleLeading}));let u=null,d=null;if(t){let n=r.length>0&&this.refine?ey:0,i=$(t),a=e2(this.nodes,i,Math.max(0,s.nodes-this.reserve.nodes.units));this.nodes.grow(e,i+a,c,n),u=_y(this.nodes,t),this.reserve.nodes.add(this.nodes,a)}if(n){let t=$(n),r=e2(this.triangles,t,Math.max(0,s.triangles-this.reserve.triangles.units));this.triangles.grow(e,t+r,l),d=_y(this.triangles,n),this.reserve.triangles.add(this.triangles,r)}return{nodeOffsets:u,triangleOffsets:d,grew:!0}}reserveTarget(e=new Set){if(this.maxBatchBytes===void 0)return{nodes:0,triangles:0};let t=0,n=0;for(let r of this.meshes.values())r.gpu===`building`&&!this.hasCurrentTree(r)&&!e.has(r.slot)&&(t+=r.triangleCount+this.leadingOf(r.slot,r.triangleCount),n++);return{nodes:Math.ceil(t*this.reserveNodesPerTriangle)+this.nodeLeading*n,triangles:t}}reconcileReserve(e){if(this.maxBatchBytes===void 0)return;let t=this.reserveTarget(e);this.reserve.nodes.shrink(this.nodes,t.nodes),this.reserve.triangles.shrink(this.triangles,t.triangles)}storeBetweenUpdates(e){if(this.disposed)return;let t=this.gpuTreeOutputs===`adopt`&&this.nothingStored()&&this.loadBatchBuilding(),n=[],r=new Set;for(let i of this.arrived){if(i.source!==`gpu`||i.stored||!e.has(i.built.outputs))continue;let a=this.currentState(i.slot,i.generation),o=this.placed.get(i.slot);!a||!i.rebuild&&o?.generation===i.generation?(a&&a.fallbackReason===null&&!o?.app&&(a.fallbackReason=`tinybvh's tree arrived before the GPU's`),i.rebuild&&this.deforming?.rebuildRefused(i.slot),r.add(i),this.releaseOutputs(i.built.outputs)):t&&!i.rebuild&&this.deformingSlot(i.slot)||n.push(i)}let i=new Map;n.length>0&&(i=this.adoptBetweenUpdates(n)??this.copyBetweenUpdates(n)??i),(r.size>0||i.size>0)&&(this.arrived=this.arrived.flatMap(e=>{if(r.has(e))return[];let t=e.source===`gpu`?i.get(e):void 0;return t?[{...e,stored:t}]:[e]}));for(let t of e)t.isDestroyed||t.isAdopted||this.arrived.some(e=>e.source===`gpu`&&!e.stored&&e.built.outputs===t)&&(this.outputsWaitingForUpdate.add(t),t.letGo.then(()=>{this.outputsWaitingForUpdate.delete(t),this.notifyWaiters()}))}adoptBetweenUpdates(e){if(this.gpuTreeOutputs!==`adopt`||!this.storagesEmpty()||e.some(e=>e.rebuild))return null;let t=e[0].built.outputs,n=t.meshes.filter(e=>e.problem===null).length;if(t.isDestroyed||e.length!==n||e.some(e=>e.built.outputs!==t)||!this.canAdopt(t,e))return null;this.adoptOutputs(t,e);let r=e.some(e=>this.meshes.get(e.slot).group>=0)?this.device.createCommandEncoder({label:`${this.label} adopted batch identity`}):null;for(let t of e)this.writeGpuTreeIdentity(r,t.slot,t.built.tree.triangleOffset,t.built.tree.triangleCount);return r&&this.device.queue.submit([r.finish()]),new Map(e.map(e=>[e,{nodeOffset:e.built.tree.nodeOffset,triangleOffset:e.built.tree.triangleOffset,triangleLeading:this.leadingOf(e.slot,e.built.tree.triangleCount)}]))}canAdopt(e,t){if(e.nodeFormat!==this.nodeFormat)return!1;if(!this.indexed)return!0;let n=e.meshes.filter(e=>e.problem===null).map(e=>({start:e.triangleOffset,end:e.triangleOffset+e.triangleCount}));return t.every(e=>{let{triangleOffset:t,triangleCount:r}=e.built.tree,i=t-this.leadingOf(e.slot,r);return i>=0&&n.every(e=>e.end<=i||e.start>=t)})}adoptOutputs(e,t){this.nodes.adopt(e.nodes,t.map(e=>({offset:e.built.tree.nodeOffset-this.nodeLeading,count:e.built.tree.nodeCount+this.nodeLeading}))),this.triangles.adopt(e.triangles,t.map(e=>{let t=this.leadingOf(e.slot,e.built.tree.triangleCount);return{offset:e.built.tree.triangleOffset-t,count:e.built.tree.triangleCount+t}})),e.markAdopted(),this.liveOutputs.delete(e),this.versionBase++}copyBetweenUpdates(e){let t=e.map(t2),n=t.map(e=>e.nodeCount+this.nodeLeading),r=e.map((e,n)=>this.leadingOf(e.slot,t[n].triangleCount)),i=t.map((e,t)=>e.triangleCount+r[t]),a=e.map(()=>!0),o=gy(this.nodes,this.reserve.nodes,n,a),s=gy(this.triangles,this.reserve.triangles,i,a);if(o===null||s===null){let e=!this.encoderWritesStorage||this.storagesEmpty();try{e&&o===null&&this.nodes.checkGrowth($(n)),e&&s===null&&this.triangles.checkGrowth($(i))}catch{e=!1}if(!e)return o?.undo(),s?.undo(),null}let c=this.device.createCommandEncoder({label:`${this.label} capped batch copy`}),l=this.grow(c,o===null?n:null,s===null?i:null,t,e),u=o?.offsets??l.nodeOffsets,d=s?.offsets??l.triangleOffsets,f=this.pendingQuantize();e.forEach((e,n)=>this.copyGpuTree(c,e,t[n],u[n]+this.nodeLeading,d[n]+r[n],f)),f&&this.quantizeJobsToRelease.push(...f.flush(this.device,c,this.nodes.buffer,`${this.label} quantize`)),this.device.queue.submit([c.finish()]);for(let t of e)this.releaseOutputs(t.built.outputs);return new Map(e.map((e,t)=>[e,{nodeOffset:u[t]+this.nodeLeading,triangleOffset:d[t]+r[t],triangleLeading:r[t]}]))}storagesEmpty(){return this.nothingStored()&&this.nodes.usedBytes===0&&this.triangles.usedBytes===0}adoptableBatch(e){if(this.outputsWaitingForUpdate.size>0&&e.some(e=>e.source===`tinybvh`)||e.some(e=>e.source===`gpu`&&e.stored)||this.arrived.some(e=>e.source===`gpu`&&e.stored)||this.reserve.nodes.units>0||this.reserve.triangles.units>0)return null;let t={nodes:0,triangles:0};for(let e of this.placed.values())t.nodes+=e.nodeCount+this.nodeLeading,t.triangles+=e.triangleCount+e.triangleLeading;if(this.nodes.usedBytes!==t.nodes*this.nodeBytes||this.triangles.usedBytes!==t.triangles*this.triangleBytes)return null;let n=new Map;for(let t of e){if(t.source!==`gpu`)continue;let e=n.get(t.built.outputs)??[];e.push(t),n.set(t.built.outputs,e)}let r=null;for(let[e,t]of n){let n=e.meshes.filter(e=>e.problem===null).length;if(t.length!==n||e.isDestroyed||!this.canAdopt(e,t))continue;let i=new Set(t.map(e=>e.slot));if([...this.placed.keys()].some(e=>!i.has(e)))continue;let a=t.some(e=>this.deformingSlot(e.slot)),o=t.reduce((e,t)=>e+t.built.tree.triangleCount,0);(!r||r.deforming&&!a||r.deforming===a&&o>r.triangles)&&(r={trees:t,deforming:a,triangles:o})}return r?.trees??null}adoptLoadBatch(e,t,n){for(let e of t)this.releaseTree(e.slot);this.adoptOutputs(t[0].built.outputs,t);for(let r of t){let t=r.built.tree;this.writeGpuTreeIdentity(e,r.slot,t.triangleOffset,t.triangleCount),this.meshes.get(r.slot).group>=0&&(this.encoderWritesStorage=!0),this.recordPlacement(r,t2(r),t.nodeOffset,t.triangleOffset,n.get(r.slot)??null,this.leadingOf(r.slot,t.triangleCount))}this.reconcileReserve()}tinybvhOptions(e){let t=this.meshes.get(e)?.deforming??!1,n=this.triangleLeaves===`indexed`?{triangleLeaves:`indexed`}:{},r=this.parentsForRefitOnly&&!t?{parents:!1}:{};return this.wideFormat?{...n,...r,wideNodes:this.wideFormat}:this.nodeFormat===`quantized`&&!t?{...n,...r,nodeFormat:`quantized`}:{...n,...r}}writeTinybvhNodes(e,t){if(this.nodeFormat!==`quantized`){this.nodes.write(t,e.nodes,e.nodeCount*this.nodeBytes);return}let n=rt(e);this.nodes.write(t-1,n.nodes,(e.nodeCount+1)*32)}leadingOf(e,t){if(!this.indexed)return 0;let n=this.meshes.get(e);return x(t,n?.merge?n.merge.merge.sources.length:0,!!n?.materialCodes)}placePositions(e,t){let n=this.positions,r=y(this.positionLayout),i=e.filter(e=>e.vertices===null),a=i.map(e=>e.geometry.positions.length/3),o=[...this.meshes.values()].flatMap(e=>e.vertices?[e.vertices]:[]).concat(this.releasePositionsAtUpdate,...this.olderPositions.values()),s=a.map(e=>n.allocate(Math.max(1,e)));s.some(e=>e===null)&&(s.forEach((e,t)=>e!==null&&n.release(e,Math.max(1,a[t]))),n.checkGrowth($(a.map(e=>Math.max(1,e)))),n.grow(t,$(a.map(e=>Math.max(1,e))),o),s=_y(n,a.map(e=>Math.max(1,e)))),i.forEach((e,t)=>{let i=e.geometry.positions,o=a[t],c=new Uint32Array(Math.max(1,o)*r),l=new Uint32Array(i.buffer,i.byteOffset,o*3);for(let e=0;e<o;e++)c[e*r]=l[e*3],c[e*r+1]=l[e*3+1],c[e*r+2]=l[e*3+2];n.write(s[t],c),e.vertices={offset:s[t],count:Math.max(1,o)}})}writeIndexedTree(e,t,n,r){if(t.triangleLeaves!==`indexed`)throw Error(`@pmndrs/bvh: an indexed scene got a records tree from tinybvh`);let i=new Uint32Array((r+t.triangleCount)*4);i.set(new Uint32Array(t.triangles,0,t.triangleCount*4),r*4),e.merge?(cs(i,e.merge.merge,r,t.triangleCount),i[(r-1)*4+g.vertexBase]=e.vertices?.offset??0):S(i,r,e.vertices?.offset??0,e.materialCodes),this.triangles.write(n-r,i)}writeCpuPoses(e){for(let t of this.pendingCpuPoses){let n=this.meshes.get(t),r=n.cpuPose;if(!r.positions)continue;let i=this.placed.get(n.slot);if(!i||i.generation!==n.generation)continue;if(!r.layout){this.cpuPoseLayoutWarned||(this.cpuPoseLayoutWarned=!0,this.warn(`@pmndrs/bvh: SceneTrees.setPoseCpu: mesh ${n.slot}'s placed tree (${i.source}) has no layout on the CPU (the readback failed, or the first-tree builder ignored readLayouts), so its CPU pose waits for the next tree that has one`));continue}if(this.wideFormat&&!r.wide&&!r.wideMap)continue;let a=mc(r.layout,r.positions,r.indices);if(r.wide)this.stagedCopy(e,this.nodes,i.nodeOffset,di(r.wide,{...r.layout,nodes:a.nodes}));else if(r.wideMap){if(!this.deforming?.encodePackFrom(e,this.nodes.buffer,n.slot,a.nodes))continue}else if(this.nodeFormat===`quantized`){let t=rt({...r.layout,nodes:a.nodes,nodeFormat:`f32`});this.stagedCopy(e,this.nodes,i.nodeOffset-1,t.nodes)}else this.stagedCopy(e,this.nodes,i.nodeOffset,a.nodes);if(a.triangles)this.stagedCopy(e,this.triangles,i.triangleOffset,gi(a.triangles,48,r.wide?.triangleOrder??r.wideMap?.triangleOrder??null)),this.trianglesWritten.has(n.slot)||this.trianglesWritten.set(n.slot,`pose`);else if(this.positions&&n.vertices){let t=y(this.positionLayout),i=r.vertexCount,a=new Float32Array(Math.max(1,i)*t);for(let e=0;e<i;e++)a[e*t]=r.positions[e*3],a[e*t+1]=r.positions[e*3+1],a[e*t+2]=r.positions[e*3+2];this.stagedCopy(e,this.positions,n.vertices.offset,a.buffer)}this.moveTopLevelBox(n.slot,a.bounds),this.encoderWritesStorage=!0,this.pendingCpuPoses.delete(n.slot),r.moved=!0,this.cpuPoses++}}refitPlacement(e,t){let n=this.meshes.get(e);return ls({meshes:[{nodeOffset:t.nodeOffset,nodeCount:t.nodeCount,triangleOffset:t.triangleOffset,triangleCount:t.triangleCount,...n.mergedInto===null?{}:{mergedInto:n.mergedInto},...n.vertices?{vertexBase:n.vertices.offset,vertexCount:n.vertices.count,welded:!1}:{}}],triangleLeaves:this.triangleLeaves,positionLayout:this.positionLayout,nodeFormat:this.nodeFormat},0)}moveTopLevelBox(e,t){let n=this.placed.get(e);if(!n||n.generation!==this.meshes.get(e)?.generation||n.bounds.every((e,n)=>e===t[n]))return;let r={...n,bounds:Array.from({length:6},(e,n)=>t[n])};this.placed.set(e,r),this.gpuTopLevel?.setMeshTree(e,r),this.cpuTopLevelStale=!0}reportTrianglesWritten(e){if(this.trianglesWritten.size===0)return;let t=[];for(let[e,n]of this.trianglesWritten){let r=this.meshes.get(e),i=this.placed.get(e);r&&i&&t.push({mesh:r.group>=0?null:e,group:r.group>=0?r.group:null,reason:n,triangleOffset:i.triangleOffset,triangleCount:i.triangleCount})}this.trianglesWritten.clear(),t.length!==0&&this.onTrianglesWritten&&this.onTrianglesWritten({encoder:e,triangles:this.triangles.buffer,triangleLeaves:this.triangleLeaves,written:t})}stagedCopy(e,t,n,r){let i=Math.ceil(r.byteLength/4)*4,a=this.device.createBuffer({label:`${this.label} cpu pose`,size:i,usage:4,mappedAtCreation:!0});new Uint8Array(a.getMappedRange()).set(new Uint8Array(r)),a.unmap(),e.copyBufferToBuffer(a,0,t.buffer,n*t.unitBytes,i),this.retiredStaging.push(a)}recordPlacement(e,t,n,r,i,a=0){let o=this.meshes.get(e.slot),s=i?.builtBy??null,c=i!==null&&i.generation!==e.generation,l=this.deforming?.deformBox(e.slot),u={nodeOffset:n,nodeCount:t.nodeCount,triangleOffset:r,triangleCount:t.triangleCount,triangleLeading:a,maxDepth:t.maxDepth,bounds:l?Array.from(l):t.bounds,source:e.source,app:e.source===`tinybvh`&&e.app===!0,generation:e.generation};this.placed.set(e.slot,u),o.merge&&this.groupPlaced(o),this.trianglesWritten.set(e.slot,`placed`);for(let t of this.olderPositions.get(e.slot)??[])this.releasePositionsAtUpdate.push(t);this.olderPositions.delete(e.slot),this.deepestMeshStale=!0,this.gpuTopLevel?.setMeshTree(this.tableSlot(e.slot),u);let d=e.source===`tinybvh`?e.wide?.binary??e.bvh:e.built.layout??null,f=e.source===`gpu`?e.wide?.count.refitMap??null:null;if(this.deforming?.has(e.slot)){let t=d,n=!this.wideFormat||!t?null:e.source===`tinybvh`?e.wide?hi(e.wide.tree,t):null:f;this.deforming.treePlaced(e.slot,this.refitPlacement(e.slot,u),t,n)}o.cpuPose&&(o.cpuPose.layout=d&&this.compactPoseLayouts?pc(d):d,o.cpuPose.wide=e.source===`tinybvh`?e.wide?.tree??null:null,o.cpuPose.wideMap=f,o.cpuPose.moved=!1,o.cpuPose.positions!==null&&this.pendingCpuPoses.add(e.slot)),s===`gpu`&&e.source===`tinybvh`&&!u.app&&!c&&this.swaps++,!this.refine&&o.geometry!==null&&o.tinybvh===`none`&&o.gpu!==`building`&&(o.geometry=null),this.onTree?.({mesh:o.group>=0?null:o.slot,group:o.group>=0?o.group:null,builtBy:my(u),replaced:s,reshaped:c,fallbackReason:e.source===`tinybvh`&&!u.app&&(s===null||c)?o.fallbackReason:null,triangleCount:u.triangleCount,ms:performance.now()-o.startedAt})}groupPlaced(e){let t=this.groups.get(e.group);this.combineDirty=!0,e.generation!==t.failedGeneration&&this.versionsBuilding.delete(t.id);let n=e.merge;if(t.placed===n)return;let r=new Set(n.keys);for(let e of this.membersOf(t.id))r.has(e.key)||this.finishLeave(e);if(t.placed&&this.regroups++,t.attempts=0,t.replaces.length>0){for(let e of n.keys){let n=this.members.get(e);if(!n)continue;n.group=t.id;let r=this.meshes.get(n.mesh);r&&r.mergedInto!==null&&(r.mergedInto=t.id)}for(let e of t.replaces){let t=this.groups.get(e);t&&this.replacedGroups.push(t)}t.replaces=[],this.combined++}t.placed=n,n.keys.some(e=>this.members.get(e)?.leaving)&&this.regroupAsked.add(t.id)}topLevelInstance(e){let t=this.groupRecords.get(e);if(t!==void 0)return this.groupRecord(this.groups.get(t));let n=this.instances.get(e);if(!n)return null;let r=this.members.get(e);return r&&r.leaving!==`changed`?null:{meshSlot:n.mesh,instanceIndex:n.instanceIndex,objectToWorld:n.objectToWorld,visible:!r&&n.visible,contributesToGi:n.contributesToGi,mask:n.mask,material:n.material??void 0}}syncInstances(){let e=e=>!this.instances.has(e)&&!this.groupRecords.has(e)&&(this.instanceSource!==null||!this.members.has(e));if(this.gpuTopLevel){for(let t of this.dirtyInstances){let n=this.topLevelInstance(t);n?this.gpuTopLevel.setInstance(t,n):(this.gpuTopLevel.setInstance(t,null),e(t)&&this.instanceSlots.give(t))}this.dirtyInstances.clear()}else{for(let t of this.dirtyInstances)e(t)&&this.instanceSlots.give(t);this.dirtyInstances.clear()}}deepestPlacedMesh(){if(!this.deepestMeshStale)return this.deepestMesh;let e=0;for(let[t,n]of this.placed){let r=this.meshes.get(t);r&&this.inUse(r)&&(e=Math.max(e,n.maxDepth))}return this.deepestMeshStale=!1,this.deepestMesh=e}updateTopLevel(e,t){if(this.gpuTopLevel){let n=this.sourceChanges;return this.sourceChanges={moved:!1,setChanged:!1},this.gpuTopLevel.update(e,{deepestMesh:this.deepestPlacedMesh(),instancesChanged:n.moved,instanceSetChanged:n.setChanged,...t?{timestampWrites:t}:{}})}if(!this.cpuTopLevelStale)return!1;this.cpuTopLevelStale=!1;let n=[],r=0,i=(e,t)=>{if(!e)return;let i=this.placed.get(t);i&&(r=Math.max(r,i.maxDepth),n.push({instanceIndex:e.instanceIndex,nodeOffset:i.nodeOffset,triangleOffset:i.triangleOffset,meshBounds:i.bounds,objectToWorld:e.objectToWorld,contributesToGi:e.contributesToGi,visible:e.visible,mask:e.mask,merged:e.merged,material:e.material}))};if(this.instanceSource){let e,t;try{e=this.sourceSnapshot(),t=f0(e,`SceneTrees (CPU top level)`)}catch(e){throw this.cpuTopLevelStale=!0,e}for(let i=0;i<t;i++){if(this.sourceEmptied.has(e.slots[i]))continue;let t=this.placed.get(e.meshSlots[i]);if(!t)continue;r=Math.max(r,t.maxDepth);let a=e.flags[i],o=k(a);n.push({instanceIndex:e.instanceIndices[i],nodeOffset:t.nodeOffset,triangleOffset:t.triangleOffset,meshBounds:t.bounds,objectToWorld:e.objectToWorld.subarray(i*16,i*16+16),contributesToGi:(a&w.contributesToGi)!==0,visible:(a&w.visible)!==0,mask:a>>>8&255,material:o===0xffffffff?void 0:o})}}for(let e of this.instances.keys()){let t=this.topLevelInstance(e);i(t,t?.meshSlot??-1)}for(let e of this.groups.values())i(this.groupRecord(e),Z(e.id));let a=ns(n),o=a.maxDepth+1+r;if(a.instanceCount>0&&o>64)throw this.cpuTopLevelStale=!0,RangeError(`@pmndrs/bvh: the trace stack holds 64 entries, but this scene can need ${o} (top level ${a.maxDepth} + 1 + deepest mesh tree ${r}).`);let s=a.buffer.byteLength;if(s>this.cpuTopLevel.size){let e=this.device.limits,t=Math.min(e.maxStorageBufferBindingSize,e.maxBufferSize);if(s>t)throw this.cpuTopLevelStale=!0,RangeError(`@pmndrs/bvh: the top level needs ${s} bytes in one binding, the device allows ${t}`);this.retiredTopLevel.push(this.cpuTopLevel);let n=Math.floor(t/16)*16;this.cpuTopLevel=this.createTopLevelBuffer(Math.min(n,Math.max(s,this.cpuTopLevel.size*2))),this.versionBase++}return this.device.queue.writeBuffer(this.cpuTopLevel,0,a.buffer),this.cpuTopLevelInstanceCount=a.instanceCount,this.sourceChanges={moved:!1,setChanged:!1},!1}get topLevelCounters(){let e=this.gpuTopLevel;return e?{...e.counters,latestRelativeCost:e.latestRelativeCost}:null}get topLevelInstanceCount(){return this.gpuTopLevel?this.gpuTopLevel.instanceCount:this.cpuTopLevelInstanceCount}createTopLevelBuffer(e){return this.device.createBuffer({label:`${this.label} trace top level`,size:Math.ceil(e/16)*16,usage:sy.STORAGE|sy.COPY_DST|sy.COPY_SRC})}noteTimeline(){if(this.loadStartedAt===null)return;let e=performance.now();this.firstTreesAt===null&&this.meshesWaitingForFirstTree()===0&&this.placed.size>0&&(this.firstTreesAt=e),this.tinybvhTreesAt===null&&this.pendingTinybvh===0&&!this.arrived.some(e=>e.source===`tinybvh`)&&[...this.meshes.values()].every(e=>e.mergedInto!==null||e.tinybvh!==`built`||this.placed.get(e.slot)?.source===`tinybvh`)&&this.placed.size>0&&(this.tinybvhTreesAt=e)}checkLive(){if(this.disposed)throw Error(`@pmndrs/bvh: the SceneTrees was disposed`)}checkOwnInstances(e){if(this.instanceSource)throw Error(`@pmndrs/bvh: SceneTrees.${e}: this scene's instances come from its instanceSource (your own table); change them there, and pass instancesChanged (moves, hides) or instanceSetChanged (adds, removals) to update`)}inUse(e){return e.group>=0||e.users>0||this.instanceSource!==null}tableSlot(e){return e>=0?e:this.groups.get(-1-e).tableSlot}sharedSnapshotSource(e){return{wgsl:e.wgsl,bindGroupLayouts:e.bindGroupLayouts,bindGroups:()=>e.bindGroups(),snapshot:()=>this.sourceSnapshot()}}sourceSnapshot(){if(this.updateSnapshot)return this.updateSnapshot;let e=this.instanceSource.snapshot();return this.inUpdate&&(this.updateSnapshot=e),e}mergeSnapshot(){try{let e=this.sourceSnapshot(),t=f0(e,`SceneTrees (merging static instances)`);if(e.static&&e.static.length!==t)throw RangeError(`the snapshot has ${t} slots and ${e.static.length} static marks`);return this.snapshotFailureWarned=!1,e}catch(e){return this.snapshotFailureWarned||(this.snapshotFailureWarned=!0,this.warn(`@pmndrs/bvh: SceneTrees: the instance source's snapshot failed, so nothing was merged this update: ${Q(e)}`)),null}}setSourceEmptied(e,t){t!==this.sourceEmptied.has(e)&&(t?this.sourceEmptied.add(e):this.sourceEmptied.delete(e),this.gpuTopLevel?.setSourceSlotMerged(e,t),this.cpuTopLevelStale=!0)}groupRecord(e){return{meshSlot:e.tableSlot,instanceIndex:rs,objectToWorld:po,mask:e.mask,merged:!0}}};function my(e){return e.app?`app`:e.source}function hy(e){O(e,-1)}function $(e){return e.reduce((e,t)=>e+t,0)}function gy(e,t,n,r){let i=[],a=[],o=()=>i.forEach((r,i)=>{a[i]?t.giveBack(r,n[i]):e.release(r,n[i])});for(let[s,c]of n.entries()){let n=r[s]?t.take(c):null,l=n??e.allocate(c);if(l===null)return o(),null;i.push(l),a.push(n!==null)}return{offsets:i,undo:o}}function _y(e,t){return t.map(t=>{let n=e.allocate(t);if(n===null)throw Error(`@pmndrs/bvh: trace buffer allocation failed after growing`);return n})}function e2(e,t,n){if(n<=0)return 0;try{return e.checkGrowth(t+n),n}catch{return 0}}function t2(e){let t=e.source===`tinybvh`?e.bvh:e.built.tree;return{nodeCount:t.nodeCount,triangleCount:t.triangleCount,maxDepth:t.maxDepth,bounds:Array.from(t.bounds)}}var n2={nodeFormat:`cwbvh8`,triangleLeaves:`records`},r2=15,i2=function(e={}){{let t=e;if(typeof t==`object`&&t&&(`group`in t||`firstBinding`in t))throw TypeError(`traceModuleWgsl: got 'group' or 'firstBinding' in the options. The slot is no longer positional; pass { traceSlot: { group, firstBinding } }.`)}let t=e.traceSlot??u_,n=e.rayMasks??!0,r=e.triangleFilter===void 0?gg:e.triangleFilter,i=t.group,a=t.firstBinding,o=t.firstBinding+1,s=t.firstBinding+2,c=(e.triangleLeaves??`records`)===`indexed`;if(!c&&e.triangleLeaves!==void 0&&e.triangleLeaves!==`records`)throw RangeError(`traceModuleWgsl: triangleLeaves must be 'records' or 'indexed', got ${String(e.triangleLeaves)}`);let l=e.positionLayout===`packed`,u=e.nodeFormat??`quantized`,d=pn(u);if(u!==`f32`&&u!==`quantized`&&!d)throw RangeError(`traceModuleWgsl: nodeFormat must be 'f32', 'quantized', 'bvh4' or 'cwbvh8', got ${String(u)}`);let f=u===`quantized`,p=e.anyHitOrder??function(e,t){return pn(e)||t===`folded`?`far`:`larger`}(u,e.quantizedDecode);if(p!==`far`&&p!==`near`&&p!==`larger`)throw RangeError(`traceModuleWgsl: anyHitOrder must be 'far', 'near' or 'larger', got ${String(p)}`);let m=d_(e.quantizedDecode,u,p,`traceModuleWgsl`)===`folded`;if(d&&p===`larger`)throw RangeError(`traceModuleWgsl: anyHitOrder 'larger' has no ${u} walk`);if(d&&(e.queries||e.shapecast!==void 0))throw RangeError(`traceModuleWgsl: the GPU queries (queries, shapecast) have no ${u} walk; use 'f32' or 'quantized' nodes`);if(d&&e.counters)throw RangeError(`traceModuleWgsl: the counted walk (counters) has no ${u} walk`);let g=e.wideStack??`private`;if(g!==`private`&&g!==`workgroup`)throw RangeError(`traceModuleWgsl: wideStack must be 'private' or 'workgroup', got ${String(g)}`);if(g===`workgroup`&&u!==`cwbvh8`)throw RangeError(`traceModuleWgsl: wideStack 'workgroup' is for nodeFormat 'cwbvh8'`);let v=e.wideWalk??`nested`;if(v!==`nested`&&v!==`single`)throw RangeError(`traceModuleWgsl: wideWalk must be 'nested' or 'single', got ${String(v)}`);if(v===`single`&&u!==`bvh4`)throw RangeError(`traceModuleWgsl: wideWalk 'single' is for nodeFormat 'bvh4'`);let y=e.stackStorage??`function`;if(y!==`function`&&y!==`private`)throw RangeError(`traceModuleWgsl: stackStorage must be 'function' or 'private', got ${String(y)}`);let b=e.wideDecode??`exact`;if(b!==`exact`&&b!==`folded`)throw RangeError(`traceModuleWgsl: wideDecode must be 'exact' or 'folded', got ${String(b)}`);if(b===`folded`&&!d)throw RangeError(`traceModuleWgsl: wideDecode 'folded' is for nodeFormat 'bvh4' or 'cwbvh8' (quantized nodes: quantizedDecode)`);return`${t_}
${n_}
// Nodes and triangles are read as plain vec4s, so every load is one 16-byte
// read whatever the backend makes of a struct with vec3 members. Quantized
// nodes are read as vec4u, so no packed plane passes through a float register.
@group(${i}) @binding(${a}) var<storage, read> bvhTraceNodes: array<${f||d?`vec4u`:`vec4f`}>;
@group(${i}) @binding(${o}) var<storage, read> bvhTraceTriangles: array<${c?`vec4u`:`vec4f`}>;
@group(${i}) @binding(${s}) var<storage, read> bvhTraceTopLevel: array<vec4u>;${c?`
@group(${i}) @binding(${t.firstBinding+3}) var<storage, read> bvhTracePositions: array<${l?`f32`:`vec4f`}>;`:``}

fn bvhMakeReference(index: u32, count: u32) -> u32 {
    return index | (count << BVH_REF_COUNT_SHIFT);
}

// ---- Loading mesh nodes and triangles -----------------------------------------

// Triangle flags bit 0: consult the triangle filter (bvhTrianglePasses;
// trace/triangle-filter.ts).
const BVH_TRIANGLE_FLAG_FILTER: u32 = 1u;
// Triangle flags bit 1: the hit's frontFace is flipped (a merged mesh's triangle
// from a mirrored source instance).
const BVH_TRIANGLE_FLAG_FLIP_FRONT_FACE: u32 = 2u;
// Instance flags bit 3: a merged mesh; the hit's instance is the triangle's padding word.
const BVH_INSTANCE_FLAG_MERGED: u32 = ${w.merged}u;

${d?`// Wide mesh nodes are read by the mesh walks below.`:f?c_:s_}${m?a_:``}

${c?function(e){let t=e?`let at = vertex * 3u;
    return vec3f(bvhTracePositions[at], bvhTracePositions[at + 1u], bvhTracePositions[at + 2u]);`:`return bvhTracePositions[vertex].xyz;`;return`
const BVH_INDEXED_ID_MASK: u32 = ${e_(h)};
const BVH_INDEXED_FLAG_SHIFT: u32 = 28u;
const BVH_MERGED_SIDE_SOURCE_BITS: u32 = ${e_(_)};
const BVH_MERGED_SIDE_MATERIAL_SHIFT: u32 = 16u;

fn bvhLoadPosition(vertex: u32) -> vec3f {
    ${t}
}

fn bvhLoadTriangle(triangleIndex: u32, vertexBase: u32) -> BvhTriangle {
    let ids = bvhTraceTriangles[triangleIndex];
    return BvhTriangle(
        bvhLoadPosition(vertexBase + ids.x), ids.w & BVH_INDEXED_ID_MASK,
        bvhLoadPosition(vertexBase + ids.y), ids.w >> BVH_INDEXED_FLAG_SHIFT,
        bvhLoadPosition(vertexBase + ids.z), 0u,
    );
}

// The header before a mesh's triangles: x its vertex base, y and z (merged) how far
// back its side table and source table start.
fn bvhMeshVertexBase(triangleOffset: u32) -> u32 {
    return bvhTraceTriangles[triangleOffset - 1u].x;
}

// A merged triangle's (source instance, material code), from its group's side table
// (source slot | material << 16, by tree slot) and source table (instance index by slot).
fn bvhMergedSource(triangleOffset: u32, slot: u32) -> vec2u {
    let header = bvhTraceTriangles[triangleOffset - 1u];
    let local = slot - triangleOffset;
    let side = bvhTraceTriangles[triangleOffset - header.y + (local >> 2u)][local & 3u];
    let source = side & BVH_MERGED_SIDE_SOURCE_BITS;
    let instance = bvhTraceTriangles[triangleOffset - header.z + (source >> 2u)][source & 3u];
    return vec2u(instance, side >> BVH_MERGED_SIDE_MATERIAL_SHIFT);
}

fn bvhHitInstance(instance: BvhInstance, triangle: BvhTriangle, slot: u32) -> u32 {
    if ((instance.flags & BVH_INSTANCE_FLAG_MERGED) == 0u) {
        return instance.instanceIndex;
    }
    return bvhMergedSource(instance.triangleOffset, slot).x;
}

// The triangle's material code (material + 1, 0: none): a merged triangle's from its
// group's side table; another mesh's from its material table (header w: how far back
// it starts, 0 for none), 16 bits per original triangle.
fn bvhTriangleMaterialCode(instance: BvhInstance, triangle: BvhTriangle, slot: u32) -> u32 {
    if ((instance.flags & BVH_INSTANCE_FLAG_MERGED) != 0u) {
        return bvhMergedSource(instance.triangleOffset, slot).y;
    }
    let distance = bvhTraceTriangles[instance.triangleOffset - 1u].w;
    if (distance == 0u) {
        return 0u;
    }
    let original = triangle.originalIndex;
    let word = bvhTraceTriangles[instance.triangleOffset - distance + (original >> 3u)][(original >> 1u) & 3u];
    return (word >> ((original & 1u) * 16u)) & 0xffffu;
}
`}(l):l_}

// ---- Loading from the top-level buffer ---------------------------------------

fn bvhLoadInstance(recordIndex: u32) -> BvhInstance {
    let base = BVH_TOP_HEADER_VEC4S + recordIndex * BVH_TOP_VEC4_PER_RECORD;
    let row0 = bvhTraceTopLevel[base];
    let row1 = bvhTraceTopLevel[base + 1u];
    let row2 = bvhTraceTopLevel[base + 2u];
    let ids = bvhTraceTopLevel[base + 3u];
    return BvhInstance(
        bitcast<vec4f>(row0), bitcast<vec4f>(row1), bitcast<vec4f>(row2),
        ids.x, ids.y, ids.z, ids.w,
    );
}

// 'firstNode' is the vec4 index where the top-level nodes begin.
fn bvhLoadTopLevelNode(firstNode: u32, nodeIndex: u32) -> BvhNode {
    let base = firstNode + nodeIndex * BVH_VEC4_PER_NODE;
    let a = bvhTraceTopLevel[base];
    let b = bvhTraceTopLevel[base + 1u];
    let c = bvhTraceTopLevel[base + 2u];
    let d = bvhTraceTopLevel[base + 3u];
    return BvhNode(
        bitcast<vec3f>(a.xyz), a.w,
        bitcast<vec3f>(b.xyz), b.w,
        bitcast<vec3f>(c.xyz), c.w,
        bitcast<vec3f>(d.xyz), d.w,
    );
}

fn bvhTransformPoint(instance: BvhInstance, point: vec3f) -> vec3f {
    return vec3f(
        dot(instance.worldToObjectRow0.xyz, point) + instance.worldToObjectRow0.w,
        dot(instance.worldToObjectRow1.xyz, point) + instance.worldToObjectRow1.w,
        dot(instance.worldToObjectRow2.xyz, point) + instance.worldToObjectRow2.w,
    );
}

// Deliberately not normalized afterwards: see the note at the top of this file.
fn bvhTransformDirection(instance: BvhInstance, direction: vec3f) -> vec3f {
    return vec3f(
        dot(instance.worldToObjectRow0.xyz, direction),
        dot(instance.worldToObjectRow1.xyz, direction),
        dot(instance.worldToObjectRow2.xyz, direction),
    );
}

// The material code (material + 1, 0: none) is bits 16-31 of an instance's or a
// triangle's flags word; BvhHit.material is the material it names.
const BVH_MATERIAL_SHIFT: u32 = 16u;

fn bvhMaterialFromCode(code: u32) -> u32 {
    return select(code - 1u, BVH_NO_MATERIAL, code == 0u);
}

// The closest hit's normal and material, worked out once after the walk from
// the instance record and the triangle slot it kept (not per triangle test).
//
// The normal is the authored front side's: cross(v1 - v0, v2 - v0) of the
// stored corners. A normal instance stores them in object space, so the
// normal goes to world space by the inverse transpose of object-to-world,
// which is the transpose of the stored world-to-object rows; for a mirrored
// instance that keeps the authored side (the winding flips, the normal does
// not), as frontFace does. A merged mesh stores world-space corners, so the
// cross is already in world space, and the flip bit (a mirrored source)
// turns it back to the authored side. Either way frontFace is
// dot(normal, direction) < 0. The material is the triangle's when it has one
// (triangleMaterials, or a merged triangle's source's), else the instance's.
fn bvhFinishClosest(found: BvhHit, record: u32, slot: u32) -> BvhHit {
    var hit = found;
    if (hit.t < 0.0) {
        return hit;
    }
    let instance = bvhLoadInstance(record);
    let triangle = bvhLoadTriangle(slot, bvhMeshVertexBase(instance.triangleOffset));
    let merged = (instance.flags & BVH_INSTANCE_FLAG_MERGED) != 0u;
    var normal = cross(triangle.vertex1 - triangle.vertex0, triangle.vertex2 - triangle.vertex0);
    if (merged) {
        normal = select(normal, -normal, (triangle.flags & BVH_TRIANGLE_FLAG_FLIP_FRONT_FACE) != 0u);
    } else {
        normal = instance.worldToObjectRow0.xyz * normal.x + instance.worldToObjectRow1.xyz * normal.y + instance.worldToObjectRow2.xyz * normal.z;
    }
    let normalLength = length(normal);
    hit.normal = select(vec3f(0.0), normal / normalLength, normalLength > 0.0);
    // The triangle's material when it has one, else the instance's (a merged record has none).
    let triangleCode = bvhTriangleMaterialCode(instance, triangle, slot);
    hit.material = bvhMaterialFromCode(select(instance.flags >> BVH_MATERIAL_SHIFT, triangleCode, triangleCode != 0u));
    return hit;
}

// ---- Intersection tests ----------------------------------------------------------

// Slab test. Returns the distance at which the ray enters the box, or
// BVH_BOX_MISS when it does not touch the box within [tMin, tMax].
fn bvhBoxEntry(boxMin: vec3f, boxMax: vec3f, setup: BvhRaySetup, tMin: f32, tMax: f32) -> f32 {
    let toMin = (boxMin - setup.origin) * setup.inverseDirection;
    let toMax = (boxMax - setup.origin) * setup.inverseDirection;
    let nearSides = min(toMin, toMax);
    let farSides = max(toMin, toMax);
    let tEnter = max(max(nearSides.x, max(nearSides.y, nearSides.z)), tMin);
    let tExit = min(min(farSides.x, min(farSides.y, farSides.z)) * BVH_BOX_EXIT_PADDING, tMax);
    return select(BVH_BOX_MISS, tEnter, tEnter <= tExit);
}

${n?p_:``}
${p===`larger`?f_:``}
${d?pa({format:u,rayMasks:n,anyHitOrder:p===`near`?`near`:`far`,stack:g,walk:v,decode:b,stackStorage:y}):`${y===`private`?ea(`BVH_STACK_SIZE`):``}${o_(`closest`,n,`far`,m,y)}
${o_(`any`,n,p,m,y)}`}
${n?m_:h_}
${r??`// bvhTrianglePasses is supplied by the kernel.`}
${function(e){let t=e.shapecast!==void 0;return!e.queries&&!t?``:[fg,e.queries?mg(e.rayMasks):``,t?function(e,t){return`
// ---- Spatial queries: the caller's shapecast (bvhShapecast) ----------------------

${dg(`bvhShapecastWalk`,{bounds:`bvhShapecastBounds`,keep:`bvhShapecastKeep`,triangle:`bvhShapecastTriangle`},e,!0)}

// Walks the scene with the caller's bvhShapecastBounds, bvhShapecastKeep and
// bvhShapecastTriangle; true when bvhShapecastTriangle stopped it. bvhShapecastTriangle
// may call the module's other walks (bvhTraceAny, bvhClosestPoint, bvhIntersects*);
// bvhShapecastBounds and bvhShapecastKeep must not.
${pg(e,`bvhShapecast`,``,``,`bvhShapecastWalk`,``,`bool`)}

${t===``?`// bvhShapecastBounds, bvhShapecastKeep and bvhShapecastTriangle are supplied by the kernel.`:t}
`}(e.rayMasks,e.shapecast):``].join(`
`)}({rayMasks:n,queries:e.queries??!1,shapecast:e.shapecast})}${e.counters?function(e,t,n){return`
${function(e){let t=e?`
// As bvhTraceClosestCounted, but instances whose mask shares no bit with 'mask' are skipped.
fn bvhTraceClosestCountedMasked(ray: BvhRay, mask: u32) -> BvhWalkCounts {
    return bvhWalkClosestCounted(ray, mask);
}

// As bvhTraceAnyCounted, but instances whose mask shares no bit with 'mask' are skipped.
fn bvhTraceAnyCountedMasked(ray: BvhRay, mask: u32) -> BvhWalkCounts {
    return bvhWalkAnyCounted(ray, mask);
}
`:``,n=e?`, BVH_RAY_MASK_ALL`:``;return`
// ---- The counted walk (counters: true): the walk's work per ray, for heat maps and tools ----

// t, instance, triangle as the hit (any: t is 1.0 blocked, -1.0 clear), then the counts (WALK_COUNTS_WORD).
struct BvhWalkCounts {
    t: f32,
    instance: u32,
    triangle: u32,
    steps: u32,
    meshNodes: u32,
    topLevelNodes: u32,
    instanceEntries: u32,
    triangleTests: u32,
    instancesWithHit: u32,
}

fn bvhCountedFinishClosest(countsIn: BvhWalkCounts, hit: BvhHit) -> BvhWalkCounts {
    var counts = countsIn;
    counts.t = hit.t;
    counts.instance = hit.instance;
    counts.triangle = hit.triangle;
    return counts;
}

fn bvhCountedFinishAny(countsIn: BvhWalkCounts, blocked: bool) -> BvhWalkCounts {
    var counts = countsIn;
    counts.t = select(-1.0, 1.0, blocked);
    return counts;
}

// The closest-hit walk with its work counted (the same walk, the same hits).
fn bvhTraceClosestCounted(ray: BvhRay) -> BvhWalkCounts {
    return bvhWalkClosestCounted(ray${n});
}

// The any-hit walk with its work counted.
fn bvhTraceAnyCounted(ray: BvhRay) -> BvhWalkCounts {
    return bvhWalkAnyCounted(ray${n});
}
${t}`}(e)}
${_g(o_(`closest`,e,`far`,n),`closest`,e)}
${_g(o_(`any`,e,t,n),`any`,e)}`}(n,p,m):``}`}({...n2,traceSlot:{group:0,firstBinding:r2}})+`
// SceneTrees reports the original triangle index, so shading attributes\r
// stay in model order even after the GPU reorders its traversal records.\r
@group(0) @binding(8) var<storage, read> indices: array<u32>;\r
\r
fn intersect(o: vec3f, d: vec3f) -> Hit {\r
  // The rest of the shader treats a distance of 10 as a miss. Preserve\r
  // both that convention and the minimum distance for secondary rays.\r
  let hit = bvhTraceClosest(BvhRay(o, .00006, d, 10.));\r
  if (hit.t < 0.) {\r
    return Hit(10., 0u, vec2f(0));\r
  }\r
  return Hit(hit.t, hit.triangle, hit.barycentrics);\r
}\r
\r
// Only reconstruct the edges of the winning triangle. Storing a second\r
// set of expanded triangles just for shading would cost another 49 MiB.\r
fn fetchFace(index: u32) -> Face {\r
  let i = indices[index * 3u];\r
  let j = indices[index * 3u + 1u];\r
  let k = indices[index * 3u + 2u];\r
  let a = readVertex(i * 9u);\r
  return Face(a, i, readVertex(j * 9u) - a, j, readVertex(k * 9u) - a, k);\r
}\r
`;async function a2(e){let t=await py.create(e,{...n2,mergeStaticInstances:!1,refine:!1});function n(){let n=e.createCommandEncoder();t.update(n),e.queue.submit([n.finish()])}return async function(e,r){let i=new Float32Array(e.length/3);for(let t=0;t<i.length;t+=3)i[t]=e[3*t],i[t+1]=e[3*t+1],i[t+2]=e[3*t+2];let a=t.addMesh({positions:i,indices:r});t.addInstance({mesh:a,objectToWorld:po}),n(),await t.whenBuilt(),n();let{nodes:o,triangles:s,topLevel:c}=t.buffers;return[o,s,c].map((e,t)=>({binding:r2+t,resource:{buffer:e}}))}}export{a2 as prepare,i2 as shader};