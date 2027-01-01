import Image from "next/image";
import { SectionNumber } from "./Bits";
import PrismSweep from "./PrismSweep";
import { site } from "@/lib/content";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[calc(100svh-1.5rem)] flex-col overflow-hidden rounded-2xl bg-prism-ink text-white md:min-h-[calc(100svh-3rem)]"
    >
      <PrismSweep />
      <SectionNumber n={1} className="hidden md:block" />

      <div className="relative flex flex-1 flex-col items-center pt-24 md:pt-28">
        <h1 className="relative z-0 flex w-full flex-col items-center">
          <span className="script mb-2 -rotate-6 text-4xl text-copy md:mb-3 md:-translate-x-[24vw] md:text-6xl">Creative</span>
          <span className="display self-stretch whitespace-nowrap bg-[linear-gradient(90deg,var(--color-copy)_30%,#fff_42%)] bg-clip-text text-center tracking-tight text-transparent text-[clamp(4.5rem,21.5vw,min(27rem,46svh))]">Portfolio</span>
        </h1>

        <div className="relative z-10 mt-1 min-h-[92vw] w-full flex-1 md:absolute md:inset-x-0 md:bottom-0 md:mt-0 md:h-[80%] md:min-h-0 md:flex-none">
          <Image
            src={site.portrait}
            alt={site.portraitAlt}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            loading="eager"
            fetchPriority="high"
            className="photo-mono object-contain object-bottom"
          />
        </div>
      </div>

      <div className="relative z-20 m-3 flex flex-col gap-6 rounded-2xl bg-white/85 p-6 shadow-lg shadow-prism-ink/20 md:absolute md:m-0 md:rounded-none md:bg-transparent md:shadow-none md:inset-x-0 md:bottom-0 md:flex-row md:items-end md:justify-between md:p-10">
        <div className="max-w-xs text-copy md:max-w-56 xl:max-w-xs">
          <p className="text-lg font-semibold">{site.name}</p>
          <p className="mt-2 text-sm leading-6 text-pretty">{site.tagline}</p>
        </div>
        <div className="flex flex-col items-start gap-4 md:items-end">
          <p className="text-sm font-medium text-copy md:text-white">{site.role}</p>
          <a
            href="#work"
            className="rounded-full bg-copy px-6 py-3 text-base font-semibold text-white transition-transform md:bg-white md:text-copy duration-500 ease-fluid hover:-translate-y-0.5 active:scale-[0.98]"
          >
            See my work
          </a>
        </div>
      </div>
    </section>
  );
}
