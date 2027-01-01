import Image from "next/image";
import ReelGrid from "./ReelGrid";
import { SectionNumber } from "./Bits";
import { polaroids, projectsIntro, reels } from "@/lib/content";

export default function Projects() {
  return (
    <div id="work" className="flex scroll-mt-4 flex-col gap-3 md:gap-6">
      <section className="glass-blue relative flex min-h-[28rem] flex-col items-center justify-center overflow-hidden rounded-2xl px-6 py-24 text-center text-white md:min-h-[38rem]">
        <SectionNumber n={3} />
        {polaroids[0] && (
          <div aria-hidden="true" className="absolute right-[6%] top-[9%] w-24 rotate-[9deg] bg-white p-1.5 shadow-xl md:w-44 md:p-2.5">
            <div className="relative aspect-[4/5]">
              <Image src={polaroids[0].src} alt="" fill sizes="176px" className="object-cover" />
            </div>
          </div>
        )}
        {polaroids[1] && (
          <div aria-hidden="true" className="absolute bottom-[8%] left-[6%] w-24 -rotate-[9deg] bg-white p-1.5 shadow-xl md:w-44 md:p-2.5">
            <div className="relative aspect-[4/5]">
              <Image src={polaroids[1].src} alt="" fill sizes="176px" className="object-cover" />
            </div>
          </div>
        )}
        <h2 className="relative">
          <span className="script mb-4 block w-max origin-bottom-left -rotate-3 text-left text-5xl md:text-7xl">Selected</span>
          <span className="display block text-[clamp(4.5rem,15vw,15rem)]">Projects</span>
        </h2>
        <p className="relative mt-4 max-w-md text-base leading-7 text-pretty">{projectsIntro}</p>
      </section>

      <section aria-label="Reels" className="relative overflow-hidden rounded-2xl glass-light px-3 py-14 sm:px-6 md:px-10 md:py-16 xl:px-16">
        <SectionNumber n={4} />
        <ReelGrid reels={reels} />
      </section>
    </div>
  );
}
