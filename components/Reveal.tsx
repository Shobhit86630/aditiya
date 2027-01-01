"use client";

import { createElement, useEffect, useRef, useState, type ElementType, type ReactNode } from "react";

type Props = {
  as?: ElementType;
  className?: string;
  delay?: number;
  children?: ReactNode;
};

/** Lifts and fades its content in the first time it scrolls into view. */
export default function Reveal({ as = "div", className = "", delay = 0, children }: Props) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -5% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return createElement(
    as,
    {
      ref,
      className: `reveal transition-[opacity,transform] duration-1000 ease-fluid ${shown ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"} ${className}`,
      style: { transitionDelay: `${delay}ms` },
    },
    children
  );
}
