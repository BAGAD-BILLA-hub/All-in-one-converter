import { readFile, writeFile } from "node:fs/promises";
import { createServer } from "vite";

const server = await createServer({
  server: { middlewareMode: true, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true },
  appType: "custom",
});
try {
  const { pages, render } = await server.ssrLoadModule("/src/render.jsx");
  const { baseUrl } = await server.ssrLoadModule("/src/data/guides.js");
  const template = await readFile("dist/index.html", "utf8");
  for (const page of pages) {
    const name = page.path === "/" ? "/index" : page.path;
    await writeFile("dist" + name + ".html", render(template, page));
  }
  const urls = pages.filter(page => !page.noindex)
    .map(page => "  <url><loc>" + baseUrl + page.path + "</loc></url>");
  await writeFile("dist/sitemap.xml", [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls, "</urlset>", "",
  ].join("\n"));
  await writeFile("dist/robots.txt", "User-agent: *\nAllow: /\nSitemap: " + baseUrl + "/sitemap.xml\n");
  await writeFile("dist/_redirects", pages.filter(page => page.legacy)
    .map(page => page.legacy + " " + page.path + " 301").join("\n") + "\n");
} finally {
  await server.close();
}
