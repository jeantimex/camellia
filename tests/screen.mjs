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
  await page.goto(server.resolvedUrls.local[0]);
  await page.waitForSelector('canvas[data-samples="192"]', { timeout: 90000 });
  await mkdir("docs", { recursive: true });
  await page.screenshot({ path: "docs/camellia.jpg", quality: 96 });
  console.log("Saved docs/camellia.jpg");
} finally {
  await browser?.close();
  await server.close();
}
