"use client";

import { useEffect, useRef, useState } from "react";
import { SectionNumber } from "./Bits";
import { inShort } from "@/lib/content";

const words = inShort.flat();
const DIM = 0.15;

/** Big statement whose words light up one by one as it scrolls through the viewport. */
export default function InShort() {
  const ref = useRef<HTMLElement>(null);
  const [lit, setLit] = useState(words.length); // fully lit until JS measures (no-JS & first paint)

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the section's top reaches 85% of the viewport, 1 when it reaches 25%
      const p = Math.min(Math.max((vh * 0.85 - r.top) / (vh * 0.6), 0), 1);
      setLit(Math.round(p * words.length));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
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

  let i = 0;
  return (
    <section ref={ref} aria-label="What I do" className="relative overflow-hidden rounded-2xl glass-light px-6 py-20 md:px-16 md:py-32">
      <SectionNumber n={2} />
      <p className="script w-max origin-bottom-left -rotate-3 text-4xl md:text-5xl">In short</p>
      <p className="display mt-6 text-[clamp(2.75rem,8.6vw,9rem)] leading-[1.08]">
        {inShort.map((line, li) => (
          <span key={li} className="block">
            {line.map((w) => {
              const idx = i++;
              return (
                <span key={idx} className="transition-opacity duration-700 ease-fluid" style={{ opacity: idx < lit ? 1 : DIM }}>
                  {w}{" "}
                </span>
              );
            })}
          </span>
        ))}
      </p>
    </section>
  );
}
