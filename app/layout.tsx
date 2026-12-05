import type { Metadata } from "next";
import { Cinzel, EB_Garamond, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import SmoothScrolling from "@/components/ui/SmoothScrolling";
import ScrollProgress from "@/components/ui/ScrollProgress";
import HollowKnightBackdrop from "@/components/ui/HollowKnightBackdrop";

// Webfont fallbacks closely matching Trajan (Primary) and Perpetua (Secondary)
const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-cinzel",
  weight: ["400", "500", "600", "700"],
});

const ebGaramond = EB_Garamond({
  subsets: ["latin"],
  variable: "--font-eb-garamond",
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Sai Amirthesh — Software Engineer",
  description:
    "Minimalist Hollow Knight themed portfolio of Sai Amirthesh — Computer Science & AI student at VIT engineering backend systems, distributed architectures, and applied AI.",
  icons: {
    icon: [
      { url: "/logo.svg", type: "image/svg+xml" },
      { url: "/MyLogo.png", type: "image/png" },
    ],
    shortcut: "/logo.svg",
    apple: "/MyLogo.png",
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
      className={`dark ${cinzel.variable} ${ebGaramond.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans antialiased bg-[#050608] text-[#f2efe9] selection:bg-[#f2efe9] selection:text-[#050608] min-h-screen relative">
        <HollowKnightBackdrop />
        <ScrollProgress />
        <SmoothScrolling>
          <div className="relative z-10">{children}</div>
        </SmoothScrolling>
      </body>
    </html>
  );
}
