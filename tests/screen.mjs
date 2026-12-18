import { mkdir } from "node:fs/promises";
import { chromium } from "playwright";
import { createServer } from "vite";

const server = await createServer({ logLevel: "error" });
await server.listen();
let browser;
try {
  browser = await chromium.launch({
    channel: "chrome",
    args: ["--enable-unsafe-webgpu", "--ignore-gpu-blocklist"],
  });
  const page = await browser.newPage({
    viewport: { width: 1600, height: 1100 },
  });
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  await page.goto(server.resolvedUrls.local[0]);
  await page.waitForSelector('canvas[data-samples="192"]', { timeout: 90000 });
  if (errors.length) throw new Error(errors[0]);
  await mkdir("docs", { recursive: true });
  await page.screenshot({ path: "docs/camellia.jpg", quality: 96 });
  console.log("Saved docs/camellia.jpg");

  await page.locator('[data-hue="Pink"]').click();
  await page.keyboard.press("z");
  await page.waitForSelector('body.macro canvas[data-samples="192"]', {
    timeout: 90000,
  });
  if (errors.length) throw new Error(errors[0]);
  await page.screenshot({ path: "docs/pink-closeup.jpg", quality: 96 });
  console.log("Saved docs/pink-closeup.jpg");

  // Tilt toward the table and crop the lit glass and petals at native
  // resolution. Wait for the display-only rain animation to start.
  await page.keyboard.press("Escape");
  await page.locator('[data-hue="White"]').click();
  await page.mouse.move(800, 300);
  await page.mouse.down();
  await page.mouse.move(800, 457, { steps: 5 });
  await page.mouse.up();
  await page.locator("#rain").click();
  await page.waitForSelector('canvas[data-samples="192"]', { timeout: 90000 });
  await page.waitForTimeout(650);
  if (errors.length) throw new Error(errors[0]);
  await page.screenshot({
    path: "docs/rain.jpg",
    quality: 96,
    clip: { x: 300, y: 478, width: 1000, height: 562 },
    style: "nav { visibility: hidden }",
  });
  console.log("Saved docs/rain.jpg");

  // Capture the upper branch at four camera angles. Use lossless tiles
  // and encode the complete grid once, without the repeated toolbar.
  await page.locator("#rain").click();
  await page.setViewportSize({ width: 1200, height: 1350 });
  const tiles = [];
  for (const [color, yaw, elevation, x, y] of [
    ["Pink", -17, 17, 80, 52],
    ["Yellow", 32, 22, 160, 0],
    ["Red", -34, 31, 68, 66],
    ["White", 12, 11, 145, 8],
  ]) {
    await page.keyboard.press("Escape");
    await page.locator(`[data-hue="${color}"]`).click();
    if (color === "White") await page.locator("#crystal").click();
    await page.mouse.move(600, 540);
    await page.mouse.down();
    await page.mouse.move(
      600 - (yaw / 360) * 1200,
      540 + (((elevation * Math.PI) / 180 - 0.285) * 1350) / 2,
    );
    await page.mouse.up();
    await page.waitForSelector('canvas[data-samples="192"]', {
      timeout: 90000,
    });
    if (errors.length) throw new Error(errors[0]);
    const tile = await page.screenshot({
      clip: { x, y, width: 900, height: 640 },
    });
    tiles.push(tile.toString("base64"));
  }
  const grid = await browser.newPage({
    viewport: { width: 1808, height: 1288 },
  });
  await grid.setContent(
    `<style>body{margin:0;display:grid;grid-template-columns:1fr 1fr;gap:8px;background:#f5f2eb}</style>` +
      tiles.map((tile) => `<img src="data:image/png;base64,${tile}">`).join(""),
  );
  await grid.screenshot({ path: "docs/materials.jpg", quality: 95 });
  console.log("Saved docs/materials.jpg");
} finally {
  await browser?.close();
  await server.close();
}
