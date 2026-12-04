import Image from "next/image";
import { EXPERIENCE_FEATURES, EXPERIENCE_HEADER } from "@/data/experience";

export function Experience() {
  const [books, coffee, corner, food] = EXPERIENCE_FEATURES;

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-[rgba(56,41,31,0.12)] bg-cream py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 border-b border-[rgba(56,41,31,0.14)] pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-3">
              <span className="h-[1px] w-8 bg-terracotta" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta-ink">
                {EXPERIENCE_HEADER.eyebrow}
              </p>
            </div>
            <h2
              id="experience-heading"
              className="mt-3 font-serif text-3xl font-semibold leading-[1.12] tracking-tight text-espresso sm:text-4xl lg:text-[2.75rem]"
            >
              {EXPERIENCE_HEADER.heading}
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-subtle sm:text-base lg:col-span-5">
            {EXPERIENCE_HEADER.description}
          </p>
        </div>

        <div className="mt-12 space-y-12 lg:space-y-16">
          {/* Feature A: Books & Reading (Wide Editorial Lead) */}
          <article className="grid items-stretch overflow-hidden rounded-sm border border-[rgba(56,41,31,0.16)] bg-ivory lg:grid-cols-12">
            <div className="relative aspect-[4/3] w-full bg-oatmeal lg:col-span-7 lg:aspect-auto lg:min-h-[340px]">
              <Image
                src={books.image.src}
                alt={books.image.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 56vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5 lg:p-10">
              <div>
                <div className="flex items-baseline justify-between border-b border-[rgba(56,41,31,0.12)] pb-3">
                  <span className="font-serif text-3xl font-medium text-terracotta">
                    {books.index}
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-subtle">
                    {books.subtitle}
                  </span>
                </div>
                <h3 className="mt-5 font-serif text-2xl font-semibold text-espresso sm:text-3xl">
                  {books.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-subtle sm:text-base">
                  {books.description}
                </p>
              </div>
              <p className="mt-6 text-[11px] uppercase tracking-[0.14em] text-muted">
                Illustrative editorial imagery
              </p>
            </div>
          </article>

          {/* Features B & C: Asymmetric Literary Pair */}
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
            <article className="lg:col-span-6 border-t border-[rgba(56,41,31,0.18)] pt-6">
              <div className="flex items-baseline justify-between">
                <span className="font-serif text-2xl font-medium text-terracotta">
                  {coffee.index}
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-subtle">
                  {coffee.subtitle}
                </span>
              </div>
              <h3 className="mt-3 font-serif text-2xl font-semibold text-espresso sm:text-3xl">
                {coffee.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-subtle sm:text-base">
                {coffee.description}
              </p>
              <div className="mt-6 rounded-sm border border-[rgba(56,41,31,0.16)] bg-ivory p-2">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2px] bg-oatmeal">
                  <Image
                    src={coffee.image.src}
                    alt={coffee.image.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </article>

            <article className="lg:col-span-6 rounded-sm border border-[rgba(56,41,31,0.16)] bg-oatmeal/55 p-6 sm:p-8 lg:mt-8">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2px] border border-[rgba(56,41,31,0.14)] bg-oatmeal">
                <Image
                  src={corner.image.src}
                  alt={corner.image.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 44vw"
                  className="object-cover"
                />
              </div>
              <div className="mt-6 flex items-baseline justify-between border-b border-[rgba(56,41,31,0.14)] pb-3">
                <span className="font-serif text-2xl font-medium text-terracotta">
                  {corner.index}
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-subtle">
                  {corner.subtitle}
                </span>
              </div>
              <h3 className="mt-4 font-serif text-2xl font-semibold text-espresso sm:text-3xl">
                {corner.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-subtle sm:text-base">
                {corner.description}
              </p>
            </article>
          </div>

          {/* Feature D: Food & Comfort (Reversed Horizontal Split) */}
          <article className="grid items-stretch overflow-hidden rounded-sm border border-[rgba(56,41,31,0.16)] bg-ivory lg:grid-cols-12">
            <div className="order-2 flex flex-col justify-between p-6 sm:p-8 lg:order-1 lg:col-span-5 lg:p-10">
              <div>
                <div className="flex items-baseline justify-between border-b border-[rgba(56,41,31,0.12)] pb-3">
                  <span className="font-serif text-3xl font-medium text-terracotta">
                    {food.index}
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-subtle">
                    {food.subtitle}
                  </span>
                </div>
                <h3 className="mt-5 font-serif text-2xl font-semibold text-espresso sm:text-3xl">
                  {food.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-subtle sm:text-base">
                  {food.description}
                </p>
              </div>
              <div className="mt-6">
                <a
                  href="#menu"
                  className="inline-flex items-center gap-2 text-sm font-medium text-terracotta-ink underline decoration-terracotta/50 underline-offset-4 transition-colors hover:text-espresso"
                >
                  Browse sample menu highlights
                </a>
              </div>
            </div>
            <div className="relative order-1 aspect-[4/3] w-full bg-oatmeal lg:order-2 lg:col-span-7 lg:aspect-auto lg:min-h-[340px]">
              <Image
                src={food.image.src}
                alt={food.image.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 56vw"
                className="object-cover"
              />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
