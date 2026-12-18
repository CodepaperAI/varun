import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { realtor } from "@/lib/site-data";
import { canOptimiseImage, formatDate, postPath, readingTime, type UpliftPost } from "@/lib/uplift";

export function PostCard({ post }: { post: UpliftPost }) {
  const details = [formatDate(post.publishDate), readingTime(post)].filter(Boolean).join(" · ");

  return (
    <Link
      href={postPath(post)}
      className="group flex h-full flex-col overflow-hidden rounded-sm border border-ivory/10 bg-ink-3 transition hover:border-brass/40"
    >
      <div className="relative aspect-[5/3] overflow-hidden bg-ink-2">
        {post.featuredImage ? (
          <Image
            src={post.featuredImage}
            alt=""
            fill
            unoptimized={!canOptimiseImage(post.featuredImage)}
            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
            className="object-cover transition-transform duration-[1200ms] group-hover:scale-105"
          />
        ) : (
          <span
            className="absolute inset-0 grid place-items-center font-display text-2xl text-brass"
            aria-hidden="true"
          >
            {realtor.name}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        {post.categories[0] ? <p className="eyebrow mb-3">{post.categories[0]}</p> : null}
        <h3 className="font-display text-xl font-normal text-ivory [overflow-wrap:anywhere]">
          {post.title}
        </h3>
        {details ? <p className="mt-3 text-xs font-light text-ivory/65">{details}</p> : null}
        {post.excerpt ? (
          <p className="mt-3 line-clamp-3 text-sm font-light leading-7 text-ivory/65">{post.excerpt}</p>
        ) : null}
        <p className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-medium text-brass">
          Read the article
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </p>
      </div>
    </Link>
  );
}
