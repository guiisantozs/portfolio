import assert from "node:assert/strict";
import { chromium } from "playwright";

const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || "C:/Program Files/Google/Chrome/Application/chrome.exe",
});
const base = process.env.PREVIEW_URL || "http://127.0.0.1:5173";
try {
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true,
    reducedMotion: "no-preference",
  });
  const session = await page.context().newCDPSession(page);
  await page.goto(base, { waitUntil: "networkidle" });
  const [role, tagline] = await page.locator(".hero-role, .hero-tagline").evaluateAll((els) =>
    els.map((el) => el.getAnimations()[0].effect.getTiming()));
  assert.ok(role.delay + role.duration <= tagline.delay);

  const about = page.locator(".about-bio");
  for (const fraction of [0.48, 0.85]) {
    await about.evaluate((el, t) => {
      const rect = el.getBoundingClientRect();
      const distance = rect.height + innerHeight * .24;
      scrollBy({ top: rect.top - innerHeight * .92 + t * distance, behavior: "instant" });
    }, fraction);
    await page.waitForTimeout(720);
    const [first, second] = await about.locator("p").evaluateAll((els) =>
      els.map((p) => Array.from(p.querySelectorAll(".reveal-word"), (word) => Number(getComputedStyle(word).opacity))));
    if (fraction < .5) {
      assert.ok(first[0] > .99 && first.at(-1) < .99);
      assert.ok(second.every((opacity) => opacity < .16));
    } else {
      assert.ok(first.every((opacity) => opacity > .99));
      assert.ok(second[0] > .99 && second.at(-1) < .99);
    }
  }

  for (const selector of [".project-grid", ".publication-grid"]) {
    const row = page.locator(selector);
    await row.evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
    await page.waitForTimeout(900);
    const controls = page.locator(selector + " + .carousel-controls");
    const centered = (index) => page.waitForFunction(([sel, i]) => {
      const rect = document.querySelector(sel).children[i].getBoundingClientRect();
      return Math.abs(rect.left + rect.width / 2 - innerWidth / 2) < 2;
    }, [selector, index], { timeout: 3500 });
    await centered(0);
    assert.ok(await controls.getByRole("button", { name: "Anterior" }).isDisabled());
    const box = await row.boundingBox();
    const y = box.y + box.height / 2;
    for (let i = 0; i <= 12; i++) {
      await session.send("Input.dispatchTouchEvent", {
        type: i ? "touchMove" : "touchStart", touchPoints: [{ x: 308 - i * 19, y }],
      });
      await page.waitForTimeout(20);
    }
    await session.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
    await centered(1);
    assert.equal(await controls.locator(".current").evaluate((dot) => [...dot.parentNode.children].indexOf(dot)), 1);
    if (selector === ".project-grid") {
      await page.locator(".card-legis-agent .project-card-action").tap();
      const close = page.locator(".is-expanded .project-card-close");
      await close.waitFor();
      await page.waitForTimeout(620);
      await close.tap();
      await page.locator(".project-card.is-expanded").waitFor({ state: "detached" });
      await centered(1);
    }
    await controls.getByRole("button", { name: "Próximo" }).tap();
    await centered(2);
    await controls.getByRole("button", { name: "Anterior" }).tap();
    await centered(1);
    console.log(selector, "swipe, snap, indicator and arrows passed");
  }
  const button = await page.locator(".contact-actions .button-primary").boundingBox();
  assert.ok(button.width <= 210 && button.height === 44);
  await page.setViewportSize({ width: 1024, height: 820 });
  assert.equal(await page.locator(".carousel-controls:visible").count(), 0);
  console.log("Sequential text, compact WhatsApp button and desktop layout passed");
} finally {
  await browser.close();
}
