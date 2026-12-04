export interface EditorialImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  isIllustrative: boolean;
  caption?: string;
}

export interface HeroContent {
  eyebrow: string;
  heading: string;
  subheading: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  image: EditorialImage;
  sideNote: string;
}

export interface StoryContent {
  eyebrow: string;
  heading: string;
  paragraphs: string[];
  readingNote: string;
  cta: { label: string; href: string };
  image: EditorialImage;
}

export interface ExperienceFeature {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  image: EditorialImage;
}

export const HERO_CONTENT: HeroContent = {
  eyebrow: "Sector 7-C, Chandigarh",
  heading: "Where Every Cup Has a Story.",
  subheading:
    "A little coffee, a little reading, and a lot of good moments. Discover your favourite corner at The Hedgehog Café.",
  primaryCta: { label: "Explore Our Menu", href: "#menu" },
  secondaryCta: { label: "Find Us", href: "#contact" },
  image: {
    src: "/images/hero-cafe.jpg",
    alt: "Illustrative editorial scene of a ceramic cappuccino cup and open book on a sunlit wooden café table beside bookshelves",
    width: 1376,
    height: 768,
    isIllustrative: true,
    caption: "Illustrative editorial preview — replace with official café photography.",
  },
  sideNote: "Open daily 9:30 AM – 11:30 PM (subject to confirmation)",
};

export const STORY_CONTENT: StoryContent = {
  eyebrow: "Our Story",
  heading: "A Place to Pause. A Place to Belong.",
  paragraphs: [
    "Some corners of a city are built for rushing through; others invite you to set your watch aside. At The Hedgehog Café, every table is arranged for unhurried mornings, quiet chapters, and plates meant to be lingered over.",
    "Whether you arrive alone with a paperback, meet an old friend between errands, or stay until evening over a warm dessert and a second pot of coffee, the rhythm of the room stays gentle, welcoming, and unforced.",
  ],
  readingNote:
    "Note: Narrative focuses strictly on the café experience; official brand history can be added here upon owner confirmation.",
  cta: { label: "Explore the Café", href: "#experience" },
  image: {
    src: "/images/story-corner.jpg",
    alt: "Illustrative editorial portrait of a sunlit reading corner with floor-to-ceiling wooden bookshelves and a cozy window table",
    width: 896,
    height: 1200,
    isIllustrative: true,
    caption: "Illustrative reading-corner aesthetic awaiting official interior photos.",
  },
};

export const EXPERIENCE_HEADER = {
  eyebrow: "The Café Experience",
  heading: "Four Quiet Rituals Under One Roof",
  description:
    "Designed with the warmth of an independent bookshop and the comfort of a neighbourhood kitchen.",
};

export const EXPERIENCE_FEATURES: readonly ExperienceFeature[] = [
  {
    id: "books-reading",
    index: "01",
    title: "Books & Reading",
    subtitle: "Shelved for curiosity",
    description:
      "Browse well-loved pages, linger over long-form essays, or bring your own current read to a softly lit wooden table where nobody hurries your afternoon.",
    image: {
      src: "/images/exp-books.jpg",
      alt: "Illustrative editorial arrangement of hardcover books, tortoiseshell reading glasses, and an espresso cup on warm oak",
      width: 1200,
      height: 896,
      isIllustrative: true,
    },
  },
  {
    id: "coffee-conversations",
    index: "02",
    title: "Coffee & Conversations",
    subtitle: "Brewed for unhurried company",
    description:
      "Warm ceramic cups, balanced pours, and an easy acoustic calm that makes room for thoughtful conversation—never competing with loud music or crowded turnover.",
    image: {
      src: "/images/exp-coffee.jpg",
      alt: "Illustrative editorial tabletop with two stoneware cappuccino cups and warm morning light",
      width: 1200,
      height: 896,
      isIllustrative: true,
    },
  },
  {
    id: "comfortable-corner",
    index: "03",
    title: "A Comfortable Corner",
    subtitle: "Light, timber, and stillness",
    description:
      "Tactile linen seating, warm wood tones, and quiet window-side nooks tailored for solo journaling, study sessions, or simply watching the afternoon shift.",
    image: {
      src: "/images/exp-corner.jpg",
      alt: "Illustrative editorial nook with an oatmeal-linen armchair beside tall wooden shelves and soft daylight",
      width: 1200,
      height: 896,
      isIllustrative: true,
    },
  },
  {
    id: "food-comfort",
    index: "04",
    title: "Food & Comfort",
    subtitle: "Honest plates throughout the day",
    description:
      "From hearty morning spreads and warming bowls of soup to handmade pasta and café tarts, every dish is prepared to pair naturally with another hour at the table.",
    image: {
      src: "/images/exp-food.jpg",
      alt: "Illustrative editorial spread of roasted tomato basil soup with sourdough slices on a timber café table",
      width: 1200,
      height: 896,
      isIllustrative: true,
    },
  },
] as const;
