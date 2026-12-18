import "server-only";
import { cache } from "react";
import { z } from "zod";

/**
 * Server-only client for the Uplift AI public blog API.
 * The API key is a secret: never expose it through a NEXT_PUBLIC_ variable or a URL.
 */

export const UPLIFT_REVALIDATE_SECONDS = 300;

// Uplift's originals are multi-megabyte PNGs, so images from here go through next/image.
// Keep in sync with remotePatterns in next.config.ts.
const UPLIFT_IMAGE_HOST = "uplift-ai-images.b-cdn.net";

export const POSTS_PER_PAGE = 12;

// Lists include full article HTML, and Next.js won't cache responses over 2 MB.
const PAGE_SIZE = 20;
const MAX_PAGES = 50;
const MAX_ATTEMPTS = 3;

const text = z
  .string()
  .nullish()
  .catch(undefined)
  .transform((value) => value?.trim() || undefined);

const httpUrl = text.transform((value) => (value && /^https?:\/\//i.test(value) ? value : undefined));

const textList = z
  .array(z.string())
  .nullish()
  .catch(undefined)
  .transform((value) => value ?? []);

const metaSchema = z.object({
  seoTitle: text,
  seoDescription: text,
  keywords: textList,
  ogTitle: text,
  ogDescription: text,
  articleAuthor: text,
  articleSection: text,
  articleTags: textList,
});

const postSchema = z.object({
  id: z.string(),
  title: z.string().min(1),
  slug: z.string().min(1),
  status: z.string(),
  excerpt: text,
  content: text,
  bodyContent: text,
  structuredData: z
    .array(z.unknown())
    .nullish()
    .catch(undefined)
    .transform((value) => value ?? []),
  publishDate: text,
  publishTime: text,
  featuredImage: httpUrl,
  featuredImageAlt: text,
  categories: textList,
  tags: textList,
  createdAt: text,
  updatedAt: text,
  authorName: text,
  authorUrl: httpUrl,
  freshness: z.object({ lastUpdatedAt: text }).nullish().catch(undefined),
  meta: metaSchema
    .nullish()
    .catch(undefined)
    .transform((value) => value ?? metaSchema.parse({})),
  customFields: z.record(z.string(), z.unknown()).nullish().catch(undefined),
});

export type UpliftPost = z.infer<typeof postSchema>;

const listSchema = z.object({
  blogs: z.array(z.unknown()),
  pagination: z.object({ totalPages: z.number() }),
});

class UpliftError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
    this.name = "UpliftError";
  }
}

function apiKey() {
  return process.env.UPLIFT_AI_API_KEY?.trim();
}

async function request(path: string): Promise<unknown> {
  const base = (process.env.UPLIFT_AI_BASE_URL || "https://api.upliftai.co").replace(/\/+$/, "");
  let lastError: unknown;

  for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
    if (attempt > 0) await new Promise((resolve) => setTimeout(resolve, 500 * 2 ** (attempt - 1)));

    try {
      const response = await fetch(`${base}/api/public/v1${path}`, {
        headers: { Authorization: `Bearer ${apiKey()}`, Accept: "application/json" },
        next: { revalidate: UPLIFT_REVALIDATE_SECONDS },
        signal: AbortSignal.timeout(10_000),
      });
      const body = await response.json().catch(() => null);
      if (response.ok && body?.success) return body.data;

      lastError = new UpliftError(
        `Uplift API ${response.status}: ${body?.error ?? "unexpected response"}`,
        response.status,
      );
      // Bad key, missing permission or unknown slug: retrying won't help.
      if (response.status < 500 && response.status !== 429) break;
    } catch (error) {
      lastError = error;
    }
  }

  throw lastError;
}

function parsePost(raw: unknown): UpliftPost | null {
  const result = postSchema.safeParse(raw);
  if (!result.success) {
    console.error("[uplift] Skipping malformed post:", z.prettifyError(result.error));
    return null;
  }
  // The API only returns published posts; check again so a draft can never go live.
  return result.data.status === "PUBLISH" ? result.data : null;
}

