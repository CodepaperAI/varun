import type { Metadata } from "next";
import { BlogListing } from "@/components/blog-listing";
import { buildMetadata } from "@/lib/seo";
import { blogPageSeo } from "@/lib/site-data";
import { getAllPosts } from "@/lib/uplift";

// Keep in sync with UPLIFT_REVALIDATE_SECONDS; Next.js requires a literal here.
export const revalidate = 300;

export async function generateMetadata(): Promise<Metadata> {
  const posts = await getAllPosts();
  return {
    ...buildMetadata(blogPageSeo),
    // An empty listing is a thin page; keep it out of search until there are posts.
    robots: posts.length ? undefined : { index: false, follow: true },
  };
}

export default async function BlogPage() {
  return <BlogListing posts={await getAllPosts()} page={1} />;
}
