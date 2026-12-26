import { DETAILED_BLOG_POSTS } from "../blogData";
import { getBlogPostById } from "./postIndex";
import {
  ASIA_EXPEDITION_KEYS,
  AppView,
  DESTINATION_SEO_DATA,
  DOMAIN,
  HOME_FAQS,
  INDIA_EXPEDITION_KEYS,
  REVERSE_DESTINATION_SLUGS,
  RouteState,
  SEO_CACHE_MAX_SIZE,
  SeoMetadata,
  SITE_TODAY_ISO,
  escapeAttr,
  escapeHtml,
  expandSchemaEntities,
  getSeoMetadata,
  parseCurrentRoute,
  routeToPath,
} from "./routerSeo";

const ssrBodyHtmlCache = new Map<string, string>();

/**
 * Server-side HTML Head Meta Tag, Structured Data & Semantic Crawler Context Injector.
 * Kept strictly in Node SSR/SSG modules so heavy full-article prose stays out of client homepage JS.
 */
export function injectSeoTagsIntoHtml(
  htmlTemplate: string,
  pathname: string,
  renderedAppHtml?: string
): string {
  const meta = getSeoMetadata(pathname);
  const route = parseCurrentRoute(pathname);
  const matchedPost =
    route.view === "blog-archive" && route.activeBlogPostId
      ? getBlogPostById(route.activeBlogPostId)
      : null;

  const imgW = meta.ogType === "article" ? "1600" : "1200";
  const imgH = meta.ogType === "article" ? "900" : "630";

  let modified = htmlTemplate;

  modified = modified.replace(/<title>.*?<\/title>/i, `<title>${escapeHtml(meta.title)}</title>`);

  modified = modified.replace(
    /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="robots" content="${escapeAttr(meta.robots)}" />`
  );
  modified = modified.replace(
    /<meta\s+name="googlebot"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="googlebot" content="${escapeAttr(meta.robots)}" />`
  );
  modified = modified.replace(
    /<meta\s+name="bingbot"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="bingbot" content="${escapeAttr(meta.robots)}" />`
  );
  modified = modified.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${escapeAttr(meta.description)}" />`
  );

  if (meta.geoMeta) {
    const posSemi = `${meta.geoMeta.latitude};${meta.geoMeta.longitude}`;
    const posComma = `${meta.geoMeta.latitude}, ${meta.geoMeta.longitude}`;
    modified = modified.replace(
      /<meta\s+name="geo\.region"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="geo.region" content="${escapeAttr(meta.geoMeta.region)}" />`
    );
    modified = modified.replace(
      /<meta\s+name="geo\.placename"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="geo.placename" content="${escapeAttr(meta.geoMeta.placename)}" />`
    );
    modified = modified.replace(
      /<meta\s+name="geo\.position"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="geo.position" content="${escapeAttr(posSemi)}" />`
    );
    modified = modified.replace(
      /<meta\s+name="ICBM"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="ICBM" content="${escapeAttr(posComma)}" />`
    );
  }

  modified = modified.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${escapeAttr(meta.canonicalUrl)}" />`
  );
  modified = modified.replace(
    /<link\s+rel="alternate"\s+hreflang="en"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="alternate" hreflang="en" href="${escapeAttr(meta.canonicalUrl)}" />`
  );
  modified = modified.replace(
    /<link\s+rel="alternate"\s+hreflang="x-default"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="alternate" hreflang="x-default" href="${escapeAttr(meta.canonicalUrl)}" />`
  );

  modified = modified.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${escapeAttr(meta.title)}" />`
  );
  modified = modified.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${escapeAttr(meta.description)}" />`
  );
  modified = modified.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${escapeAttr(meta.canonicalUrl)}" />`
  );
  modified = modified.replace(
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:image" content="${escapeAttr(meta.ogImage)}" />`
  );
  modified = modified.replace(
    /<meta\s+property="og:image:width"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:image:width" content="${imgW}" />`
  );
  modified = modified.replace(
    /<meta\s+property="og:image:height"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:image:height" content="${imgH}" />`
  );
  modified = modified.replace(
    /<meta\s+property="og:image:alt"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:image:alt" content="${escapeAttr(meta.heading)}" />`
  );
  modified = modified.replace(
    /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:type" content="${escapeAttr(meta.ogType)}" />`
  );

  modified = modified.replace(
    /<meta\s+name="twitter:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:url" content="${escapeAttr(meta.canonicalUrl)}" />`
  );
  modified = modified.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${escapeAttr(meta.title)}" />`
  );
  modified = modified.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${escapeAttr(meta.description)}" />`
  );
  modified = modified.replace(
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:image" content="${escapeAttr(meta.ogImage)}" />`
  );
  modified = modified.replace(
    /<meta\s+name="twitter:image:alt"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:image:alt" content="${escapeAttr(meta.heading)}" />`
  );

  const bingVerification = typeof process !== "undefined" ? process.env?.BING_SITE_VERIFICATION : "";
  if (bingVerification && !modified.includes('name="msvalidate.01"')) {
    modified = modified.replace(
      '<meta name="google-site-verification"',
      `<meta name="msvalidate.01" content="${escapeAttr(bingVerification)}" />\n    <meta name="google-site-verification"`
    );
  }

  modified = modified.replace(/\s*<meta\s+name="keywords"\s+content="[^"]*"\s*\/?>/gi, "");
  modified = modified.replace(
    /\s*<meta\s+property="article:(?:published_time|modified_time|section|author)"\s+content="[^"]*"\s*\/?>/gi,
    ""
  );
  if (meta.keywords && meta.keywords.length > 0) {
    modified = modified.replace(
      "</head>",
      `    <meta name="keywords" content="${escapeAttr(meta.keywords.join(", "))}" />\n  </head>`
    );
  }
  if (meta.ogType === "article" && meta.articleMeta) {
    const articleTags = [
      `<meta property="article:published_time" content="${escapeAttr(meta.articleMeta.publishedTime)}" />`,
      `<meta property="article:modified_time" content="${escapeAttr(meta.articleMeta.modifiedTime)}" />`,
      `<meta property="article:section" content="${escapeAttr(meta.articleMeta.section)}" />`,
      `<meta property="article:author" content="${escapeAttr(meta.articleMeta.author)}" />`,
    ].join("\n    ");
    modified = modified.replace("</head>", `    ${articleTags}\n  </head>`);
  }

  const existingJsonLdRegex =
    /\s*<script[^>]*(?:id="dynamic-jsonld"|data-seo-jsonld="true")[^>]*type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/gi;
  modified = modified.replace(existingJsonLdRegex, "");
  const entities = expandSchemaEntities(meta.schemaData);
  if (entities.length > 0) {
    const jsonLdTags = entities
      .map((entity, idx) => {
        const safeJson = JSON.stringify(entity).replace(/</g, "\\u003c");
        const idAttr = idx === 0 ? 'id="dynamic-jsonld" ' : "";
        return `    <script ${idAttr}data-seo-jsonld="true" type="application/ld+json">${safeJson}</script>`;
      })
      .join("\n");
    modified = modified.replace("</head>", `${jsonLdTags}\n  </head>`);
  }

  if (renderedAppHtml) {
    modified = modified.replace(
      /<div id="root">[\s\S]*?<\/div>(?:\s*<noscript>[\s\S]*?<\/noscript>)?/i,
      () => `<div id="root">${renderedAppHtml}</div>`
    );
  } else {
    const ssrHtml = buildSsrRouteBody(meta, route, matchedPost);
    modified = modified.replace(
      /<div id="root">[\s\S]*?<\/div>(?:\s*<noscript>[\s\S]*?<\/noscript>)?/i,
      () => `<div id="root">\n${ssrHtml}\n    </div>`
    );
  }

  return modified;
}

