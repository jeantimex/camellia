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
} finally {
  await browser?.close();
  await server.close();
}
