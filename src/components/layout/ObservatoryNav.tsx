"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Globe2, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

const NAV_LINKS = [
  { code: "01", label: "Observatory", href: "/" },
  { code: "02", label: "Atlas Maps", href: "/observatory" },
  { code: "03", label: "Clean Energy", href: "/energy" },
  { code: "04", label: "Research", href: "/research" },
];

export function ObservatoryNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 border-b border-abyss/15 bg-glacial/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 py-3.5 sm:px-8 lg:px-10">
          <Link
            href="/"
            className="flex items-center gap-3"
            aria-label="TERRA Observatory Home"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-sm bg-ocean text-glacial">
              <Globe2 className="h-4 w-4" />
            </span>
            <div className="flex flex-col leading-none">
              <span className="font-serif text-xl font-medium tracking-tight text-abyss sm:text-2xl">
                TERRA
              </span>
              <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-slate-muted">
                Planetary Systems Atlas
              </span>
            </div>
          </Link>

          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-7 md:flex"
          >
            {NAV_LINKS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-baseline gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors ${
                    active
                      ? "font-bold text-ocean"
                      : "text-slate-muted hover:text-abyss"
                  }`}
                >
                  <span className="text-[9px] text-biosphere">{item.code}.</span>
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/research#brief-inquiry"
              className="hidden rounded-sm bg-abyss px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-glacial transition-colors hover:bg-ocean sm:inline-flex"
            >
              Methodology
            </Link>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="terra-mobile-nav"
              aria-label={open ? "Close Menu" : "Open Menu"}
              className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-abyss/20 text-abyss md:hidden"
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="terra-mobile-nav"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="fixed inset-0 z-30 flex flex-col justify-between bg-glacial px-6 pb-8 pt-24 text-abyss md:hidden"
          >
            <nav className="flex flex-col divide-y divide-abyss/15 border-t border-abyss/15">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline justify-between py-5 font-serif text-3xl text-abyss hover:text-ocean"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-biosphere">
                    [{item.code}]
                  </span>
                </Link>
              ))}
            </nav>

            <div className="rounded-sm border border-abyss/15 bg-cloud p-4 font-mono text-[10px] uppercase tracking-[0.18em] text-slate-muted">
              TERRA PLANETARY ATLAS · SOURCED BASELINES & ILLUSTRATIVE SCENARIOS
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
