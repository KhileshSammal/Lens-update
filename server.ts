import express from "express";
import path from "path";
import fs from "fs";
import zlib from "node:zlib";
import { pathToFileURL } from "node:url";
import { createServer as createViteServer } from "vite";
import Stripe from "stripe";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import {
  isKnownRoute,
  getSeoMetadata,
  DESTINATION_SEO_DATA,
  REVERSE_DESTINATION_SLUGS,
  AppView,
} from "./src/utils/routerSeo";
import {
  injectSeoTagsIntoHtml,
  generateLlmsFullTxt,
  generateRouteMarkdown,
} from "./src/utils/ssrSeo";
import { DETAILED_BLOG_POSTS } from "./src/blogData";
import { AUTHORITATIVE_CATALOG, computeAuthoritativeOrder } from "./src/data/catalogPrices";

// Load environment variables from .env (such as GEMINI_API_KEY, STRIPE_SECRET_KEY)
dotenv.config();

const ADMIN_EMAIL = "khileshsammal.work@gmail.com";
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Cached service clients (initialized lazily on first request so startup stays fast)
let stripeClient: Stripe | null = null;
let aiClient: GoogleGenAI | null = null;
// Memoized /llms-full.txt payload (content is static at runtime, so we build it only once)
let cachedLlmsFullTxt: string | null = null;

function getSupabaseServerConfig(): { url: string; key: string; host: string } {
  const url = (process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL || "").trim();
  const key = (
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.SUPABASE_ANON_KEY ||
    process.env.VITE_SUPABASE_ANON_KEY ||
    ""
  ).trim();
  const isValid =
    Boolean(url) &&
    Boolean(key) &&
    !url.includes("YOUR_PROJECT_REF") &&
    !key.includes("YOUR_SUPABASE_");

  let host = "Not configured";
  if (isValid) {
    try {
      host = new URL(url).host;
    } catch {
      host = "Configured";
    }
  }
  return {
    url: isValid ? url : "",
    key: isValid ? key : "",
    host,
  };
}

let supabaseServerClient: SupabaseClient | null = null;

/**
 * Returns the cached server-side Supabase client used by /api/admin/* routes
 * to verify Supabase Bearer access tokens cleanly against Supabase Auth.
 */
function getSupabaseAdminClient(): SupabaseClient | null {
  const { url, key } = getSupabaseServerConfig();
  if (!url || !key) {
    return null;
  }
  if (!supabaseServerClient) {
    supabaseServerClient = createClient(url, key, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    });
  }
  return supabaseServerClient;
}

/**
 * Lazily creates and caches the Stripe SDK client if a valid secret key is configured.
 */
function getStripeClient(): Stripe | null {
  const key = (process.env.STRIPE_SECRET_KEY || "").trim();
  if (!key || key === "null" || key === "YOUR_STRIPE_SECRET_KEY") {
    return null;
  }
  if (!stripeClient) {
    stripeClient = new Stripe(key);
  }
  return stripeClient;
}

/**
 * Lazily creates and caches the Google GenAI client if GEMINI_API_KEY is available.
 */
