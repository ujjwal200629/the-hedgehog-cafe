import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { businessConfig } from "@/data/business";

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center bg-cream px-4 py-20 text-center">
      <div className="max-w-md rounded-sm border border-[rgba(56,41,31,0.18)] bg-ivory p-8 sm:p-10">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta-ink">
          Page Not Found · 404
        </p>
        <h1 className="mt-4 font-serif text-3xl font-semibold text-espresso sm:text-4xl">
          This Chapter Isn&apos;t on the Shelf
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-subtle">
          The page you requested could not be found. Return to the main page of{" "}
          {businessConfig.name} to explore the menu, gallery, and Chandigarh location.
        </p>
        <div className="mt-8">
          <Link
            href="/"
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm bg-espresso px-6 py-3 text-sm font-medium text-ivory transition-colors hover:bg-terracotta-ink"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Return Home</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
