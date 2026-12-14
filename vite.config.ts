import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { pageMetadata, pageTitle, siteUrl } from "./src/data/site";

function editorialPages(): Plugin {
  let output: string;
  return {
    name: "portfolio-editorial-pages",
    apply: "build",
    configResolved(config) {
      output = resolve(config.root, config.build.outDir);
    },
    async writeBundle() {
      const template = await readFile(join(output, "index.html"), "utf8");
      await Promise.all(Object.entries(pageMetadata).map(async ([path, metadata]) => {
        const canonical = new URL(path ? path + "/" : "", siteUrl).href;
        const isNotFound = path === "404";
        const html = template
          .replace(/<title>.*?<\/title>/s, `<title>${pageTitle(path)}</title>`)
          .replace(/name="description" content="[^"]*"/, `name="description" content="${metadata.description}"`)
          .replace(/property="og:title" content="[^"]*"/, `property="og:title" content="${pageTitle(path)}"`)
          .replace(/property="og:description" content="[^"]*"/, `property="og:description" content="${metadata.description}"`)
          .replace(/property="og:url" content="[^"]*"/, `property="og:url" content="${canonical}"`)
          .replace(/<link rel="canonical" href="[^"]*"\s*\/?>/, isNotFound ? '<meta name="robots" content="noindex" />' : `<link rel="canonical" href="${canonical}" />`);
        const folder = path && !isNotFound ? join(output, path) : output;
        await mkdir(folder, { recursive: true });
        await writeFile(join(folder, isNotFound ? "404.html" : "index.html"), html);
      }));
      const sitemap = Object.keys(pageMetadata).filter((path) => path !== "404")
        .map((path) => `<url><loc>${new URL(path ? path + "/" : "", siteUrl).href}</loc></url>`).join("\n");
      await writeFile(join(output, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemap}\n</urlset>\n`);
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), editorialPages()],
  base: "/",
});
