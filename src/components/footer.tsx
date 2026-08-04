import Image from "next/image";
import Link from "next/link";
import { Camera, Mail, MapPin, Music2, Phone, Video, type LucideIcon } from "lucide-react";
import { cities, navItems, realtor } from "@/lib/site-data";

export function Footer() {
  const recoLicense = realtor.recoLicense.startsWith("[") ? null : realtor.recoLicense;
  const socialLinks: Array<{ label: string; handle?: string; href?: string; icon: LucideIcon }> = [
    { label: "Instagram", handle: realtor.instagram, href: realtor.instagramUrl, icon: Camera },
    { label: "TikTok", handle: realtor.tiktok, href: realtor.tiktokUrl, icon: Music2 },
    { label: "YouTube", handle: realtor.youtube, href: realtor.youtubeUrl, icon: Video },
  ];

  return (
    <footer className="border-t border-ivory/10 bg-ink-1">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.4fr_0.8fr_0.8fr_1fr] lg:px-8">
        <div>
          <Link href="/" className="font-display text-3xl font-normal tracking-tight text-ivory">
            {realtor.name}
          </Link>
          <p className="mt-3 text-xs uppercase tracking-luxe text-brass">
            REMAX Hallmark First Group Realty
          </p>
          <Image
            src="/images/logos/remax-hallmark-first-dark-wide.svg"
            alt="REMAX Hallmark First Group Realty"
            width={260}
            height={62}
            unoptimized
            className="mt-5 h-12 w-auto"
          />
          <p className="mt-6 max-w-sm text-sm font-light leading-7 text-ivory/60">{realtor.bio}</p>
        </div>

        <div>
          <h3 className="eyebrow">Pages</h3>
          <ul className="mt-5 grid gap-3 text-sm font-light text-ivory/70">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link className="transition hover:text-brass" href={item.href}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="eyebrow">Durham Region</h3>
          <ul className="mt-5 grid gap-3 text-sm font-light text-ivory/70">
            {cities.map((city) => (
              <li key={city.slug}>
                <Link
                  className="transition hover:text-brass"
                  href={`/homes-for-sale-${city.slug}`}
                >
                  {city.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="eyebrow">Contact</h3>
          <ul className="mt-5 grid gap-4 text-sm font-light text-ivory/70">
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brass" aria-hidden="true" />
              <a href={`tel:${realtor.directPhone}`} className="hover:text-brass">
                {realtor.directPhoneDisplay}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brass" aria-hidden="true" />
              <a href={`mailto:${realtor.email}`} className="break-all hover:text-brass">
                {realtor.email}
              </a>
            </li>
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brass" aria-hidden="true" />
              <a
                href={realtor.office.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="hover:text-brass"
              >
                {realtor.office.address}, {realtor.office.city}, {realtor.office.region}
              </a>
            </li>
            {socialLinks.map((social) => (
              social.href && social.handle ? (
                <li key={social.label} className="flex gap-3">
                  <social.icon className="mt-0.5 h-4 w-4 shrink-0 text-brass" aria-hidden="true" />
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-brass"
                    aria-label={`${social.label}: @${social.handle}`}
                  >
                    @{social.handle}
                  </a>
                </li>
              ) : null
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-ivory/10 bg-ink-2">
        <div className="mx-auto max-w-7xl px-4 py-8 text-xs font-light leading-6 text-ivory/45 sm:px-6 lg:px-8">
          <p>
            {realtor.brokerage}. Independently owned and operated. Not intended to solicit clients currently under
            contract with another brokerage.
          </p>
          <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
            {recoLicense ? <span>RECO License: {recoLicense}</span> : null}
            <span>© {new Date().getFullYear()} {realtor.name}. All rights reserved.</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
