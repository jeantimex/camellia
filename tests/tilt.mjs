import { mkdirSync } from "node:fs";
import { chromium } from "playwright";
import { createServer } from "vite";
import assert from "node:assert/strict";
mkdirSync("reports", { recursive: true });
const server = await createServer({
  server: { port: 5183 },
  logLevel: "error",
});
await server.listen();
const browser = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-webgpu", "--ignore-gpu-blocklist"],
});
try {
  const page = await browser.newPage({ viewport: { width: 960, height: 637 } });
  await page.goto(server.resolvedUrls.local[0] + "#render");
  async function read(name) {
    await page.waitForTimeout(130);
    await page.waitForFunction(
      () => document.querySelector("canvas").dataset.samples === "192",
    );
    return page.screenshot({
      path: "reports/" + name + ".png",
      style: "nav {visibility:hidden}",
    });
  }
  const before = await read("front");
  // Four consecutive quarter turns must return to the original camera.
  for (const name of ["side", "back", "opposite", "full-turn"]) {
    await page.mouse.move(360, 300);
    await page.mouse.down();
    await page.mouse.move(600, 300, { steps: 6 });
    await page.mouse.up();
    const shot = await read(name);
    assert.equal(before.equals(shot), name === "full-turn", name);
  }
  const positions = [
    ["left", -175, -87],
    ["right", 175, 87],
    ["north", 0, -210],
    ["south", 0, 210],
    ["nw", -210, -210],
    ["ne", 210, -210],
    ["sw", -210, 210],
    ["se", 210, 210],
    ["east", 210, 0],
    ["west", -210, 0],
  ];
  for (const [name, dx, dy] of positions) {
    await page.mouse.move(490, 300);
    await page.mouse.down();
    await page.mouse.move(490 + dx, 300 + dy, { steps: 6 });
    await page.mouse.up();
    const shot = await read(name);
    assert(!before.equals(shot));
    await page.mouse.dblclick(455, 300);
    const reset = await read("front");
    assert(before.equals(reset));
    console.log(name, "tilt and reset passed");
  }
} finally {
  await browser.close();
  await server.close();
}
