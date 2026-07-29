import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-4 text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-6 font-display text-5xl font-normal text-ivory">This page is off the map.</h1>
      <p className="mt-5 text-base font-light text-ivory/65">
        Let&apos;s get you back to something useful.
      </p>
      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <Link
          href="/"
          className="inline-flex h-12 items-center justify-center rounded-sm bg-ivory px-6 text-sm font-medium text-ink-1 hover:bg-brass hover:text-ivory"
        >
          Back to home
        </Link>
        <Link
          href="/home-evaluation"
          className="inline-flex h-12 items-center justify-center rounded-sm border border-ivory/20 px-6 text-sm font-medium text-ivory hover:border-brass/60 hover:text-brass"
        >
          Home valuation
        </Link>
      </div>
    </section>
  );
}
