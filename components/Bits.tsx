import type { ReactNode } from "react";

/** The small "01", "02"… marker in each panel's top-right corner. */
export function SectionNumber({ n, className = "" }: { n: number; className?: string }) {
  return (
    <span aria-hidden="true" className={`absolute right-5 top-5 z-10 text-xs font-semibold md:right-8 md:top-7 ${className}`}>
      {String(n).padStart(2, "0")}
    </span>
  );
}

/** Script word tilted above a big condensed display word. */
export function ScriptTitle({
  script,
  children,
  displayClass = "text-7xl md:text-9xl",
  scriptClass = "text-4xl md:mb-4 md:text-5xl",
}: {
  script: string;
  children: ReactNode;
  displayClass?: string;
  scriptClass?: string;
}) {
  return (
    <>
      <span className={`script mb-3 block w-max origin-bottom-left -rotate-3 ${scriptClass}`}>{script}</span>
      <span className={`display block ${displayClass}`}>{children}</span>
    </>
  );
}
