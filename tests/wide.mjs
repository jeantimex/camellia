import assert from "node:assert/strict";
import { chromium } from "playwright";
import { preview } from "vite";

// Exercise the production bundle under the same project path as GitHub Pages.
// A successful fallback must not accidentally be counted as a wide BVH result.
const server = await preview({ base: "/camellia/", logLevel: "error" });
const browser = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-webgpu", "--ignore-gpu-blocklist"],
});
try {
  const page = await browser.newPage({ viewport: { width: 960, height: 637 } });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error" || m.type() === "warning") {
      console.log(m.text().slice(0, 300));
      if (m.type() === "error") errors.push(m.text());
    }
  });
  const url = server.resolvedUrls.local[0];
  const samples = async () =>
    page.waitForSelector('canvas[data-samples="192"]', { timeout: 60000 });
  async function capture(mode) {
    const shots = [];
    await page.goto(url + (mode === "wide" ? "?bvh=wide" : ""));
    const supported = await page.evaluate(async () =>
      (await navigator.gpu.requestAdapter())?.features.has("subgroups"),
    );
    const expected = supported ? mode : "binary";
    await samples();
    assert.equal(
      await page.locator("canvas").getAttribute("data-bvh"),
      expected,
    );
    if (mode !== expected)
      console.log("Subgroups unavailable. Checking the binary fallback.");
    async function shot(name) {
      await samples();
      shots.push(
        (
          await page.screenshot({
            path: "reports/" + mode + "-" + name + ".png",
            style: "nav {visibility:hidden}",
          })
        ).toString("base64"),
      );
    }
    await shot("vase");
    await page.mouse.move(480, 70);
    await page.mouse.down();
    await page.mouse.move(480, 540, { steps: 5 });
    await page.mouse.up();
    await shot("overhead");
    assert(shots[0] !== shots[1], "Downward drag should change the view");
    await page.keyboard.press("z");
    await shot("macro");
    await page.keyboard.press("Escape");
    await page.locator("#crystal").click();
    await shot("crystal");
    await page.mouse.move(200, 200);
    await page.mouse.down();
    await page.mouse.move(680, 200, { steps: 4 });
    await page.mouse.up();
    await shot("rear");
    return shots;
  }
  const binary = await capture("binary");
  const wide = await capture("wide");
  assert.deepEqual(errors, []);
  // Different triangle tests can resolve a shared edge differently. Compare
  // pixel values rather than requiring byte-identical compressed screenshots.
  for (const [i, baseline] of binary.entries()) {
    const difference = await page.evaluate(
      async ([a, b]) => {
        async function pixels(data) {
          const image = await createImageBitmap(
            await (await fetch("data:image/png;base64," + data)).blob(),
          );
          const context = new OffscreenCanvas(
            image.width,
            image.height,
          ).getContext("2d");
          context.drawImage(image, 0, 0);
          return context.getImageData(0, 0, image.width, image.height).data;
        }
        const x = await pixels(a),
          y = await pixels(b);
        let sum = 0;
        for (let k = 0; k < x.length; k++) sum += Math.abs(x[k] - y[k]);
        return sum / (x.length * 0.75);
      },
      [baseline, wide[i]],
    );
    console.log(
      ["Vase", "Overhead", "Macro", "Crystal", "Rear"][i],
      "mean absolute channel difference",
      difference,
    );
    assert(difference < 0.25, "BVH render diverged from baseline");
  }
} finally {
  await browser.close();
  await server.close();
}
