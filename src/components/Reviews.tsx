import { ExternalLink, MessageSquareQuote } from "lucide-react";
import { reviewsConfig } from "@/data/reviews";
import { sanitizeExternalUrl } from "@/lib/utils";

export function Reviews() {
  const safeGoogleMapsUrl = sanitizeExternalUrl(reviewsConfig.googleMapsUrl);
  const showVerifiedRating =
    reviewsConfig.isVerifiedRating && reviewsConfig.ratingValue !== null;

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="border-b border-[rgba(56,41,31,0.2)] bg-espresso py-16 text-ivory sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <div className="rounded-sm border border-[#FFFDF8]/20 bg-[#2E2119] p-8 sm:p-10">
              <div className="flex items-center gap-2.5 text-[#E1A882]">
                <MessageSquareQuote className="h-5 w-5" aria-hidden="true" />
                <span className="text-xs font-semibold uppercase tracking-[0.2em]">
                  {reviewsConfig.sourceName}
                </span>
              </div>

              <p className="mt-6 font-serif text-5xl font-semibold tracking-tight text-ivory sm:text-6xl">
                {reviewsConfig.formattedCount}
              </p>
              <p className="mt-2 text-sm font-medium uppercase tracking-[0.14em] text-oatmeal">
                {reviewsConfig.countLabel}
              </p>

              <div className="mt-6 border-t border-[#FFFDF8]/15 pt-5">
                {showVerifiedRating ? (
                  <p className="text-sm text-ivory">
                    Verified Rating:{" "}
                    <span className="font-semibold">
                      {reviewsConfig.ratingValue} / {reviewsConfig.ratingScale}
                    </span>
                  </p>
                ) : (
                  <p className="text-xs leading-relaxed text-oatmeal/85">
                    Star score intentionally omitted until directly verified by the café owner.
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#E1A882]" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E1A882]">
                {reviewsConfig.eyebrow}
              </p>
            </div>

            <h2
              id="reviews-heading"
              className="mt-4 font-serif text-3xl font-semibold leading-[1.12] tracking-tight text-ivory sm:text-4xl"
            >
              {reviewsConfig.heading}
            </h2>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-oatmeal/90">
              {reviewsConfig.body}
            </p>

            <p className="mt-4 max-w-2xl text-xs leading-relaxed text-oatmeal/75">
              {reviewsConfig.disclaimer}
            </p>

            {safeGoogleMapsUrl && (
              <div className="mt-8">
                <a
                  href={safeGoogleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-sm bg-cream px-6 py-3 text-sm font-semibold text-espresso transition-colors hover:bg-oatmeal"
                >
                  <span>{reviewsConfig.ctaLabel}</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