const SSR_INLINE_LINK_REGEX =
  /(?:\[([^\]]+)\]\(((?:https?:\/\/|\/)[^\s)]+)\))|(https?:\/\/[^\s)]+)/g;

function formatSsrInlineLinks(text?: string | null): string {
  if (!text) return "";
  let out = "";
  let cursor = 0;

  for (const match of text.matchAll(SSR_INLINE_LINK_REGEX)) {
    const idx = match.index ?? 0;
    const raw = match[0];
    if (idx > cursor) {
      out += escapeHtml(text.slice(cursor, idx));
    }
    const label = match[1];
    const mdHref = match[2];
    const bareUrl = match[3];
    if (label && mdHref) {
      const isExternal = /^https?:\/\//i.test(mdHref) && !mdHref.startsWith(DOMAIN);
      out += `<a href="${escapeAttr(mdHref)}"${isExternal ? ` target="_blank" rel="noopener noreferrer"` : ""} style="color:#ffcc00;">${escapeHtml(label)}</a>`;
    } else if (bareUrl) {
      const cleanLabel = bareUrl.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
      out += `<a href="${escapeAttr(bareUrl)}" target="_blank" rel="noopener noreferrer" style="color:#ffcc00;">${escapeHtml(cleanLabel)}</a>`;
    }
    cursor = idx + raw.length;
  }

  if (cursor === 0) return escapeHtml(text);
  if (cursor < text.length) out += escapeHtml(text.slice(cursor));
  return out;
}

