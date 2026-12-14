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
const featuredNames = ["Void", "Legis Agent", "Floresce Conquista", "Dropou"];
try {
  for (const width of [320, 390, 768, 1024, 1440, 1920]) {
    const context = await browser.newContext({
      viewport: { width, height: 1000 },
      reducedMotion: "reduce",
      isMobile: width < 768,
      hasTouch: width < 768,
    });
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("response", (r) => {
      if (r.status() >= 400 && r.url().startsWith(url))
        errors.push(`${r.status()} ${r.url()}`);
    });
    await page.goto(url, { waitUntil: "networkidle" });
    await page.locator("#projetos").scrollIntoViewIfNeeded();
    const initialInertCount = await page.locator("[inert]").count();
    await page
      .locator(".project-card-image img")
      .evaluateAll((images) => Promise.all(images.map((img) => {
        // Cards outside the horizontal viewport may still be waiting for a swipe.
        img.loading = "eager";
        return img.decode();
      })));
    assert.deepEqual(await page.locator(".project-grid .project-card h3").allTextContents(), featuredNames);
    assert.equal(await page.locator(".project-toggle").count(), 0);
    assert.ok(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    const cards = await page.locator(".project-card-slot").all();
    const boxes = await Promise.all(cards.map((card) => card.boundingBox()));
    if (width <= 760) {
      assert.ok(boxes.every((box) => Math.abs(box.y - boxes[0].y) < 1));
      for (let i = 1; i < boxes.length; i++)
        assert.ok(boxes[i].x >= boxes[i - 1].x + boxes[i - 1].width);
    } else {
      assert.ok(Math.abs(boxes[0].y - boxes[1].y) < 1);
      if (width > 900)
        assert.ok(
          boxes[0].width > boxes[1].width && boxes[3].width > boxes[2].width,
          "Editorial asymmetry missing",
        );
    }
    for (const card of cards) {
      assert.equal(await card.locator(".project-card-description").isVisible(), false);
      assert.equal(await card.locator(".project-card-caption > p").count(), 0);
      assert.ok(await card.locator(".project-card-cta").isVisible());
      assert.ok(
        await card
          .locator("img")
          .evaluate((img) => img.complete && img.naturalWidth > 0),
      );
    }
    for (const name of featuredNames) {
      const action = page.getByRole("button", {
        name: `Ver detalhes de ${name}`,
        exact: true,
      });
      if (width < 768) await action.tap();
      else {
        await action.focus();
        await page.keyboard.press("Enter");
      }
      const expanded = page.locator(".project-card.is-expanded");
      await expanded.waitFor();
      assert.equal(await expanded.locator("h3").innerText(), name);
      assert.equal(await page.locator(".project-card.is-expanded").count(), 1);
      assert.ok(await expanded.locator(".project-card-description").isVisible());
      assert.equal(await expanded.locator(".project-card-copy > p").count(), 2);
      assert.equal(await expanded.locator(".project-card-meta .project-card-status").innerText(), "Em desenvolvimento.");
      const typography = await expanded.evaluate((el) => {
        const title = getComputedStyle(el.querySelector("h3"));
        const category = getComputedStyle(el.querySelector(".project-card-category"));
        const description = getComputedStyle(el.querySelector(".project-card-copy > p"));
        const status = getComputedStyle(el.querySelector(".project-card-meta .project-card-status"));
        return { titleFont: title.fontFamily, titleWeight: title.fontWeight, category: parseFloat(category.fontSize), font: description.fontFamily, size: parseFloat(description.fontSize), line: parseFloat(description.lineHeight), status: parseFloat(status.fontSize) };
      });
      assert.ok(typography.titleFont.includes("Outfit") && Number(typography.titleWeight) >= 600);
      assert.ok(typography.font.includes("Inter"));
      assert.ok(typography.size >= 14 && typography.size <= 16 && Math.abs(typography.line / typography.size - 1.6) < 0.01);
      assert.equal(typography.category, 12);
      assert.ok(typography.status >= 12 && typography.status <= 13);
      const box = await expanded.boundingBox();
      const visual = await expanded.locator(".project-card-visual").boundingBox();
      const description = await expanded.locator(".project-card-description").boundingBox();
      assert.ok(Math.abs(description.y - visual.y - visual.height) < 1);
      assert.ok(box.x >= 0 && box.y >= 0 && box.x + box.width <= width && box.y + box.height <= 1000);
      if (name === "Void" && [390, 1440].includes(width))
        await page.screenshot({ path: `artifacts/project-expanded-${width}.png` });
      const details = expanded.getByRole("region", { name: `Sobre ${name}` });
      const close = expanded.getByRole("button", { name: `Fechar ${name}` });
      const caseLink = expanded.getByRole("link", { name: "Ler estudo de caso" });
      if (name === "Legis Agent") {
        await page.keyboard.press("Tab");
        assert.equal(await details.evaluate((el) => el === document.activeElement), true);
        await page.keyboard.press("PageDown");
        assert.ok(await details.evaluate((el) => el.scrollTop > 0));
        assert.deepEqual(await details.locator("h5").allTextContents(), [
          "Implementado e validado localmente", "Em desenvolvimento", "Planejado",
        ]);
        assert.match(await details.innerText(), /piloto da Cloud API está suspenso/);
        assert.match(await details.innerText(), /PostgreSQL.*Hermes Agent.*Qwen3-4B/);
      }
      const lastLink = expanded.locator(".project-card-links a").last();
      assert.match(await caseLink.getAttribute("href"), /\/projetos\/[^/]+\/$/);
      await lastLink.focus();
      await page.keyboard.press("Tab");
      assert.equal(await close.evaluate((el) => el === document.activeElement), true);
      await page.keyboard.press("Escape");
      await page.waitForSelector(".project-card.is-expanded", { state: "detached" });
      assert.equal(await page.locator(".project-card-backdrop").count(), 0);
      assert.equal(await page.locator("[inert]").count(), initialInertCount);
      if (width >= 768) assert.equal(await action.evaluate((el) => el === document.activeElement), true);
    }
    await page.getByRole("link", { name: "Ver todos os projetos" }).click();
    await page.locator(".catalogue h2").first().waitFor();
    assert.deepEqual(await page.locator(".catalogue h2").allTextContents(), [
      ...featuredNames, "Ares Go",
    ]);
    await page.locator(".catalogue").getByRole("link", { name: /Ares Go/ }).click();
    await page.getByRole("heading", { name: "Ares Go." }).waitFor();
    assert.match(await page.locator("#visao-geral").innerText(), /plataforma de preparação para concursos policiais/);
    await page.getByRole("link", { name: "Todos os projetos", exact: true }).click();
    await page.getByRole("heading", { name: "Ares Go", exact: true }).waitFor();
    await page.goto(url + "/#projetos", { waitUntil: "networkidle" });
    await page.evaluate(() => {
      document.activeElement?.blur();
      document.querySelector("#projetos").scrollIntoView();
    });
    if (width === 1440 || width === 390 || width === 768)
      await page
        .locator("#projetos")
        .screenshot({
          path: `artifacts/projects-${width}.png`,
          style: ".header { visibility: hidden; }",
        });
    assert.deepEqual(errors, []);
    console.log(
      `${width}px: layout, hidden closed descriptions, 4 card expansions, panel placement, focus, keyboard/touch and no overflow passed.`,
    );
    await context.close();
  }
  const context = await browser.newContext({
    viewport: { width: 1440, height: 1000 },
    reducedMotion: "no-preference",
  });
  const page = await context.newPage();
  await page.goto(url, { waitUntil: "networkidle" });
  await page.locator("#projetos").scrollIntoViewIfNeeded();
  await page.waitForSelector(".project-grid.has-entered");
  await page.waitForTimeout(850);
  const card = page.locator(".project-card").first();
  const before = await card.boundingBox();
  await card.hover();
  await page.waitForTimeout(400);
  const after = await card.boundingBox();
  assert.ok(after.y < before.y && after.width > before.width);
  assert.notEqual(
    await page
      .locator(".project-card-image img")
      .first()
      .evaluate((el) => getComputedStyle(el).transform),
    "none",
  );
  await page
    .locator("#projetos")
    .screenshot({
      path: "artifacts/projects-hover.png",
      style: ".header { visibility: hidden; }",
    });
  const original = await card.elementHandle();
  await page.getByRole("button", { name: "Ver detalhes de Void", exact: true }).click();
  await page.waitForTimeout(150);
  assert.ok(await card.evaluate((el) => el.getAnimations().some((a) => a.playState === "running")));
  const textMotion = await card.locator(".project-card-copy > p, .project-card-meta").evaluateAll((elements) => elements.map((el) => {
    const timing = el.getAnimations()[0]?.effect?.getTiming();
    return timing && { duration: timing.duration, delay: timing.delay };
  }));
  assert.equal(textMotion.length, 3);
  assert.ok(textMotion.every((timing) => timing && timing.duration >= 200 && timing.duration <= 400));
  assert.ok(textMotion[0].delay < textMotion[1].delay && textMotion[1].delay < textMotion[2].delay);
  assert.ok(await original.evaluate((el) => el === document.querySelector(".card-void .project-card")), "The original card must remain in the DOM");
  await page.waitForTimeout(500);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(100);
  const resized = await card.boundingBox();
  assert.ok(resized.x >= 0 && resized.x + resized.width <= 390 && resized.y + resized.height <= 844);
  await page.getByRole("button", { name: "Fechar Void" }).click();
  await page.waitForTimeout(90);
  assert.ok(await card.evaluate((el) => el.getAnimations().some((a) => a.playState === "running")));
  await page.waitForSelector(".project-card.is-expanded", { state: "detached" });
  await page.setViewportSize({ width: 1440, height: 1000 });
  await card.hover();
  await page.emulateMedia({ reducedMotion: "reduce" });
  assert.equal(
    await card.evaluate((el) => getComputedStyle(el).transform),
    "none",
  );
  await context.close();
  console.log(
    "Entrance, hover, same-DOM expansion, animated closing, resize and reduced motion passed.",
  );
  const mobile = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: "no-preference" });
  const mobilePage = await mobile.newPage();
  await mobilePage.goto(url, { waitUntil: "networkidle" });
  await mobilePage.locator(".card-void").scrollIntoViewIfNeeded();
  await mobilePage.waitForTimeout(900);
  await mobilePage.getByRole("button", { name: "Ver detalhes de Void", exact: true }).tap();
  await mobilePage.waitForTimeout(120);
  assert.ok(await mobilePage.locator(".project-card.is-expanded").evaluate((el) => el.getAnimations().some((a) => a.playState === "running")));
  await mobilePage.waitForTimeout(500);
  await mobilePage.screenshot({ path: "artifacts/project-expanded-mobile-motion.png" });
  await mobilePage.locator(".project-card.is-expanded .project-card-visual").tap({ position: { x: 150, y: 180 } });
  await mobilePage.waitForSelector(".project-card.is-expanded", { state: "detached" });
  assert.equal(await mobilePage.locator(".card-void").evaluate((el) => getComputedStyle(el).animationName), "none", "Closing must not replay the entrance");
  const closed = mobilePage.locator(".card-void .project-card");
  const closedBox = await closed.boundingBox();
  await mobilePage.waitForTimeout(150);
  const settled = await closed.boundingBox();
  assert.ok(Math.abs(settled.y - closedBox.y) < 1);
  await mobilePage.getByRole("button", { name: "Ver detalhes de Void", exact: true }).tap();
  await mobilePage.waitForTimeout(80);
  await mobilePage.keyboard.press("Escape");
  await mobilePage.waitForSelector(".project-card.is-expanded", { state: "detached" });
  assert.equal(await mobilePage.locator(".project-card-backdrop").count(), 0);
  assert.equal(await mobilePage.evaluate(() => document.body.classList.contains("project-expanded")), false);
  await mobilePage.emulateMedia({ reducedMotion: "reduce" });
  for (const viewport of [{ width: 320, height: 568 }, { width: 568, height: 320 }]) {
    await mobilePage.setViewportSize(viewport);
    await mobilePage.getByRole("button", { name: "Ver detalhes de Dropou", exact: true }).tap();
    const expanded = mobilePage.locator(".project-card.is-expanded");
    const box = await expanded.boundingBox();
    assert.ok(box.x >= 0 && box.y >= 0 && box.x + box.width <= viewport.width && box.y + box.height <= viewport.height);
    const panel = expanded.locator(".project-card-description");
    assert.ok(await panel.evaluate((el) => el.scrollHeight > el.clientHeight));
    await mobilePage.keyboard.press("Tab");
    assert.equal(await panel.evaluate((el) => el === document.activeElement), true);
    await mobilePage.keyboard.press("End");
    await mobilePage.waitForTimeout(150);
    assert.ok(await panel.evaluate((el) => el.scrollTop > 0));
    assert.ok(await expanded.locator(".project-card-close").isVisible());
    await mobilePage.screenshot({ path: `artifacts/project-reading-${viewport.width}x${viewport.height}.png` });
    await mobilePage.mouse.click(3, 3);
    await mobilePage.waitForSelector(".project-card.is-expanded", { state: "detached" });
  }
  await mobile.close();
  console.log("Mobile touch animation, image-tap and outside closing, short-screen internal scrolling, focus and interrupted opening passed.");
} finally {
  await browser.close();
}
