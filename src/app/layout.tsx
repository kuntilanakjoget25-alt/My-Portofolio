import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Providers } from "@/components/layout/providers";

const cascadiaCode = localFont({
  src: [
    { path: "../fonts/CascadiaCode-Variable.ttf", style: "normal" },
    { path: "../fonts/CascadiaCode-Italic-Variable.ttf", style: "italic" },
  ],
  variable: "--font-cascadia",
  display: "swap",
  preload: true,
});

const inter = localFont({
  src: [
    { path: "../fonts/InterVariable.ttf", style: "normal" },
    { path: "../fonts/InterVariable-Italic.woff2", style: "italic" },
  ],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: [{ path: "../fonts/JetBrainsMono-Variable.ttf", style: "normal" }],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://revaldi-os.vercel.app"),
  title: {
    default: "REVALDI.OS — Revaldi Dava Saputra | Frontend Developer",
    template: "%s | REVALDI.OS",
  },
  description:
    "REVALDI.OS is the interactive developer workspace of Revaldi Dava Saputra — Frontend Developer, Creative Web Developer, and Networking enthusiast. Building experiences, not just websites.",
  keywords: [
    "Revaldi Dava Saputra",
    "Frontend Developer",
    "React Developer",
    "Next.js Developer",
    "Portfolio",
    "Networking",
    "Arduino",
  ],
  authors: [{ name: "Revaldi Dava Saputra" }],
  creator: "Revaldi Dava Saputra",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "REVALDI.OS — Revaldi Dava Saputra",
    description: "Building Experiences. Not Just Websites.",
    siteName: "REVALDI.OS",
  },
  twitter: {
    card: "summary_large_image",
    title: "REVALDI.OS — Revaldi Dava Saputra",
    description: "Building Experiences. Not Just Websites.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${cascadiaCode.variable} ${inter.variable} ${jetbrainsMono.variable} antialiased bg-bg-primary text-text-primary font-sans`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

