import "./guide";
import { appearance } from "./views";
import fitURL from "./fit.json?url";
import binary from "./binary.wgsl?raw";
import code from "./flower.wgsl?raw";
import rainShader from "./rain.wgsl?raw";
import { model } from "./model";
import { buildBVH } from "./bvh";

async function start() {
  const adapter = await navigator.gpu?.requestAdapter();
  if (!adapter)
    throw Error(
      "WebGPU is unavailable. Use a WebGPU browser with hardware acceleration on localhost or HTTPS.",
    );

  const requested = new URLSearchParams(location.search).get("bvh") === "wide";
  if (requested && adapter.features.has("subgroups")) {
    let experimental: GPUDevice | undefined;
    try {
      experimental = await adapter.requestDevice({
        requiredFeatures: ["subgroups"],
      });
      const wide = await import("./wide");
      await renderScene(experimental, wide);
      return;
    } catch (error) {
      experimental?.destroy();
      console.warn("Wide BVH unavailable, using the binary renderer.", error);
      // A WebGPU adapter can issue a device only once.
      const fallback = await navigator.gpu.requestAdapter();
      if (!fallback) throw error;
      await renderScene(await fallback.requestDevice());
      return;
    }
  }
  await renderScene(await adapter.requestDevice());
}

type WideBVH = typeof import("./wide");

