/**
 * Decorative editing timeline: the process steps laid out as clips on an NLE
 * track, a music waveform underneath and a playhead sweeping across.
 * Pure CSS — the only motion is one transform animation on the playhead.
 */

type Clip = { label: string; from: number; to: number; tone: string };

const TONES = {
  blue: "bg-brand text-white",
  sky: "bg-sky text-ink",
  white: "bg-white text-copy",
  gold: "bg-[#FFD1A3] text-ink",
  rose: "bg-[#F58CA9] text-ink",
};

const tracks: { name: string; clips: Clip[]; audio?: boolean }[] = [
  {
    name: "V2",
    clips: [
      { label: "Title", from: 3, to: 19, tone: TONES.gold },
      { label: "Lower third", from: 44, to: 68, tone: TONES.rose },
      { label: "End card", from: 80, to: 99, tone: TONES.gold },
    ],
  },
  {
    name: "V1",
    clips: [
      { label: "Listen", from: 0, to: 13, tone: TONES.sky },
      { label: "Story", from: 13, to: 32, tone: TONES.blue },
      { label: "Rough cut", from: 32, to: 55, tone: TONES.white },
      { label: "Colour", from: 55, to: 80, tone: TONES.blue },
      { label: "Deliver", from: 80, to: 100, tone: TONES.sky },
    ],
  },
  {
    name: "A1",
    audio: true,
    clips: [
      { label: "Music", from: 0, to: 47, tone: "bg-brand/35 text-white" },
      { label: "Music", from: 47, to: 100, tone: "bg-brand/35 text-white" },
    ],
  },
  {
    name: "A2",
    clips: [
      { label: "VO", from: 8, to: 28, tone: "bg-white/15 text-white" },
      { label: "SFX", from: 36, to: 47, tone: "bg-white/15 text-white" },
      { label: "SFX", from: 56, to: 67, tone: "bg-white/15 text-white" },
      { label: "Room tone", from: 72, to: 97, tone: "bg-white/15 text-white" },
    ],
  },
];

// deterministic waveform so server and client render the same bars
const WAVE = Array.from({ length: 64 }, (_, i) => {
  const v = Math.abs(Math.sin(i * 0.9) * 0.6 + Math.sin(i * 0.23) * 0.4);
  return Math.round(25 + v * 70);
});

export default function EditTimeline() {
  return (
    <div aria-hidden="true" className="w-full select-none rounded-2xl bg-ink p-3 text-white shadow-[0_30px_60px_-30px_rgb(4_10_31/0.8)] ring-1 ring-white/10 md:p-4">
      {/* header bar */}
      <div className="flex items-center justify-between gap-3 px-1 pb-3">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#F58CA9]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#FFD1A3]" />
          <span className="h-2.5 w-2.5 rounded-full bg-sky" />
          <span className="ml-2 truncate text-[11px] text-white/50">final_v3.prproj</span>
        </div>
        <span className="rounded-md bg-white/10 px-2 py-0.5 font-mono text-[11px] tabular-nums text-sky">00:00:24:12</span>
      </div>

      <div className="flex gap-2">
        {/* track names */}
        <div className="flex w-8 flex-none flex-col gap-1.5 pt-5.5">
          {tracks.map((t) => (
            <span key={t.name} className="flex h-11 items-center justify-center rounded-md bg-white/5 text-[10px] font-semibold text-white/60 md:h-13">
              {t.name}
            </span>
          ))}
        </div>

        {/* ruler + lanes; the playhead spans all of them */}
        <div className="relative flex min-w-0 flex-1 flex-col gap-1.5">
          <div className="relative h-4 border-b border-white/10">
            {Array.from({ length: 21 }, (_, i) => (
              <span key={i} className={`absolute bottom-0 w-px bg-white/25 ${i % 5 === 0 ? "h-3" : "h-1.5"}`} style={{ left: `${i * 5}%` }} />
            ))}
          </div>
          {tracks.map((t) => (
            <Lane key={t.name} {...t} />
          ))}
          <div className="playhead pointer-events-none absolute inset-0">
            <span className="absolute inset-y-0 left-0 w-0.5 -translate-x-1/2 bg-[#F58CA9] shadow-[0_0_12px_#F58CA9]" />
            <span className="absolute -top-1 left-0 h-3 w-3 -translate-x-1/2 rotate-45 rounded-[2px] bg-[#F58CA9]" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Lane({ clips, audio }: { name: string; clips: Clip[]; audio?: boolean }) {
  return (
    <>
      <div className="relative h-11 rounded-md bg-white/[0.03] md:h-13">
        {clips.map((c, i) => (
          <span
            key={i}
            className={`absolute inset-y-1 flex items-center overflow-hidden rounded-[5px] px-2 text-[10px] font-semibold ring-1 ring-black/10 md:text-xs ${c.tone}`}
            style={{ left: `calc(${c.from}% + 1px)`, width: `calc(${c.to - c.from}% - 2px)` }}
          >
            {audio && (
              <span className="absolute inset-x-1 inset-y-1.5 flex items-center gap-[2px] opacity-70">
                {WAVE.slice(0, Math.max(8, Math.round((c.to - c.from) * 0.64))).map((h, j) => (
                  <span key={j} className="w-full rounded-full bg-sky" style={{ height: `${h}%` }} />
                ))}
              </span>
            )}
            <span className={`relative truncate ${audio ? "rounded bg-ink/70 px-1.5 py-0.5" : ""}`}>{c.label}</span>
          </span>
        ))}
      </div>
    </>
  );
}
