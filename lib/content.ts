/* =========================================================
   All site copy lives here — edit this file to make it yours.
   ========================================================= */

export const site = {
  name: "Aditiya",
  role: "Creative video editor",
  tagline: "Music videos, ads and short films, cut so every second pulls you into the next.",
  email: "hello@aditiya.studio",
  /** Cut-out portrait (transparent background). Replace with your own PNG/WebP. */
  portrait: "/assets/img/portrait.webp",
  portraitAlt: "Illustrated portrait of Aditiya in a denim jacket, holding a cocktail glass",
};

export const nav = [
  { label: "Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

/** Big statement under the hero. Each inner array is one line. */
export const inShort = [
  ["Cut", "the", "noise."],
  ["Keep", "the", "feeling."],
];

export type Reel = {
  title: string;
  /** Short label shown on the card, e.g. "Real estate". */
  kind: string;
  /** Vertical 9:16 video in /public. */
  video: string;
  /** Still frame shown until the video plays. */
  poster: string;
  /** Length shown on the card, m:ss. */
  duration: string;
};

export const projectsIntro = "Six reels, each cut to stop the scroll. Hover to preview, click to watch with sound.";

export const polaroids = [
  { src: "/assets/img/posters/square-yard.jpg" },
  { src: "/assets/img/posters/gym-story.jpg" },
];

/** Titles and labels are editable; files live in /public/assets/videos. */
export const reels: Reel[] = [
  { title: "Evora Space", kind: "Real estate", video: "/assets/videos/evora-space.mp4", poster: "/assets/img/posters/evora-space.jpg", duration: "0:29" },
  { title: "Over Everyone Else", kind: "Talking head", video: "/assets/videos/over-everyone-else.mp4", poster: "/assets/img/posters/over-everyone-else.jpg", duration: "0:31" },
  { title: "Square Yard", kind: "Property tour", video: "/assets/videos/square-yard.mp4", poster: "/assets/img/posters/square-yard.jpg", duration: "1:16" },
  { title: "I Used To Go To Gym", kind: "Podcast clip", video: "/assets/videos/gym-story.mp4", poster: "/assets/img/posters/gym-story.jpg", duration: "0:52" },
  { title: "Charholi", kind: "Home walkthrough", video: "/assets/videos/charholi.mp4", poster: "/assets/img/posters/charholi.jpg", duration: "0:50" },
  { title: "AIR 1", kind: "Promo", video: "/assets/videos/air-1.mp4", poster: "/assets/img/posters/air-1.jpg", duration: "0:10" },
];

export const process = [
  { title: "Listen", desc: "Read the brief and watch every minute of footage before the first cut." },
  { title: "Find the story", desc: "Choose the moment that matters most and build everything around it." },
  { title: "Rough cut", desc: "Lay down structure and rhythm until the edit stands on its own." },
  { title: "Colour and motion", desc: "Grade the look and add motion only where it earns its place." },
  { title: "Sound", desc: "Music, effects and a clean mix so the cut feels as good as it looks." },
  { title: "Deliver", desc: "Review, revise and export in every format the platform asks for." },
];

export const about = {
  lead: "I edit for the feeling first, and the timeline second.",
  body: "I work with brands, artists and independent filmmakers who have great footage and want a sharper story. I find the moment that matters, build the rhythm around it, and keep the edit true to the people on screen.",
  stats: [
    { value: "6", label: "Featured reels" },
    { value: "3", label: "Core editing tools" },
    { value: "M · A · F", label: "Music · Ads · Films" },
  ],
  quote: "If a shot doesn't earn the next second, it's gone.",
};

export const toolkit = [
  { tag: "Everyday editor", name: "Premiere Pro", desc: "Story edits, multicam shoots and long-to-short repurposing." },
  { tag: "Colour room", name: "DaVinci Resolve", desc: "Colour grading and the final look of every project." },
  { tag: "Motion work", name: "After Effects", desc: "Kinetic type, motion graphics and small visual effects." },
];

/** Placeholder testimonials — replace with real client quotes, names and roles. */
export const testimonials = [
  { initials: "CD", name: "Creative Director", role: "Independent agency", quote: "Aditiya found the story in hours of footage we'd almost written off. The final cut felt exactly like us." },
  { initials: "RA", name: "Recording Artist", role: "Music video", quote: "Every cut lands on the beat. He understood the song before I'd finished explaining it." },
  { initials: "HB", name: "Head of Brand", role: "Consumer products", quote: "Clear communication, quick revisions and no fuss. He's the first person we call for ads now." },
  { initials: "FM", name: "Filmmaker", role: "Festival short", quote: "He gives quiet moments room to breathe and never lets the pace drop. A rare balance." },
];

export const contact = {
  script: "Let's connect",
  lines: ["Thank", "you"],
  body: "Send me your footage, your idea, or just a rough brief. Email is the quickest way in.",
  status: "Open for new projects",
};
