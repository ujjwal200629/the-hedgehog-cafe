export interface BusinessAddress {
  line1: string;
  line2: string;
  city: string;
  region: string;
  country: string;
  full: string;
}

export interface BusinessContact {
  phoneDisplay: string;
  googleMapsUrl: string;
  instagramUrl: string;
  instagramHandle: string;
}

export interface BusinessHours {
  display: string;
  confirmationNote: string;
  opensSchema: string;
  closesSchema: string;
}

export interface OrderingConfig {
  enabled: boolean;
  url: string | null;
  label: string;
  unavailableHeading: string;
  unavailableBody: string;
}

export interface BusinessConfig {
  name: string;
  wordmarkSubtitle: string;
  shortDescription: string;
  preliminaryBadge: string;
  address: BusinessAddress;
  contact: BusinessContact;
  hours: BusinessHours;
  ordering: OrderingConfig;
  seo: {
    title: string;
    description: string;
    keywords: string[];
    locale: string;
  };
  copyrightOwner: string;
}

/**
 * Centralized preliminary business configuration for The Hedgehog Café.
 * Update these fields directly when official owner assets, hours, or links are confirmed.
 */
export const businessConfig: BusinessConfig = {
  name: "The Hedgehog Café",
  wordmarkSubtitle: "Sector 7-C · Chandigarh",
  shortDescription:
    "A warm literary café in Chandigarh's Sector 7-C Inner Market, crafted for slow coffee, good books, comfort food, and unhurried conversation.",
  preliminaryBadge: "Owner Preview Demo · Preliminary Details",
  address: {
    line1: "SCF 12, Inner Market,",
    line2: "Sector 7-C, Chandigarh, India.",
    city: "Chandigarh",
    region: "Chandigarh",
    country: "IN",
    full: "SCF 12, Inner Market, Sector 7-C, Chandigarh, India.",
  },
  contact: {
    phoneDisplay: "+91 172 473 0478",
    googleMapsUrl: "https://www.google.com/maps/place/the+hedgehog+cafe/",
    instagramUrl: "https://www.instagram.com/the_hedgehog_cafe/",
    instagramHandle: "@the_hedgehog_cafe",
  },
  hours: {
    display: "9:30 AM – 11:30 PM",
    confirmationNote: "Listed hours subject to owner confirmation",
    opensSchema: "09:30",
    closesSchema: "23:30",
  },
  ordering: {
    enabled: false,
    url: null,
    label: "Order Now",
    unavailableHeading: "Online Ordering Link Not Yet Connected",
    unavailableBody:
      "This preview awaits The Hedgehog Café's official online ordering link. Please call the café directly or visit Sector 7-C Inner Market for dine-in and takeaway availability.",
  },
  seo: {
    title: "The Hedgehog Café | Literary Café & Coffee House in Sector 7-C, Chandigarh",
    description:
      "Discover The Hedgehog Café in SCF 12, Inner Market, Sector 7-C, Chandigarh. A warm reading room and café for specialty coffee, comfort food, and unhurried moments.",
    keywords: [
      "The Hedgehog Café",
      "Chandigarh café",
      "Sector 7-C Inner Market café",
      "literary café Chandigarh",
      "coffee and books Chandigarh",
    ],
    locale: "en_IN",
  },
  copyrightOwner: "The Hedgehog Café",
};
