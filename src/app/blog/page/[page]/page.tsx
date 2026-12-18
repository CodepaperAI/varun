import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogListing, blogListingSeo } from "@/components/blog-listing";
import { buildMetadata } from "@/lib/seo";
import { getAllPosts, POSTS_PER_PAGE } from "@/lib/uplift";

type PageProps = {
  params: Promise<{ page: string }>;
};

// Keep in sync with UPLIFT_REVALIDATE_SECONDS; Next.js requires a literal here.
export const revalidate = 300;

// Page 1 lives at /blog, so only whole numbers from 2 are valid here.
function parsePage(value: string) {
  return /^([2-9]|[1-9]\d{1,3})$/.test(value) ? Number(value) : null;
}

export async function generateStaticParams() {
  const pageCount = Math.ceil((await getAllPosts()).length / POSTS_PER_PAGE);
  return Array.from({ length: Math.max(0, pageCount - 1) }, (_, index) => ({ page: String(index + 2) }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const page = parsePage((await params).page);
  return page ? buildMetadata(blogListingSeo(page)) : {};
}

export default async function BlogArchivePage({ params }: PageProps) {
  const page = parsePage((await params).page);
  const posts = await getAllPosts();
  if (!page || (page - 1) * POSTS_PER_PAGE >= posts.length) notFound();

  return <BlogListing posts={posts} page={page} />;
}