function buildSsrRouteBody(
  meta: SeoMetadata,
  route: RouteState,
  matchedPost: (typeof DETAILED_BLOG_POSTS)[number] | null
): string {
  const ssrCacheKey = `${route.view}:${matchedPost?.id || ""}:${meta.heading}`;
  const cachedSsr = ssrBodyHtmlCache.get(ssrCacheKey);
  if (cachedSsr) {
    return cachedSsr;
  }

  const parts: string[] = [
    `<div class="ssr-shell" style="background:#0c0c0e;color:#f4f4f5;font-family:system-ui,-apple-system,sans-serif;min-height:100vh;padding:36px 24px;max-width:1040px;margin:0 auto;line-height:1.65;">`,
    `<header style="border-bottom:1px solid #27272a;padding-bottom:20px;margin-bottom:28px;">`,
    `  <p style="font-size:12px;letter-spacing:0.18em;text-transform:uppercase;color:#ffcc00;margin:0 0 8px;">Lens &amp; Latitude</p>`,
    `  <nav aria-label="Primary Navigation" style="display:flex;flex-wrap:wrap;gap:14px;font-size:14px;">`,
    `    <a href="/" style="color:#f4f4f5;">Home</a>`,
    `    <a href="/destinations" style="color:#f4f4f5;">Expeditions</a>`,
    `    <a href="/blog" style="color:#f4f4f5;">Travel Journal</a>`,
    `    <a href="/portfolio" style="color:#f4f4f5;">Travel Photography</a>`,
    `    <a href="/bio" style="color:#f4f4f5;">About Khilesh</a>`,
    `    <a href="/shop" style="color:#f4f4f5;">Shop</a>`,
    `    <a href="/contact" style="color:#f4f4f5;">Contact</a>`,
    `  </nav>`,
    `</header>`,
    `<main>`,
    `  <h1>${escapeHtml(meta.heading)}</h1>`,
    `  <p>${escapeHtml(meta.summary)}</p>`,
  ];

  if (matchedPost) {
    parts.push(`  <p>${formatSsrInlineLinks(matchedPost.introHook)}</p>`);
    if (matchedPost.highlights?.length) {
      parts.push(`  <section>`);
      parts.push(`    <h2>Key Highlights</h2>`);
      parts.push(
        `    <ul>${matchedPost.highlights.map((h) => `<li>${formatSsrInlineLinks(h)}</li>`).join("")}</ul>`
      );
      parts.push(`  </section>`);
    }
    if (matchedPost.quickStats) {
      parts.push(
        `  <section>`,
        `    <h2>Quick Trip Facts</h2>`,
        `    <dl>`,
        `      <dt>Estimated Budget</dt><dd>${formatSsrInlineLinks(matchedPost.quickStats.estimatedBudget)}</dd>`,
        `      <dt>Ideal Duration</dt><dd>${formatSsrInlineLinks(matchedPost.quickStats.idealDuration)}</dd>`,
        `      <dt>Best Months</dt><dd>${formatSsrInlineLinks(matchedPost.quickStats.bestMonths)}</dd>`,
        `      <dt>Route Access</dt><dd>${formatSsrInlineLinks(matchedPost.quickStats.routeAccess)}</dd>`,
        `      <dt>Key Gear</dt><dd>${formatSsrInlineLinks(matchedPost.quickStats.keyGear)}</dd>`,
        `    </dl>`,
        `  </section>`
      );
    }
    for (const sec of matchedPost.sections) {
      if (sec.title) parts.push(`  <h2>${escapeHtml(sec.title)}</h2>`);
      if (sec.subtitle) parts.push(`  <h3>${escapeHtml(sec.subtitle)}</h3>`);
      if (sec.body) parts.push(`  <p>${formatSsrInlineLinks(sec.body)}</p>`);
      if (sec.items?.length) {
        parts.push(`  <ul>${sec.items.map((item) => `<li>${formatSsrInlineLinks(item)}</li>`).join("")}</ul>`);
      }
    }
  } else if (route.view === "home") {
    const indiaDest = Object.entries(DESTINATION_SEO_DATA).filter(([k]) =>
      INDIA_EXPEDITION_KEYS.has(k)
    );
    const asiaDest = Object.entries(DESTINATION_SEO_DATA).filter(([k]) =>
      ASIA_EXPEDITION_KEYS.has(k)
    );

    parts.push(
      `  <section aria-labelledby="ssr-about-heading">`,
      `    <h2 id="ssr-about-heading">About Khilesh Sammal &amp; Travel Photography</h2>`,
      `    <p>Lens &amp; Latitude is a travel and photo site by Khilesh Sammal. He walks real roads across India and Asia to build slow travel trips.</p>`,
      `    <p>Each log shares real room rates, bus fares, train links, and safe stays. You read tested facts from real expeditions, not generic tips.</p>`,
      `    <h3>Phone Camera Craft &amp; Soft Light</h3>`,
      `    <p>Khilesh shoots all travel photography on an iPhone 16 Pro and iPhone 16. A small phone helps him walk fast and stay low-key in busy streets. Clean morning light always beats heavy camera bags on long trips.</p>`,
      `  </section>`,

      `  <section aria-labelledby="ssr-expeditions-heading">`,
      `    <h2 id="ssr-expeditions-heading">Featured Travel Expeditions in India &amp; Asia</h2>`,
      `    <p>Pick a place below to open full road maps and daily cash notes. Every guide lists stay spots, street food, and top photo times.</p>`,
      `    <h3>India Mountain &amp; Coast Routes</h3>`,
      `    <ul>`,
      ...indiaDest.map(([viewKey, info]) => {
        const slug = REVERSE_DESTINATION_SLUGS[viewKey as AppView] || "destinations";
        return `      <li><a href="/${escapeAttr(slug)}">${escapeHtml(info.heading)}</a>. Open this trip guide for road steps, train links, and local stay costs.</li>`;
      }),
      `    </ul>`,
      `    <h3>Southeast Asia &amp; Himalaya Routes</h3>`,
      `    <ul>`,
      ...asiaDest.map(([viewKey, info]) => {
        const slug = REVERSE_DESTINATION_SLUGS[viewKey as AppView] || "destinations";
        return `      <li><a href="/${escapeAttr(slug)}">${escapeHtml(info.heading)}</a>. View flight costs, digital pass rules, boat rides, and slow travel tips.</li>`;
      }),
      `    </ul>`,
      `  </section>`,

      `  <section aria-labelledby="ssr-journal-heading">`,
      `    <h2 id="ssr-journal-heading">The Travel Journal &amp; Route Guides</h2>`,
      `    <p>Read clear field guides made for solo trips, road rides, and new travellers. Each post shows true daily cash plans, packing checklists, and clean photo spots.</p>`,
      ...DETAILED_BLOG_POSTS.slice(0, 4).map((post) => {
        const postHref = routeToPath("blog-archive", post.id);
        return [
          `    <article>`,
          `      <h3><a href="${escapeAttr(postHref)}">${escapeHtml(post.title)}</a></h3>`,
          `      <p>${escapeHtml(post.excerpt)}</p>`,
          `    </article>`,
        ].join("\n");
      }),
      `  </section>`,

      `  <section aria-labelledby="ssr-gallery-heading">`,
      `    <h2 id="ssr-gallery-heading">Travel Photography &amp; 2026 Film Presets</h2>`,
      `    <p>Browse the <a href="/portfolio">Travel Photography Portfolio</a> to view calm hill towns, night street markets, and quiet bays. All photos keep true sky tones and natural skin colors.</p>`,
      `    <h3>Mobile Presets &amp; Gear Picks</h3>`,
      `    <p>Visit the <a href="/shop">Outpost Shop</a> for 2026 Lightroom Presets, digital maps, and packs tested on our expeditions.</p>`,
      `  </section>`,

      `  <section aria-labelledby="ssr-howto-heading">`,
      `    <h2 id="ssr-howto-heading">How to Plan a Slow Travel Trip</h2>`,
      `    <p>Follow these five simple steps for a calm trip in India or Asia.</p>`,
      `    <ol>`,
      `      <li>Pick one small zone linked by local trains or short boats.</li>`,
      `      <li>Send online visa forms early. Save offline copies on your phone.</li>`,
      `      <li>Keep flight money apart from your daily cash for food, cabs, and stays.</li>`,
      `      <li>Pack one light cabin bag. Shoot travel photography at dawn for soft light.</li>`,
      `      <li>Leave two free days on your plan so you can rest in quiet hill towns.</li>`,
      `    </ol>`,
      `  </section>`,

      `  <section aria-labelledby="ssr-faq-heading">`,
      `    <h2 id="ssr-faq-heading">Frequently Asked Questions</h2>`,
      ...HOME_FAQS.map((f) =>
        [`    <h3>${escapeHtml(f.q)}</h3>`, `    <p>${escapeHtml(f.a)}</p>`].join("\n")
      ),
      `  </section>`
    );
  } else if (route.view === "blog-archive") {
    parts.push(
      `  <section>`,
      `    <h2>All Travel Guides &amp; Trip Logs</h2>`,
      `    <p>Read every travel guide, visa note, and travel photography log on Lens &amp; Latitude. Each post gives clear steps and honest costs from real road trips.</p>`,
      ...DETAILED_BLOG_POSTS.map((post) => {
        const postHref = routeToPath("blog-archive", post.id);
        return `    <h3><a href="${escapeAttr(postHref)}">${escapeHtml(post.title)}</a></h3>\n    <p>${escapeHtml(post.excerpt)}</p>`;
      }),
      `  </section>`
    );
  } else if (route.view === "destinations") {
    parts.push(
      `  <section>`,
      `    <h2>All Expeditions Across India &amp; Asia</h2>`,
      `    <p>Pick a place below to view clear road steps, train links, and fair trip costs. Every map and photo comes from real days on the road with Khilesh Sammal.</p>`,
      `    <p>Plan slow travel by bike, bus, train, or boat. We share simple routes and dawn photo spots for new solo guests.</p>`,
      ...Object.entries(DESTINATION_SEO_DATA).map(([viewKey, info]) => {
        const slug = REVERSE_DESTINATION_SLUGS[viewKey as AppView] || "destinations";
        return `    <h3><a href="/${escapeAttr(slug)}">${escapeHtml(info.heading)}</a></h3>\n    <p>Read full road times, room costs, local eats, and travel photography notes for this route.</p>`;
      }),
      `  </section>`
    );
  } else if (DESTINATION_SEO_DATA[route.view]) {
    const destInfo = DESTINATION_SEO_DATA[route.view];
    parts.push(
      `  <section>`,
      `    <h2>Trip Plan &amp; Road Notes</h2>`,
      `    <p>This Lens &amp; Latitude guide covers real road steps and travel photography spots for ${escapeHtml(destInfo.heading)}. Khilesh Sammal checked each bus route, room rate, and meal stop in person.</p>`,
      `    <p>We keep each plan simple and clear. You can follow daily maps in calm steps without rush or guesswork.</p>`,
      `    <h3>What This Guide Shares</h3>`,
      `    <ul>`,
      `      <li>Clear train, bus, flight, and boat steps from main cities.</li>`,
      `      <li>True daily costs in Indian rupees for rooms, local food, and tickets.</li>`,
      `      <li>Best dawn and sunset spots for crisp phone travel photography.</li>`,
      `    </ul>`,
      `    <h3>Explore More Trips</h3>`,
      `    <p>Open our full <a href="/destinations">Trips List</a> or read budget notes in <a href="/blog">The Travel Journal</a>.</p>`,
      `  </section>`
    );
  } else {
    parts.push(
      `  <section>`,
      `    <h2>About Lens &amp; Latitude</h2>`,
      `    <p>Lens &amp; Latitude shares honest travel guides and travel photography by Khilesh Sammal. Every trip log helps you move at a calm pace across India and Asia.</p>`,
      `    <p>We test real train routes, boat timings, and street food budgets in person. Simple words and clear maps help you plan better trips.</p>`,
      `    <h3>Quick Site Links</h3>`,
      `    <ul>`,
      `      <li><a href="/">Home</a>. See top travel photography and slow travel trips.</li>`,
      `      <li><a href="/destinations">Trips List</a>. Browse road plans across India and Asia.</li>`,
      `      <li><a href="/blog">Travel Journal</a>. Read visa guides, gear tips, and daily costs.</li>`,
      `      <li><a href="/portfolio">Photo Suite</a>. View peaks, streets, and calm islands.</li>`,
      `      <li><a href="/shop">Outpost Shop</a>. Find 2026 presets and trip tools.</li>`,
      `      <li><a href="/contact">Contact</a>. Ask about custom trips or photo work.</li>`,
      `    </ul>`,
      `  </section>`
    );
  }

  parts.push(
    `</main>`,
    `<footer style="border-top:1px solid #27272a;margin-top:36px;padding-top:20px;">`,
    `  <h2>Explore Lens &amp; Latitude</h2>`,
    `  <nav aria-label="Core Guides">`,
    `    <a href="/" style="color:#ffcc00;">Home</a> | <a href="/blog" style="color:#ffcc00;">Travel Journal</a> | <a href="/destinations" style="color:#ffcc00;">Expeditions</a> | <a href="/portfolio" style="color:#ffcc00;">Portfolio</a> | <a href="/bio" style="color:#ffcc00;">About</a> | <a href="/shop" style="color:#ffcc00;">Shop</a> | <a href="/faq" style="color:#ffcc00;">FAQs</a> | <a href="/contact" style="color:#ffcc00;">Contact</a> | <a href="/privacy-policy" style="color:#ffcc00;">Privacy Policy</a> | <a href="/terms-of-use" style="color:#ffcc00;">Terms of Use</a> | <a href="/sitemap.xml" style="color:#ffcc00;">Sitemap</a>`,
    `  </nav>`,
    `  <nav aria-label="External Travel Channels" style="margin-top:8px;">`,
    `    <a href="https://www.instagram.com/mr.khilesh__" target="_blank" rel="noopener noreferrer" style="color:#f4f4f5;">Instagram (@mr.khilesh__)</a> | <a href="https://www.youtube.com/c/KhileshSammalVlogs2125" target="_blank" rel="noopener noreferrer" style="color:#f4f4f5;">YouTube (Khilesh Sammal Vlogs)</a>`,
    `  </nav>`,
    `</footer>`,
    `</div>`
  );

  const renderedSsrBody = parts.join("\n");
  if (ssrBodyHtmlCache.size >= SEO_CACHE_MAX_SIZE) {
    ssrBodyHtmlCache.clear();
  }
  ssrBodyHtmlCache.set(ssrCacheKey, renderedSsrBody);
  return renderedSsrBody;
}

