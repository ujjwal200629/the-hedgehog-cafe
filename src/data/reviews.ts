import { businessConfig } from "./business";

export interface ReviewsConfig {
  eyebrow: string;
  heading: string;
  preliminaryCount: number;
  formattedCount: string;
  countLabel: string;
  /** Set a verified star rating (e.g. 4.6) and flip `isVerifiedRating` to true once confirmed. */
  ratingValue: number | null;
  ratingScale: number;
  isVerifiedRating: boolean;
  sourceName: string;
  googleMapsUrl: string;
  ctaLabel: string;
  body: string;
  disclaimer: string;
}

export const reviewsConfig: ReviewsConfig = {
  eyebrow: "Guest Community",
  heading: "Read Verified Guest Experiences",
  preliminaryCount: 1942,
  formattedCount: "1,942",
  countLabel: "Reported Google Reviews",
  ratingValue: null,
  ratingScale: 5,
  isVerifiedRating: false,
  sourceName: "Google Maps",
  googleMapsUrl: businessConfig.contact.googleMapsUrl,
  ctaLabel: "Read Reviews on Google Maps",
  body: "To ensure complete authenticity, this preview does not publish fabricated quotes, reviewer names, or unverified star scores. Guests can read live reviews, photos, and visitor impressions directly on The Hedgehog Café's Google Maps listing.",
  disclaimer:
    "Review count (1,942) reflects preliminary business information provided for this demo; star rating remains hidden until directly verified.",
};
