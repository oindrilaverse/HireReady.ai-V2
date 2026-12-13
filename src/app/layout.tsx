import type { Metadata } from "next";
import { Outfit, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { PersistentVideoBackground } from "@/components/layout/PersistentVideoBackground";
import { FloatingNav } from "@/components/layout/FloatingNav";
import { AuthProvider } from "@/context/AuthContext";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "HireReady.AI | 2026–2030 SDE & Universal Career Readiness Platform",
    template: "%s | HireReady.AI",
  },
  description:
    "Executive-grade AI career telemetry, universal multi-domain JD matching, live coding interview cockpit, and 2026–2030 hiring readiness platform.",
  metadataBase: new URL("https://hire-ready-ai-v2.vercel.app"),
  openGraph: {
    title: "HireReady.AI | 2026–2030 SDE & Universal Career Readiness Platform",
    description:
      "Score your resume against any Job Description across Engineering, Product, Data, Finance, Marketing, and Operations.",
    url: "https://hire-ready-ai-v2.vercel.app",
    siteName: "HireReady.AI",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/cinematic-poster.jpg",
        width: 1200,
        height: 630,
        alt: "HireReady.AI - Universal AI Resume & Interview Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "HireReady.AI | Universal AI Career Readiness Platform",
    description:
      "Score your resume against any Job Description in seconds.",
    images: ["/cinematic-poster.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#050508] text-white relative selection:bg-[#ff007f]/35 selection:text-white">
        <AuthProvider>
          <PersistentVideoBackground />
          <FloatingNav />
          <div className="relative z-10 flex-1 flex flex-col">{children}</div>
        </AuthProvider>
      </body>
    </html>
  );
}
