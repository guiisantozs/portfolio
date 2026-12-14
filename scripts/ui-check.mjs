import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { chromium } from "playwright";

const url = new URL((process.env.PREVIEW_URL || "http://127.0.0.1:5173/").replace(/\/?$/, "/"));
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || "C:/Program Files/Google/Chrome/Application/chrome.exe",
});
const report = [];
const route = (path = "") => new URL(path, url).href;
const errors = [];
const widths = [320, 390, 768, 900, 1024, 1440, 1920, 2560];
await mkdir("artifacts/redesign", { recursive: true });

function observe(page) {
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("response", (response) => {
    if (response.status() === 404 && response.request().isNavigationRequest() &&
        ["laboratorio/", "nao-existe/"].some((path) => response.url() === route(path))) return;
    if (response.status() >= 400 && response.url().startsWith(url.origin)) {
      errors.push(`${response.status()} ${response.url()}`);
    }
  });
}
async function noOverflow(page) {
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
    `Horizontal overflow on ${page.url()} at ${page.viewportSize().width}px`);
}

try {
  const context = await browser.newContext({ viewport: { width:1440, height:1000 }, reducedMotion:"reduce" });
  await context.grantPermissions(["clipboard-read", "clipboard-write"], { origin:url.origin });
  const page = await context.newPage();
  observe(page);
  await page.goto(route(), { waitUntil:"networkidle" });
  assert.match(await page.title(), /Guilherme Santos/);
  assert.ok(await page.getByRole("heading", {name:"Guilherme Santos",exact:true}).isVisible());
  assert.ok(await page.locator(".hero-portrait img").isVisible());
  assert.equal(await page.locator(".marquee-track .marquee-group").count(), 2);
  assert.equal(await page.locator("main .lab-preview, main .type-band").count(), 0);

  const navbar = page.getByRole("navigation", {name:"Navegação principal"});
  const pill = navbar.locator(".nav-pill");
  const initialPill = await pill.evaluate((element) => element.style.transform);
  const projects = navbar.getByRole("link", {name:"Projetos"});
  await projects.hover();
  assert.notEqual(await pill.evaluate((element) => element.style.transform), initialPill);
  await page.mouse.move(0,0);
  const about = navbar.getByRole("link", {name:"Sobre mim"});
  await about.focus();
  await page.keyboard.press("Shift+Tab");
  await page.keyboard.press("Tab");
  await page.waitForFunction(() => {
    const indicator = document.querySelector(".nav-pill").getBoundingClientRect();
    const target = document.querySelector('[data-nav-id="sobre"]').getBoundingClientRect();
    return Math.abs(indicator.x-target.x)<1 && Math.abs(indicator.width-target.width)<1;
  });

  for (const width of widths) {
    await page.setViewportSize({width,height:900});
    await noOverflow(page);
  }
  report.push(`Home sem rolagem horizontal em ${widths.join(", ")} px.`);
  await page.setViewportSize({width:1440,height:1000});
  await page.evaluate(() => localStorage.setItem("portfolio-cyan-theme", "light"));
  await page.reload({waitUntil:"networkidle"});
  assert.equal(await page.locator("html").evaluate((element) => getComputedStyle(element).colorScheme),"dark");
  assert.equal(await page.locator(".theme-toggle").count(),0);
  assert.deepEqual(await navbar.locator("#nav-menu a").allTextContents(),["Início","Sobre mim","Projetos","Conteúdos","Contato"]);
  const sections = [
    ["#inicio","inicio"],["#sobre","sobre"],["#projetos","projetos"],
    ["#conteudos-recentes","conteudos"],["#contato","contato"],
  ];
  for (const [selector, id] of [...sections, ...sections.slice(0,-1).reverse()]) {
    await page.locator(selector).evaluate((element) => element.scrollIntoView({block:"start",behavior:"instant"}));
    await navbar.locator(`[data-nav-id="${id}"][aria-current="location"]`).waitFor();
  }
  await navbar.getByRole("link", {name:"Conteúdos"}).click();
  await page.waitForURL(route("#conteudos-recentes"));
  const career = page.getByRole("button", {name:"Minha trajetória",exact:true});
  await career.click();
  assert.equal(await career.getAttribute("aria-expanded"), "true");
  assert.ok(await page.getByText("Jovem Aprendiz na Campneus Pirelli",{exact:true}).isVisible());

  const ai = page.getByRole("button", {name:"Inteligência Artificial", exact:true});
  await ai.hover();
  assert.equal(await page.locator(".capability-visual figcaption").innerText(), "Legis Agent");
  await ai.focus();
  await page.keyboard.press("Enter");
  assert.equal(await ai.getAttribute("aria-expanded"), "true");
  await page.getByRole("button", {name:"Copiar e-mail"}).click();
  assert.equal(await page.evaluate(() => navigator.clipboard.readText()), "guiisantozs@gmail.com");
  const whatsapp = page.getByRole("link", {name:"Falar pelo WhatsApp"});
  const whatsappUrl = new URL(await whatsapp.getAttribute("href"));
  assert.equal(whatsappUrl.origin + whatsappUrl.pathname, "https://wa.me/5577988337134");
  assert.equal(whatsappUrl.searchParams.get("text"), "Olá, Guilherme! Vi seu portfólio e gostaria de conversar sobre um projeto.");
  const repo = page.getByRole("button", {name:/clone-tabnews/});
  assert.equal(await repo.getAttribute("aria-expanded"), "false");
  await repo.click();
  assert.equal(await repo.getAttribute("aria-expanded"), "true");
  const repoLink = page.getByRole("region", {name:/clone-tabnews/}).getByRole("link",{name:/Abrir repositório/});
  assert.equal(await repoLink.getAttribute("href"), "https://github.com/guiisantozs/clone-tabnews");

  const images = page.locator(".stack-grid img, .publication-grid img, .project-grid img");
  await images.evaluateAll((elements) => Promise.all(elements.map((image) => {
    image.loading = "eager";
    return image.decode();
  })));
  assert.ok(await images.evaluateAll((elements) => elements.every((image) => image.naturalWidth > 0)));
  report.push("Tema escuro fixo, navegação nos dois sentidos, acordeões, link do WhatsApp, cópia do e-mail e imagens verificados.");

  for (const [path, title] of [
    ["privacidade/","Privacidade"],
    ["sobre/","Guilherme Santos"],["projetos/","Todos os projetos"],["laboratorio/","Página não encontrada"],
    ["conteudos/","Conteúdos"],["changelog/","Changelog"],["nao-existe/","Página não encontrada"],
    ...[["void","Void"],["legis-agent","Legis Agent"],["floresce-conquista","Floresce Conquista"],["dropou","Dropou"],["ares-go","Ares Go"]]
      .map(([id, title]) => [`projetos/${id}/`, title]),
  ]) {
    await page.goto(route(path), {waitUntil:"domcontentloaded"});
    const heading = page.locator("main h1");
    await heading.first().waitFor();
    assert.equal(await heading.count(), 1);
    assert.equal(await heading.innerText(), title + ".");
    const metadataTitle = { "sobre/":"Sobre mim", "projetos/":"Projetos" }[path] ?? title;
    assert.equal(await page.title(), metadataTitle + " — Guilherme Santos");
    for (const width of [320, 768, 1440]) {
      await page.setViewportSize({width,height:900});
      await noOverflow(page);
    }
  }

  await page.goto(route("sobre/#formacao"));
  const education = page.getByRole("button",{name:/Sistemas de Informação/});
  await education.waitFor();
  assert.equal(await education.getAttribute("aria-expanded"), "true");
  for (const path of ["certificados/letramento-digital.pdf","certificados/fundamentos-de-ti.pdf"]) {
    const result = await context.request.get(route(path));
    assert.match(result.headers()["content-type"], /application\/pdf/);
  }

  await page.goto(route("conteudos/"));
  const filters = page.getByRole("group",{name:"Filtrar conteúdos por categoria"});
  await filters.getByRole("button",{name:"Inteligência artificial",exact:true}).click();
  assert.equal(await page.locator(".publication-grid article").count(),1);
  assert.match(await page.locator(".publication-grid h3").innerText(),/Muse/);
  await filters.getByRole("button",{name:"Produtividade",exact:true}).click();
  await page.getByText("Ainda não há conteúdos nesta categoria.",{exact:true}).waitFor();

  report.push("Rotas, cinco estudos, navegação de erro, filtros e PDFs verificados.");

  const mobile = await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true,reducedMotion:"reduce"});
  observe(mobile);
  await mobile.goto(route(), {waitUntil:"networkidle"});
  const menu = mobile.getByRole("button", {name:"Abrir menu"});
  await menu.tap();
  assert.equal(await mobile.locator("#nav-menu").isVisible(),true);
  await mobile.keyboard.press("Escape");
  assert.equal(await mobile.locator("#nav-menu").isVisible(),false);
  assert.equal(await menu.evaluate((node) => node === document.activeElement),true);
  await menu.tap();
  await mobile.getByRole("navigation",{name:"Navegação principal"}).getByRole("link",{name:"Conteúdos"}).tap();
  await mobile.waitForURL(route("#conteudos-recentes"));
  assert.match(mobile.url(),/#conteudos-recentes$/);
  await noOverflow(mobile);
  report.push("Menu móvel, fechamento por Escape, retorno de foco e links verificados.");
  assert.deepEqual(errors,[]);
  report.push("Nenhum erro de JavaScript ou falha em recurso local.");
  await writeFile("artifacts/redesign/testes.txt",report.join("\n")+"\n");
  console.log(report.join("\n"));
} finally {
  await browser.close();
}
