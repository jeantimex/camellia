import { chromium } from "playwright";
import { createServer } from "vite";
import assert from "node:assert/strict";
import fs from "node:fs";
fs.mkdirSync("reports", { recursive: true });
const server = await createServer({
  server: { port: 5181 },
  logLevel: "error",
});
await server.listen();
const browser = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-webgpu", "--ignore-gpu-blocklist"],
});
try {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 810 },
  });
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  const settle = async () =>
    page.waitForFunction(
      () => {
        const canvas = document.querySelector("canvas");
        return (
          canvas.dataset.samples === "192" &&
          Math.abs(canvas.width - canvas.clientWidth) <= 1
        );
      },
      null,
      { timeout: 90000 },
    );
  await page.goto(server.resolvedUrls.local[0]);
  await settle();
  assert.equal(await page.locator("body").getAttribute("data-view"), "morning");
  const capture = async (name) =>
    page.screenshot({
      path: "reports/" + name + ".png",
      style: "nav {visibility:hidden}",
    });
  const morning = await capture("morning");
  await page.mouse.move(640, 500);
  await page.mouse.down();
  await page.mouse.move(1120, 500, { steps: 6 });
  await page.mouse.up();
  await settle();
  assert(!morning.equals(await capture("morning-side")));
  await page.mouse.dblclick(850, 500);
  await settle();
  assert(morning.equals(await capture("morning")));
  await page.keyboard.press("z");
  await settle();
  await capture("white-core");
  await page.keyboard.press("Escape");
  await page.setViewportSize({ width: 1440, height: 1800 });
  await settle();
  await capture("white-vase");
  await page.setViewportSize({ width: 390, height: 844 });
  await settle();
  await page.screenshot({ path: "reports/morning-mobile.png" });
  await page.goto(server.resolvedUrls.local[0] + "#flower");
  await page.waitForFunction(() => document.body.dataset.view === "render");
  await settle();
  await capture("flower");
  await page.goto(server.resolvedUrls.local[0]);
  await page.waitForFunction(() => document.body.dataset.view === "morning");
  await settle();
  assert.equal(await page.locator("body").getAttribute("data-view"), "morning");
  assert.deepEqual(errors, []);
  console.log("Desktop, mobile, camera reset and close-up views passed.");
} finally {
  await browser.close();
  await server.close();
}
