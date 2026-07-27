import type { Metadata } from "next";
import { Geist, Geist_Mono, Marcellus } from "next/font/google";
import localFont from "next/font/local";
import { SmoothScrollProvider } from "@/components/providers/smooth-scroll";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const marcellus = Marcellus({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400"],
});

const glimmerOfLight = localFont({
  src: "../public/fonts/glimmer_of_light/glimmer of light.otf",
  variable: "--font-glimmer-of-light",
  display: "swap",
});

export const metadata: Metadata = {
  title: "GEOSPHERE 2026 — Velvet Masquerade Royale",
  description: "A theatrical dual-tone geophysics competition experience.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${marcellus.variable} ${glimmerOfLight.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-[#2C1E18] text-[#FDFBF7] font-sans selection:bg-[#D4AF37] selection:text-[#2C1E18]">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
