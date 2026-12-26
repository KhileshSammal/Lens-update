import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App, { preloadRouteModule } from "./App";
import { DETAILED_BLOG_POSTS } from "./blogData";
import {
  DESTINATION_SEO_DATA,
  REVERSE_DESTINATION_SLUGS,
  routeToPath,
  AppView,
} from "./utils/routerSeo";
import { injectSeoTagsIntoHtml, generateLlmsFullTxt } from "./utils/ssrSeo";

export { generateLlmsFullTxt };

/**
 * Renders the React application into HTML on the Node server for a given URL path.
 * Preloads lazy route modules first so Suspense boundaries resolve before streaming HTML.
 */
export async function renderAppHtml(url: string): Promise<string> {
  await preloadRouteModule(url, "");
  return renderToString(
    <StrictMode>
      <App initialUrl={url} />
    </StrictMode>
  );
}

/**
 * Combines full React SSR output with route-specific SEO meta tags and JSON-LD
 * for both on-demand SSR requests and build-time static generation (SSG).
 */
export async function renderStaticPage(htmlTemplate: string, url: string): Promise<string> {
  const renderedAppHtml = await renderAppHtml(url);
  return injectSeoTagsIntoHtml(htmlTemplate, url, renderedAppHtml);
}

/**
 * Returns every public canonical path pre-rendered during `npm run build` (SSG).
 * Private/transactional views (/checkout, /admin*) are intentionally excluded and run via SSR/CSR.
 */
export function getPrerenderableRoutes(): string[] {
  const routes = new Set<string>([
    "/",
    "/blog",
    "/destinations",
    "/portfolio",
    "/bio",
    "/shop",
    "/contact",
    "/privacy-policy",
    "/terms-of-use",
    "/disclaimer",
    "/shipping-policy",
    "/return-policy",
    "/faq",
  ]);

  // Add every destination showcase page (e.g. /destination/thailand)
  for (const viewKey of Object.keys(DESTINATION_SEO_DATA)) {
    const slug = REVERSE_DESTINATION_SLUGS[viewKey as AppView];
    if (slug) {
      routes.add(`/${slug}`);
    }
  }

  // Add every blog article and root-level guide URL (e.g. /thailand-travel-insurance-guide)
  for (const post of DETAILED_BLOG_POSTS) {
    routes.add(routeToPath("blog-archive", post.id));
  }

  return Array.from(routes);
}
