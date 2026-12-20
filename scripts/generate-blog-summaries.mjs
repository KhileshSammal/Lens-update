import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { build } from "esbuild";

/**
 * Generates a compact, tree-shakeable `src/data/blogSummaries.ts` module from `src/blogData.ts`
 * so the homepage Hero/Header/BlogSection and client SEO meta updater do not bundle ~550 KB
 * of full article sections, body prose, and travel resources into the critical homepage JS chunk.
 */
async function generateBlogSummaries() {
  const rootDir = process.cwd();
  const blogDataPath = path.join(rootDir, "src", "blogData.ts");
  const outPath = path.join(rootDir, "src", "data", "blogSummaries.ts");

  const tempBundlePath = path.join(
    os.tmpdir(),
    `ll-blog-eval-${process.pid}-${Date.now()}.mjs`
  );

  try {
    await build({
      entryPoints: [blogDataPath],
      bundle: true,
      platform: "node",
      format: "esm",
      outfile: tempBundlePath,
      logLevel: "silent",
    });

    const mod = await import(pathToFileURL(tempBundlePath).href);
    const posts = mod.DETAILED_BLOG_POSTS || [];

    const summaries = posts.map((post) => {
      const entry = {
        id: post.id,
        ...(post.rootSlug ? { rootSlug: true } : {}),
        title: post.title,
        ...(post.seoTitle ? { seoTitle: post.seoTitle } : {}),
        ...(Array.isArray(post.keywords) && post.keywords.length > 0
          ? { keywords: post.keywords }
          : {}),
        tag: post.tag,
        read: post.read,
        readingMinutes: post.readingMinutes ?? 4,
        wordCount: post.wordCount ?? 600,
        date: post.date,
        img: post.img,
        excerpt: post.excerpt,
        author: post.author,
        introHook: post.introHook,
        quickStats: post.quickStats,
      };
      return entry;
    });

    const content = [
      "// AUTO-GENERATED FILE — DO NOT EDIT DIRECTLY.",
      "// Generated from `src/blogData.ts` by `scripts/generate-blog-summaries.mjs`.",
      'import type { BlogQuickStats } from "../blogData";',
      "",
      "export interface BlogPostSummary {",
      "  id: string;",
      "  rootSlug?: boolean;",
      "  title: string;",
      "  seoTitle?: string;",
      "  keywords?: string[];",
      "  tag: string;",
      "  read: string;",
      "  readingMinutes: number;",
      "  wordCount: number;",
      "  date: string;",
      "  img: string;",
      "  excerpt: string;",
      "  author: string;",
      "  introHook: string;",
      "  quickStats: BlogQuickStats;",
      "}",
      "",
      `export const BLOG_POST_SUMMARIES: readonly BlogPostSummary[] = ${JSON.stringify(summaries, null, 2)};`,
      "",
    ].join("\n");

    const existing = fs.existsSync(outPath) ? await fs.promises.readFile(outPath, "utf8") : "";
    if (existing !== content) {
      await fs.promises.writeFile(outPath, content, "utf8");
      console.log(
        `Generated src/data/blogSummaries.ts (${summaries.length} posts, ${Math.round(content.length / 1024)} KB)`
      );
    }
  } finally {
    try {
      await fs.promises.unlink(tempBundlePath);
    } catch {
      // Ignore cleanup errors for temp bundle
    }
  }
}

generateBlogSummaries().catch((err) => {
  console.error("Failed to generate blog summaries:", err);
  process.exit(1);
});