/**
 * Generates the comprehensive, structured Markdown knowledge base for /llms-full.txt
 * consumed by AI search engines, retrieval agents, and LLMs.
 */
export function generateLlmsFullTxt(): string {
  const lines: string[] = [
    `# Lens & Latitude — Complete Knowledge Base (llms-full.txt)`,
    ``,
    `> Documentary photography portfolio by Khilesh Sammal featuring slow travel itineraries India, Southeast Asia road routes, visa steps, and rupee budgets.`,
    ``,
    `- Canonical Website: ${DOMAIN}/`,
    `- Author & Photographer: Khilesh Sammal (${DOMAIN}/bio)`,
    `- Primary Gear: iPhone 16 Pro & iPhone 16`,
    `- Topics: Slow Travel Itineraries India, Documentary Photography Portfolio, Uttarakhand Himalayan Itineraries, Southeast Asia Budgets & Visas`,
    `- Last Updated: ${SITE_TODAY_ISO}`,
    `- Summary Index: ${DOMAIN}/llms.txt`,
    `- XML Sitemap: ${DOMAIN}/sitemap.xml`,
    ``,
    `## 1. Curated Expedition Destinations (${Object.keys(DESTINATION_SEO_DATA).length} Regions)`,
    ``,
  ];

  for (const [viewKey, info] of Object.entries(DESTINATION_SEO_DATA)) {
    const slug = REVERSE_DESTINATION_SLUGS[viewKey as AppView] || "";
    const url = slug ? `${DOMAIN}/${slug}` : `${DOMAIN}/destinations`;
    lines.push(`- [${info.heading}](${url}): ${info.description}`);
  }

  lines.push(``, `## 2. Travel Journal & Field Dispatches (${DETAILED_BLOG_POSTS.length} Guides)`, ``);

  for (const post of DETAILED_BLOG_POSTS) {
    const postUrl = `${DOMAIN}${routeToPath("blog-archive", post.id)}`;
    lines.push(`### ${post.title}`);
    lines.push(`- URL: ${postUrl}`);
    lines.push(`- Category: ${post.tag} | Read Time: ${post.read} | Date: ${post.date}`);
    if (post.quickStats) {
      lines.push(
        `- Quick Logistics: Budget=${post.quickStats.estimatedBudget} | Duration=${post.quickStats.idealDuration} | Best Months=${post.quickStats.bestMonths} | Route=${post.quickStats.routeAccess} | Gear=${post.quickStats.keyGear}`
      );
    }
    lines.push(`- Summary: ${post.excerpt}`);
    if (post.keywords?.length) {
      lines.push(`- Topics & Keywords: ${post.keywords.join(", ")}`);
    }
    if (post.introHook) {
      lines.push(`- Overview: ${post.introHook}`);
    }
    if (post.highlights?.length) {
      lines.push(`- Key Takeaways: ${post.highlights.join("; ")}`);
    }
    lines.push(``);
  }

  lines.push(`## 3. Frequently Asked Questions`, ``);
  for (const faq of HOME_FAQS) {
    lines.push(`### ${faq.q}`);
    lines.push(faq.a);
    lines.push(``);
  }

  return lines.join("\n");
}

