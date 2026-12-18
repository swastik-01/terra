import type { Metadata } from "next";
import { DM_Sans, IBM_Plex_Mono, Newsreader } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { ObservatoryNav } from "@/components/layout/ObservatoryNav";
import { TerraFooter } from "@/components/layout/TerraFooter";

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-dm-sans",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-ibm-plex-mono",
});

export const metadata: Metadata = {
  title: {
    default: "TERRA · Planetary Systems Observatory",
    template: "%s · TERRA",
  },
  description:
    "Understand our planet. Reimagine its future. Interactive 3D planetary globe, sourced global climate benchmarks, and clean-energy transition modeling.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${dmSans.variable} ${ibmPlexMono.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-glacial text-abyss antialiased">
        <SmoothScrollProvider>
          <ObservatoryNav />
          <main className="flex-1">{children}</main>
          <TerraFooter />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
