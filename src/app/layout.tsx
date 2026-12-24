import type { Metadata } from "next";
import { JetBrains_Mono, Outfit, Plus_Jakarta_Sans, Syne } from "next/font/google";
import { MotionProvider, ScrollProgressBar } from "@/components/ui/MotionPrimitives";
import WinterSnow from "@/components/WinterSnow";
import "./globals.css";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["600", "700"],
});

const SITE_URL = "https://krunalmaurya.dev";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Krunal Maurya — Backend Developer | Node.js, Express, Laravel",
    template: "%s | Krunal Maurya",
  },
  description:
    "Backend Developer (4y 10m) at Hyperlink Infosystem, Ahmedabad. Node.js & PHP/Laravel REST APIs, Socket.IO real-time systems, PostgreSQL, Redis, payments. Immediate joiner.",
  keywords: [
    "Krunal Maurya",
    "Backend Developer",
    "Node.js Developer",
    "Express.js",
    "PHP Laravel Developer",
    "CodeIgniter",
    "PostgreSQL",
    "Socket.IO",
    "Redis",
    "Ahmedabad",
    "Immediate Joiner",
    "Claude Code",
    "Cursor",
    "GitHub Copilot",
    "ChatGPT",
    "Google AI Studio",
    "Antigravity",
  ],
  authors: [{ name: "Krunal Maurya" }],
  creator: "Krunal Maurya",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "Krunal Maurya — Backend Developer",
    title: "Krunal Maurya — Backend Developer | Node.js, Express, Laravel",
    description:
      "4y 10m building REST APIs & real-time systems (ride booking, food delivery, hotels, auctions). PostgreSQL · Redis · Socket.IO · Payments. Immediate joiner.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Krunal Maurya — Backend Developer",
    description:
      "Node.js & PHP/Laravel backend developer. Real-time systems, payments, PostgreSQL. Immediate joiner — Ahmedabad, India.",
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Krunal Maurya",
  jobTitle: "Backend Developer",
  url: SITE_URL,
  email: "mailto:krunalmaurya7698@gmail.com",
  telephone: "+91-8849652931",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Ahmedabad",
    addressRegion: "Gujarat",
    addressCountry: "IN",
  },
  sameAs: ["https://www.linkedin.com/in/krunal-maurya-781a15224"],
  knowsAbout: [
    "Node.js",
    "Express.js",
    "PHP",
    "Laravel",
    "CodeIgniter",
    "PostgreSQL",
    "MySQL",
    "MongoDB",
    "Redis",
    "Socket.IO",
    "JWT",
    "REST APIs",
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${syne.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} ${outfit.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[var(--bg-canvas)] text-[var(--text-primary)]">
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("portfolio-theme");if(t==="light"||t==="dark"){document.documentElement.setAttribute("data-theme",t)}else{document.documentElement.removeAttribute("data-theme")}}catch(e){}`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <MotionProvider>
          <ScrollProgressBar />
          <WinterSnow />
          {children}
        </MotionProvider>
      </body>
    </html>
  );
}