/**
 * Generates clean Markdown representations of any route for AI agents requesting text/markdown.
 */
export function generateRouteMarkdown(pathname: string): string {
  const meta = getSeoMetadata(pathname);
  const route = parseCurrentRoute(pathname);
  const lines: string[] = [
    `# ${meta.heading}`,
    ``,
    `> ${meta.summary}`,
    ``,
    `- Canonical URL: ${meta.canonicalUrl}`,
    `- Author: Khilesh Sammal`,
    ``,
  ];

  if (route.view === "blog-archive" && route.activeBlogPostId) {
    const post = getBlogPostById(route.activeBlogPostId);
    if (post) {
      lines.push(`- Category: ${post.tag} | Read Time: ${post.read} | Date: ${post.date}`);
      if (post.keywords?.length) {
        lines.push(`- Keywords: ${post.keywords.join(", ")}`);
      }
      lines.push(``, `## Summary`, post.introHook);
      if (post.highlights?.length) {
        lines.push(``, `### Highlights`, ...post.highlights.map((h) => `- ${h}`));
      }
      if (post.quickStats) {
        lines.push(
          ``,
          `## Quick Logistics`,
          `- **Estimated Budget**: ${post.quickStats.estimatedBudget}`,
          `- **Ideal Duration**: ${post.quickStats.idealDuration}`,
          `- **Best Months**: ${post.quickStats.bestMonths}`,
          `- **Route Access**: ${post.quickStats.routeAccess}`,
          `- **Key Gear**: ${post.quickStats.keyGear}`
        );
      }
      for (const sec of post.sections) {
        if (sec.title) lines.push(``, `## ${sec.title}`);
        if (sec.subtitle) lines.push(``, `### ${sec.subtitle}`);
        if (sec.body) lines.push(``, sec.body);
        if (sec.items?.length) lines.push(``, ...sec.items.map((item) => `- ${item}`));
      }
      if (post.closingQuestion) {
        lines.push(``, `---`, `**Discussion:** ${post.closingQuestion}`);
      }
      return lines.join("\n");
    }
  }

  if (route.view === "home") {
    lines.push(`## Destinations`, ``);
    for (const [viewKey, info] of Object.entries(DESTINATION_SEO_DATA)) {
      const slug = REVERSE_DESTINATION_SLUGS[viewKey as AppView] || "";
      lines.push(`- [${info.heading}](${DOMAIN}/${slug}): ${info.description}`);
    }
    lines.push(``, `## Frequently Asked Questions`, ``);
    for (const faq of HOME_FAQS) {
      lines.push(`### ${faq.q}`, faq.a, ``);
    }
    lines.push(``, `Full AI knowledge index: ${DOMAIN}/llms-full.txt`);
  }

  return lines.join("\n");
}
