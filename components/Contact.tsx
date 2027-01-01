import Image from "next/image";
import { SectionNumber } from "./Bits";
import { contact, site } from "@/lib/content";

export default function Contact() {
  return (
    <section id="contact" className="glass-blue relative scroll-mt-4 overflow-hidden rounded-2xl text-white">
      <SectionNumber n={9} />
      <div className="grid md:min-h-[44rem] md:grid-cols-[2fr_3fr]">
        <div className="relative order-2 h-[26rem] md:order-1 md:h-auto">
          <Image src={site.portrait} alt={site.portraitAlt} fill sizes="(min-width: 768px) 40vw, 100vw" className="object-contain object-bottom" />
        </div>
        <div className="order-1 flex flex-col items-end justify-center px-6 pb-8 pt-20 text-right md:order-2 md:px-16 md:py-16">
          <h2>
            <span className="script mb-4 block w-max origin-bottom-left -rotate-3 text-left text-4xl md:text-6xl">{contact.script}</span>
            {contact.lines.map((l) => (
              <span key={l} className="display block text-[clamp(5.5rem,14vw,14rem)] leading-[1.02]">
                {l}
              </span>
            ))}
          </h2>
          <p className="mt-6 max-w-sm text-base leading-7 text-pretty">{contact.body}</p>
          <div className="mt-8 flex flex-wrap justify-end gap-3">
            <span className="flex items-center gap-2 rounded-full border border-white px-4 py-3 text-sm font-semibold">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-white" />
              {contact.status}
            </span>
            <a
              href={`mailto:${site.email}`}
              className="flex items-center gap-2 rounded-full bg-white px-4 py-3 text-sm font-semibold text-copy transition-transform duration-500 ease-fluid hover:-translate-y-0.5 active:scale-[0.98]"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
              {site.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
