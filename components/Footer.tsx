import { site } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="text-copy">
      <div className="flex flex-col gap-4 px-6 pb-8 pt-4 text-sm sm:flex-row sm:items-center sm:justify-between md:px-10">
        <span>
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </span>
        <div className="flex items-center gap-6">
          <a href="#top" className="underline-offset-4 hover:underline">
            Back to top
          </a>
          <a href={`mailto:${site.email}`} className="underline-offset-4 hover:underline">
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
