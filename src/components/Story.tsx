import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { STORY_CONTENT } from "@/data/experience";

export function Story() {
  return (
    <section
      id="story"
      aria-labelledby="story-heading"
      className="border-b border-[rgba(56,41,31,0.12)] bg-oatmeal/55 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="order-2 lg:order-1 lg:col-span-5">
            <figure className="rounded-sm border border-[rgba(56,41,31,0.18)] bg-ivory p-2.5 sm:p-3">
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[2px] bg-oatmeal">
                <Image
                  src={STORY_CONTENT.image.src}
                  alt={STORY_CONTENT.image.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              {STORY_CONTENT.image.caption && (
                <figcaption className="mt-2.5 px-1 text-[11px] leading-relaxed text-subtle">
                  {STORY_CONTENT.image.caption}
                </figcaption>
              )}
            </figure>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-7">
            <div className="inline-flex items-center gap-3">
              <span className="h-[1px] w-8 bg-terracotta" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta-ink">
                {STORY_CONTENT.eyebrow}
              </p>
            </div>

            <h2
              id="story-heading"
              className="mt-4 font-serif text-3xl font-semibold leading-[1.12] tracking-tight text-espresso sm:text-4xl lg:text-[2.75rem]"
            >
              {STORY_CONTENT.heading}
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-ink/90 sm:text-[1.0625rem]">
              {STORY_CONTENT.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <p className="mt-6 border-l-2 border-terracotta pl-4 text-xs leading-relaxed text-subtle">
              {STORY_CONTENT.readingNote}
            </p>

            <div className="mt-8">
              <a
                href={STORY_CONTENT.cta.href}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-sm border border-[rgba(56,41,31,0.28)] bg-ivory px-6 py-3 text-sm font-medium text-espresso transition-colors hover:bg-espresso hover:text-ivory"
              >
                <span>{STORY_CONTENT.cta.label}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
