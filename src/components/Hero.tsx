import Image from "next/image";
import { ArrowDownRight, Clock, MapPin } from "lucide-react";
import { businessConfig } from "@/data/business";
import { HERO_CONTENT } from "@/data/experience";

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative border-b border-[rgba(56,41,31,0.12)] bg-cream"
    >
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="animate-editorial-in lg:col-span-6">
            <div className="inline-flex items-center gap-3">
              <span className="h-[1px] w-8 bg-terracotta" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta-ink">
                {HERO_CONTENT.eyebrow}
              </p>
            </div>

            <h1
              id="hero-heading"
              className="mt-5 font-serif text-4xl font-semibold leading-[1.06] tracking-tight text-espresso sm:text-5xl lg:text-[3.5rem] xl:text-[4rem]"
            >
              {HERO_CONTENT.heading}
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-subtle sm:text-lg">
              {HERO_CONTENT.subheading}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={HERO_CONTENT.primaryCta.href}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm bg-espresso px-6 py-3 text-sm font-medium text-ivory transition-colors hover:bg-terracotta-ink"
              >
                <span>{HERO_CONTENT.primaryCta.label}</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={HERO_CONTENT.secondaryCta.href}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm border border-[rgba(56,41,31,0.28)] bg-ivory px-6 py-3 text-sm font-medium text-espresso transition-colors hover:bg-oatmeal"
              >
                <MapPin className="h-4 w-4 text-terracotta-ink" aria-hidden="true" />
                <span>{HERO_CONTENT.secondaryCta.label}</span>
              </a>
            </div>

            <div className="mt-10 grid gap-4 border-t border-[rgba(56,41,31,0.14)] pt-6 sm:grid-cols-2">
              <div className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-terracotta-ink"
                  aria-hidden="true"
                />
                <div className="text-xs leading-relaxed text-subtle">
                  <p className="font-semibold uppercase tracking-[0.12em] text-espresso">
                    Location
                  </p>
                  <p className="mt-0.5">{businessConfig.address.full}</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Clock
                  className="mt-0.5 h-4 w-4 shrink-0 text-terracotta-ink"
                  aria-hidden="true"
                />
                <div className="text-xs leading-relaxed text-subtle">
                  <p className="font-semibold uppercase tracking-[0.12em] text-espresso">
                    Listed Hours
                  </p>
                  <p className="mt-0.5">
                    {businessConfig.hours.display}{" "}
                    <span className="text-muted">
                      ({businessConfig.hours.confirmationNote.toLowerCase()})
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <figure className="rounded-sm border border-[rgba(56,41,31,0.18)] bg-ivory p-2.5 sm:p-3.5">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[2px] bg-oatmeal">
                <Image
                  src={HERO_CONTENT.image.src}
                  alt={HERO_CONTENT.image.alt}
                  fill
                  preload
                  loading="eager"
                  fetchPriority="high"
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover"
                />
              </div>
              {HERO_CONTENT.image.caption && (
                <figcaption className="mt-2.5 flex items-center justify-between gap-2 px-1 text-[11px] text-subtle">
                  <span>{HERO_CONTENT.image.caption}</span>
                  <span className="shrink-0 font-medium uppercase tracking-[0.14em] text-terracotta-ink">
                    Demo Preview
                  </span>
                </figcaption>
              )}
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
