"use client";

import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/lib/content";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const btnRef = useRef<HTMLButtonElement>(null);

  // highlight the nav link for the section in the middle of the screen
  useEffect(() => {
    const ids = nav.map((n) => n.href.slice(1));
    const update = () => {
      const mid = window.innerHeight * 0.4;
      let current: string | null = null;
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= mid) current = id;
      }
      setActive(current);
    };
    let raf = 0;
    const onScroll = () => {
      if (!raf)
        raf = requestAnimationFrame(() => {
          raf = 0;
          update();
        });
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        setOpen(false);
        btnRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-6 z-50 flex justify-center px-6 md:top-10">
      <nav
        aria-label="Primary"
        className="relative z-10 flex w-full max-w-sm items-center justify-between gap-8 rounded-full border border-white/20 bg-ink/80 py-2 pl-5 pr-2 text-white shadow-lg shadow-black/30 backdrop-blur-md md:w-max md:max-w-none"
      >
        <a href="#top" className="script text-2xl" onClick={() => setOpen(false)}>
          {site.name}
        </a>

        <ul className="hidden items-center gap-6 md:flex">
          {nav.map((n) => {
            const isActive = active === n.href.slice(1);
            return (
              <li key={n.href}>
                <a
                  href={n.href}
                  aria-current={isActive ? "true" : undefined}
                  className={`border-b-2 py-1 text-sm font-medium transition-colors duration-500 ease-fluid ${
                    isActive ? "border-white text-white" : "border-transparent text-white/75 hover:text-white"
                  }`}
                >
                  {n.label}
                </a>
              </li>
            );
          })}
        </ul>

        <a
          href="#contact"
          className="hidden rounded-full bg-white px-4 py-2 text-sm font-semibold text-copy transition-transform duration-500 ease-fluid hover:-translate-y-0.5 active:scale-[0.98] md:inline-flex"
        >
          Let&apos;s talk
        </a>

        <button
          ref={btnRef}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
          className="relative h-10 w-10 flex-none rounded-full bg-white md:hidden"
        >
          <span
            className={`absolute left-1/2 top-1/2 -ml-2 h-0.5 w-4 bg-brand transition-transform duration-500 ease-fluid ${
              open ? "rotate-45" : "-translate-y-1"
            }`}
          />
          <span
            className={`absolute left-1/2 top-1/2 -ml-2 h-0.5 w-4 bg-brand transition-transform duration-500 ease-fluid ${
              open ? "-rotate-45" : "translate-y-1"
            }`}
          />
        </button>
      </nav>

      <div
        id="mobile-menu"
        inert={!open}
        className={`fixed inset-0 flex flex-col justify-center bg-ink/95 px-8 transition-opacity duration-700 ease-fluid md:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <ul className="flex flex-col gap-4">
          {nav.map((n, i) => (
            <li key={n.href} className="overflow-hidden">
              <a
                href={n.href}
                onClick={() => setOpen(false)}
                style={{ transitionDelay: open ? `${100 + i * 60}ms` : "0ms" }}
                className={`display block py-1 text-6xl text-white transition-[transform,opacity] duration-700 ease-fluid ${
                  open ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
                }`}
              >
                {n.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
