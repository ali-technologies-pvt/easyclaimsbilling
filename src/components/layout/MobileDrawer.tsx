"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronDown, Phone, X } from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "./Logo";
import { useScrollLock } from "./SmoothScroll";
import { mainNav, site } from "@/data/site";
import { services } from "@/data/services";
import { specialties } from "@/data/specialties";
import { cn } from "@/lib/utils";

type MobileDrawerProps = {
  open: boolean;
  onClose: () => void;
  pathname: string;
};

const ease = [0.22, 1, 0.36, 1] as const;

export function MobileDrawer({ open, onClose, pathname }: MobileDrawerProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const reduce = useReducedMotion();
  const { stop, start } = useScrollLock();

  // Pause page scroll and move focus into the drawer while it is open.
  useEffect(() => {
    if (!open) return;
    stop();
    closeRef.current?.focus();
    return () => start();
  }, [open, stop, start]);

  // Keep Tab inside the drawer, close on Escape.
  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape") {
      event.stopPropagation();
      onClose();
      return;
    }
    if (event.key !== "Tab") return;
    const focusable = panelRef.current?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
    );
    if (!focusable?.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  const slide = reduce ? { duration: 0 } : { duration: 0.35, ease };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[60] lg:hidden" onKeyDown={onKeyDown}>
          <motion.div
            className="bg-primary/55 absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.25 }}
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="bg-background shadow-lift absolute inset-y-0 right-0 flex w-[min(92vw,26rem)] flex-col"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={slide}
          >
            <div className="border-border flex h-20 shrink-0 items-center justify-between border-b px-5">
              <Logo className="w-40" />
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close menu"
                className="text-primary hover:bg-surface grid size-11 place-items-center rounded-full transition-[transform,background-color] duration-200 active:scale-95"
              >
                <X aria-hidden="true" className="size-6" />
              </button>
            </div>

            <nav
              aria-label="Mobile"
              data-lenis-prevent
              className="min-h-0 flex-1 touch-pan-y overflow-y-auto overscroll-contain px-3 py-4"
            >
              <ul className="space-y-1">
                {mainNav.map((item) => {
                  const active =
                    item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                  if (!item.hasMenu) {
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={onClose}
                          aria-current={active ? "page" : undefined}
                          className={cn(
                            "hover:bg-surface flex min-h-12 items-center rounded-xl px-4 text-lg font-semibold transition-colors",
                            active ? "text-accent" : "text-primary",
                          )}
                        >
                          {item.label}
                        </Link>
                      </li>
                    );
                  }
                  const isServices = item.href === "/services";
                  const expanded = openMenu === item.href;
                  const panelId = `mobile-menu-${isServices ? "services" : "specialties"}`;
                  const links = isServices
                    ? services.map((service) => ({
                        key: service.slug,
                        href: `/services/${service.slug}`,
                        label: service.title,
                        icon: service.icon,
                      }))
                    : specialties.map((specialty) => ({
                        key: specialty.slug,
                        href: `/specialties/${specialty.slug}`,
                        label: specialty.name,
                        icon: undefined,
                      }));
                  return (
                    <li key={item.href}>
                      <button
                        type="button"
                        aria-expanded={expanded}
                        aria-controls={panelId}
                        onClick={() => setOpenMenu(expanded ? null : item.href)}
                        className={cn(
                          "hover:bg-surface flex min-h-12 w-full items-center justify-between rounded-xl px-4 text-lg font-semibold transition-colors",
                          active ? "text-accent" : "text-primary",
                        )}
                      >
                        {item.label}
                        <ChevronDown
                          aria-hidden="true"
                          className={cn(
                            "ease-out-soft size-5 transition-transform duration-300",
                            expanded && "rotate-180",
                          )}
                        />
                      </button>
                      <div id={panelId} hidden={!expanded}>
                        {expanded && (
                          <motion.ul
                            initial={reduce ? false : { opacity: 0, y: -8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3, ease }}
                            className="border-border mt-1 mb-2 ml-4 space-y-0.5 border-l pl-2"
                          >
                            <li>
                              <Link
                                href={item.href}
                                onClick={onClose}
                                className="text-accent hover:bg-surface flex min-h-11 items-center rounded-lg px-3 text-[0.9375rem] font-semibold"
                              >
                                {isServices ? "All services" : "All specialties"}
                              </Link>
                            </li>
                            {links.map((link) => (
                              <li key={link.key}>
                                <Link
                                  href={link.href}
                                  onClick={onClose}
                                  className="text-text hover:bg-surface flex min-h-11 items-center gap-3 rounded-lg px-3 text-[0.9375rem] transition-colors"
                                >
                                  {link.icon && (
                                    <Icon
                                      name={link.icon}
                                      className="text-secondary size-4 shrink-0"
                                    />
                                  )}
                                  {link.label}
                                </Link>
                              </li>
                            ))}
                          </motion.ul>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="border-border bg-surface shrink-0 space-y-3 border-t p-5">
              <a
                href={site.phone.href}
                className="text-primary flex min-h-11 items-center gap-3 rounded-xl"
              >
                <Phone aria-hidden="true" className="text-secondary size-5" />
                <span className="font-semibold">{site.phone.display}</span>
              </a>
              <Button
                href={site.cta.primary.href}
                size="lg"
                arrow
                onClick={onClose}
                className="w-full"
              >
                {site.cta.primary.label}
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
