import { petalColors } from "./petalColors";
import { appearance } from "./views";
import fitURL from "./fit.json?url";
import code from "./flower.wgsl?raw";
import { model } from "./model";
import { buildBVH } from "./bvh";

async function start() {
  const adapter = await navigator.gpu?.requestAdapter();
  if (!adapter)
    throw Error(
      "WebGPU is unavailable. Use a WebGPU browser with hardware acceleration on localhost or HTTPS.",
    );
  const device = await adapter.requestDevice();
  const canvas = document.querySelector("canvas")!;
  const ctx = canvas.getContext("webgpu")!;
  const format = navigator.gpu.getPreferredCanvasFormat();
  ctx.configure({ device, format });
  const module = device.createShaderModule({ code });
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
  const [atlas, veins, sprigMap, fit] = await Promise.all([
    texture(new URL("./botanical.webp", import.meta.url)),
    texture(new URL("./veins.webp", import.meta.url)),
    texture(new URL("./sprig.webp", import.meta.url)),
    fetch(fitURL).then((response) => response.json()),
  ]);

  function upload(data: Float32Array) {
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
  const isCloseup = () =>
    document.body.classList.contains("macro") || location.hash === "#flower";
  let orbit = 0,
    detailYaw = 0,
    pitch = 0;
  let drag:
    | { x: number; y: number; yaw: number; pitch: number; id: number }
    | undefined;
  const sampler = device.createSampler({
    minFilter: "linear",
    magFilter: "linear",
  });
  function makeScene(morning: boolean) {
    const { vertices, indices, localCoords } = model(fit, morning);
    const pigment = localCoords ?? petalColors(vertices, indices, fit.pigment);
    const { faces, nodes } = buildBVH(vertices, indices);
    const geometry = [upload(nodes), upload(faces), upload(vertices)];
    // The window and bottle are fixed in world space. Reuse the light map
    // through camera moves, resizes and changes of magnification.
    const lightBind = morning
      ? device.createBindGroup({
          layout: light.getBindGroupLayout(0),
          entries: [
            ...geometry.map((resource, i) => ({ binding: i + 1, resource })),
            { binding: 13, resource: caustics },
            { binding: 14, resource: petals },
          ],
        })
      : null;
    return {
      scene: [camera, ...geometry, atlas, sampler],
      uploadPigment: upload(pigment),
      lightBind,
    };
  }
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
  const scenes = new Map<boolean, ReturnType<typeof makeScene>>();
  const [trace, display, light] = await Promise.all([
    tracePromise,
    displayPromise,
    lightPromise,
  ]);

  let generation = 0;
  async function render() {
    const id = ++generation;
    const { width: innerWidth, height: innerHeight } =
      canvas.getBoundingClientRect();
    if (!innerWidth || !innerHeight) return;
    canvas.dataset.samples = "0";
    const scale = Math.min(
      drag || adjusting ? 0.68 : 2,
      Math.max(1, devicePixelRatio),
      Math.sqrt(3200000 / (innerWidth * innerHeight)),
      device.limits.maxTextureDimension2D / Math.max(innerWidth, innerHeight),
    );
    const width = (canvas.width = Math.max(1, Math.round(innerWidth * scale))),
      height = (canvas.height = Math.max(1, Math.round(innerHeight * scale)));
    const closeup = isCloseup();
    const morning = document.body.dataset.view === "morning";
    if (!scenes.has(morning)) scenes.set(morning, makeScene(morning));
    const { scene, uploadPigment, lightBind } = scenes.get(morning)!;
    const settings = appearance();
    device.queue.writeBuffer(petals.buffer, 0, new Float32Array(settings));
    if (lightBind && !adjusting && lightCrystal !== settings[1]) {
      updateLight(lightBind);
      lightCrystal = settings[1];
    }
    const yaw = closeup ? detailYaw : orbit;
    // Keep breathing room above the flowers and below the fallen petals.
    const usableHeight =
      height * Math.max(0.66, Math.min(1, 1.08 - 130 / innerHeight));
    const isShort = innerHeight < 750;
    const inclination = closeup
      ? pitch
      : (morning ? -0.285 : -0.16) + pitch * 0.39;
    device.queue.writeBuffer(
      frame.buffer,
      0,
      new Float32Array(
        morning
          ? [closeup ? 0 : 0.46, closeup ? 0 : -1.89, 1, 0]
          : closeup
            ? [0, 0, 0, 0]
            : [-0.909, isShort ? -2.04 : -1.89, 0, 0],
      ),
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
        size: width * height * 16,
        usage: GPUBufferUsage.STORAGE,
      }),
    };
    const bind = device.createBindGroup({
      layout: trace.getBindGroupLayout(0),
      entries: [
        ...[...scene, sum].map((resource, binding) => ({ binding, resource })),
        { binding: 8, resource: sprigMap },
        { binding: 9, resource: uploadPigment },
        { binding: 10, resource: veins },
        { binding: 11, resource: tilt },
        { binding: 12, resource: frame },
        { binding: 13, resource: caustics },
        { binding: 14, resource: petals },
      ],
    });
    const show = device.createBindGroup({
      layout: display.getBindGroupLayout(0),
      entries: [
        { binding: 0, resource: camera },
        { binding: 7, resource: sum },
        { binding: 12, resource: frame },
      ],
    });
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
          morning && !closeup
            ? Math.min(width / 6.82, usableHeight / 8.38)
            : closeup
              ? Math.min(width, height) * 0.397 * zoom
              : Math.min(width / 5.35, height / (isShort ? 7.24 : 6.85)),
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
      if (present) {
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
      device.queue.submit([enc.finish()]);
      if (!present) continue;
      await device.queue.onSubmittedWorkDone();
      if (id === generation) canvas.dataset.samples = String(sample + 1);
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
    drag = { x: e.clientX, y: e.clientY, yaw, pitch, id: e.pointerId };
  };
  canvas.onpointermove = (e) => {
    if (!drag || drag.id !== e.pointerId) return;
    const rate = 0.9 / Math.min(canvas.clientWidth, canvas.clientHeight);
    const dx = e.clientX - drag.x;
    if (isCloseup()) detailYaw = limit(drag.yaw - dx * rate);
    else
      orbit =
        (drag.yaw - (dx * 2 * Math.PI) / canvas.clientWidth) % (2 * Math.PI);
    pitch = limit(drag.pitch - (e.clientY - drag.y) * rate);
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
    pitch = detailYaw = orbit = 0;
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
  window.addEventListener("hashchange", reset);
}
start().catch((e) => {
  console.error(e);
  document.body.textContent = e.message;
});
