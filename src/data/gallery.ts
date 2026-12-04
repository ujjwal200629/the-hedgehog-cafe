export type GalleryCategory =
  | "Interiors"
  | "Coffee"
  | "Food"
  | "Desserts"
  | "Café Atmosphere";

export const GALLERY_CATEGORIES: readonly GalleryCategory[] = [
  "Interiors",
  "Coffee",
  "Food",
  "Desserts",
  "Café Atmosphere",
] as const;

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
  isIllustrative: boolean;
}

export const GALLERY_COPY = {
  eyebrow: "Editorial Gallery",
  heading: "Atmosphere & Moodboard",
  disclaimer:
    "Note: Because official photographs of The Hedgehog Café premises have not yet been supplied, the gallery below presents clearly illustrative literary-café imagery as visual placeholders.",
};

export const GALLERY_ITEMS: readonly GalleryItem[] = [
  {
    id: "gal-interior-lounge",
    title: "Quiet Reading Lounge",
    category: "Interiors",
    src: "/images/gallery-interior.jpg",
    alt: "Illustrative editorial lounge with oak tables, timber bookshelves, and warm natural daylight",
    width: 1200,
    height: 896,
    caption: "Illustrative editorial lounge aesthetic — awaiting official interior photos.",
    isIllustrative: true,
  },
  {
    id: "gal-story-window",
    title: "Window Reading Table",
    category: "Interiors",
    src: "/images/story-corner.jpg",
    alt: "Illustrative vertical scene of a cozy reading corner beside tall walnut bookshelves",
    width: 896,
    height: 1200,
    caption: "Illustrative bookshop-corner study — placeholder for actual Chandigarh seating.",
    isIllustrative: true,
  },
  {
    id: "gal-armchair-nook",
    title: "Oatmeal Linen Nook",
    category: "Interiors",
    src: "/images/exp-corner.jpg",
    alt: "Illustrative editorial armchair tucked next to wooden bookshelves and soft morning light",
    width: 1200,
    height: 896,
    caption: "Illustrative reading chair moodboard — placeholder until official photography.",
    isIllustrative: true,
  },
  {
    id: "gal-coffee-cups",
    title: "Morning Cappuccinos",
    category: "Coffee",
    src: "/images/exp-coffee.jpg",
    alt: "Illustrative editorial view of two stoneware cappuccino cups on a dark walnut table",
    width: 1200,
    height: 896,
    caption: "Illustrative coffee service moodboard — replace with house specialty pours.",
    isIllustrative: true,
  },
  {
    id: "gal-coffee-pour",
    title: "Slow Pour-Over Ritual",
    category: "Coffee",
    src: "/images/gallery-coffee-pour.jpg",
    alt: "Illustrative editorial pour-over coffee brewing into a glass carafe on oak",
    width: 1200,
    height: 896,
    caption: "Illustrative artisanal brewing study — placeholder for café bar photography.",
    isIllustrative: true,
  },
  {
    id: "gal-food-soup",
    title: "Roasted Tomato & Basil Bowl",
    category: "Food",
    src: "/images/exp-food.jpg",
    alt: "Illustrative editorial stoneware bowl of roasted tomato basil soup with toasted sourdough",
    width: 1200,
    height: 896,
    caption: "Illustrative culinary pairing inspired by the Tomato Basil Soup sample highlight.",
    isIllustrative: true,
  },
  {
    id: "gal-food-breakfast",
    title: "Morning Breakfast Table",
    category: "Food",
    src: "/images/gallery-breakfast.jpg",
    alt: "Illustrative editorial café breakfast platter and golden pancakes on stoneware",
    width: 1200,
    height: 896,
    caption: "Illustrative morning plate inspired by English Breakfast and Pancakes samples.",
    isIllustrative: true,
  },
  {
    id: "gal-food-ravioli",
    title: "Handmade Ravioli Plate",
    category: "Food",
    src: "/images/gallery-ravioli.jpg",
    alt: "Illustrative editorial bowl of stuffed ravioli in herb-tomato sauce",
    width: 1200,
    height: 896,
    caption: "Illustrative pasta presentation inspired by the Ravioli sample highlight.",
    isIllustrative: true,
  },
  {
    id: "gal-dessert-tart",
    title: "Cappuccino Pastry Tart",
    category: "Desserts",
    src: "/images/gallery-cappuccino-tart.jpg",
    alt: "Illustrative editorial slice of cocoa-dusted espresso cappuccino tart on cream ceramic",
    width: 1200,
    height: 896,
    caption: "Illustrative dessert presentation inspired by the Cappuccino Tart sample highlight.",
    isIllustrative: true,
  },
  {
    id: "gal-atmosphere-books",
    title: "Afternoon Pages & Espresso",
    category: "Café Atmosphere",
    src: "/images/exp-books.jpg",
    alt: "Illustrative editorial stack of hardcover books, reading glasses, and espresso cup",
    width: 1200,
    height: 896,
    caption: "Illustrative bookshop-café still life — placeholder for on-site atmosphere.",
    isIllustrative: true,
  },
  {
    id: "gal-atmosphere-evening",
    title: "Evening Lamp Glow",
    category: "Café Atmosphere",
    src: "/images/gallery-evening-glow.jpg",
    alt: "Illustrative editorial evening café mood with glowing table lamps and wooden shelves",
    width: 1200,
    height: 896,
    caption: "Illustrative dusk ambience — placeholder until evening interior photography is added.",
    isIllustrative: true,
  },
] as const;
