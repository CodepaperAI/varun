"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, MessageCircle, Phone, X } from "lucide-react";
import { useState } from "react";
import { navItems, realtor } from "@/lib/site-data";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const whatsappHref = `https://wa.me/${realtor.directPhone.replace(/\D/g, "")}`;

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-ivory/10 bg-ink-1/85 backdrop-blur-xl">
      <div className="mx-auto flex h-[var(--header-height)] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-4"
          aria-label={`${realtor.name} — home`}
          onClick={() => setOpen(false)}
        >
          <span className="relative h-[3.25rem] w-[3.25rem] overflow-hidden rounded-full border border-brass/60 bg-ink-2 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)] sm:h-14 sm:w-14">
            <Image
              src={realtor.headshot}
              alt=""
              fill
              priority
              sizes="56px"
              className="object-cover object-top"
            />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-display text-xl font-normal tracking-tight text-ivory lg:text-2xl">
              {realtor.name}
            </span>
            <Image
              src="/images/logos/remax-hallmark-first-dark-wide.svg"
              alt="REMAX Hallmark First Group Realty"
              width={140}
              height={33}
              unoptimized
              priority
              className="mt-1.5 block h-5 w-auto sm:h-6 lg:h-7"
            />
          </span>
        </Link>

        <nav className="hidden items-center gap-1 xl:flex" aria-label="Primary navigation">
          {navItems.map((item) => {
            const active =
              pathname === item.href || (item.href !== "/" && pathname.startsWith(`${item.href}/`));

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-sm px-3 py-2 text-sm font-light text-ivory/75 transition hover:text-ivory",
                  active && "text-brass",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 xl:flex">
          <a
            href={`tel:${realtor.directPhone}`}
            className="inline-flex h-11 items-center gap-2 rounded-sm border border-ivory/15 px-3.5 text-sm font-light text-ivory transition hover:border-brass/60 hover:text-brass"
            aria-label={`Call ${realtor.name} at ${realtor.directPhoneDisplay}`}
          >
            <Phone className="h-4 w-4 text-brass" aria-hidden="true" />
            Call
          </a>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex h-11 items-center gap-2 rounded-sm border border-brass/35 bg-[var(--brass-soft)] px-3.5 text-sm font-light text-ivory transition hover:border-brass/70 hover:bg-brass hover:text-ink-1"
            aria-label={`Message ${realtor.name} on WhatsApp`}
          >
            <MessageCircle className="h-4 w-4 text-brass transition group-hover:text-ink-1" aria-hidden="true" />
            WhatsApp
          </a>
          <Link
            href="/home-evaluation"
            className="inline-flex h-11 items-center rounded-sm bg-ivory px-4 text-sm font-medium text-ink-1 transition hover:bg-brass hover:text-ivory"
          >
            Home Valuation
          </Link>
        </div>

        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-sm border border-ivory/15 text-ivory xl:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">Toggle navigation</span>
          {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </div>

      {open ? (
        <div id="mobile-menu" className="border-t border-ivory/10 bg-ink-2 px-4 pb-5 pt-2 xl:hidden">
          <nav className="mx-auto grid max-w-7xl gap-1" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-sm px-3 py-3 text-base font-light text-ivory/85 hover:text-brass"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <a
              href={`tel:${realtor.directPhone}`}
              className="mt-3 inline-flex h-12 items-center justify-center gap-2 rounded-sm bg-ivory px-4 text-sm font-medium text-ink-1"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call {realtor.directPhoneDisplay}
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-sm border border-brass/45 px-4 text-sm font-medium text-ivory hover:bg-brass hover:text-ink-1"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
