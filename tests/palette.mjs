import assert from "node:assert/strict";
import { chromium } from "playwright";
import { createServer } from "vite";
const s = await createServer({ server: { port: 5188 }, logLevel: "error" });
await s.listen();
const b = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-webgpu", "--ignore-gpu-blocklist"],
});
try {
  const page = await b.newPage({ viewport: { width: 980, height: 730 } });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") console.log(m.text().slice(0, 500));
  });
  await page.goto(s.resolvedUrls.local[0]);
  const settle = () =>
    page.waitForFunction(
      () => document.querySelector("canvas")?.dataset.samples === "192",
      null,
      { timeout: 60000 },
    );
  const age = page.locator("#age");
  const swatch = (name) => page.locator('[data-hue="' + name + '"]');
  const shot = async (name) => {
    await settle();
    await page.screenshot({ path: "reports/" + name + ".png" });
    return page.screenshot({ style: "nav{visibility:hidden}" });
  };
  async function checkPlacement() {
    const rect = await page.locator(".palette").boundingBox();
    const size = page.viewportSize();
    assert(rect.x >= 0 && rect.x + rect.width <= size.width);
    assert(Math.abs(rect.x + rect.width / 2 - size.width / 2) < 1);
    assert(size.height - rect.y - rect.height < 25);
  }
  assert.equal(await page.locator("nav").count(), 1);
  assert.equal((await page.locator("nav").innerText()).trim(), "");
  await checkPlacement();
  assert.equal(
    await page.locator("[data-hue]").first().getAttribute("data-hue"),
    "White",
  );
  assert.equal(await swatch("White").getAttribute("aria-pressed"), "true");
  const white = await shot("palette-White");
  const daylight = page.getByRole("button", { name: "Extra daylight" });
  assert.equal(await daylight.getAttribute("aria-pressed"), "true");
  await daylight.click();
  assert.equal(await daylight.getAttribute("aria-pressed"), "false");
  assert(!(await shot("palette-normal")).equals(white));
  await daylight.click();
  assert((await shot("palette-bright")).equals(white));
  // Compare only the canvas. A button changing colour is not evidence that
  // the projected light moves, and the unlit wall should remain stationary.
  const rain = page.locator("#rain");
  assert.equal(await rain.getAttribute("aria-pressed"), "false");
  await rain.click();
  await settle();
  const frames = [white];
  for (let i = 0; i < 4; i++) {
    await page.waitForTimeout(180);
    frames.push(await page.screenshot({ style: "nav{visibility:hidden}" }));
  }
  const differences = await page.evaluate(
    async (images) => {
      const ctx = new OffscreenCanvas(980, 730).getContext("2d");
      const pixels = [];
      for (const data of images) {
        const blob = await (
          await fetch("data:image/png;base64," + data)
        ).blob();
        const bitmap = await createImageBitmap(blob);
        ctx.drawImage(bitmap, 0, 0);
        pixels.push(ctx.getImageData(0, 0, 980, 730).data);
        bitmap.close();
      }
      const dry = pixels.shift();
      // Compare the lit areas independently so a working tabletop cannot
      // hide missing light samples on a petal or the front of the vase.
      function motion(x, y, width, height) {
        let peak = 0;
        for (let j = y; j < y + height; j++) {
          for (let i = 4 * (980 * j + x); i < 4 * (980 * j + x + width); i++) {
            const values = pixels.map((frame) => frame[i]);
            if (Math.max(...values) > dry[i] + 1)
              throw Error("Rain added light");
            peak = Math.max(peak, Math.max(...values) - Math.min(...values));
          }
        }
        return peak;
      }
      return {
        flower: motion(435, 198, 92, 58),
        fallen: motion(591, 552, 47, 11),
        glass: motion(457, 456, 80, 86),
        water: motion(457, 490, 80, 38),
        table: motion(350, 530, 390, 120),
        wall: motion(800, 80, 140, 300),
      };
    },
    frames.map((frame) => frame.toString("base64")),
  );
  for (const [region, peak] of Object.entries(differences)) {
    assert(region === "wall" ? peak === 0 : peak > 1, region);
  }
  await rain.click();
  assert((await shot("palette-dry")).equals(white));
  const crystal = page.locator("#crystal");
  await crystal.click();
  assert(!(await shot("palette-crystal")).equals(white));
  await crystal.click();
  let prev = white;
  for (const color of ["Pink", "Red", "Yellow"]) {
    await swatch(color).click();
    assert.equal(await swatch(color).getAttribute("aria-pressed"), "true");
    const next = await shot("palette-" + color);
    assert(!prev.equals(next));
    prev = next;
  }
  const amount = () =>
    page.evaluate(async () => (await import("/src/views.ts")).appearance()[2]);
  await age.click();
  assert.equal(await amount(), 0.5);
  assert(!(await shot("palette-aged")).equals(prev));
  await swatch("Red").click();
  assert.equal(await age.getAttribute("aria-pressed"), "false");
  await swatch("Yellow").click();
  assert.equal(await age.getAttribute("aria-pressed"), "true");
  await age.click();
  assert.equal(await amount(), 0);
  assert((await shot("palette-restored")).equals(prev));
  await page.setViewportSize({ width: 390, height: 844 });
  await swatch("Pink").click();
  await shot("palette-mobile");
  await checkPlacement();
  await crystal.click();
  await shot("palette-glassPink");
  await crystal.click();
  await page.setViewportSize({ width: 320, height: 640 });
  await checkPlacement();
  assert.equal(await daylight.getAttribute("aria-pressed"), "true");
  await shot("palette-mobile-bright");
  assert.deepEqual(errors, []);
  console.log(
    "Palette, aging and crystal, per-color settings and views passed.",
  );
} finally {
  await b.close();
  await s.close();
}
