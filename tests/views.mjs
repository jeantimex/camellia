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
  const capture = async (name) =>
    page.screenshot({
      path: "reports/" + name + ".png",
      style: "nav {visibility:hidden}",
    });
  const morning = await capture("morning");
  const guide = page.locator("#guide");
  await page.locator("#info").click();
  assert.equal(await guide.locator("polygon").count(), 13);
  await guide.screenshot({ path: "reports/guide.png" });
  await page.locator("#count").press("Home");
  assert.equal(await guide.locator("polygon").count(), 1);
  await page.locator("#count").press("End");
  await page.keyboard.press("Escape");
  await guide.waitFor({ state: "hidden" });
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
  await page.locator("#info").click();
  assert(await guide.evaluate((el) => el.scrollWidth <= el.clientWidth));
  await guide.screenshot({ path: "reports/guide-mobile.png" });
  await page.locator("#inspect").click();
  assert(!(await guide.isVisible()));
  assert(
    await page.locator("body").evaluate((el) => el.classList.contains("macro")),
  );
  await settle();
  assert.deepEqual(errors, []);
  console.log("Desktop, mobile, camera reset and close-up views passed.");
} finally {
  await browser.close();
  await server.close();
}
