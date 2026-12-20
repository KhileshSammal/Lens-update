import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

/**
 * Build-time Static Site Generator (SSG):
 * Pre-renders all public canonical pages, destination guides, and 81 blog posts
 * into `dist/static/` while keeping `dist/index.html` clean as the CSR/SSR fallback shell.
 */
async function prerenderAllPublicRoutes() {
  const distDir = path.resolve(process.cwd(), "dist");
  const templatePath = path.join(distDir, "index.html");
  const appShellPath = path.join(distDir, "app-shell.html");
  const ssrEntryPath = path.join(distDir, "server", "entry-server.js");
  const staticOutDir = path.join(distDir, "static");

  if (!fs.existsSync(templatePath) || !fs.existsSync(ssrEntryPath)) {
    throw new Error("Client build or SSR bundle missing before prerender step.");
  }

  const templateHtml = await fs.promises.readFile(templatePath, "utf8");
  // Preserve the unrendered CSR/SSR shell for Express fallbacks and Vercel cleanUrls rewrites
  await fs.promises.writeFile(appShellPath, templateHtml, "utf8");

  const { renderStaticPage, getPrerenderableRoutes, generateLlmsFullTxt } = await import(
    pathToFileURL(ssrEntryPath).href
  );

  const routes = getPrerenderableRoutes();
  let generatedCount = 0;

  for (const routePath of routes) {
    const clean = routePath === "/" ? "" : routePath.replace(/^\/+|\/+$/g, "");
    const relFile = clean ? `${clean}.html` : "index.html";
    const staticFile = path.resolve(staticOutDir, relFile);
    const publicFile = path.resolve(distDir, relFile);

    // Ensure resolved output paths never escape their base directories
    if (
      !staticFile.startsWith(staticOutDir + path.sep) ||
      !publicFile.startsWith(distDir + path.sep)
    ) {
      throw new Error(`Unsafe prerender path rejected: ${routePath}`);
    }

    const html = await renderStaticPage(templateHtml, routePath);
    await fs.promises.mkdir(path.dirname(staticFile), { recursive: true });
    await fs.promises.writeFile(staticFile, html, "utf8");
    await fs.promises.mkdir(path.dirname(publicFile), { recursive: true });
    await fs.promises.writeFile(publicFile, html, "utf8");
    generatedCount += 1;
  }

  if (typeof generateLlmsFullTxt === "function") {
    const llmsFullContent = generateLlmsFullTxt();
    await fs.promises.writeFile(path.join(distDir, "llms-full.txt"), llmsFullContent, "utf8");
  }

  console.log(`Prerendered ${generatedCount} static HTML pages into dist/ and dist/static/`);
}

prerenderAllPublicRoutes().catch((err) => {
  console.error("Static prerender failed:", err);
  process.exit(1);
});
