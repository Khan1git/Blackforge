"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";
import { ArrowIcon, ButtonLink } from "@/components/ui/Button";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";

const emptySubscribe = () => () => {};

function subscribeToScroll(callback: () => void) {
  window.addEventListener("scroll", callback, { passive: true });
  window.addEventListener("resize", callback);
  return () => {
    window.removeEventListener("scroll", callback);
    window.removeEventListener("resize", callback);
  };
}

function getScrolledSnapshot() {
  return window.scrollY > 24;
}

export function Header() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const scrolled = useSyncExternalStore(
    subscribeToScroll,
    getScrolledSnapshot,
    () => false,
  );
  const open = openPath === pathname;
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    mass: 0.35,
  });

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setOpenPath(null);
    };

    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const firstLink = panelRef.current?.querySelector<HTMLElement>(
      "a[href], button:not([disabled])",
    );
    firstLink?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenPath(null);
        menuButtonRef.current?.focus();
        return;
      }

      if (event.key !== "Tab") return;

      const focusables = panelRef.current?.querySelectorAll<HTMLElement>(
        "a[href], button:not([disabled])",
      );
      if (!focusables || focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const mobileMenu =
    open && mounted
      ? createPortal(
          <motion.div
            ref={panelRef}
            id="mobile-nav"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={reduceMotion ? false : { opacity: 0, y: -14, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="nav-glass bg-bg fixed inset-x-3 bottom-3 top-24 z-[90] overflow-y-auto rounded-[2rem] border border-line lg:hidden"
          >
            <div className="flex min-h-full flex-col px-6 py-7 sm:px-8">
              <div className="flex items-center justify-between gap-4">
                <p className="label text-accent">Menu</p>
                <p className="label text-muted">{site.tagline}</p>
              </div>
              <nav aria-label="Mobile" className="mt-5">
                <ul>
                  {site.nav.map((item, index) => (
                    <motion.li
                      key={item.href}
                      initial={reduceMotion ? false : { opacity: 0, x: -18 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.38,
                        delay: 0.04 + index * 0.045,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setOpenPath(null)}
                        aria-current={isActive(item.href) ? "page" : undefined}
                        className={cn(
                          "group flex items-center gap-4 border-b border-line py-4",
                          isActive(item.href) ? "text-accent" : "text-ink",
                        )}
                      >
                        <span className="label w-8 text-muted">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="font-display text-[clamp(1.8rem,8vw,2.5rem)] font-semibold leading-none tracking-[-0.045em]">
                          {item.label}
                        </span>
                        <ArrowIcon className="ml-auto" />
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              </nav>

              <div className="mt-auto pt-10">
                <ButtonLink
                  href="/contact"
                  className="w-full rounded-full"
                  size="lg"
                  onClick={() => setOpenPath(null)}
                >
                  Start a project
                </ButtonLink>
                <p className="label mt-6 text-muted">
                  Independent / working worldwide
                </p>
                <p className="label mt-2 text-muted">
                  Reply within {site.responseTime}
                </p>
              </div>
            </div>
          </motion.div>,
          document.body,
        )
      : null;

  return (
    <>
      <header className="site-header sticky top-0 z-[100] px-3 pt-3 sm:px-5">
        <div
          className={cn(
            "nav-glass relative mx-auto flex max-w-[90rem] items-center justify-between gap-4 overflow-hidden rounded-full border border-line px-3 transition-all duration-500 ease-out sm:px-4",
            scrolled ? "h-14" : "h-16",
          )}
        >
          <Logo />

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-1 rounded-full border border-line/70 bg-bg/45 p-1">
              {site.nav.map((item) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "label relative block rounded-full px-3.5 py-2 text-[0.62rem] transition-colors duration-300 hover:text-ink xl:px-4",
                        active ? "text-accent-contrast" : "text-muted",
                      )}
                    >
                      {active ? (
                        <motion.span
                          layoutId="primary-nav-active"
                          className="absolute inset-0 rounded-full bg-ink"
                          transition={
                            reduceMotion
                              ? { duration: 0 }
                              : { type: "spring", stiffness: 420, damping: 34 }
                          }
                        />
                      ) : null}
                      <span className="relative z-10">{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle className="rounded-full border-line bg-bg/55 hover:bg-surface" />
            <ButtonLink
              href="/contact"
              size="sm"
              withArrow={false}
              className="hidden rounded-full md:inline-flex"
              onClick={() => setOpenPath(null)}
            >
              Start a project
            </ButtonLink>
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() =>
                setOpenPath((current) =>
                  current === pathname ? null : pathname,
                )
              }
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              className="inline-flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-full border border-line bg-bg/55 transition-colors hover:bg-surface lg:hidden"
            >
              <span
                className={cn(
                  "block h-px w-5 bg-ink transition-transform duration-300",
                  open && "translate-y-[3.5px] rotate-45",
                )}
              />
              <span
                className={cn(
                  "block h-px w-5 bg-ink transition-transform duration-300",
                  open && "-translate-y-[3.5px] -rotate-45",
                )}
              />
            </button>
          </div>

          <motion.div
            aria-hidden="true"
            className="absolute bottom-0 left-8 right-8 h-px origin-left bg-accent"
            style={{ scaleX: reduceMotion ? 0 : progress }}
          />
        </div>
      </header>
      {mobileMenu}
    </>
  );
}
