import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactPanel } from "@/components/contact-panel";
import { PostCard } from "@/components/post-card";
import { SectionHeading } from "@/components/section-heading";
import { blogPostingSchema, breadcrumbSchema, realEstateAgentSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { blogPageSeo, realtor } from "@/lib/site-data";
import {
  canOptimiseImage,
  formatDate,
  getAllPosts,
  getPost,
  modifiedIso,
  postDescription,
  postPath,
  readingTime,
  updatedDate,
} from "@/lib/uplift";
import { extraStructuredData, postBodyHtml } from "@/lib/uplift-content";
import { jsonLd } from "@/lib/utils";

type PageProps = {
  params: Promise<{ slug: string }>;
};

// Keep in sync with UPLIFT_REVALIDATE_SECONDS; Next.js requires a literal here.
export const revalidate = 300;

// Posts published after a deploy are rendered on first visit.
export const dynamicParams = true;

export async function generateStaticParams() {
  return (await getAllPosts()).map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const post = await getPost((await params).slug);
  if (!post) return {};

  const { meta } = post;
  const title = meta.seoTitle ?? post.title;
  const description = postDescription(post) ?? blogPageSeo.description;
  const base = buildMetadata({
    slug: post.slug,
    path: postPath(post),
    title,
    description,
    keywords: meta.keywords.length ? meta.keywords : post.tags,
    image: post.featuredImage ?? blogPageSeo.image,
    priority: 0.6,
  });
  const social = {
    title: meta.ogTitle ?? title,
    description: meta.ogDescription ?? description,
  };
  const author = meta.articleAuthor ?? post.authorName;

  return {
    ...base,
    authors: post.authorName ? [{ name: post.authorName, url: post.authorUrl }] : undefined,
    openGraph: {
      ...base.openGraph,
      ...social,
      type: "article",
      ...(post.featuredImage ? { images: [{ url: post.featuredImage, alt: post.featuredImageAlt ?? post.title }] } : {}),
      publishedTime: post.publishDate ?? post.createdAt,
      modifiedTime: modifiedIso(post),
      authors: author ? [author] : undefined,
      section: meta.articleSection ?? post.categories[0],
      tags: meta.articleTags.length ? meta.articleTags : post.tags,
    },
    twitter: { ...base.twitter, ...social },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const post = await getPost((await params).slug);
  if (!post) notFound();

  // Related posts are optional, so a failed list request shouldn't take the article down.
  const allPosts = await getAllPosts().catch(() => []);
  const morePosts = allPosts.filter((item) => item.slug !== post.slug).slice(0, 3);
  const published = formatDate(post.publishDate);
  const updated = formatDate(updatedDate(post));
  const minutes = readingTime(post);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd([
            realEstateAgentSchema(),
            blogPostingSchema(post),
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Blog", path: blogPageSeo.path },
              { name: post.title, path: postPath(post) },
            ]),
            ...extraStructuredData(post),
          ]),
        }}
      />

      <article>
        <header className="border-b border-ivory/10">
          <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:py-20">
            <p className="eyebrow">
              <Link href={blogPageSeo.path} className="transition hover:text-ivory">
                Blog
              </Link>
              {post.categories.length ? ` · ${post.categories.join(", ")}` : null}
            </p>
            <h1 className="mt-6 font-display fluid-h2 font-normal text-ivory [overflow-wrap:anywhere]">
              {post.title}
            </h1>
            {post.excerpt ? (
              <p className="mt-7 text-base font-light leading-8 text-ivory/75 sm:text-lg">
                {post.excerpt}
              </p>
            ) : null}
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-light text-ivory/65">
              <span>
                By{" "}
                {post.authorUrl ? (
                  <a
                    href={post.authorUrl}
                    className="font-medium text-brass underline underline-offset-4 hover:text-ivory"
                  >
                    {post.authorName ?? realtor.name}
                  </a>
                ) : (
                  <span className="font-medium text-ivory">{post.authorName ?? realtor.name}</span>
                )}
              </span>
              {published ? <time dateTime={post.publishDate}>{published}</time> : null}
              {updated ? <span>Updated {updated}</span> : null}
              {minutes ? <span>{minutes}</span> : null}
            </div>
          </div>
        </header>

        {post.featuredImage ? (
          <div className="mx-auto max-w-5xl px-4 pt-12 sm:px-6">
            <div className="relative aspect-[16/9] overflow-hidden rounded-sm bg-ink-2">
              <Image
                src={post.featuredImage}
                alt={post.featuredImageAlt ?? post.title}
                fill
                unoptimized={!canOptimiseImage(post.featuredImage)}
                loading="eager"
                fetchPriority="high"
                sizes="(min-width: 1024px) 976px, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        ) : null}

        <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:py-20">
          <div className="article-body" dangerouslySetInnerHTML={{ __html: postBodyHtml(post) }} />
          {post.tags.length ? (
            <ul
              className="mt-12 flex flex-wrap gap-2 border-t border-ivory/10 pt-8"
              aria-label="Tags"
            >
              {post.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-sm border border-ivory/10 bg-ink-3 px-3 py-1.5 text-xs font-light text-ivory/70"
                >
                  {tag}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </article>

      {morePosts.length ? (
        <section className="border-t border-ivory/10">
          <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
            <SectionHeading eyebrow="Blog" title="More articles" />
            <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {morePosts.map((item) => (
                <PostCard key={item.id} post={item} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <ContactPanel />
    </>
  );
}
