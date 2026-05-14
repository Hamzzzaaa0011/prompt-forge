import type { Metadata, Viewport } from "next";
import { Manrope, JetBrains_Mono } from "next/font/google";

import "./globals.css";
import { LenisProvider } from "@/components/LenisProvider";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  weight: ["400", "500"],
  display: "swap",
});

const DEFAULT_SITE_URL = "https://promptforge-virid-gamma.vercel.app";
const resolvedSiteUrl = process.env.NEXT_PUBLIC_APP_URL?.trim() || DEFAULT_SITE_URL;

const metadataBase = (() => {
  try {
    return new URL(resolvedSiteUrl);
  } catch {
    return new URL(DEFAULT_SITE_URL);
  }
})();

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#0A0A0A",
};

export const metadata: Metadata = {
  metadataBase,
  title: "PromptForge — Cinematic AI Prompt Studio",
  description: "Craft prompts like a studio, not a script. PromptForge is a cinematic prompt workspace for creators who want clarity, speed, and output that feels intentional.",
  keywords: ["ai", "prompt-engineering", "nextjs", "tailwindcss", "gemini-api", "groq", "ui-ux", "creative-tools", "developer-tools"],
  authors: [{ name: "Hamza Malik", url: "https://github.com/Hamzzzaaa0011" }],
  openGraph: {
    title: "PromptForge — Cinematic AI Prompt Studio",
    description: "Craft prompts like a studio, not a script. A cinematic prompt workspace for creators who want clarity, speed, and intentional output.",
    siteName: "PromptForge",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "PromptForge — Cinematic AI Prompt Studio",
    description: "Craft prompts like a studio, not a script.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${manrope.variable} ${jetBrainsMono.variable} antialiased`}
        style={{ background: "var(--bg)", color: "var(--text)" }}
      >
        {/* ── Global noise texture overlay ── */}
        <div className="noise-overlay" aria-hidden="true" />

        {/* ── Background mesh with Ken Burns ── */}
        <div
          className="mesh-bg fixed inset-0 -z-20"
          aria-hidden="true"
          style={{ pointerEvents: "none" }}
        />

        {/* ── Ambient gradient glow (slow shift animation) ── */}
        <div
          className="ambient-glow fixed inset-0 -z-10"
          aria-hidden="true"
          style={{ pointerEvents: "none" }}
        />

        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}
