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
    assert(Math.abs(rect.x + rect.width / 2 - size.width / 2) < 1);
    assert(size.height - rect.y - rect.height < 25);
  }
  assert.equal(await page.locator("body").getAttribute("data-view"), "morning");
  assert.equal(await page.locator("nav").count(), 1);
  assert.equal((await page.locator("nav").innerText()).trim(), "");
  await checkPlacement();
  const white = await shot("palette-White");
  const crystal = page.locator("#crystal");
  await crystal.click();
  assert(!(await shot("palette-crystal")).equals(white));
  await crystal.click();
  let prev = white;
  for (const color of ["Pink", "Red", "Yellow"]) {
    await swatch(color).click();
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
  await page.goto(s.resolvedUrls.local[0] + "#render");
  await swatch("Yellow").click();
  await shot("palette-studio");
  await swatch("Red").click();
  const red = await shot("palette-studioRed");
  await swatch("Red").click();
  assert(!red.equals(await shot("palette-original")));
  assert.deepEqual(errors, []);
  console.log(
    "Palette, aging and crystal, per-color settings and views passed.",
  );
} finally {
  await b.close();
  await s.close();
}
