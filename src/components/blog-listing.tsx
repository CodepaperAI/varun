import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/button-link";
import { ContactPanel } from "@/components/contact-panel";
import { PageHero } from "@/components/page-hero";
import { PostCard } from "@/components/post-card";
import { SectionHeading } from "@/components/section-heading";
import { breadcrumbSchema, realEstateAgentSchema, webPageSchema } from "@/lib/schema";
import { blogPageSeo } from "@/lib/site-data";
import type { SeoPage } from "@/lib/types";
import { POSTS_PER_PAGE, type UpliftPost } from "@/lib/uplift";
import { jsonLd } from "@/lib/utils";

export function blogListingPath(page: number) {
  return page === 1 ? blogPageSeo.path : `${blogPageSeo.path}/page/${page}`;
}

export function blogListingSeo(page: number): SeoPage {
  if (page === 1) return blogPageSeo;
  return {
    ...blogPageSeo,
    path: blogListingPath(page),
    title: `Durham & GTA Real Estate Blog, Page ${page} | Varun Kalia`,
  };
}

export function BlogListing({ posts, page }: { posts: UpliftPost[]; page: number }) {
  const pageCount = Math.ceil(posts.length / POSTS_PER_PAGE);
  const visible = posts.slice((page - 1) * POSTS_PER_PAGE, page * POSTS_PER_PAGE);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd([
            realEstateAgentSchema(),
            webPageSchema(blogListingSeo(page)),
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Blog", path: blogPageSeo.path },
            ]),
          ]),
        }}
      />

      <PageHero
        eyebrow="Blog"
        title="Notes on Durham and GTA real estate."
        italicWord="Durham"
        summary="Articles on buying, selling, valuation, and pre-construction across Durham Region and the GTA."
        image={blogPageSeo.image}
      />

      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        {posts.length ? (
          <>
            <SectionHeading eyebrow="Articles" title="Latest from the blog" />
            <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {visible.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
            <BlogPagination page={page} pageCount={pageCount} />
          </>
        ) : (
          <>
            <SectionHeading
              eyebrow="Articles"
              title="The first articles are on the way."
              summary="In the meantime, if you have a question about buying or selling in Durham or the GTA, ask Varun directly."
            />
            <ButtonLink href="/contact" className="mt-10">
              Talk to Varun
            </ButtonLink>
          </>
        )}
      </section>

      <ContactPanel />
    </>
  );
}

function BlogPagination({ page, pageCount }: { page: number; pageCount: number }) {
  if (pageCount < 2) return null;

  const linkClass =
    "inline-flex h-12 items-center gap-2 rounded-sm border border-ivory/20 px-5 text-sm font-medium text-ivory transition hover:border-brass/60 hover:text-brass";

  return (
    <nav className="mt-14 grid grid-cols-[1fr_auto_1fr] items-center gap-4" aria-label="Blog pages">
      <div>
        {page > 1 ? (
          <Link href={blogListingPath(page - 1)} className={linkClass}>
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Newer
          </Link>
        ) : null}
      </div>
      <p className="text-sm font-light text-ivory/65">
        Page {page} of {pageCount}
      </p>
      <div className="text-right">
        {page < pageCount ? (
          <Link href={blogListingPath(page + 1)} className={linkClass}>
            Older
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        ) : null}
      </div>
    </nav>
  );
}
