import Reveal from "./Reveal";
import { ScriptTitle, SectionNumber } from "./Bits";
import EditTimeline from "./EditTimeline";
import { process } from "@/lib/content";

export default function Process() {
  return (
    <section id="process" className="relative scroll-mt-4 overflow-hidden rounded-2xl glass-light">
      <SectionNumber n={5} />
      <div className="grid md:grid-cols-[1fr_1fr]">
        <div className="relative flex flex-col px-6 pt-16 md:min-h-[46rem] md:px-16 md:py-20">
          <h2 className="relative z-0">
            <ScriptTitle script="My">Process</ScriptTitle>
          </h2>
          <p className="mt-6 max-w-sm text-base leading-7 text-pretty text-muted">
            Every project runs through the same six passes, from the first watch-through to the final export.
          </p>
          <Reveal className="mt-10 md:mt-auto">
            <EditTimeline />
          </Reveal>
        </div>

        <ol className="relative flex flex-col justify-center gap-8 px-6 py-16 md:py-20 md:pl-4 md:pr-16">
          <span aria-hidden="true" className="absolute bottom-20 left-[1.8rem] top-20 w-0.5 bg-brand md:left-[0.8rem]" />
          {process.map((s, i) => (
            <Reveal as="li" key={s.title} className="relative pl-8">
              <span aria-hidden="true" className="absolute left-0 top-1.5 h-3 w-3 rounded-full bg-brand" />
              <span className="inline-block rounded-full border border-brand px-3 py-0.5 text-xs font-semibold">
                Step {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-2 text-lg font-bold">{s.title}</h3>
              <p className="mt-1 max-w-md text-sm leading-6 text-pretty text-muted">{s.desc}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
