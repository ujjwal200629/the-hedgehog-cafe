"use client";

import { useMemo, useState } from "react";
import { BookOpen, Phone } from "lucide-react";
import { businessConfig } from "@/data/business";
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  MENU_SECTION_COPY,
  type MenuCategory,
} from "@/data/menu";
import { cn, sanitizePhoneHref } from "@/lib/utils";
import { MenuItem } from "./MenuItem";

type FilterOption = "All" | MenuCategory;

export function Menu() {
  const [selectedCategory, setSelectedCategory] = useState<FilterOption>("All");

  const filterTabs: FilterOption[] = useMemo(
    () => ["All", ...MENU_CATEGORIES],
    []
  );

  const countsByCategory = useMemo(() => {
    const counts: Record<FilterOption, number> = {
      All: MENU_ITEMS.length,
      Breakfast: 0,
      Starters: 0,
      "Main Course": 0,
      "Pizza & Pasta": 0,
      "Burgers & Sandwiches": 0,
      Desserts: 0,
      "Coffee & Beverages": 0,
    };
    for (const item of MENU_ITEMS) {
      counts[item.category] += 1;
    }
    return counts;
  }, []);

  const visibleItems = useMemo(() => {
    if (selectedCategory === "All") {
      return MENU_ITEMS;
    }
    return MENU_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const phoneHref = sanitizePhoneHref(businessConfig.contact.phoneDisplay);

  return (
    <section
      id="menu"
      aria-labelledby="menu-heading"
      className="border-b border-[rgba(56,41,31,0.12)] bg-oatmeal/55 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 border-b border-[rgba(56,41,31,0.14)] pb-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-3">
              <span className="h-[1px] w-8 bg-terracotta" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta-ink">
                {MENU_SECTION_COPY.eyebrow}
              </p>
            </div>
            <h2
              id="menu-heading"
              className="mt-3 font-serif text-3xl font-semibold leading-[1.12] tracking-tight text-espresso sm:text-4xl lg:text-[2.75rem]"
            >
              {MENU_SECTION_COPY.heading}
            </h2>
          </div>

          <p className="text-sm leading-relaxed text-subtle lg:col-span-5">
            {MENU_SECTION_COPY.intro}
          </p>
        </div>

        {/* Category Filter Buttons */}
        <div
          role="group"
          aria-label="Filter menu by category"
          className="mt-8 flex flex-wrap gap-2"
        >
          {filterTabs.map((category) => {
            const isSelected = selectedCategory === category;
            const count = countsByCategory[category];
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                aria-pressed={isSelected}
                className={cn(
                  "inline-flex min-h-[40px] items-center gap-1.5 rounded-sm border px-3 py-1.5 text-xs font-medium tracking-wide transition-colors cursor-pointer",
                  isSelected
                    ? "border-espresso bg-espresso text-ivory"
                    : "border-[rgba(56,41,31,0.2)] bg-ivory text-espresso hover:border-terracotta hover:bg-cream"
                )}
              >
                <span>{category}</span>
                <span
                  className={cn(
                    "rounded-sm px-1.5 py-0.5 text-[10px]",
                    isSelected
                      ? "bg-[#FFFDF8]/15 text-ivory"
                      : "bg-oatmeal text-subtle"
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Menu Grid or Empty State */}
        <div className="mt-10" aria-live="polite">
          {visibleItems.length > 0 ? (
            <div className="grid gap-5 md:grid-cols-2">
              {visibleItems.map((item) => (
                <MenuItem key={item.id} item={item} />
              ))}
            </div>
          ) : (
            <div className="rounded-sm border border-[rgba(56,41,31,0.18)] bg-ivory px-6 py-12 text-center sm:px-10">
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[rgba(56,41,31,0.16)] bg-oatmeal text-terracotta-ink">
                <BookOpen className="h-5 w-5" aria-hidden="true" />
              </span>
              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-terracotta-ink">
                {selectedCategory}
              </p>
              <h3 className="mt-2 font-serif text-2xl font-semibold text-espresso sm:text-3xl">
                {MENU_SECTION_COPY.emptyCategoryHeading}
              </h3>
              <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-subtle">
                {MENU_SECTION_COPY.emptyCategoryBody}
              </p>

              <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => setSelectedCategory("All")}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-sm bg-espresso px-5 py-2.5 text-sm font-medium text-ivory transition-colors hover:bg-terracotta-ink cursor-pointer"
                >
                  View All Sample Highlights
                </button>
                <a
                  href={phoneHref}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm border border-[rgba(56,41,31,0.24)] bg-cream px-5 py-2.5 text-sm font-medium text-espresso transition-colors hover:bg-oatmeal"
                >
                  <Phone className="h-4 w-4 text-terracotta-ink" aria-hidden="true" />
                  <span>Call {businessConfig.contact.phoneDisplay}</span>
                </a>
              </div>
            </div>
          )}
        </div>

        <p className="mt-8 border-t border-[rgba(56,41,31,0.12)] pt-5 text-xs leading-relaxed text-subtle">
          Sample highlights shown for demonstration only. No menu prices or unverified dietary tags are displayed prior to owner approval.
        </p>
      </div>
    </section>
  );
}
