# Camellia

[Live WebGPU scene](https://jeantimex.github.io/camellia/)

A progressive path tracer for a still life of three camellias in a water-filled glass vase. TypeScript generates the geometry. WGSL compute passes trace camera and light paths using the browser's WebGPU API directly.

To accelerate ray intersections, the default renderer builds a binary bounding volume hierarchy (BVH) in TypeScript. The [experimental GPU renderer](https://jeantimex.github.io/camellia/?bvh=wide) uses [@pmndrs/bvh](https://github.com/pmndrs/bvh) to build and traverse a compressed eight-way BVH on the GPU.

![White camellias and fallen petals beside a glass vase in window light](docs/camellia.jpg)

## Flower geometry

Each bloom has eight outer petals and five inner petals. In [petals.ts](src/petals.ts), a cubic spline interpolates landmarks along each petal's rim. One parameter traverses that curve and the other runs from the attachment point to the rim. A radial depth function forms the outer cup. The inner petals share a common profile near the throat, then separate as their radius increases.

[model.ts](src/model.ts) samples each petal on a 94 × 44 grid of cells. Two triangles per cell give 8,272 triangles per petal and 107,536 for the 13 petals of one bloom. Finite differences on the deformed surface produce the shading normals. The stamens use tapered tubes along cubic curves, paired anther lobes and individual pollen grains.

[arrangement.ts](src/arrangement.ts) places rotated, scaled copies of the flower along the branch. Four fallen petals reuse the same contours, with a broad contact patch and raised edges. The interactive diagram in [guide.ts](src/guide.ts) projects the same petal function into SVG.

## Surface detail

A single front projection can duplicate a petal edge when a previously hidden surface rotates into view. [petalColors.ts](src/petalColors.ts) identifies the visible petal at each calibration sample, suppresses samples near seams and propagates values only within the same petal.

The renderer uses two material maps. The shader blends the measured relief in **veins.webp** with fibres sampled in petal coordinates. Differences in height along two triangle edges perturb the shading normal. **sprig.webp** supplies leaf and bark detail. Colour, wear and thin-sheet transmission are evaluated separately in [flower.wgsl](src/flower.wgsl).

The 4× view below shows the pink material. The shader blends a stronger blush near the throat into a pale rim. Small variations along the veins break up the colour gradient without changing the petal geometry.

![Pink camellia at 4× showing fine petal veins, curved filaments and golden anthers](docs/pink-closeup.jpg)

## Petal materials

The same branch is shown from four angles. Pink and yellow are on the top row, with red and clear crystal below. The first three views vary the pigment gradient. The crystal view uses the white preset with reflection and refraction enabled.

![Four views of the camellia branch with pale pink, soft yellow, red and transparent crystal petals](docs/materials.jpg)

## Window light

The sun button toggles **Extra daylight**, enabled by default. It scales the broad window light and room reflections by 1.68. The direct sun stays at the same intensity, so shadowed petals brighten while the bright patterns cast through the vase retain their original intensity. The renderer can reuse the cached caustics when the light setting changes.

The rain button animates the light cast through a wet window. [rain.wgsl](src/rain.wgsl) adapts the moving drops and trails from [raindrop](https://github.com/jeantimex/raindrop). Each sunlit sample projects onto the tabletop along the sun direction. A second accumulation plane stores the direct sunlight in each colour channel. The two alpha channels store the projected coordinates weighted by direct radiance.

Once the camera settles, the display pass attenuates sunlit surfaces, focused sunlight and the visible window reflection on illuminated glass. At the vase, a visibility ray checks for stems and leaves between the glass and the sun. Where reflection and transmission overlap, the stronger contribution sets the projection. The rain shadows travel from right to left along the camera's horizontal axis. Ambient light remains visible under each shadow. Dragging pauses the animation. Dry views and interaction previews skip the extra 16 bytes per pixel.

![Rain shadows crossing the sunlit oak, glass vase and fallen petals](docs/rain.jpg)

## GPU pipeline

1. **Traversal.** [bvh.ts](src/bvh.ts) packs a bounding volume hierarchy in depth-first order. Leaves hold up to three triangles. On depth splits, the builder visits the higher-Z child first so the default camera can find nearby petals early and prune more distant boxes. Each interior node stores the index immediately after its subtree. A ray that misses the box jumps to that index without a traversal stack.
2. **Caustics.** A light pass sends rays from the sun through the vase and accumulates energy on a tabletop grid. Camera movement reuses this grid. Changing the glass material invalidates it.
3. **Lighting.** Each camera path samples warm sunlight or cooler light from an extended window and follows up to three diffuse bounces. Petal transmission increases towards the rim. Shadow rays continue through fallen petals so branches can still shade the same patch of wood. A separate sample estimates how much light reaches under a curled edge.
4. **Dielectrics.** The vase models separate air, glass and water interfaces. The refractive indices are 1.515 for glass and 1.333 for water. Glass petals approximate the exit surface analytically to avoid a second mesh.
5. **Accumulation.** [main.ts](src/main.ts) renders a reduced-resolution three-sample preview during interaction. At rest, it accumulates 192 samples per pixel in a floating-point buffer. After 32 samples, the display pass gradually introduces lens glow by gathering bright pixels along a rotated spiral. It then compresses highlights and applies gamma correction.

## Experimental traversal with @pmndrs/bvh

Append `?bvh=wide` to the scene URL to load the experimental [@pmndrs/bvh](https://github.com/pmndrs/bvh) backend. It builds a hierarchy on the GPU using H-PLOC and packs it into compressed eight-way nodes (CWBVH8). Both implementations share the same shading and camera code. The wide path reconstructs triangle edges from the original vertex indices after a hit.

The default binary path avoids loading the extra JavaScript and compiling the GPU builder. Browsers without WebGPU subgroups also use this path. The canvas `data-bvh` attribute reports the active backend.

## License

[MIT](LICENSE)
