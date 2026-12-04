export type MenuCategory =
  | "Breakfast"
  | "Starters"
  | "Main Course"
  | "Pizza & Pasta"
  | "Burgers & Sandwiches"
  | "Desserts"
  | "Coffee & Beverages";

export const MENU_CATEGORIES: readonly MenuCategory[] = [
  "Breakfast",
  "Starters",
  "Main Course",
  "Pizza & Pasta",
  "Burgers & Sandwiches",
  "Desserts",
  "Coffee & Beverages",
] as const;

export interface MenuItemData {
  id: string;
  name: string;
  category: MenuCategory;
  description: string;
  /** Optional formatted price string (e.g. "₹320"). Leave null until official prices are confirmed. */
  price?: string | null;
  /** Verified dietary tag. Keep null until kitchen ingredients (e.g., broth/eggless status) are verified. */
  dietaryVerified?: "veg" | "non-veg" | null;
  /** Optional availability badge shown on card (e.g. "Sample Highlight"). */
  availabilityLabel?: string | null;
  /** Optional illustrative or verified dish photo. */
  image?: {
    src: string;
    alt: string;
    isIllustrative: boolean;
  } | null;
  isSampleEntry: boolean;
}

export const MENU_SECTION_COPY = {
  eyebrow: "Sample Menu Preview",
  heading: "From Morning Plates to Late-Evening Sweets",
  intro:
    "The dishes featured below are sample highlights provided for this demonstration preview—not an exhaustive official menu. Official dish availability, dietary markers, and pricing can be updated directly in src/data/menu.ts.",
  emptyCategoryHeading: "Awaiting Official Menu Selections",
  emptyCategoryBody:
    "Menu listings and pricing for this category will appear here once finalized with The Hedgehog Café. Please call ahead or visit us in Sector 7-C for today's offerings.",
};

/**
 * Editable central menu configuration.
 * Only supplied sample highlights are populated below; no official prices or unverified claims are invented.
 */
export const MENU_ITEMS: readonly MenuItemData[] = [
  {
    id: "english-breakfast",
    name: "English Breakfast",
    category: "Breakfast",
    description:
      "A classic morning café platter featuring toasted bread and hearty breakfast accompaniments served warm for unhurried starts.",
    price: null,
    dietaryVerified: null,
    availabilityLabel: "Sample Highlight",
    image: {
      src: "/images/gallery-breakfast.jpg",
      alt: "Illustrative editorial breakfast platter with toasted sourdough and warm morning accompaniments",
      isIllustrative: true,
    },
    isSampleEntry: true,
  },
  {
    id: "pancakes",
    name: "Pancakes",
    category: "Breakfast",
    description:
      "Warm golden café pancakes prepared to pair effortlessly with morning coffee or afternoon tea.",
    price: null,
    dietaryVerified: null,
    availabilityLabel: "Sample Highlight",
    image: null,
    isSampleEntry: true,
  },
  {
    id: "tomato-basil-soup",
    name: "Tomato Basil Soup",
    category: "Starters",
    description:
      "Slow-simmered roasted tomato soup finished with aromatic basil and warm toasted bread on the side.",
    price: null,
    dietaryVerified: null,
    availabilityLabel: "Sample Highlight",
    image: {
      src: "/images/exp-food.jpg",
      alt: "Illustrative editorial bowl of roasted tomato basil soup with sourdough slices",
      isIllustrative: true,
    },
    isSampleEntry: true,
  },
  {
    id: "meat-balls",
    name: "Meat Balls",
    category: "Starters",
    description:
      "Savoury café-style meatballs served hot in a comforting house-style sauce, ideal for sharing across the table.",
    price: null,
    dietaryVerified: null,
    availabilityLabel: "Sample Highlight",
    image: null,
    isSampleEntry: true,
  },
  {
    id: "ravioli",
    name: "Ravioli",
    category: "Pizza & Pasta",
    description:
      "Delicate stuffed pasta parcels tossed in a rich, balanced café sauce with herbs and aged cheese notes.",
    price: null,
    dietaryVerified: null,
    availabilityLabel: "Sample Highlight",
    image: {
      src: "/images/gallery-ravioli.jpg",
      alt: "Illustrative editorial plate of handmade ravioli in herb-tomato sauce",
      isIllustrative: true,
    },
    isSampleEntry: true,
  },
  {
    id: "cappuccino-tart",
    name: "Cappuccino Tart",
    category: "Desserts",
    description:
      "A coffee-infused pastry tart balancing roasted espresso richness with delicate cocoa sweetness.",
    price: null,
    dietaryVerified: null,
    availabilityLabel: "Sample Highlight",
    image: {
      src: "/images/gallery-cappuccino-tart.jpg",
      alt: "Illustrative editorial slice of espresso chocolate cappuccino tart dusted with cocoa",
      isIllustrative: true,
    },
    isSampleEntry: true,
  },
] as const;
