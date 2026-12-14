import assert from "node:assert/strict";
import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";

await mkdir("artifacts", { recursive: true });
const browser = await chromium.launch({
  executablePath:
    process.env.CHROME_PATH ||
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
});
const url = process.env.PREVIEW_URL || "http://127.0.0.1:5173";
try {
  for (const width of [1440, 768, 390, 320]) {
    const context = await browser.newContext({
      viewport: { width, height: 900 },
      hasTouch: width < 768,
      isMobile: width < 768,
    });
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto(url, { waitUntil: "networkidle" });
    const title = page.getByRole("heading", {
      name: "Guilherme Santos",
      exact: true,
    });
    const control = page.getByRole("button", {
      name: "Reproduzir animação do nome Guilherme Santos",
    });
    await page.waitForFunction(
      () =>
        document.querySelector(".scramble-name")?.dataset.scrambling ===
        "false",
    );
    assert.equal(
      await page
        .locator("[data-scramble-char]")
        .evaluateAll((nodes) => nodes.map((n) => n.textContent).join("")),
      "GuilhermeSantos.",
    );
    const before = await title.boundingBox();
    await page.evaluate(() => {
      window.scrambleOrder = {};
      const glyphs = [...document.querySelectorAll("[data-scramble-char]")];
      window.scrambleObserver = new MutationObserver((records) => {
        for (const record of records) {
          const node =
            record.target.nodeType === Node.TEXT_NODE
              ? record.target.parentElement
              : record.target;
          const index = glyphs.indexOf(node);
          if (
            index >= 0 &&
            node.textContent !== node.dataset.scrambleChar &&
            window.scrambleOrder[index] === undefined
          )
            window.scrambleOrder[index] = performance.now();
        }
      });
      window.scrambleObserver.observe(
        document.querySelector(".scramble-name"),
        { childList: true, characterData: true, subtree: true },
      );
    });
    if (width < 768) await control.tap();
    else await control.hover();
    await page.waitForFunction(
      () =>
        document.querySelector(".scramble-name").dataset.scrambling === "true",
    );
    await page.waitForTimeout(200);
    const during = await title.boundingBox();
    assert.deepEqual(during, before, `Layout moved at ${width}px`);
    assert.ok(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    if (width === 1440 || width === 390)
      await page.screenshot({ path: `artifacts/scramble-${width}-active.png` });
    await page.waitForFunction(
      () =>
        document.querySelector(".scramble-name").dataset.scrambling === "false",
    );
    const order = await page.evaluate(() => {
      window.scrambleObserver.disconnect();
      return window.scrambleOrder;
    });
    assert.equal(Object.keys(order).length, 16);
    assert.ok(
      order[7] < order[0] && order[8] < order[15],
      "Scramble did not stagger from the center",
    );
    assert.deepEqual(await title.boundingBox(), before);
    assert.equal(
      await page
        .locator("[data-scramble-char]")
        .evaluateAll((nodes) => nodes.map((n) => n.textContent).join("")),
      "GuilhermeSantos.",
    );
    await control.focus();
    await page.keyboard.press("Enter");
    assert.equal(await control.getAttribute("data-scrambling"), "true");
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.waitForFunction(
      () =>
        document.querySelector(".scramble-name").dataset.scrambling === "false",
    );
    await control.click();
    assert.equal(await control.getAttribute("data-scrambling"), "false");
    assert.deepEqual(errors, []);
    await control.evaluate((el) => el.blur());
    if (width === 1440 || width === 390)
      await page.screenshot({ path: `artifacts/scramble-${width}-final.png` });
    await context.close();
    console.log(
      `${width}px: center-out scramble, ${width < 768 ? "touch" : "hover"}, keyboard, stable layout, final text and reduced motion passed.`,
    );
  }
} finally {
  await browser.close();
}
