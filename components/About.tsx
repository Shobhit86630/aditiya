import Image from "next/image";
import Reveal from "./Reveal";
import { ScriptTitle, SectionNumber } from "./Bits";
import { about, site, toolkit } from "@/lib/content";

export default function About() {
  return (
    <div id="about" className="flex scroll-mt-4 flex-col gap-3 md:gap-6">
      <section className="relative overflow-hidden rounded-2xl glass-light">
        <div className="grid md:grid-cols-[3fr_2fr]">
          <div className="px-6 py-16 md:p-16">
            <Reveal>
              <h2>
                <ScriptTitle script="About">{site.name}</ScriptTitle>
              </h2>
              <p className="mt-8 max-w-xl text-xl font-bold text-balance">{about.lead}</p>
              <p className="mt-4 max-w-xl text-base leading-7 text-pretty text-muted">{about.body}</p>
            </Reveal>
            <Reveal>
              <dl className="mt-8 grid max-w-xl gap-3 sm:grid-cols-3">
                {about.stats.map((s) => (
                  <div key={s.label} className="rounded-xl glass-blue p-4 text-white">
                    <dt className="display text-3xl">{s.value}</dt>
                    <dd className="mt-2 text-xs font-medium leading-4">{s.label}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
            <Reveal>
              <blockquote className="script mt-10 max-w-xl -rotate-1 text-4xl text-balance md:text-5xl">{about.quote}</blockquote>
            </Reveal>
          </div>

          <div className="glass-blue relative min-h-[28rem] md:min-h-0">
            <SectionNumber n={6} className="text-white" />
            <Image src={site.portrait} alt={`Portrait of ${site.name}`} fill sizes="(min-width: 768px) 40vw, 100vw" className="object-contain object-bottom" />
          </div>
        </div>
      </section>

      <section aria-labelledby="toolkit-title" className="relative overflow-hidden rounded-2xl glass-light px-6 py-16 md:p-16">
        <SectionNumber n={7} />
        <div id="toolkit-title">
          <h2>
            <ScriptTitle script="My" displayClass="text-6xl md:text-8xl">
              Toolkit
            </ScriptTitle>
          </h2>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {toolkit.map((t, i) => (
            <Reveal key={t.name} delay={i * 80}>
              <article className="flex h-full flex-col rounded-2xl glass-blue p-6 text-white transition-transform duration-700 ease-fluid hover:-translate-y-1">
                <span className="w-max rounded-full bg-white px-3 py-1 text-xs font-semibold text-copy">{t.tag}</span>
                <h3 className="display mt-8 text-4xl">{t.name}</h3>
                <p className="mt-3 text-sm leading-6 text-pretty">{t.desc}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
