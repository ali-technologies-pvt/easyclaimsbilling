"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { ChevronDown, Menu, Phone } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Logo } from "./Logo";
import { MegaMenu } from "./MegaMenu";
import { SpecialtiesMegaMenu } from "./SpecialtiesMegaMenu";
import { MobileDrawer } from "./MobileDrawer";
import { mainNav, site } from "@/data/site";
import { cn } from "@/lib/utils";

type MenuKey = "services" | "specialties";
const MENU_IDS: Record<MenuKey, string> = {
  services: "services-menu",
  specialties: "specialties-menu",
};
const keyFor = (href: string): MenuKey => (href === "/specialties" ? "specialties" : "services");
const CLOSE_DELAY_MS = 180;

const linkClasses =
  "relative inline-flex min-h-11 items-center px-3 text-[0.9375rem] font-medium text-text transition-colors duration-200 hover:text-primary " +
  "after:absolute after:inset-x-3 after:bottom-1.5 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-accent-bright " +
  "after:transition-transform after:duration-300 after:ease-out-soft hover:after:scale-x-100 focus-visible:after:scale-x-100";

export function Header() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [openKey, setOpenKey] = useState<MenuKey | null>(null);
  const menuOpen = openKey !== null;
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);

  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const itemRefs = useRef<Partial<Record<MenuKey, HTMLLIElement | null>>>({});
  const chevronRefs = useRef<Partial<Record<MenuKey, HTMLButtonElement | null>>>({});
  const panelRef = useRef<HTMLDivElement>(null);
  const drawerTriggerRef = useRef<HTMLButtonElement>(null);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });

  // Close menus whenever the page changes.
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpenKey(null);
    setDrawerOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const cancelClose = useCallback(() => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  }, []);

  const openMenu = useCallback(
    (key: MenuKey) => {
      cancelClose();
      setOpenKey(key);
    },
    [cancelClose],
  );

  const closeMenu = useCallback(() => {
    cancelClose();
    setOpenKey(null);
  }, [cancelClose]);

  const scheduleClose = useCallback(() => {
    cancelClose();
    closeTimer.current = setTimeout(() => setOpenKey(null), CLOSE_DELAY_MS);
  }, [cancelClose]);

  useEffect(() => cancelClose, [cancelClose]);

  function focusFirstMenuItem(key: MenuKey) {
    openMenu(key);
    // The panel mounts on the next render, so wait a moment before focusing.
    setTimeout(() => panelRef.current?.querySelector<HTMLAnchorElement>("ul a")?.focus(), 40);
  }

  function onTriggerKeyDown(event: KeyboardEvent<HTMLElement>, key: MenuKey) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      focusFirstMenuItem(key);
    }
  }

  function onHeaderKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key !== "Escape" || !menuOpen) return;
    const insidePanel = panelRef.current?.contains(document.activeElement);
    closeMenu();
    if (insidePanel && openKey) chevronRefs.current[openKey]?.focus();
  }

  // Close the menu when keyboard focus moves somewhere outside it.
  function onHeaderBlur(event: React.FocusEvent<HTMLElement>) {
    const next = event.relatedTarget as Node | null;
    if (!next || !menuOpen) return;
    if (openKey && itemRefs.current[openKey]?.contains(next)) return;
    if (panelRef.current?.contains(next)) return;
    closeMenu();
  }

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header
      data-scrolled={scrolled}
      onKeyDown={onHeaderKeyDown}
      onBlur={onHeaderBlur}
      className="group/header sticky top-0 z-50 h-20"
    >
      {/* Floating pill. Glass is allowed on the header. */}
      <div className="mx-auto h-full max-w-[1760px] px-3 pt-2 sm:px-5">
        <div className="group-data-[scrolled=true]/header:shadow-lift relative flex h-16 items-center justify-between gap-6 rounded-full border border-transparent px-4 transition-[box-shadow,border-color,background-color] duration-300 lg:pr-3 lg:pl-7">
          <div
            aria-hidden="true"
            className="bg-background border-border pointer-events-none absolute inset-0 overflow-hidden rounded-full border"
          >
            <div className="glass absolute inset-0 opacity-0 transition-opacity duration-300 group-data-[scrolled=true]/header:opacity-100" />
            <motion.div
              style={{ scaleX: reduce ? 0 : progress }}
              className="bg-accent-bright absolute bottom-0 left-0 h-0.5 w-full origin-left"
            />
          </div>

          <Logo priority className="relative w-[9.5rem] lg:w-[11rem]" />

          <nav aria-label="Primary" className="relative hidden lg:block">
            <ul className="flex items-center">
              {mainNav.map((item) => {
                const active = isActive(item.href);
                if (!item.hasMenu) {
                  return (
                    <li key={item.href} onMouseEnter={closeMenu}>
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className={cn(linkClasses, active && "text-primary after:scale-x-100")}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                }
                const key = keyFor(item.href);
                return (
                  <li
                    key={item.href}
                    ref={(el) => {
                      itemRefs.current[key] = el;
                    }}
                    className="flex items-center"
                    onMouseEnter={() => openMenu(key)}
                    onMouseLeave={scheduleClose}
                  >
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      onKeyDown={(e) => onTriggerKeyDown(e, key)}
                      className={cn(
                        linkClasses,
                        "pr-1",
                        active && "text-primary after:scale-x-100",
                      )}
                    >
                      {item.label}
                    </Link>
                    <button
                      ref={(el) => {
                        chevronRefs.current[key] = el;
                      }}
                      type="button"
                      aria-label={`Show ${key} menu`}
                      aria-expanded={openKey === key}
                      aria-controls={MENU_IDS[key]}
                      onClick={() => (openKey === key ? closeMenu() : openMenu(key))}
                      onKeyDown={(e) => onTriggerKeyDown(e, key)}
                      className="text-text hover:text-primary grid size-11 place-items-center rounded-full transition-colors"
                    >
                      <ChevronDown
                        aria-hidden="true"
                        className={cn(
                          "ease-out-soft size-4 transition-transform duration-300",
                          openKey === key && "rotate-180",
                        )}
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="relative flex items-center gap-2 lg:gap-4" onMouseEnter={closeMenu}>
            <a
              href={site.phone.href}
              className="text-primary hover:text-secondary hidden min-h-11 items-center gap-2 rounded-full px-2 text-[0.9375rem] font-semibold transition-colors xl:inline-flex"
            >
              <Phone aria-hidden="true" className="text-accent size-4" />
              {site.phone.display}
            </a>
            <Button href={site.cta.primary.href} className="rounded-full max-lg:hidden">
              {site.cta.primary.label}
            </Button>

            <a
              href={site.phone.href}
              aria-label={`Call ${site.phone.display}`}
              className="text-primary hover:bg-surface grid size-11 place-items-center rounded-full transition-[transform,background-color] duration-200 active:scale-95 lg:hidden"
            >
              <Phone aria-hidden="true" className="size-5" />
            </a>
            <button
              ref={drawerTriggerRef}
              type="button"
              aria-label="Open menu"
              aria-expanded={drawerOpen}
              onClick={() => setDrawerOpen(true)}
              className="text-primary hover:bg-surface grid size-11 place-items-center rounded-full transition-[transform,background-color] duration-200 active:scale-95 lg:hidden"
            >
              <Menu aria-hidden="true" className="size-6" />
            </button>
          </div>
        </div>
      </div>

      {/* Mega menu (desktop). It overlaps the bar slightly so the pointer never leaves it. */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mega"
            ref={panelRef}
            className="absolute inset-x-0 top-[calc(100%-1rem)] hidden pt-4 lg:block"
            initial={reduce ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onMouseEnter={cancelClose}
            onMouseLeave={scheduleClose}
          >
            <div className="mx-auto max-w-[1760px] px-3 sm:px-5">
              {openKey === "specialties" ? (
                <SpecialtiesMegaMenu id={MENU_IDS.specialties} onNavigate={closeMenu} />
              ) : (
                <MegaMenu id={MENU_IDS.services} onNavigate={closeMenu} />
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <MobileDrawer
        open={drawerOpen}
        pathname={pathname}
        onClose={() => {
          setDrawerOpen(false);
          drawerTriggerRef.current?.focus();
        }}
      />
    </header>
  );
}
