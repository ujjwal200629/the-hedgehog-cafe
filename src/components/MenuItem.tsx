import Image from "next/image";
import type { MenuItemData } from "@/data/menu";
import { cn } from "@/lib/utils";

interface MenuItemProps {
  item: MenuItemData;
}

export function MenuItem({ item }: MenuItemProps) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-sm border border-[rgba(56,41,31,0.16)] bg-ivory transition-colors hover:border-[rgba(56,41,31,0.32)] sm:flex-row">
      {item.image && (
        <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden border-b border-[rgba(56,41,31,0.12)] bg-oatmeal sm:aspect-auto sm:min-h-[184px] sm:w-44 sm:border-b-0 sm:border-r md:w-40 lg:w-44">
          <Image
            src={item.image.src}
            alt={item.image.alt}
            fill
            sizes="(max-width: 640px) 100vw, 180px"
            className="object-cover"
          />
          {item.image.isIllustrative && (
            <span className="absolute bottom-2 left-2 rounded-sm bg-[#29231F]/80 px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.12em] text-ivory">
              Illustrative
            </span>
          )}
        </div>
      )}

      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-terracotta-ink">
              {item.category}
            </span>

            <div className="flex items-center gap-2">
              {item.dietaryVerified && (
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-sm border px-2 py-0.5 text-[11px] font-medium",
                    item.dietaryVerified === "veg"
                      ? "border-emerald-800/30 bg-emerald-950/5 text-emerald-900"
                      : "border-amber-900/30 bg-amber-950/5 text-amber-950"
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "h-2 w-2 rounded-full",
                      item.dietaryVerified === "veg"
                        ? "bg-emerald-700"
                        : "bg-amber-800"
                    )}
                  />
                  {item.dietaryVerified === "veg" ? "Veg" : "Non-Veg"}
                </span>
              )}

              {item.availabilityLabel && (
                <span className="rounded-sm bg-oatmeal px-2 py-0.5 text-[11px] font-medium text-espresso">
                  {item.availabilityLabel}
                </span>
              )}
            </div>
          </div>

          <h3 className="mt-2.5 font-serif text-2xl font-semibold leading-snug text-espresso">
            {item.name}
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-subtle">
            {item.description}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-[rgba(56,41,31,0.1)] pt-3 text-xs">
          {item.price ? (
            <span className="font-semibold text-espresso">{item.price}</span>
          ) : (
            <span className="italic text-subtle">Price confirmed at café</span>
          )}
          <span className="text-[11px] uppercase tracking-[0.12em] text-muted">
            {item.isSampleEntry ? "Demo Entry" : "Official Menu"}
          </span>
        </div>
      </div>
    </article>
  );
}
