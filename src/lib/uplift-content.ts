import "server-only";
import { getImageProps } from "next/image";
import sanitizeHtml from "sanitize-html";
import { realtor } from "@/lib/site-data";
import { canOptimiseImage, type UpliftPost } from "@/lib/uplift";

const siteHost = new URL(realtor.baseUrl).hostname;

function isExternal(href: string) {
  try {
    const url = new URL(href, realtor.baseUrl);
    return /^https?:$/.test(url.protocol) && url.hostname.replace(/^www\./, "") !== siteHost;
  } catch {
    return false;
  }
}

const options: sanitizeHtml.IOptions = {
  allowedTags: [
    "h2", "h3", "h4", "h5", "h6", "p", "br", "hr", "div", "section", "article", "aside",
    "ul", "ol", "li", "dl", "dt", "dd", "blockquote", "pre", "code",
    "a", "strong", "b", "em", "i", "u", "s", "mark", "small", "sub", "sup", "span", "abbr",
    "img", "figure", "figcaption",
    "table", "caption", "thead", "tbody", "tfoot", "tr", "th", "td",
  ],
  allowedAttributes: {
    a: ["href", "title", "target", "rel"],
    img: ["src", "alt", "title", "width", "height", "loading", "decoding", "srcset", "sizes"],
    th: ["colspan", "rowspan", "scope"],
    td: ["colspan", "rowspan"],
    ol: ["start"],
    // Anchors for in-article tables of contents.
    h2: ["id"],
    h3: ["id"],
    h4: ["id"],
  },
  allowedSchemes: ["http", "https", "mailto", "tel"],
  allowProtocolRelative: false,
  // Drop the text inside these too, not just the tags.
  nonTextTags: [
    "script", "style", "textarea", "option", "noscript", "button", "select", "iframe", "object", "title",
  ],
  transformTags: {
    // The page renders the title as its only h1.
    h1: "h2",
    a: (tagName, { href, title }) => {
      const attribs: sanitizeHtml.Attributes = {};
      if (href) attribs.href = href;
      if (title) attribs.title = title;
      if (href && isExternal(href)) {
        attribs.target = "_blank";
        attribs.rel = "nofollow noopener noreferrer";
      }
      return { tagName, attribs };
    },
    img: (tagName, { src = "", alt = "", title, width, height }) => {
      const attribs: sanitizeHtml.Attributes = { src, alt, loading: "lazy", decoding: "async" };
      if (title) attribs.title = title;
      if (width) attribs.width = width;
      if (height) attribs.height = height;
      if (Number(width) > 0 && Number(height) > 0 && canOptimiseImage(src)) {
        const sizes = "(min-width: 768px) 720px, 100vw";
        const { props } = getImageProps({ src, alt, width: Number(width), height: Number(height), sizes });
        attribs.src = props.src;
        attribs.sizes = sizes;
        if (props.srcSet) attribs.srcset = props.srcSet;
      }
      return { tagName, attribs };
    },
  },
};

function escapeHtml(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

/** Article body as HTML that is safe to inject into the page. */
export function postBodyHtml(post: UpliftPost) {
  // `content` repeats the title as a leading h1; `bodyContent` doesn't.
  const source =
    post.bodyContent ?? post.content?.replace(/<h1\b[^>]*>[\s\S]*?<\/h1>/i, "") ?? "";

  if (!/<(p|div|section|h[1-6]|ul|ol|table|blockquote|figure)\b/i.test(source)) {
    return source
      .split(/\n\s*\n/)
      .filter((block) => block.trim())
      .map((block) => `<p>${escapeHtml(block.trim())}</p>`)
      .join("");
  }

  return sanitizeHtml(source, options);
}

// The page emits its own versions of these, pointing at this site's URLs.
const ownSchemaTypes = new Set([
  "Article",
  "BlogPosting",
  "NewsArticle",
  "BreadcrumbList",
  "WebPage",
  "WebSite",
  "Organization",
  "Person",
]);

/** JSON-LD authored in Uplift (FAQPage, HowTo and so on) that the page doesn't already provide. */
export function extraStructuredData(post: UpliftPost) {
  return post.structuredData
    .flatMap((entry): unknown[] => {
      const graph = (entry as { "@graph"?: unknown } | null)?.["@graph"];
      return Array.isArray(graph) ? graph : [entry];
    })
    .filter((node): node is Record<string, unknown> => {
      const type = (node as { "@type"?: unknown } | null)?.["@type"];
      const types = (Array.isArray(type) ? type : [type]).filter((item) => typeof item === "string");
      return types.length > 0 && !types.some((item) => ownSchemaTypes.has(item));
    })
    .map((node) => ({ "@context": "https://schema.org", ...node }));
}
