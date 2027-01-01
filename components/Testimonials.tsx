import Reveal from "./Reveal";
import { ScriptTitle, SectionNumber } from "./Bits";
import { testimonials } from "@/lib/content";

export default function Testimonials() {
  return (
    <section aria-label="Client testimonials" className="relative overflow-hidden rounded-2xl glass-light px-6 py-16 md:p-16">
      <SectionNumber n={8} />
      <h2>
        <ScriptTitle script="What clients" displayClass="text-6xl md:text-8xl">
          Say
        </ScriptTitle>
      </h2>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {testimonials.map((t, i) => (
          <Reveal key={t.initials + i} className="h-full" delay={i * 80}>
            <figure className="flex h-full flex-col rounded-2xl glass-blue p-6 text-white transition-transform duration-700 ease-fluid hover:-translate-y-1">
              <figcaption className="flex items-center gap-3">
                <span aria-hidden="true" className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-white text-sm font-bold text-copy">
                  {t.initials}
                </span>
                <span>
                  <span className="block text-sm font-bold">{t.name}</span>
                  <span className="block text-xs">{t.role}</span>
                </span>
              </figcaption>
              <p aria-label="Rated 5 out of 5" role="img" className="mt-5 text-base tracking-widest">
                ★★★★★
              </p>
              <blockquote className="mt-4 text-base italic leading-7 text-pretty">“{t.quote}”</blockquote>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
