import Image from "next/image";
import { Reveal } from "@/components/reveal";

export function PageHero({
  eyebrow,
  title,
  summary,
  image,
  italicWord,
}: {
  eyebrow: string;
  title: string;
  summary: string;
  image: string;
  italicWord?: string;
}) {
  const titleParts = italicWord && title.includes(italicWord) ? title.split(italicWord) : null;

  return (
    <section className="relative isolate overflow-hidden border-b border-ivory/10">
      <div className="grid min-h-[62vh] lg:grid-cols-[1.05fr_1fr]">
        <div className="order-2 flex flex-col justify-end bg-ink-1 px-4 py-16 sm:px-6 lg:order-1 lg:px-12 lg:py-20 xl:px-16">
          <Reveal className="w-full max-w-2xl">
            <p className="eyebrow">{eyebrow}</p>
            <h1 className="mt-6 font-display fluid-hero font-normal text-ivory">
              {titleParts ? (
                <>
                  {titleParts[0]}
                  <em className="italic">{italicWord}</em>
                  {titleParts[1]}
                </>
              ) : (
                title
              )}
            </h1>
            {summary ? (
              <p className="mt-7 max-w-2xl text-base font-light leading-8 text-ivory/75 sm:text-lg">
                {summary}
              </p>
            ) : null}
          </Reveal>
        </div>
        <div className="order-1 relative aspect-[4/3] overflow-hidden lg:order-2 lg:aspect-auto lg:min-h-full">
          <Image
            src={image}
            alt={title}
            fill
            loading="eager"
            fetchPriority="high"
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
