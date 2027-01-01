"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";
import type { Reel } from "@/lib/content";

/**
 * Grid of vertical reels. Cards show a still poster; hovering (mouse/trackpad)
 * streams a muted preview, and only that one card ever holds a <video>, so the
 * page stays light. Clicking opens the reel full-screen with sound.
 */
export default function ReelGrid({ reels }: { reels: Reel[] }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <>
      <ul className="grid grid-cols-2 gap-3 pb-0 md:grid-cols-3 md:gap-5 md:pb-16">
        {reels.map((r, i) => (
          <li key={r.video} className={i % 3 === 1 ? "md:translate-y-16" : ""}>
            <Reveal delay={(i % 3) * 90}>
              <ReelCard reel={r} onOpen={() => setOpen(i)} />
            </Reveal>
          </li>
        ))}
      </ul>
      <Player reels={reels} index={open} onIndex={setOpen} />
    </>
  );
}

function ReelCard({ reel, onOpen }: { reel: Reel; onOpen: () => void }) {
  const [preview, setPreview] = useState(false);
  const [playing, setPlaying] = useState(false);

  const start = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse") setPreview(true);
  };
  const stop = () => {
    setPreview(false);
    setPlaying(false);
  };

  return (
    <button
      type="button"
      onClick={onOpen}
      onPointerEnter={start}
      onPointerLeave={stop}
      aria-label={`Play ${reel.title}, ${reel.kind}, ${reel.duration}`}
      className="group relative block aspect-[9/16] w-full overflow-hidden rounded-2xl bg-brand-deep text-left text-white shadow-[0_24px_50px_-24px_rgb(20_50_160/0.6)] outline-offset-4 transition-transform duration-700 ease-fluid hover:-translate-y-1.5"
    >
      <Image
        src={reel.poster}
        alt=""
        fill
        sizes="(min-width: 768px) 30vw, 50vw"
        className="object-cover transition-transform duration-1000 ease-fluid group-hover:scale-[1.04]"
      />

      {preview && (
        <video
          src={reel.video}
          muted
          loop
          playsInline
          autoPlay
          preload="auto"
          onPlaying={() => setPlaying(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${playing ? "opacity-100" : "opacity-0"}`}
        />
      )}

      {/* legibility gradient */}
      <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink/85 via-ink/30 to-transparent" />

      <span className="absolute left-3 top-3 max-w-[calc(100%-5rem)] truncate rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-copy md:left-4 md:top-4 md:text-xs">
        {reel.kind}
      </span>
      <span className="absolute right-3 top-3 rounded-full bg-ink/60 px-2 py-1 text-[11px] font-semibold tabular-nums md:right-4 md:top-4 md:text-xs">
        {reel.duration}
      </span>

      {/* play badge: hides while the preview is running */}
      <span
        aria-hidden="true"
        className={`absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-copy shadow-lg transition-[opacity,transform] duration-500 ease-fluid md:h-16 md:w-16 ${
          playing ? "scale-75 opacity-0" : "scale-100 opacity-100"
        }`}
      >
        <svg viewBox="0 0 24 24" className="ml-1 h-6 w-6" fill="currentColor">
          <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" />
        </svg>
      </span>

      <span className="absolute inset-x-0 bottom-0 p-4 md:p-5">
        <span className="display block text-2xl leading-none md:text-4xl">{reel.title}</span>
      </span>
    </button>
  );
}

function Player({ reels, index, onIndex }: { reels: Reel[]; index: number | null; onIndex: (i: number | null) => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const isOpen = index !== null;
  const reel = index !== null ? reels[index] : null;

  const step = useCallback(
    (d: number) => {
      if (index === null) return;
      onIndex((index + d + reels.length) % reels.length);
    },
    [index, onIndex, reels.length]
  );

  useEffect(() => {
    const dlg = ref.current;
    if (!dlg) return;
    if (isOpen && !dlg.open) dlg.showModal();
    if (!isOpen && dlg.open) dlg.close();
    document.body.style.overflow = isOpen ? "hidden" : "";
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, step]);

  const arrow = "flex h-12 w-12 flex-none items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/20 transition-colors duration-300 hover:bg-white/20";

  return (
    <dialog
      ref={ref}
      aria-label={reel ? `${reel.title} reel` : "Reel player"}
      onClose={() => onIndex(null)}
      onClick={(e) => e.target === e.currentTarget && onIndex(null)}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-ink/95 p-0 text-white backdrop:bg-transparent open:flex open:items-center open:justify-center"
    >
      {reel && (
        <div className="flex h-full w-full items-center justify-center gap-3 px-3 py-16 md:gap-8" onClick={(e) => e.target === e.currentTarget && onIndex(null)}>
          <button type="button" aria-label="Previous reel" onClick={() => step(-1)} className={`${arrow} hidden md:flex`}>
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2"><path d="m15 18-6-6 6-6" /></svg>
          </button>

          <figure className="relative m-0 flex h-full max-h-[calc(100dvh-8rem)] flex-col items-center">
            <video
              key={reel.video}
              src={reel.video}
              poster={reel.poster}
              controls
              autoPlay
              playsInline
              className="aspect-[9/16] h-full max-w-[calc(100vw-1.5rem)] rounded-2xl bg-black object-contain shadow-2xl"
            />
            <figcaption className="mt-3 flex w-full items-center justify-between gap-4 text-sm">
              <span>
                <span className="display mr-2 text-xl">{reel.title}</span>
                <span className="text-white/60">{reel.kind}</span>
              </span>
              <span className="tabular-nums text-white/60">
                {index! + 1} / {reels.length}
              </span>
            </figcaption>
          </figure>

          <button type="button" aria-label="Next reel" onClick={() => step(1)} className={`${arrow} hidden md:flex`}>
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2"><path d="m9 18 6-6-6-6" /></svg>
          </button>

          {/* phone: prev/next sit at the bottom */}
          <div className="fixed inset-x-0 bottom-4 flex justify-center gap-4 md:hidden">
            <button type="button" aria-label="Previous reel" onClick={() => step(-1)} className={arrow}>
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2"><path d="m15 18-6-6 6-6" /></svg>
            </button>
            <button type="button" aria-label="Next reel" onClick={() => step(1)} className={arrow}>
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2"><path d="m9 18 6-6-6-6" /></svg>
            </button>
          </div>

          <button
            type="button"
            aria-label="Close player"
            onClick={() => onIndex(null)}
            className="fixed right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white text-copy shadow-lg transition-transform duration-300 hover:scale-105"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M6 6l12 12M18 6 6 18" /></svg>
          </button>
        </div>
      )}
    </dialog>
  );
}
