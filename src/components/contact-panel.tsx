import { Camera, Mail, MapPin, Music2, Phone, Video, type LucideIcon } from "lucide-react";
import { HomeValueForm } from "@/components/home-value-form";
import { realtor } from "@/lib/site-data";

export function ContactPanel() {
  const socialLinks: Array<{ label: string; handle?: string; href?: string; icon: LucideIcon }> = [
    { label: "Instagram", handle: realtor.instagram, href: realtor.instagramUrl, icon: Camera },
    { label: "TikTok", handle: realtor.tiktok, href: realtor.tiktokUrl, icon: Music2 },
    { label: "YouTube", handle: realtor.youtube, href: realtor.youtubeUrl, icon: Video },
  ];

  return (
    <section
      id="home-evaluation-form"
      className="relative overflow-hidden border-y border-ivory/10 bg-ink-2"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_30%,rgba(176,141,87,0.14),transparent_38%)]" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-24 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <div className="self-center">
          <p className="eyebrow">Home valuation</p>
          <h2 className="mt-5 font-display fluid-h2 font-normal leading-tight text-ivory">
            What is your Durham home worth, <em className="italic">really?</em>
          </h2>
          <p className="mt-6 max-w-xl text-base font-light leading-8 text-ivory/70">
            A private, honest range — based on six-month comparables in your immediate pocket, not city-wide
            averages. Replies within one business day.
          </p>
          <div className="mt-10 grid gap-3 text-sm font-light text-ivory/75">
            <a href={`tel:${realtor.directPhone}`} className="flex gap-3 transition hover:text-brass">
              <Phone className="h-5 w-5 text-brass" aria-hidden="true" />
              {realtor.directPhoneDisplay}
            </a>
            <a
              href={`mailto:${realtor.email}`}
              className="flex gap-3 break-all transition hover:text-brass"
            >
              <Mail className="h-5 w-5 text-brass" aria-hidden="true" />
              {realtor.email}
            </a>
            <a
              href={realtor.office.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="flex gap-3 transition hover:text-brass"
            >
              <MapPin className="h-5 w-5 text-brass" aria-hidden="true" />
              {realtor.office.address}, {realtor.office.city}, {realtor.office.region}
            </a>
            <div className="flex flex-wrap gap-x-5 gap-y-3 pt-2">
              {socialLinks.map((social) =>
                social.href && social.handle ? (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 transition hover:text-brass"
                    aria-label={`${social.label}: @${social.handle}`}
                  >
                    <social.icon className="h-4 w-4 text-brass" aria-hidden="true" />
                    @{social.handle}
                  </a>
                ) : null,
              )}
            </div>
          </div>
        </div>
        <div className="rounded-sm border border-ivory/10 bg-ink-3 p-6 shadow-2xl shadow-black/30 sm:p-8">
          <HomeValueForm />
        </div>
      </div>
    </section>
  );
}