async function fetchAllPosts(): Promise<UpliftPost[]> {
  const posts = new Map<string, UpliftPost>();
  let totalPages = 1;

  for (let page = 1; page <= Math.min(totalPages, MAX_PAGES); page++) {
    const data = listSchema.parse(
      await request(`/blogs?page=${page}&limit=${PAGE_SIZE}&status=PUBLISH`),
    );
    totalPages = data.pagination.totalPages;
    for (const raw of data.blogs) {
      const post = parsePost(raw);
      if (post) posts.set(post.slug, post);
    }
  }

  const sortKey = (post: UpliftPost) =>
    `${(post.publishDate ?? post.createdAt ?? "").slice(0, 10)}T${post.publishTime ?? ""}`;
  return [...posts.values()].sort((a, b) => sortKey(b).localeCompare(sortKey(a)));
}

/**
 * All published posts, newest first. Empty when no API key is configured.
 *
 * A failed request during `next build` is logged and treated as empty so an Uplift outage
 * can't block a deploy. At runtime it throws instead, which makes Next.js keep serving the
 * last good version of the page rather than caching an empty one.
 */
export const getAllPosts = cache(async (): Promise<UpliftPost[]> => {
  if (!apiKey()) return [];
  try {
    return await fetchAllPosts();
  } catch (error) {
    console.error("[uplift] Could not load posts:", error);
    if (process.env.NEXT_PHASE === "phase-production-build") return [];
    throw error;
  }
});

/** One published post, or null if it doesn't exist. Other failures throw (see getAllPosts). */
export const getPost = cache(async (slugParam: string): Promise<UpliftPost | null> => {
  if (!apiKey()) return null;

  let slug: string;
  try {
    slug = decodeURIComponent(slugParam);
  } catch {
    return null;
  }
  // encodeURIComponent leaves dots alone, and "/blog/.." would resolve to another endpoint.
  if (/^\.+$/.test(slug)) return null;

  try {
    const data = z
      .object({ blog: z.unknown() })
      .parse(await request(`/blog/${encodeURIComponent(slug)}`));
    return parsePost(data.blog);
  } catch (error) {
    if (error instanceof UpliftError && error.status === 404) return null;
    console.error(`[uplift] Could not load post "${slug}":`, error);
    throw error;
  }
});

/** Whether next/image is configured to optimise this image. Other hosts are used as they are. */
export function canOptimiseImage(src: string) {
  return URL.canParse(src) && new URL(src).origin === `https://${UPLIFT_IMAGE_HOST}`;
}

export function postPath(post: UpliftPost) {
  return `/blog/${encodeURIComponent(post.slug)}`;
}

export function postDescription(post: UpliftPost) {
  return post.meta.seoDescription ?? post.excerpt;
}

export function modifiedIso(post: UpliftPost) {
  return post.freshness?.lastUpdatedAt ?? post.updatedAt ?? post.publishDate;
}

/** Formats the calendar date as authored; UTC on both sides stops it shifting by a day. */
export function formatDate(value?: string) {
  const date = value ? new Date(`${value.slice(0, 10)}T00:00:00Z`) : null;
  if (!date || Number.isNaN(date.getTime())) return undefined;
  return new Intl.DateTimeFormat("en-CA", { dateStyle: "long", timeZone: "UTC" }).format(date);
}

/** The date of the last update, only when it is later than the publish date. */
export function updatedDate(post: UpliftPost) {
  const modified = modifiedIso(post)?.slice(0, 10);
  return modified && post.publishDate && modified > post.publishDate.slice(0, 10)
    ? modified
    : undefined;
}

export function readingTime(post: UpliftPost) {
  const custom = post.customFields?.readingTime;
  if (typeof custom === "string" && custom.trim()) {
    return /read/i.test(custom) ? custom : `${custom} read`;
  }
  if (typeof custom === "number") return `${custom} min read`;

  const words = (post.bodyContent ?? post.content ?? "")
    .replace(/<[^>]*>/g, " ")
    .split(/\s+/)
    .filter(Boolean);
  return words.length ? `${Math.max(1, Math.round(words.length / 220))} min read` : undefined;
}
