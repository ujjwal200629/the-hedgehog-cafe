"use client";

import { useEffect, useRef, useState } from "react";
import { MapPin, Menu, Phone, X } from "lucide-react";
import { businessConfig } from "@/data/business";
import { NAV_ITEMS } from "@/data/navigation";
import { cn, sanitizeExternalUrl, sanitizePhoneHref } from "@/lib/utils";

export function Navbar() {
  const [activeSection, setActiveSection] = useState<string>("home");
  const [isMobileOpen, setIsMobileOpen] = useState<boolean>(false);
  const [isOrderModalOpen, setIsOrderModalOpen] = useState<boolean>(false);
  const [isScrolled, setIsScrolled] = useState<boolean>(false);

  const mobileToggleRef = useRef<HTMLButtonElement>(null);
  const orderCloseButtonRef = useRef<HTMLButtonElement>(null);
  const lastOrderTriggerRef = useRef<HTMLButtonElement | null>(null);

  const safeOrderingUrl = businessConfig.ordering.enabled
    ? sanitizeExternalUrl(businessConfig.ordering.url)
    : null;
  const safeMapsUrl = sanitizeExternalUrl(businessConfig.contact.googleMapsUrl);
  const phoneHref = sanitizePhoneHref(businessConfig.contact.phoneDisplay);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isMobileOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMobileOpen(false);
        mobileToggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMobileOpen]);

  useEffect(() => {
    if (!isOrderModalOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => {
      orderCloseButtonRef.current?.focus();
    }, 0);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOrderModalOpen(false);
        lastOrderTriggerRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOrderModalOpen]);

  const handleNavSelect = (sectionId: string) => {
    setActiveSection(sectionId);
    setIsMobileOpen(false);
  };

  const openOrderModal = (trigger: HTMLButtonElement | null) => {
    lastOrderTriggerRef.current = trigger;
    setIsMobileOpen(false);
    setIsOrderModalOpen(true);
  };

  const closeOrderModal = () => {
    setIsOrderModalOpen(false);
    lastOrderTriggerRef.current?.focus();
  };

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 w-full border-b transition-colors duration-200",
          isScrolled
            ? "border-[rgba(56,41,31,0.18)] bg-[#F5F0E7]/95 backdrop-blur-sm"
            : "border-[rgba(56,41,31,0.12)] bg-cream"
        )}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
          <a
            href="#home"
            onClick={() => handleNavSelect("home")}
            className="group flex items-center gap-3 text-espresso"
          >
            <span
              aria-hidden="true"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-[rgba(56,41,31,0.22)] bg-ivory text-espresso transition-colors group-hover:border-terracotta group-hover:text-terracotta-ink"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="h-5 w-5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4.5 6.75C4.5 5.5 5.5 4.5 6.75 4.5H12v14.25H6.75A2.25 2.25 0 0 1 4.5 16.5V6.75Zm15 0C19.5 5.5 18.5 4.5 17.25 4.5H12v14.25h5.25a2.25 2.25 0 0 0 2.25-2.25V6.75Z"
                />
                <path
                  strokeLinecap="round"
                  d="M7.5 8.75h2.25M7.5 11.75h2.25M14.25 8.75h2.25"
                />
              </svg>
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-serif text-xl font-semibold tracking-tight text-espresso sm:text-2xl">
                {businessConfig.name}
              </span>
              <span className="mt-0.5 hidden text-[11px] font-medium uppercase tracking-[0.16em] text-subtle sm:block">
                {businessConfig.wordmarkSubtitle}
              </span>
            </span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            <ul className="flex items-center gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={() => handleNavSelect(item.id)}
                      aria-current={isActive ? "location" : undefined}
                      className={cn(
                        "relative inline-flex items-center px-3 py-2 text-sm font-medium transition-colors",
                        isActive
                          ? "text-terracotta-ink"
                          : "text-ink/85 hover:text-espresso"
                      )}
                    >
                      {item.label}
                      <span
                        aria-hidden="true"
                        className={cn(
                          "absolute inset-x-3 bottom-1 h-[1.5px] bg-terracotta transition-transform duration-200 origin-left",
                          isActive ? "scale-x-100" : "scale-x-0"
                        )}
                      />
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="ml-3 pl-3 border-l border-[rgba(56,41,31,0.16)]">
              {safeOrderingUrl ? (
                <a
                  href={safeOrderingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center justify-center rounded-sm bg-espresso px-4 py-2 text-sm font-medium text-ivory transition-colors hover:bg-terracotta-ink"
                >
                  {businessConfig.ordering.label}
                </a>
              ) : (
                <button
                  type="button"
                  onClick={(e) => openOrderModal(e.currentTarget)}
                  className="inline-flex min-h-[40px] items-center justify-center rounded-sm bg-espresso px-4 py-2 text-sm font-medium text-ivory transition-colors hover:bg-terracotta-ink cursor-pointer"
                >
                  {businessConfig.ordering.label}
                </button>
              )}
            </div>
          </nav>

          <button
            ref={mobileToggleRef}
            type="button"
            onClick={() => setIsMobileOpen((prev) => !prev)}
            aria-expanded={isMobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={
              isMobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-sm border border-[rgba(56,41,31,0.2)] bg-ivory text-espresso transition-colors hover:border-terracotta lg:hidden cursor-pointer"
          >
            {isMobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>

        {isMobileOpen && (
          <nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            className="border-t border-[rgba(56,41,31,0.14)] bg-cream px-4 pb-6 pt-3 sm:px-6 lg:hidden"
          >
            <ul className="flex flex-col divide-y divide-[rgba(56,41,31,0.1)]">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={() => handleNavSelect(item.id)}
                      aria-current={isActive ? "location" : undefined}
                      className={cn(
                        "flex min-h-[48px] items-center justify-between py-2.5 text-base font-medium transition-colors",
                        isActive ? "text-terracotta-ink" : "text-ink"
                      )}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="text-xs uppercase tracking-widest text-terracotta-ink">
                          Current
                        </span>
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="mt-4 pt-3 border-t border-[rgba(56,41,31,0.14)]">
              {safeOrderingUrl ? (
                <a
                  href={safeOrderingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsMobileOpen(false)}
                  className="flex min-h-[48px] w-full items-center justify-center rounded-sm bg-espresso px-5 py-3 text-sm font-medium text-ivory transition-colors hover:bg-terracotta-ink"
                >
                  {businessConfig.ordering.label}
                </a>
              ) : (
                <button
                  type="button"
                  onClick={(e) => openOrderModal(e.currentTarget)}
                  className="flex min-h-[48px] w-full items-center justify-center rounded-sm bg-espresso px-5 py-3 text-sm font-medium text-ivory transition-colors hover:bg-terracotta-ink cursor-pointer"
                >
                  {businessConfig.ordering.label}
                </button>
              )}
            </div>
          </nav>
        )}
      </header>

      {isOrderModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#29231F]/60 p-4 backdrop-blur-[2px]"
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              closeOrderModal();
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="order-dialog-title"
            className="relative w-full max-w-md rounded-sm border border-[rgba(56,41,31,0.22)] bg-ivory p-6 text-ink shadow-xl sm:p-8"
          >
            <button
              ref={orderCloseButtonRef}
              type="button"
              onClick={closeOrderModal}
              aria-label="Close ordering information dialog"
              className="absolute right-4 top-4 inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-sm border border-[rgba(56,41,31,0.14)] text-espresso transition-colors hover:bg-oatmeal cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-terracotta-ink">
              Ordering Availability
            </p>
            <h2
              id="order-dialog-title"
              className="mt-2 font-serif text-2xl font-semibold text-espresso sm:text-3xl"
            >
              {businessConfig.ordering.unavailableHeading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-subtle">
              {businessConfig.ordering.unavailableBody}
            </p>

            <div className="mt-6 space-y-3 border-t border-[rgba(56,41,31,0.12)] pt-5">
              <a
                href={phoneHref}
                className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-sm bg-espresso px-4 py-2.5 text-sm font-medium text-ivory transition-colors hover:bg-terracotta-ink"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call {businessConfig.contact.phoneDisplay}</span>
              </a>

              {safeMapsUrl && (
                <a
                  href={safeMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-sm border border-[rgba(56,41,31,0.26)] bg-cream px-4 py-2.5 text-sm font-medium text-espresso transition-colors hover:bg-oatmeal"
                >
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  <span>Directions on Google Maps</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