async function renderScene(device: GPUDevice, wide?: WideBVH) {
  device.addEventListener("uncapturederror", (event) => {
    console.error(event.error.message);
  });

  const canvas = document.querySelector("canvas")!;
  const ctx = canvas.getContext("webgpu")!;
  const format = navigator.gpu.getPreferredCanvasFormat();
  ctx.configure({ device, format });

  // Both backends implement intersect() and fetchFace(). The camera,
  // materials, lighting and sampling sequence are shared by both paths.
  const module = device.createShaderModule({
    code: (wide?.shader ?? binary) + "\n" + code + "\n" + rainShader,
  });

  // Start pipeline compilation before requesting the texture maps. The three
  // entry points share a module, but each automatic layout exposes only the
  // bindings used by that entry point.
  const tracePromise = device.createComputePipelineAsync({
    layout: "auto",
    compute: { module, entryPoint: "trace" },
  });
  const lightPromise = device.createComputePipelineAsync({
    layout: "auto",
    compute: { module, entryPoint: "traceCaustics" },
  });
  const caustics = {
    buffer: device.createBuffer({
      size: 384 * 384 * 4,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST,
    }),
  };
  const displayPromise = device.createRenderPipelineAsync({
    layout: "auto",
    vertex: { module, entryPoint: "screen" },
    fragment: { module, entryPoint: "display", targets: [{ format }] },
  });

  async function texture(url: URL) {
    const bitmap = await createImageBitmap(await (await fetch(url)).blob());
    const atlas = device.createTexture({
      size: [bitmap.width, bitmap.height],
      format: "rgba8unorm",
      usage:
        GPUTextureUsage.COPY_DST |
        GPUTextureUsage.TEXTURE_BINDING |
        GPUTextureUsage.RENDER_ATTACHMENT,
    });
    device.queue.copyExternalImageToTexture(
      { source: bitmap },
      { texture: atlas },
      [bitmap.width, bitmap.height],
    );
    bitmap.close();

    return atlas.createView();
  }

  // The mesh depends on the calibration file alone. Build it while the GPU
  // compiles both the rendering kernels and the optional H-PLOC builder.
  const [trace, display, light, buildWide, veins, sprigMap, mesh] =
    await Promise.all([
      tracePromise,
      displayPromise,
      lightPromise,
      wide?.prepare(device),
      texture(new URL("./veins.webp", import.meta.url)),
      texture(new URL("./sprig.webp", import.meta.url)),
      fetch(fitURL)
        .then((response) => response.json())
        .then(model),
    ]);

  // Copy bytes to preserve the mixed float and integer fields packed by buildBVH.
  // Converting each element numerically could change the bits read by the shader
  // as node links or vertex indices.
  function upload(data: Float32Array | Uint32Array) {
    const buffer = device.createBuffer({
      size: data.byteLength,
      usage: GPUBufferUsage.STORAGE,
      mappedAtCreation: true,
    });
    new Uint8Array(buffer.getMappedRange()).set(
      new Uint8Array(data.buffer, data.byteOffset, data.byteLength),
    );
    buffer.unmap();

    return { buffer };
  }

  const camera = {
    buffer: device.createBuffer({
      size: 16,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST,
    }),
  };
  const frame = {
    buffer: device.createBuffer({
      size: 16,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST,
    }),
  };
  const petals = {
    buffer: device.createBuffer({
      size: 16,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST,
    }),
  };

  let lightCrystal = -1;
  let adjusting = false;
  const tilt = {
    buffer: device.createBuffer({
      size: 16,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST,
    }),
  };
  const isCloseup = () => document.body.classList.contains("macro");

  // Negative pitch lifts the camera above the pivot. Stop at the zenith
  // so dragging farther cannot flip the scene or reverse the orbit.
  const initialPitch = -0.285;
  let orbit = 0,
    detailYaw = 0,
    detailPitch = 0,
    pitch = initialPitch;
  let drag:
    | { x: number; y: number; yaw: number; pitch: number; id: number }
    | undefined;

  const sampler = device.createSampler({
    minFilter: "linear",
    magFilter: "linear",
  });

  function binaryGeometry(vertices: Float32Array, indices: Uint32Array) {
    const { faces, nodes } = buildBVH(vertices, indices);
    return [
      { binding: 1, resource: upload(nodes) },
      { binding: 2, resource: upload(faces) },
    ];
  }

  async function makeScene() {
    const { vertices, indices, localCoords } = mesh;
    const geometry: GPUBindGroupEntry[] = buildWide
      ? [
          ...(await buildWide(vertices, indices)),
          { binding: 8, resource: upload(indices) },
        ]
      : binaryGeometry(vertices, indices);
    geometry.push({ binding: 3, resource: upload(vertices) });

    // The window and bottle are fixed in world space. Reuse the light map
    // through camera moves, resizes and changes of magnification.
    const lightBind = device.createBindGroup({
      layout: light.getBindGroupLayout(0),
      entries: [
        ...geometry,
        { binding: 13, resource: caustics },
        { binding: 14, resource: petals },
      ],
    });

    return {
      geometry,
      uploadPigment: upload(localCoords),
      lightBind,
    };
  }

  // Clear the integer photon counts before each rebuild. The 192 by 192
  // workgroups contain 8 by 8 rays each. This grid covers the vase in world space
  // and stays independent of the canvas dimensions.
  function updateLight(bind: GPUBindGroup) {
    const encoder = device.createCommandEncoder();
    encoder.clearBuffer(caustics.buffer);
    const pass = encoder.beginComputePass();
    pass.setPipeline(light);
    pass.setBindGroup(0, bind);
    pass.dispatchWorkgroups(192, 192);
    pass.end();

    device.queue.submit([encoder.finish()]);
  }

  const { geometry, uploadPigment, lightBind } = await makeScene();
  canvas.dataset.bvh = wide ? "wide" : "binary";

  // A camera change can arrive while a submitted batch is still running.
  // Each render owns its accumulation buffer. Only the newest generation
  // submits more samples or announces completion to the screenshot tests.
  let generation = 0;
  const rain = document.querySelector<HTMLButtonElement>("#rain")!;
  let raining = false;
  let seconds = 0;
  const clock = {
    buffer: device.createBuffer({
      size: 16,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST,
    }),
  };
  rain.onclick = () => {
    raining = !raining;
    rain.setAttribute("aria-pressed", String(raining));
    redraw();
  };

  async function render() {
    const id = ++generation;
    const { width: innerWidth, height: innerHeight } =
      canvas.getBoundingClientRect();
    if (!innerWidth || !innerHeight) return;
    canvas.dataset.samples = "0";

    // Bound both the total pixel count and the length of each side. The
    // accumulation buffer costs 16 bytes per pixel, so the 3.2 million pixel cap
    // limits it to about 51 MB per active render.
    const scale = Math.min(
      drag || adjusting ? 0.68 : 2,
      Math.max(1, devicePixelRatio),
      Math.sqrt(3200000 / (innerWidth * innerHeight)),
      device.limits.maxTextureDimension2D / Math.max(innerWidth, innerHeight),
    );

    const width = (canvas.width = Math.max(1, Math.round(innerWidth * scale))),
      height = (canvas.height = Math.max(1, Math.round(innerHeight * scale)));

    const closeup = isCloseup();
    const animate = raining && !drag && !adjusting;
    device.queue.writeBuffer(clock.buffer, 0, new Float32Array([0, 0]));
    const settings = appearance();

    device.queue.writeBuffer(petals.buffer, 0, new Float32Array(settings));

    // The sunlight prepass accounts for petals blocking the bottle. Its
    // transmission depends on the glass toggle alone. Wait for the full-quality
    // render before rebuilding it after a material change.
    if (!adjusting && lightCrystal !== settings[1]) {
      updateLight(lightBind);
      lightCrystal = settings[1];
    }

    const yaw = closeup ? detailYaw : orbit;

    // Keep breathing room above the flowers and below the fallen petals.
    const usableHeight =
      height * Math.max(0.66, Math.min(1, 1.08 - 130 / innerHeight));
    const inclination = closeup ? detailPitch : pitch;

    // At steep angles the front petals project lower than the vase. Ease
    // the framing upward as we leave the default view to clear the toolbar.
    const t = closeup
      ? 0
      : Math.min(1, Math.max(0, (initialPitch - pitch) / 0.53));
    const overhead = t * t * (3 - 2 * t);
    // Fit the circular rim as it comes into view from above. The vertical
    // allowance includes the camera's upward shift away from the toolbar.
    const topView = Math.max(0, (-Math.sin(pitch) - 0.8) / 0.2);
    const fitTable = topView * topView * (3 - 2 * topView);

    device.queue.writeBuffer(
      frame.buffer,
      0,
      new Float32Array([
        closeup ? 0 : 0.46,
        closeup ? 0 : -1.89,
        overhead,
        Number(animate),
      ]),
    );

    device.queue.writeBuffer(
      tilt.buffer,
      0,
      new Float32Array([
        Math.sin(yaw),
        Math.cos(yaw),
        Math.sin(inclination),
        Math.cos(inclination),
      ]),
    );

    const sum = {
      buffer: device.createBuffer({
        // Keep a second plane for sun visibility only during steady rain.
        // Sharing the buffer also fits the storage binding limit on wide BVHs.
        size: width * height * (animate ? 32 : 16),
        usage: GPUBufferUsage.STORAGE,
      }),
    };

    const bind = device.createBindGroup({
      layout: trace.getBindGroupLayout(0),
      entries: [
        { binding: 0, resource: camera },
        ...geometry,
        { binding: 4, resource: sprigMap },
        { binding: 5, resource: sampler },
        { binding: 6, resource: sum },
        { binding: 9, resource: uploadPigment },
        { binding: 10, resource: veins },
        { binding: 11, resource: tilt },
        { binding: 12, resource: frame },
        { binding: 13, resource: caustics },
        { binding: 14, resource: petals },
      ],
    });

    // The compute pass writes the sum at binding 6. The display pass reads that
    // same buffer at binding 7. Separate bindings let the two pipeline layouts
    // declare the appropriate access modes without copying any pixels.
    const show = device.createBindGroup({
      layout: display.getBindGroupLayout(0),
      entries: [
        { binding: 0, resource: camera },
        { binding: 7, resource: sum },
        { binding: 21, resource: clock },
      ],
    });

    function presentImage(enc: GPUCommandEncoder) {
      const finish = enc.beginRenderPass({
        colorAttachments: [
          {
            view: ctx.getCurrentTexture().createView(),
            loadOp: "clear",
            storeOp: "store",
          },
        ],
      });
      finish.setPipeline(display);
      finish.setBindGroup(0, show);
      finish.draw(3);
      finish.end();
    }

    const zoom = document.body.classList.contains("macro") ? 4 : 1;
    for (
      let sample = 0;
      sample < (drag || adjusting ? 3 : 192) && id === generation;
      sample++
    ) {
      device.queue.writeBuffer(
        camera.buffer,
        0,
        new Float32Array([
          width,
          height,
          closeup
            ? Math.min(width, height) * 0.397 * zoom
            : Math.min(
                width / (6.82 + 2.28 * fitTable),
                usableHeight / (8.38 + 0.45 * overhead + 1.12 * fitTable),
              ),
          sample,
        ]),
      );

      const enc = device.createCommandEncoder();
      const pass = enc.beginComputePass();
      pass.setPipeline(trace);
      pass.setBindGroup(0, bind);
      pass.dispatchWorkgroups(Math.ceil(width / 8), Math.ceil(height / 8));
      pass.end();

      // Present early samples immediately, then amortize the full-screen pass.
      const present = sample < 8 || (sample + 1) % 4 === 0;
      if (present) presentImage(enc);

      device.queue.submit([enc.finish()]);
      if (!present) continue;

      // Yield after a displayed batch so pointer events can invalidate this view.
      // Queuing all 192 samples up front would force the next view to wait behind
      // obsolete work.
      await device.queue.onSubmittedWorkDone();
      if (id === generation) canvas.dataset.samples = String(sample + 1);
    }

    // Only the display pass runs once the 192 camera samples have settled.
    // Pause the clock while dragging, resizing or switching tabs.
    let previous = performance.now();
    while (animate && id === generation && !drag) {
      const now = await new Promise<number>(requestAnimationFrame);
      if (id !== generation || drag) break;
      seconds += Math.max(0, Math.min(now - previous, 50)) / 1000;
      previous = now;
      device.queue.writeBuffer(clock.buffer, 0, new Float32Array([seconds, 1]));
      const enc = device.createCommandEncoder();
      presentImage(enc);
      device.queue.submit([enc.finish()]);
      await device.queue.onSubmittedWorkDone();
    }
    sum.buffer.destroy();
  }

  let timer = 0;

  function redraw() {
    canvas.dataset.samples = "0";
    generation++;
    clearTimeout(timer);
    timer = window.setTimeout(render, 60);
  }

  const limit = (angle: number) => Math.min(0.29, Math.max(-0.29, angle));
  let pending = 0;

  canvas.onpointerdown = (e) => {
    if (e.button !== 0 || drag) return;
    canvas.setPointerCapture(e.pointerId);
    const yaw = isCloseup() ? detailYaw : orbit;
    drag = {
      x: e.clientX,
      y: e.clientY,
      yaw,
      pitch: isCloseup() ? detailPitch : pitch,
      id: e.pointerId,
    };
  };

  canvas.onpointermove = (e) => {
    if (!drag || drag.id !== e.pointerId) return;

    // A horizontal drag across the full canvas makes one revolution. In close-up
    // mode only a small angular range is useful, so keep a separate clamped yaw
    // and preserve the wide view's orbit.
    const rate = 0.9 / Math.min(canvas.clientWidth, canvas.clientHeight);
    const dx = e.clientX - drag.x;
    const dy = e.clientY - drag.y;
    if (isCloseup()) {
      detailYaw = limit(drag.yaw - dx * rate);
      detailPitch = limit(drag.pitch - dy * rate);
    } else {
      orbit =
        (drag.yaw - (dx * 2 * Math.PI) / canvas.clientWidth) % (2 * Math.PI);
      // A downward sweep over two thirds of the viewport reaches overhead.
      // Keep the shallow end above the tabletop as in the initial view.
      pitch = Math.max(
        -Math.PI / 2,
        Math.min(-0.17, drag.pitch - (2 * dy) / canvas.clientHeight),
      );
    }

    if (!pending)
      pending = requestAnimationFrame(() => {
        pending = 0;
        void render();
      });
  };

  canvas.onlostpointercapture = (e) => {
    if (drag?.id !== e.pointerId) return;
    drag = undefined;
    cancelAnimationFrame(pending);
    pending = 0;
    redraw();
  };

  const reset = () => {
    drag = undefined;
    cancelAnimationFrame(pending);
    pending = 0;
    pitch = initialPitch;
    detailPitch = detailYaw = orbit = 0;
    redraw();
  };

  canvas.ondblclick = reset;
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") reset();
  });

  let settle = 0;
  window.addEventListener("appearance", () => {
    adjusting = true;
    clearTimeout(timer);
    clearTimeout(settle);
    canvas.dataset.samples = "0";

    if (!pending)
      pending = requestAnimationFrame(() => {
        pending = 0;
        void render();
      });

    settle = window.setTimeout(() => {
      adjusting = false;
      void render();
    }, 130);
  });

  new ResizeObserver(redraw).observe(canvas);
  window.addEventListener("magnification", redraw);
}

start().catch((e) => {
  console.error(e);
  document.body.textContent = e.message;
});
