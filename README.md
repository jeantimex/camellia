# Camellia

An interactive still life rendered in the browser with TypeScript, WebGPU, and WGSL. Orbit the vase, look inside a flower, or turn the petals into colored glass. A progressive path tracer renders the scene in window light, including the shadows on the table and the light refracted through the water.

![Three white camellias in a glass vase with fallen petals on a sunlit wooden table](docs/camellia.jpg)

## Run locally

Use Node.js 22.12 or later and a WebGPU-capable browser with hardware acceleration enabled.

```sh
git clone https://github.com/jeantimex/camellia.git
cd camellia
npm ci
npm run dev
```

Open the local URL printed by Vite. Use HTTPS when serving the app outside localhost. If the image looks grainy during movement, release the pointer and let the renderer finish accumulating 192 samples per pixel.

## Explore the scene

| Control | Action |
| --- | --- |
| Drag horizontally or vertically | Orbit the vase or tilt the camera. A full canvas width makes one turn. |
| Double-click | Reset the camera. |
| **Z** | Toggle a 4× close-up. Drag to inspect the petals from nearby angles. |
| **Esc** | Leave magnification and reset the camera. |
| Color dots | Choose pink, yellow, white, or red for the flowers, buds, and fallen petals. |
| Hourglass | Toggle 50% aging. Each color remembers its setting until reload. |
| Diamond | Switch between natural petals and tinted glass. |

The homepage opens the arrangement in morning light. Append `#render` to the URL for a single branch in studio light, or `#flower` for a close-up. In the studio, select the active swatch again to restore the original color.

## How it works

- `src/model.ts`, `petals.ts`, `sprig.ts`, and `garden.ts` build the meshes. The petals carry local texture coordinates so their veins follow the surface as the camera moves.
- `src/bvh.ts` builds a bounding volume hierarchy to accelerate ray intersections.
- `src/flower.wgsl` traces light paths, handles glass and water interfaces, and computes the pattern of focused light on the tabletop.
- `src/main.ts` manages the WebGPU pipelines, camera, and sample accumulation. `src/views.ts` connects the controls to the renderer.

## Build and verify

`npm run build` type-checks the project and writes a static site to `dist/`. Run `npm run preview` to inspect that build locally.

The browser checks use Playwright with an installed copy of Google Chrome. They start their own Vite servers.

| Command | Purpose |
| --- | --- |
| `npm test` | Run geometry, palette, viewport, and camera checks. |
| `npm run clearance` | Check leaf intersections and fallen petal placement without a browser. |
| `npm run screen` | Regenerate the README screenshot from the fully sampled homepage. |

Test captures go to the ignored `reports/` directory. Only the documentation screenshot is tracked.

## License

[MIT](LICENSE)
