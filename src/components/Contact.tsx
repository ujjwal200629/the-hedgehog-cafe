import { Clock, ExternalLink, MapPin, Phone } from "lucide-react";
import { businessConfig } from "@/data/business";
import { sanitizeExternalUrl, sanitizePhoneHref } from "@/lib/utils";
import { InstagramIcon } from "./InstagramIcon";

export function Contact() {
  const safeMapsUrl = sanitizeExternalUrl(businessConfig.contact.googleMapsUrl);
  const safeInstagramUrl = sanitizeExternalUrl(businessConfig.contact.instagramUrl);
  const phoneHref = sanitizePhoneHref(businessConfig.contact.phoneDisplay);

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-cream py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-3">
              <span className="h-[1px] w-8 bg-terracotta" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta-ink">
                Location & Contact
              </p>
            </div>

            <h2
              id="contact-heading"
              className="mt-4 font-serif text-3xl font-semibold leading-[1.12] tracking-tight text-espresso sm:text-4xl"
            >
              Find Us in Sector 7-C, Chandigarh
            </h2>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-subtle">
              Drop by the Inner Market for a quiet cup, call ahead for current seating or menu queries, or follow updates on Instagram.
            </p>

            <dl className="mt-8 space-y-6 border-t border-[rgba(56,41,31,0.14)] pt-8">
              <div className="flex items-start gap-4">
                <dt className="sr-only">Address</dt>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-[rgba(56,41,31,0.18)] bg-ivory text-terracotta-ink">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                <dd>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-espresso">
                    Address
                  </p>
                  <p className="mt-1 text-base text-ink">
                    {businessConfig.address.line1}
                    <br />
                    {businessConfig.address.line2}
                  </p>
                </dd>
              </div>

              <div className="flex items-start gap-4">
                <dt className="sr-only">Phone</dt>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-[rgba(56,41,31,0.18)] bg-ivory text-terracotta-ink">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </span>
                <dd>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-espresso">
                    Telephone
                  </p>
                  <a
                    href={phoneHref}
                    className="mt-1 inline-block text-base font-medium text-ink underline decoration-terracotta/50 underline-offset-4 transition-colors hover:text-terracotta-ink"
                  >
                    {businessConfig.contact.phoneDisplay}
                  </a>
                </dd>
              </div>

              <div className="flex items-start gap-4">
                <dt className="sr-only">Opening Hours</dt>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-[rgba(56,41,31,0.18)] bg-ivory text-terracotta-ink">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                </span>
                <dd>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-espresso">
                    Opening Hours
                  </p>
                  <p className="mt-1 text-base text-ink">
                    {businessConfig.hours.display}
                  </p>
                  <p className="mt-0.5 text-xs text-subtle">
                    {businessConfig.hours.confirmationNote}
                  </p>
                </dd>
              </div>

              {safeInstagramUrl && (
                <div className="flex items-start gap-4">
                  <dt className="sr-only">Instagram</dt>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-[rgba(56,41,31,0.18)] bg-ivory text-terracotta-ink">
                    <InstagramIcon className="h-4 w-4" />
                  </span>
                  <dd>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-espresso">
                      Instagram
                    </p>
                    <a
                      href={safeInstagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1.5 text-base font-medium text-ink underline decoration-terracotta/50 underline-offset-4 transition-colors hover:text-terracotta-ink"
                    >
                      <span>{businessConfig.contact.instagramHandle}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </dd>
                </div>
              )}
            </dl>
          </div>

          <div className="lg:col-span-6">
            <div className="flex h-full flex-col justify-between rounded-sm border border-[rgba(56,41,31,0.18)] bg-ivory p-6 sm:p-8 lg:p-10">
              <div>
                <div className="flex items-center justify-between border-b border-[rgba(56,41,31,0.12)] pb-4">
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-terracotta-ink">
                    Neighborhood Reference
                  </span>
                  <span className="rounded-sm bg-oatmeal px-2.5 py-1 text-[11px] font-medium text-espresso">
                    Chandigarh · India
                  </span>
                </div>

                {/* Minimalist Architectural Grid Plate (zero external API keys or brittle embeds) */}
                <div
                  aria-hidden="true"
                  className="relative mt-6 overflow-hidden rounded-sm border border-[rgba(56,41,31,0.14)] bg-cream p-6"
                >
                  <div className="grid grid-cols-6 gap-3 opacity-35">
                    {Array.from({ length: 18 }).map((_, i) => (
                      <div
                        key={i}
                        className="h-8 rounded-[2px] border border-[rgba(56,41,31,0.28)]"
                      />
                    ))}
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center p-4">
                    <div className="flex items-center gap-3 rounded-sm border border-[rgba(56,41,31,0.28)] bg-ivory px-4 py-3 shadow-sm">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-espresso text-ivory">
                        <MapPin className="h-4 w-4" />
                      </span>
                      <div className="text-left">
                        <p className="font-serif text-base font-semibold leading-tight text-espresso">
                          {businessConfig.name}
                        </p>
                        <p className="text-xs text-subtle">
                          SCF 12, Inner Market, Sector 7-C
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-subtle">
                  Use Google Maps for turn-by-turn walking and driving directions to SCF 12 in the Sector 7-C Inner Market.
                </p>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                {safeMapsUrl && (
                  <a
                    href={safeMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-sm bg-espresso px-5 py-3 text-sm font-medium text-ivory transition-colors hover:bg-terracotta-ink"
                  >
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                    <span>Open Google Maps</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}

                <a
                  href={phoneHref}
                  className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-sm border border-[rgba(56,41,31,0.28)] bg-cream px-5 py-3 text-sm font-medium text-espresso transition-colors hover:bg-oatmeal"
                >
                  <Phone className="h-4 w-4 text-terracotta-ink" aria-hidden="true" />
                  <span>Call Café</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
