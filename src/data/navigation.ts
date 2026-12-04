export interface NavItem {
  id: string;
  label: string;
  href: string;
}

/**
 * Primary anchor navigation items corresponding to single-page sections.
 */
export const NAV_ITEMS: readonly NavItem[] = [
  { id: "home", label: "Home", href: "#home" },
  { id: "story", label: "Our Story", href: "#story" },
  { id: "menu", label: "Menu", href: "#menu" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "gallery", label: "Gallery", href: "#gallery" },
  { id: "contact", label: "Contact", href: "#contact" },
] as const;
