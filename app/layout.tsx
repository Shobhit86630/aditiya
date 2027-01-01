import type { Metadata, Viewport } from "next";
import { Anton, Geist, Yellowtail } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/content";

const body = Geist({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-body" });
const anton = Anton({ subsets: ["latin"], weight: "400", variable: "--font-anton" });
const brush = Yellowtail({ subsets: ["latin"], weight: "400", variable: "--font-brush" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: `${site.name}, ${site.role.toLowerCase()}`,
  description: site.tagline,
  openGraph: {
    title: `${site.name}, ${site.role.toLowerCase()}`,
    description: site.tagline,
    images: [site.portrait],
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${body.variable} ${anton.variable} ${brush.variable}`}>
      <body className="flex min-h-svh flex-col">
        <a
          href="#top"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-white focus:text-copy focus:px-4 focus:py-2 focus:font-semibold"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
