import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Geist, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  preload: false,
});

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  preload: false,
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  preload: false,
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://bdonoso.dev"),
  title: "Matías Guajardo Donoso — Full Stack Developer",
  description:
    "Portafolio de Matías Guajardo Donoso — Desarrollador Full Stack especializado en React, TypeScript, Next.js, con IA como herramienta de programación.",
  keywords: [
    "desarrollador",
    "full stack",
    "frontend",
    "react",
    "next.js",
    "typescript",
    "tailwind",
    "ia",
    "ai-assisted development",
  ],
  authors: [{ name: "Matías Guajardo Donoso" }],
  icons: {
    icon: "/avatar.png",
    apple: "/avatar.png",
  },
  openGraph: {
    title: "Matías Guajardo Donoso — Full Stack Developer",
    description:
      "Portafolio de Matías Guajardo Donoso — Desarrollador Full Stack especializado en React, TypeScript, Next.js, con IA como herramienta de programación.",
    type: "website",
    locale: "es_ES",
    url: "https://bdonoso.dev",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${spaceGrotesk.variable} ${geist.variable} ${jetbrainsMono.variable} h-full scroll-smooth antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-background text-foreground font-body">
        {children}
      </body>
    </html>
  );
}
