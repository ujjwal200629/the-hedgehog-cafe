const SAFE_EXTERNAL_PROTOCOLS = new Set(["https:"]);

/**
 * Validates that an external URL uses HTTPS and has no embedded credentials.
 * Returns the normalized href string or null if invalid/unsafe.
 */
export function sanitizeExternalUrl(url: string | null | undefined): string | null {
  if (!url) return null;
  const trimmed = url.trim();
  if (!trimmed) return null;

  try {
    const parsed = new URL(trimmed);
    if (!SAFE_EXTERNAL_PROTOCOLS.has(parsed.protocol)) {
      return null;
    }
    if (parsed.username || parsed.password) {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

/**
 * Formats a phone number into a safe `tel:` URI containing only digits and leading `+`.
 */
export function sanitizePhoneHref(phone: string): string {
  const cleaned = phone.replace(/[^\d+]/g, "");
  return `tel:${cleaned}`;
}

/**
 * Resolves the canonical site URL from environment variables without hardcoding localhost in production.
 */
export function resolveSiteUrl(): URL | null {
  const candidates = [
    process.env.NEXT_PUBLIC_SITE_URL,
    process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : undefined,
    process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined,
  ];

  for (const candidate of candidates) {
    const safe = sanitizeExternalUrl(candidate);
    if (safe) {
      return new URL(safe);
    }
  }

  return null;
}

/**
 * Combines conditional CSS class names cleanly without external dependencies.
 */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}
