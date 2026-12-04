import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Story } from "@/components/Story";
import { Experience } from "@/components/Experience";
import { Menu } from "@/components/Menu";
import { Gallery } from "@/components/Gallery";
import { Reviews } from "@/components/Reviews";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { businessConfig } from "@/data/business";
import { resolveSiteUrl, sanitizeExternalUrl } from "@/lib/utils";

export default function HomePage() {
  const siteUrl = resolveSiteUrl();
  const safeMapsUrl = sanitizeExternalUrl(businessConfig.contact.googleMapsUrl);
  const safeInstagramUrl = sanitizeExternalUrl(businessConfig.contact.instagramUrl);

  const sameAs = [safeMapsUrl, safeInstagramUrl].filter(
    (href): href is string => href !== null
  );

  // Only verified/preliminary factual business fields are included in structured data;
  // unverified star ratings and fake testimonials are intentionally omitted.
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CafeOrCoffeeShop",
    name: businessConfig.name,
    description: businessConfig.shortDescription,
    ...(siteUrl ? { url: siteUrl.origin } : {}),
    telephone: businessConfig.contact.phoneDisplay,
    address: {
      "@type": "PostalAddress",
      streetAddress: "SCF 12, Inner Market, Sector 7-C",
      addressLocality: businessConfig.address.city,
      addressRegion: businessConfig.address.region,
      addressCountry: businessConfig.address.country,
    },
    ...(safeMapsUrl ? { hasMap: safeMapsUrl } : {}),
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };

  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
        <Hero />
        <Story />
        <Experience />
        <Menu />
        <Gallery />
        <Reviews />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