function getAiClient(): GoogleGenAI | null {
  const key = (process.env.GEMINI_API_KEY || "").trim();
  if (!key || key === "null") {
    return null;
  }
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

/**
 * Finds the first file path that exists on disk from a list of candidate relative paths.
 * Used to serve static discovery files (robots.txt, sitemap.xml, ads.txt, etc.) in both dev and prod.
 */
function resolveExistingFile(relativeCandidates: string[]): string | null {
  const rootDir = process.cwd();
  for (const relPath of relativeCandidates) {
    const fullPath = path.join(rootDir, relPath);
    if (fs.existsSync(fullPath)) {
      return fullPath;
    }
  }
  return null;
}

/**
 * Provides deterministic, accurate travel advice when Gemini API is unconfigured or unavailable.
 * Shared across both the "missing API key" branch and the error fallback branch.
 */
function getFallbackAdvisorReply(query: string): string {
  const lowerQ = query.toLowerCase();
  if (
    lowerQ.includes("bike") ||
    lowerQ.includes("nainital") ||
    lowerQ.includes("bhimtal") ||
    lowerQ.includes("patal") ||
    lowerQ.includes("kathgodam") ||
    lowerQ.includes("rent")
  ) {
    return "For exploring Nainital, Bhimtal, and the subterranean Patal Bhuvaneshwar caves, pick up a rental bike directly from Kathgodam via Uttarakhand Bike Rental (https://uttarakhandbikerental.in/) for reliable mountain road transit.";
  }
  if (lowerQ.includes("camera") || lowerQ.includes("gear") || lowerQ.includes("lens")) {
    return "Khilesh travels light and shoots every trip on an iPhone 16 Pro and iPhone 16—paired with a compact power bank, waterproof pouch for coastal boat rides, and Lightroom mobile presets.";
  }
  if (lowerQ.includes("pack") || lowerQ.includes("weather")) {
    return "Pack breathable merino base layers, lightweight rain shells, quick-dry pants, and dry sacks for camera electronics when trekking remote regions.";
  }
  return "Lens & Latitude field dispatches cover slow-travel routes across Uttarakhand (Nainital, Bhimtal, Patal Bhuvaneshwar), Thailand, Vietnam, and Malaysia.";
}

/**
 * Creates a bounded in-memory sliding-window IP rate limiter.
 * Prevents brute-force or automated floods while capping memory usage at `maxEntries`.
 */
function createRateLimiter(maxRequests: number, windowMs: number, maxEntries = 5000) {
  const hits = new Map<string, { count: number; resetAt: number }>();

  return (req: express.Request, res: express.Response, next: express.NextFunction) => {
    const now = Date.now();
    const ip = (req.ip || req.socket.remoteAddress || "unknown").slice(0, 64);

    // Step 1: Prune expired entries whenever the map grows large
    if (hits.size >= maxEntries) {
      for (const [key, entry] of hits.entries()) {
        if (entry.resetAt <= now) {
          hits.delete(key);
        }
      }
      // Step 2: If still full during an active burst of unique IPs, evict oldest keys (FIFO)
      while (hits.size >= maxEntries) {
        const oldestKey = hits.keys().next().value;
        if (!oldestKey) break;
        hits.delete(oldestKey);
      }
    }

    const current = hits.get(ip);
    if (!current || current.resetAt <= now) {
      hits.set(ip, { count: 1, resetAt: now + windowMs });
      return next();
    }

    if (current.count >= maxRequests) {
      const retrySec = Math.max(1, Math.ceil((current.resetAt - now) / 1000));
      res.setHeader("Retry-After", String(retrySec));
      return res.status(429).json({
        error: "Too many requests. Please wait a moment and try again.",
      });
    }

    current.count += 1;
    return next();
  };
}

/**
 * Handles canonical URL 301 redirects and content negotiation for AI agents requesting Markdown (`text/markdown`).
 * Returns `true` if this helper already sent the response, or `false` if normal HTML rendering should continue.
 */
function handleSeoRedirectAndMarkdown(
  req: express.Request,
  res: express.Response,
  normalizedReqPath: string,
  known: boolean,
  seoMeta: ReturnType<typeof getSeoMetadata>,
  enableCacheHeaders: boolean
): boolean {
  // Redirect trailing-slash or duplicate-topic URLs permanently (HTTP 301) to their canonical path
  if (known && req.path !== seoMeta.canonicalPath && req.path !== "/index.html") {
    res.redirect(301, seoMeta.canonicalPath);
    return true;
  }

  // Advertise /llms.txt and /llms-full.txt discovery headers for AI crawlers
  res.setHeader(
    "Link",
    `<https://lensandlattitude.in/llms.txt>; rel="alternate"; type="text/markdown", <https://lensandlattitude.in/llms-full.txt>; rel="alternate"; type="text/markdown"`
  );

  // Serve raw Markdown if requested via `?format=markdown` or explicit `Accept: text/markdown`
  const acceptHeader = req.get("accept") || "";
  const wantsMarkdown =
    req.query?.format === "markdown" ||
    (acceptHeader.includes("text/markdown") && !acceptHeader.includes("text/html"));

  if (wantsMarkdown && known) {
    const headers: Record<string, string> = {
      "Content-Type": "text/markdown; charset=utf-8",
      "X-Robots-Tag": seoMeta.robots,
    };
    if (enableCacheHeaders) {
      headers["Cache-Control"] = "public, max-age=3600, stale-while-revalidate=86400";
    }
    res.status(200).set(headers).send(generateRouteMarkdown(normalizedReqPath));
    return true;
  }

  return false;
}

/**
 * Boots the unified full-stack Express + Vite/Production server on port 3000.
 */
async function startServer() {
  const app = express();
  const PORT = 3000;
  const isProduction = process.env.NODE_ENV === "production";

  // Hide Express version header and trust the first proxy hop for accurate rate-limit IPs
  app.disable("x-powered-by");
  app.set("trust proxy", 1);

  // Global security headers middleware applied to every HTTP response
  app.use((req, res, next) => {
    const reqHost = (req.get("host") || "").split(":")[0].toLowerCase();
    const forwardedProto = (req.get("x-forwarded-proto") || "").split(",")[0].trim().toLowerCase();
    if (
      isProduction &&
      (reqHost === "lensandlattitude.in" || reqHost === "www.lensandlattitude.in") &&
      (forwardedProto === "http" || (!forwardedProto && !req.secure))
    ) {
      return res.redirect(301, `https://${req.get("host")}${req.originalUrl}`);
    }

    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("X-Frame-Options", "SAMEORIGIN");
    res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
    res.setHeader("X-DNS-Prefetch-Control", "off");
    res.setHeader("X-Permitted-Cross-Domain-Policies", "none");
    res.setHeader("Cross-Origin-Opener-Policy", "same-origin-allow-popups");
    res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=()");

    // Lock down API endpoints against browser caching, framing, or search indexing
    if (req.path.startsWith("/api/")) {
      res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate");
      res.setHeader("Content-Security-Policy", "default-src 'none'; frame-ancestors 'none'");
      res.setHeader("X-Robots-Tag", "noindex, nofollow");
      res.setHeader("Cross-Origin-Resource-Policy", "same-origin");
      res.setHeader("Vary", "Origin");
    } else if (isProduction) {
      res.setHeader("Content-Security-Policy", "upgrade-insecure-requests");
    }
    if (isProduction) {
      res.setHeader("Strict-Transport-Security", "max-age=31536000; includeSubDomains; preload");
    }
    next();
  });

  // Zero-dependency Brotli / Gzip response compression for production text, JSON, JS, CSS, XML & SVG payloads
  const COMPRESSIBLE_TYPE_REGEX =
    /^(?:text\/|application\/(?:javascript|x-javascript|ecmascript|json|xml|rss\+xml|atom\+xml|ld\+json)|image\/svg\+xml)/i;

  if (isProduction) {
    app.use((req, res, next) => {
      if (req.method === "HEAD" || req.headers.range) {
        return next();
      }
      const acceptEncoding = String(req.headers["accept-encoding"] || "").toLowerCase();
      const encoding: "br" | "gzip" | null = acceptEncoding.includes("br")
        ? "br"
        : acceptEncoding.includes("gzip")
          ? "gzip"
          : null;

      if (!encoding) {
        return next();
      }

      const origWrite = res.write.bind(res);
      const origEnd = res.end.bind(res);
      let decided = false;
      let compressor: zlib.BrotliCompress | zlib.Gzip | null = null;

      const decideCompression = (singleChunkSize: number | null) => {
        if (decided) return;
        decided = true;

        const status = res.statusCode;
        if (status === 204 || status === 206 || status === 304) return;
        if (res.getHeader("content-encoding")) return;

        const contentType = String(res.getHeader("content-type") || "");
        if (!COMPRESSIBLE_TYPE_REGEX.test(contentType)) return;

        const rawLen = res.getHeader("content-length");
        const parsedLen = rawLen !== undefined ? Number(rawLen) : singleChunkSize;
        if (parsedLen !== null && Number.isFinite(parsedLen) && parsedLen < 1024) {
          return;
        }

        const etag = res.getHeader("etag");
        if (typeof etag === "string" && !etag.startsWith("W/")) {
          res.setHeader("ETag", `W/${etag}`);
        }
        res.vary("Accept-Encoding");
        res.removeHeader("Content-Length");
        res.setHeader("Content-Encoding", encoding);

        compressor =
          encoding === "br"
            ? zlib.createBrotliCompress({
                params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 4 },
              })
            : zlib.createGzip({ level: 6 });

        compressor.on("data", (compressedChunk: Buffer) => {
          origWrite(compressedChunk);
        });
        compressor.on("end", () => {
          origEnd();
        });
        compressor.on("error", () => {
          compressor = null;
          origEnd();
        });
      };

      res.write = ((chunk: any, enc?: any, cb?: any): boolean => {
        if (!decided) {
          decideCompression(null);
        }
        if (compressor) {
          return compressor.write(chunk, enc, cb);
        }
        return origWrite(chunk, enc, cb);
      }) as typeof res.write;

      res.end = ((chunk?: any, enc?: any, cb?: any): typeof res => {
        let endCb = cb;
        let endEnc = enc;
        let endChunk = chunk;
        if (typeof endChunk === "function") {
          endCb = endChunk;
          endChunk = undefined;
          endEnc = undefined;
        } else if (typeof endEnc === "function") {
          endCb = endEnc;
          endEnc = undefined;
        }

        if (!decided) {
          const byteLen =
            endChunk !== undefined && endChunk !== null
              ? Buffer.isBuffer(endChunk)
                ? endChunk.length
                : Buffer.byteLength(String(endChunk), typeof endEnc === "string" ? (endEnc as BufferEncoding) : "utf8")
              : 0;
          decideCompression(byteLen);
        }

        if (compressor) {
          if (typeof endCb === "function") {
            compressor.once("end", endCb);
          }
          if (endChunk !== undefined && endChunk !== null) {
            compressor.end(endChunk, endEnc);
          } else {
            compressor.end();
          }
          return res;
        }

        return origEnd(chunk, enc, cb);
      }) as typeof res.end;

      return next();
    });
  }

  // Per-endpoint rate limiters (window = 15 minutes)
  const subscribeLimiter = createRateLimiter(12, 15 * 60 * 1000);
  const checkoutLimiter = createRateLimiter(15, 15 * 60 * 1000);
  const advisorLimiter = createRateLimiter(20, 15 * 60 * 1000);
  const adminLimiter = createRateLimiter(60, 15 * 60 * 1000);

  // Lightweight runtime counters exposed in /api/admin/overview
  const serverMetrics = {
    startedAtIso: new Date().toISOString(),
    subscribeCalls: 0,
    checkoutCalls: 0,
    advisorCalls: 0,
    adminCalls: 0,
  };

  const isTrustedHost = (hostHeader: string): boolean => {
    const hostname = hostHeader.split(":")[0].toLowerCase();
    return (
      hostname === "localhost" ||
      hostname === "127.0.0.1" ||
      hostname === "lensandlattitude.in" ||
      hostname === "www.lensandlattitude.in" ||
      hostname.endsWith(".run.app")
    );
  };

  const isPlainJsonObject = (val: unknown): val is Record<string, any> =>
    Boolean(val) && typeof val === "object" && !Array.isArray(val);

  /**
   * Express middleware protecting all /api/admin/* endpoints:
   * 1) Rejects untrusted cross-origin requests.
   * 2) Extracts and verifies the Supabase Bearer access token on the server.
   * 3) Confirms the verified email matches the single authorized ADMIN_EMAIL.
   */
  const requireAdminAuth = async (
    req: express.Request,
    res: express.Response,
    next: express.NextFunction
  ) => {
    try {
      res.setHeader("Vary", "Authorization, Origin");
      const reqOrigin = req.get("origin");
      if (reqOrigin) {
        try {
          const parsedOrigin = new URL(reqOrigin);
          if (!isTrustedHost(parsedOrigin.host)) {
            return res.status(403).json({ error: "Cross-origin request rejected." });
          }
        } catch {
          return res.status(403).json({ error: "Invalid request origin." });
        }
      }

      const authHeader = req.get("authorization") || "";
      if (!authHeader.startsWith("Bearer ")) {
        return res.status(401).json({ error: "Authentication required. Missing Bearer token." });
      }
      const idToken = authHeader.slice(7).trim();
      if (!idToken || idToken.length > 4096) {
        return res.status(401).json({ error: "Invalid authorization token format." });
      }

      const supabaseAdmin = getSupabaseAdminClient();
      if (!supabaseAdmin) {
        return res.status(503).json({ error: "Supabase authentication is not configured on the server." });
      }

      const { data, error } = await supabaseAdmin.auth.getUser(idToken);
      const user = data?.user;
      if (error || !user) {
        return res.status(401).json({ error: "Invalid or expired Supabase session token." });
      }

      const isVerified = Boolean(
        user.email_confirmed_at ||
          user.confirmed_at ||
          user.app_metadata?.provider === "google"
      );
      if (!isVerified || user.email?.toLowerCase() !== ADMIN_EMAIL) {
        return res.status(403).json({ error: "Forbidden: Administrator privileges required." });
      }

      (req as express.Request & { adminUser?: { uid: string; email: string } }).adminUser = {
        uid: user.id,
        email: user.email,
      };
      serverMetrics.adminCalls += 1;
      return next();
    } catch {
      return res.status(401).json({ error: "Invalid or expired Supabase access token." });
    }
  };

  // Cap JSON/form body sizes at 64kb to prevent oversized payload memory spikes
  app.use(express.json({ limit: "64kb" }));
  app.use(express.urlencoded({ extended: false, limit: "64kb" }));

  // ==========================================================================
  // CRAWLER, VERIFICATION & AI DISCOVERY ENDPOINTS
  // ==========================================================================

  app.get("/robots.txt", (_req, res) => {
    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.setHeader("Cache-Control", "public, max-age=86400");
    res.setHeader("X-Robots-Tag", "all");
    const target = resolveExistingFile(["public/robots.txt", "dist/robots.txt"]);
    if (target) {
      res.status(200).sendFile(target);
    } else {
      res
        .status(200)
        .send(
          "User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /checkout\nDisallow: /admin\n\nSitemap: https://lensandlattitude.in/sitemap.xml\n"
        );
    }
  });

  app.get("/sitemap.xml", (_req, res) => {
    res.setHeader("Content-Type", "application/xml; charset=utf-8");
    res.setHeader("Cache-Control", "public, max-age=3600");
    res.setHeader("X-Robots-Tag", "all");
    const target = resolveExistingFile(["public/sitemap.xml", "dist/sitemap.xml"]);
    if (target) {
      res.status(200).sendFile(target);
    } else {
      res.status(404).send("Sitemap not found");
    }
  });

  // Optional Bing IndexNow verification key file handler when INDEXNOW_KEY env var is configured
  const indexNowKey = (process.env.INDEXNOW_KEY || "").trim();
  if (indexNowKey && /^[a-zA-Z0-9-]{8,128}$/.test(indexNowKey)) {
    app.get(`/${indexNowKey}.txt`, (_req, res) => {
      res.setHeader("Content-Type", "text/plain; charset=utf-8");
      res.setHeader("Cache-Control", "public, max-age=86400");
      res.status(200).send(indexNowKey);
    });
  }

  app.get("/ads.txt", (_req, res) => {
    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.setHeader("Cache-Control", "public, max-age=86400");
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("X-Robots-Tag", "all");
    const target = resolveExistingFile(["public/ads.txt", "dist/ads.txt"]);
    if (target) {
      res.status(200).sendFile(target);
    } else {
      res.status(200).send("google.com, pub-4403028175426468, DIRECT, f08c47fec0942fa0\n");
    }
  });

  app.get(["/.well-known/ard.json", "/ard.json", "/ai-catalog.json"], (req, res) => {
    const isAiCatalogReq = req.path.includes("ai-catalog");
    const candidates = isAiCatalogReq
      ? ["public/ai-catalog.json", "dist/ai-catalog.json"]
      : [
          "public/.well-known/ard.json",
          "dist/.well-known/ard.json",
          "public/ai-catalog.json",
        ];

    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.setHeader("Cache-Control", "public, max-age=86400");
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("X-Robots-Tag", "all");

    const target = resolveExistingFile(candidates);
    if (target) {
      res.status(200).sendFile(target);
    } else {
      res.status(404).json({ error: "ARD manifest not found" });
    }
  });

  app.get(["/llms.txt", "/.well-known/llms.txt"], (_req, res) => {
    res.setHeader("Content-Type", "text/markdown; charset=utf-8");
    res.setHeader("Cache-Control", "public, max-age=86400");
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("X-Robots-Tag", "all");

    const target = resolveExistingFile(["public/llms.txt", "dist/llms.txt"]);
    if (target) {
      res.status(200).sendFile(target);
    } else {
      res
        .status(200)
        .send(
          "# Lens & Latitude\n\n> Documentary travel photography and slow-travel guides by Khilesh Sammal.\n\n## Guides\n- [Destinations](https://lensandlattitude.in/destinations): Comprehensive travel itineraries.\n- [Travel Blog](https://lensandlattitude.in/blog): Documentary field notes.\n"
        );
    }
  });

  app.get(["/llms-full.txt", "/.well-known/llms-full.txt"], (_req, res) => {
    res.setHeader("Content-Type", "text/markdown; charset=utf-8");
    res.setHeader("Cache-Control", "public, max-age=3600, stale-while-revalidate=86400");
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("X-Robots-Tag", "all");

    // Generate the full LLM Markdown knowledge base once and reuse it on subsequent hits
    if (!cachedLlmsFullTxt) {
      cachedLlmsFullTxt = generateLlmsFullTxt();
    }
    res.status(200).send(cachedLlmsFullTxt);
  });

  // ==========================================================================
  // PUBLIC API ENDPOINTS
  // ==========================================================================

  /**
   * Resolves a validated HTTP(S) origin URL for payment gateway callbacks.
   */
  function getSafeAppOrigin(req: express.Request): string {
    const configured = (process.env.APP_URL || "").trim().replace(/\/$/, "");
    if (configured) {
      try {
        const parsed = new URL(configured);
        if (parsed.protocol === "https:" || (parsed.protocol === "http:" && parsed.hostname === "localhost")) {
          return parsed.origin;
        }
      } catch {
        // Ignore invalid APP_URL env values and fall back to trusted request host
      }
    }
    const host = req.get("host");
    if (host && /^[a-zA-Z0-9.-]+(:\d+)?$/.test(host) && isTrustedHost(host)) {
      const proto = req.protocol === "https" || isProduction ? "https" : "http";
      return `${proto}://${host}`;
    }
    return isProduction ? "https://lensandlattitude.in" : "http://localhost:3000";
  }

  /**
   * POST /api/subscribe
   * Validates newsletter email addresses server-side under a 15-minute IP rate limit.
   */
  app.post("/api/subscribe", subscribeLimiter, async (req, res) => {
    res.setHeader("Content-Type", "application/json");
    serverMetrics.subscribeCalls += 1;
    try {
      if (!isPlainJsonObject(req.body)) {
        return res.status(400).json({ error: "Invalid JSON request body." });
      }
      const rawEmail = req.body.email;
      if (typeof rawEmail !== "string") {
        return res.status(400).json({ error: "Please provide a valid email address." });
      }

      const normalizedEmail = rawEmail.trim().toLowerCase().slice(0, 160);
      if (!EMAIL_REGEX.test(normalizedEmail) || normalizedEmail.length < 5) {
        return res.status(400).json({ error: "Please provide a valid email address." });
      }

      return res.status(200).json({
        success: true,
        message: "Thank you for subscribing to Lens & Latitude dispatches!",
        email: normalizedEmail,
      });
    } catch {
      return res.status(500).json({ error: "Failed to process subscription. Please try again." });
    }
  });

  /**
   * POST /api/checkout
   * Creates a hosted Stripe checkout session using authoritative server-side prices
   * (client-supplied prices are completely ignored for security).
   */
  app.post("/api/checkout", checkoutLimiter, async (req, res) => {
    res.setHeader("Content-Type", "application/json");
    serverMetrics.checkoutCalls += 1;
    try {
      if (!isPlainJsonObject(req.body)) {
        return res.status(400).json({ error: "Invalid JSON checkout payload." });
      }
      const stripe = getStripeClient();
      if (!stripe) {
        return res.status(503).json({ error: "Payment gateway is not configured." });
      }

      let order;
      try {
        order = computeAuthoritativeOrder(req.body?.items, req.body?.couponCode);
      } catch (validationError: any) {
        return res.status(400).json({
          error: validationError?.message || "Invalid checkout items.",
        });
      }

      const stripeLineItems: Stripe.Checkout.SessionCreateParams.LineItem[] = order.lines.map((line) => {
        const discountedUnitInr =
          order.discountPercent > 0
            ? Math.max(1, Math.round(line.unitPriceInr * (1 - order.discountPercent / 100)))
            : line.unitPriceInr;

        return {
          price_data: {
            currency: "inr",
            product_data: {
              name: line.name,
              images: line.image.startsWith("https://") ? [line.image] : [],
            },
            unit_amount: discountedUnitInr * 100, // Stripe expects paise (1 INR = 100 paise)
          },
          quantity: line.quantity,
        };
      });

      if (order.shippingInr > 0) {
        stripeLineItems.push({
          price_data: {
            currency: "inr",
            product_data: {
              name: "Courier Routing Fee",
            },
            unit_amount: order.shippingInr * 100,
          },
          quantity: 1,
        });
      }

      const safeOrigin = getSafeAppOrigin(req);
      const session = await stripe.checkout.sessions.create({
        payment_method_types: ["card"],
        line_items: stripeLineItems,
        mode: "payment",
        success_url: `${safeOrigin}/?success=true`,
        cancel_url: `${safeOrigin}/?canceled=true`,
      });

      return res.json({ url: session.url });
    } catch (error: any) {
      console.error("Stripe Checkout Session Creation Error:", error?.message || "Checkout error");
      return res.status(500).json({ error: "Unable to initiate Stripe checkout session right now." });
    }
  });

  /**
   * POST /api/ai/expedition-advisor
   * Answers reader travel questions using Gemini on the server (or a safe deterministic fallback).
   */
  app.post("/api/ai/expedition-advisor", advisorLimiter, async (req, res) => {
    res.setHeader("Content-Type", "application/json");
    serverMetrics.advisorCalls += 1;
    let query = "";
    try {
      if (!isPlainJsonObject(req.body)) {
        return res.status(400).json({ error: "Invalid JSON request body." });
      }
      const rawQuery = req.body.query;
      if (!rawQuery || typeof rawQuery !== "string") {
        return res.status(400).json({ error: "Please provide a travel question or destination topic." });
      }

      // Strip control characters and clamp query length before passing to Gemini
      query = rawQuery.replace(/[\u0000-\u001F\u007F]/g, " ").trim().slice(0, 400);
      if (!query) {
        return res.status(400).json({ error: "Query cannot be empty." });
      }

      const ai = getAiClient();
      if (!ai) {
        return res.status(200).json({ reply: getFallbackAdvisorReply(query) });
      }

      const interaction = await ai.interactions.create({
        model: "gemini-4-hydrogen",
        input: query,
        system_instruction:
          "You are the Lens & Latitude Travel Intelligence & Expedition Advisor for Khilesh Sammal's documentary travel platform (lensandlattitude.in). Offer concise, authentic slow-travel insights, route advice (such as recommending Uttarakhand Bike Rental at https://uttarakhandbikerental.in/ located at Kathgodam for mountain routes to Nainital, Bhimtal, Sattal, or Patal Bhuvaneshwar), camera recommendations, packing tips, and itinerary planning based on Khilesh's field dispatches. Keep recommendations grounded, insightful, practical, and strictly under 140 words.",
        store: false,
      });

      const reply =
        interaction.output_text?.trim() ||
        "Explore our detailed field guides for complete itineraries and route planning.";
      return res.status(200).json({ reply });
    } catch (error: any) {
      console.error("Gemini Expedition Advisor Error:", error?.message || error);
      return res.status(200).json({ reply: getFallbackAdvisorReply(query) });
    }
  });

  // ==========================================================================
  // PROTECTED ADMIN PORTAL ENDPOINTS (/api/admin/*)
  // ==========================================================================

  app.get("/api/admin/overview", adminLimiter, requireAdminAuth, (req, res) => {
    res.setHeader("Content-Type", "application/json");
    const adminUser = (req as express.Request & { adminUser?: { uid: string; email: string } }).adminUser;
    const stripeKey = (process.env.STRIPE_SECRET_KEY || "").trim();
    const stripeMode =
      !stripeKey || stripeKey === "null" || stripeKey === "YOUR_STRIPE_SECRET_KEY"
        ? "unconfigured"
        : stripeKey.startsWith("sk_live_")
          ? "live"
          : "test";

    const discoveryFiles = [
      { name: "robots.txt", path: "/robots.txt", locations: ["public/robots.txt", "dist/robots.txt"] },
      { name: "sitemap.xml", path: "/sitemap.xml", locations: ["public/sitemap.xml", "dist/sitemap.xml"] },
      { name: "ads.txt", path: "/ads.txt", locations: ["public/ads.txt", "dist/ads.txt"] },
      { name: "llms.txt", path: "/llms.txt", locations: ["public/llms.txt", "dist/llms.txt"] },
      { name: "ard.json", path: "/.well-known/ard.json", locations: ["public/.well-known/ard.json", "dist/.well-known/ard.json"] },
      { name: "ai-catalog.json", path: "/ai-catalog.json", locations: ["public/ai-catalog.json", "dist/ai-catalog.json"] },
    ].map((item) => ({
      name: item.name,
      path: item.path,
      present: Boolean(resolveExistingFile(item.locations)),
    }));

    const DIGITAL_KEYWORDS = [
      "preset",
      "blueprint",
      "ledger",
      "journal",
      "map",
      "session",
      "strategy",
      "curation",
    ];

    const catalogItems = Object.values(AUTHORITATIVE_CATALOG).map((entry) => {
      const lowerName = entry.name.toLowerCase();
      const isDigital = DIGITAL_KEYWORDS.some((kw) => lowerName.includes(kw));
      return {
        name: entry.name,
        priceInr: entry.priceInr,
        deliveryType: isDigital ? "digital" : "physical",
      };
    });

    const memMb = Math.round(process.memoryUsage().rss / (1024 * 1024));

    return res.status(200).json({
      verifiedAdmin: {
        uid: adminUser?.uid || "",
        email: adminUser?.email || ADMIN_EMAIL,
      },
      runtime: {
        nodeVersion: process.version,
        environment: process.env.NODE_ENV || "development",
        uptimeSeconds: Math.floor(process.uptime()),
        memoryRssMb: memMb,
        startedAtIso: serverMetrics.startedAtIso,
      },
      integrations: {
        geminiConfigured: Boolean(getAiClient()),
        stripeMode,
        indexNowConfigured: Boolean((process.env.INDEXNOW_KEY || "").trim()),
        databaseProvider: "Supabase PostgreSQL",
        supabaseConfigured: Boolean(getSupabaseServerConfig().url),
        supabaseHost: getSupabaseServerConfig().host,
        appOrigin: getSafeAppOrigin(req),
      },
      counters: {
        subscribeCalls: serverMetrics.subscribeCalls,
        checkoutCalls: serverMetrics.checkoutCalls,
        advisorCalls: serverMetrics.advisorCalls,
        adminCalls: serverMetrics.adminCalls,
      },
      discoveryFiles,
      catalogItems,
      contentInventory: {
        blogPostsCount: DETAILED_BLOG_POSTS.length,
        destinationGuidesCount: Object.keys(DESTINATION_SEO_DATA).length,
      },
    });
  });

  app.get("/api/admin/seo-audit", adminLimiter, requireAdminAuth, (_req, res) => {
    res.setHeader("Content-Type", "application/json");

    const coreViews: Array<{ label: string; view: AppView }> = [
      { label: "Home", view: "home" },
      { label: "Travel Blog", view: "blog-archive" },
      { label: "Destinations Hub", view: "destinations" },
      { label: "Portfolio Gallery", view: "portfolio" },
      { label: "Traveler Outpost Shop", view: "shop" },
      { label: "About Khilesh Sammal", view: "bio" },
      { label: "Contact", view: "contact" },
    ];

    const routesToCheck = [
      ...coreViews.map((v) => ({
        category: "Core",
        path: v.view === "home" ? "/" : v.view === "blog-archive" ? "/blog" : `/${v.view}`,
        meta: getSeoMetadata(v.view),
      })),
      ...Object.keys(DESTINATION_SEO_DATA).map((viewKey) => {
        const slug = REVERSE_DESTINATION_SLUGS[viewKey as AppView] || viewKey;
        const pathUrl = slug.startsWith("/") ? slug : `/${slug}`;
        return {
          category: "Destination",
          path: pathUrl,
          meta: getSeoMetadata(pathUrl),
        };
      }),
      ...DETAILED_BLOG_POSTS.map((post) => {
        const postPath = post.rootSlug ? `/${post.id}` : `/blog/${post.id}`;
        return {
          category: "Article",
          path: postPath,
          meta: getSeoMetadata(postPath),
        };
      }),
    ];

    const audited = routesToCheck.map((item) => {
      const titleLen = item.meta.title.length;
      const descLen = item.meta.description.length;
      const titleOk = titleLen >= 25 && titleLen <= 65;
      const descOk = descLen >= 110 && descLen <= 165;
      const hasSchema = Boolean(item.meta.schemaData);
      return {
        category: item.category,
        path: item.path,
        canonicalUrl: item.meta.canonicalUrl,
        title: item.meta.title,
        titleLength: titleLen,
        descriptionLength: descLen,
        hasSchema,
        robots: item.meta.robots,
        status: titleOk && descOk && hasSchema ? "pass" : "warn",
      };
    });

    const passing = audited.filter((r) => r.status === "pass").length;

    return res.status(200).json({
      totalAudited: audited.length,
      passing,
      warnings: audited.length - passing,
      routes: audited,
    });
  });

  app.post("/api/admin/advisor-test", adminLimiter, requireAdminAuth, async (req, res) => {
    res.setHeader("Content-Type", "application/json");
    if (!isPlainJsonObject(req.body)) {
      return res.status(400).json({ error: "Invalid JSON request body." });
    }
    const rawQuery = req.body.query;
    if (!rawQuery || typeof rawQuery !== "string") {
      return res.status(400).json({ error: "Provide a test query string (max 400 characters)." });
    }
    const query = rawQuery.replace(/[\u0000-\u001F\u007F]/g, " ").trim().slice(0, 400);
    if (!query) {
      return res.status(400).json({ error: "Provide a test query string (max 400 characters)." });
    }
    const started = Date.now();
    const ai = getAiClient();

    if (!ai) {
      return res.status(200).json({
        engine: "deterministic-fallback",
        latencyMs: Date.now() - started,
        reply:
          "GEMINI_API_KEY is not configured in server secrets; public /api/ai/expedition-advisor is currently serving deterministic route advice.",
      });
    }

    try {
      const interaction = await ai.interactions.create({
        model: "gemini-4-hydrogen",
        input: query,
        system_instruction:
          "You are the Lens & Latitude Travel Intelligence & Expedition Advisor for Khilesh Sammal. Keep answers concise, grounded, and under 120 words.",
        store: false,
      });
      return res.status(200).json({
        engine: "gemini-4-hydrogen",
        latencyMs: Date.now() - started,
        reply: interaction.output_text?.trim() || "Empty model response.",
      });
    } catch (err: any) {
      console.error("Admin Advisor Test Error:", err?.message || "Upstream AI error");
      return res.status(502).json({
        engine: "gemini-4-hydrogen",
        latencyMs: Date.now() - started,
        error: "Gemini API invocation failed. Verify server GEMINI_API_KEY configuration.",
      });
    }
  });

  app.post("/api/admin/price-preview", adminLimiter, requireAdminAuth, (req, res) => {
    res.setHeader("Content-Type", "application/json");
    if (!isPlainJsonObject(req.body)) {
      return res.status(400).json({ error: "Invalid JSON request body." });
    }
    try {
      const summary = computeAuthoritativeOrder(req.body.items, req.body.couponCode);
      return res.status(200).json(summary);
    } catch (err: any) {
      return res.status(400).json({ error: err?.message || "Invalid cart items." });
    }
  });

  // ==========================================================================
  // VITE DEV SERVER OR PRODUCTION STATIC SERVING + SSR SEO INJECTION
  // ==========================================================================

  if (!isProduction) {
    // Development mode: mount Vite middleware without blocking Express port binding
    const vitePromise = createViteServer({
      server: {
        middlewareMode: true,
        hmr: process.env.DISABLE_HMR === "true" ? false : undefined,
      },
      appType: "custom",
    });

    app.use(async (req, res, next) => {
      try {
        const vite = await vitePromise;
        vite.middlewares(req, res, next);
      } catch (e) {
        next(e);
      }
    });

    app.get("*", async (req, res, next) => {
      if (req.path.startsWith("/api/")) return next();
      try {
        const vite = await vitePromise;
        const url = req.originalUrl;
        const normalizedReqPath = req.path === "/" ? "/" : req.path.replace(/\/$/, "");
        const known = isKnownRoute(normalizedReqPath);
        const seoMeta = getSeoMetadata(normalizedReqPath);

        if (handleSeoRedirectAndMarkdown(req, res, normalizedReqPath, known, seoMeta, false)) {
          return;
        }

        // Read index.html asynchronously so dev requests stay non-blocking while reflecting edits live
        const rawTemplate = await fs.promises.readFile(path.join(process.cwd(), "index.html"), "utf-8");
        const viteTransformed = await vite.transformIndexHtml(url, rawTemplate);

        // Ensure stylesheet is linked on initial byte in dev SSR so direct route visits never flash unstyled
        const styledTemplate = viteTransformed.includes("/src/index.css")
          ? viteTransformed
          : viteTransformed.replace(
              "</head>",
              '  <link rel="stylesheet" href="/src/index.css?direct" />\n  </head>'
            );

        // Render full React component tree on the server for real SSR + seamless client hydration
        let renderedAppHtml: string | undefined;
        try {
          const ssrMod = await vite.ssrLoadModule("/src/entry-server.tsx");
          if (typeof ssrMod?.renderAppHtml === "function") {
            renderedAppHtml = await ssrMod.renderAppHtml(normalizedReqPath);
          }
        } catch (ssrErr: any) {
          try {
            vite.ssrFixStacktrace(ssrErr);
          } catch {}
          console.error("Dev React SSR fallback:", ssrErr?.message || ssrErr);
        }

        const finalHtml = injectSeoTagsIntoHtml(styledTemplate, normalizedReqPath, renderedAppHtml);

        res.status(known ? 200 : 404).set({
          "Content-Type": "text/html; charset=utf-8",
          "X-Robots-Tag": seoMeta.robots,
        }).end(finalHtml);
      } catch (e: any) {
        try {
          const vite = await vitePromise;
          vite.ssrFixStacktrace(e);
        } catch {}
        next(e);
      }
    });
  } else {
    // Production mode: hybrid SSG (pre-rendered dist/static/) -> SSR (on-demand) -> CSR hydration
    const distPath = path.join(process.cwd(), "dist");
    const staticPath = path.resolve(distPath, "static");
    const appShellHtmlPath = path.join(distPath, "app-shell.html");
    const indexHtmlPath = fs.existsSync(appShellHtmlPath)
      ? appShellHtmlPath
      : path.join(distPath, "index.html");
    const ssrBundlePath = path.join(distPath, "server", "entry-server.js");

    // Read compiled dist/index.html once into memory at startup to avoid disk I/O per page hit
    let cachedDistHtml: string | null = null;
    try {
      if (fs.existsSync(indexHtmlPath)) {
        cachedDistHtml = fs.readFileSync(indexHtmlPath, "utf-8");
      }
    } catch (err) {
      console.error("Failed to preload dist/index.html:", err);
    }

    // Resolves a pre-rendered SSG file safely inside dist/static/ when present
    const readPrerenderedStaticHtml = async (routePath: string): Promise<string | undefined> => {
      if (!fs.existsSync(staticPath)) return undefined;
      const clean = routePath === "/" ? "" : routePath.replace(/^\/+|\/+$/g, "");
      if (!clean && routePath !== "/") return undefined;
      const relFile = clean ? `${clean}.html` : "index.html";
      const candidate = path.resolve(staticPath, relFile);
      if (!candidate.startsWith(staticPath + path.sep)) return undefined;
      try {
        return await fs.promises.readFile(candidate, "utf-8");
      } catch {
        return undefined;
      }
    };

    // Lazily load the prebuilt ESM SSR entry module from CJS server.cjs
    type SsrRenderer = (url: string) => Promise<string>;
    let prodRendererPromise: Promise<SsrRenderer | null> | null = null;
    const getProdRenderer = (): Promise<SsrRenderer | null> => {
      if (!prodRendererPromise) {
        prodRendererPromise = (async () => {
          if (!fs.existsSync(ssrBundlePath)) return null;
          // Use runtime dynamic import wrapper so esbuild CJS bundling preserves native ESM loading
          const dynamicImport = new Function("u", "return import(u)") as (
            url: string
          ) => Promise<{ renderAppHtml?: SsrRenderer }>;
          const mod = await dynamicImport(pathToFileURL(ssrBundlePath).href);
          return typeof mod?.renderAppHtml === "function" ? mod.renderAppHtml : null;
        })().catch((err) => {
          console.error("Failed to load SSR production bundle:", err);
          return null;
        });
      }
      return prodRendererPromise;
    };

    // Bounded per-route HTML cache (SSG + SSR combined) so repeated hits serve in <1ms
    const SSR_HTML_CACHE_MAX = 150;
    const ssrHtmlCache = new Map<string, string>();

    app.use(
      "/assets",
      express.static(path.join(distPath, "assets"), {
        maxAge: "1y",
        immutable: true,
        dotfiles: "deny",
      })
    );

    app.use(
      express.static(distPath, {
        index: false,
        maxAge: "1d",
        dotfiles: "deny",
      })
    );

    app.get("*", async (req, res) => {
      try {
        if (!cachedDistHtml && fs.existsSync(indexHtmlPath)) {
          cachedDistHtml = fs.readFileSync(indexHtmlPath, "utf-8");
        }
        if (!cachedDistHtml) {
          return res.status(404).send("Application build not found.");
        }

        const normalizedReqPath = req.path === "/" ? "/" : req.path.replace(/\/$/, "");
        const known = isKnownRoute(normalizedReqPath);
        const seoMeta = getSeoMetadata(normalizedReqPath);

        if (handleSeoRedirectAndMarkdown(req, res, normalizedReqPath, known, seoMeta, true)) {
          return;
        }

        let renderedHtml = known ? ssrHtmlCache.get(normalizedReqPath) : undefined;

        // Tier 1: Serve build-time Static Site Generated (SSG) HTML when available
        if (!renderedHtml && known) {
          renderedHtml = await readPrerenderedStaticHtml(normalizedReqPath);
        }

        // Tier 2: Dynamic SSR fallback for non-prerendered routes (/checkout, /admin, 404s)
        if (!renderedHtml) {
          let renderedAppHtml: string | undefined;
          try {
            const renderAppHtml = await getProdRenderer();
            if (renderAppHtml) {
              renderedAppHtml = await renderAppHtml(normalizedReqPath);
            }
          } catch (ssrErr: any) {
            console.error("Prod React SSR fallback:", ssrErr?.message || ssrErr);
          }

          renderedHtml = injectSeoTagsIntoHtml(cachedDistHtml, normalizedReqPath, renderedAppHtml);
        }

        if (known && renderedHtml && !ssrHtmlCache.has(normalizedReqPath)) {
          if (ssrHtmlCache.size >= SSR_HTML_CACHE_MAX) {
            const oldestKey = ssrHtmlCache.keys().next().value;
            if (oldestKey !== undefined) ssrHtmlCache.delete(oldestKey);
          }
          ssrHtmlCache.set(normalizedReqPath, renderedHtml);
        }

        res.status(known ? 200 : 404).set({
          "Content-Type": "text/html; charset=utf-8",
          "Cache-Control": known ? "public, max-age=3600, stale-while-revalidate=86400" : "no-store",
          "X-Robots-Tag": seoMeta.robots,
        }).send(renderedHtml);
      } catch (error) {
        console.error("Error serving page with hybrid SSG/SSR:", error);
        if (cachedDistHtml) {
          res.status(200).set({
            "Content-Type": "text/html; charset=utf-8",
            "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
            "X-Robots-Tag": "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
          }).send(cachedDistHtml);
        } else {
          res.status(500).send("Internal server error.");
        }
      }
    });
  }

  // Global error handler: returns clean JSON/text without leaking internal stack traces
  app.use((err: any, req: express.Request, res: express.Response, _next: express.NextFunction) => {
    if (err?.type === "entity.parse.failed" || (err instanceof SyntaxError && "body" in err)) {
      return res.status(400).json({ error: "Invalid JSON request body." });
    }
    if (err?.type === "entity.too.large" || err?.status === 413) {
      return res.status(413).json({ error: "Request payload exceeds the 64kb limit." });
    }
    console.error("Unhandled Express Error:", err?.message || "Internal error");
    if (req.path.startsWith("/api/")) {
      return res.status(500).json({ error: "Internal server error." });
    }
    return res.status(500).send("Internal server error.");
  });

  const server = app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
  server.on("error", (err) => {
    console.error("Server failed to listen:", err);
    process.exit(1);
  });
}

startServer();
