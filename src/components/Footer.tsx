import { MapPin, Phone } from "lucide-react";
import { businessConfig } from "@/data/business";
import { NAV_ITEMS } from "@/data/navigation";
import { sanitizeExternalUrl, sanitizePhoneHref } from "@/lib/utils";
import { InstagramIcon } from "./InstagramIcon";

export function Footer() {
  const safeMapsUrl = sanitizeExternalUrl(businessConfig.contact.googleMapsUrl);
  const safeInstagramUrl = sanitizeExternalUrl(businessConfig.contact.instagramUrl);
  const phoneHref = sanitizePhoneHref(businessConfig.contact.phoneDisplay);

  return (
    <footer className="border-t border-[rgba(56,41,31,0.16)] bg-oatmeal/75 text-ink">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-serif text-2xl font-semibold tracking-tight text-espresso">
              {businessConfig.name}
            </p>
            <p className="mt-1 text-xs font-semibold uppercase tracking-[0.16em] text-terracotta-ink">
              {businessConfig.wordmarkSubtitle}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-subtle">
              {businessConfig.shortDescription}
            </p>
            <p className="mt-4 inline-block rounded-sm border border-[rgba(56,41,31,0.16)] bg-ivory px-3 py-1.5 text-[11px] font-medium text-subtle">
              {businessConfig.preliminaryBadge}
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-espresso">
              Explore
            </h2>
            <ul className="mt-4 space-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="inline-block py-0.5 text-sm text-subtle transition-colors hover:text-espresso"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-espresso">
              Visit & Hours
            </h2>
            <address className="mt-4 space-y-3 not-italic text-sm leading-relaxed text-subtle">
              <p>
                {businessConfig.address.line1}
                <br />
                {businessConfig.address.line2}
              </p>
              <p>
                <a
                  href={phoneHref}
                  className="inline-flex items-center gap-2 font-medium text-espresso underline decoration-terracotta/50 underline-offset-4 hover:text-terracotta-ink"
                >
                  <Phone className="h-3.5 w-3.5 text-terracotta-ink" aria-hidden="true" />
                  <span>{businessConfig.contact.phoneDisplay}</span>
                </a>
              </p>
              <p>
                <span className="font-medium text-espresso">Hours:</span>{" "}
                {businessConfig.hours.display}
                <br />
                <span className="text-xs">
                  ({businessConfig.hours.confirmationNote})
                </span>
              </p>
            </address>

            <div className="mt-5 flex flex-wrap gap-3">
              {safeInstagramUrl && (
                <a
                  href={safeInstagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-sm border border-[rgba(56,41,31,0.22)] bg-ivory px-3.5 py-2 text-xs font-medium text-espresso transition-colors hover:bg-cream"
                >
                  <InstagramIcon className="h-3.5 w-3.5 text-terracotta-ink" />
                  <span>Instagram</span>
                </a>
              )}
              {safeMapsUrl && (
                <a
                  href={safeMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-sm border border-[rgba(56,41,31,0.22)] bg-ivory px-3.5 py-2 text-xs font-medium text-espresso transition-colors hover:bg-cream"
                >
                  <MapPin className="h-3.5 w-3.5 text-terracotta-ink" aria-hidden="true" />
                  <span>Google Maps</span>
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[rgba(56,41,31,0.14)] pt-6 text-xs text-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; 2026 {businessConfig.copyrightOwner}. All rights reserved.
          </p>
          <p>
            Preliminary demonstration site — official menu, pricing &amp; photography subject to owner confirmation.
          </p>
        </div>
      </div>
    </footer>
  );
}
