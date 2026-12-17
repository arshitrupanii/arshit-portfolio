import type { Metadata } from "next";
import {
  Instrument_Sans,
  JetBrains_Mono,
  Mr_Dafoe,
  Source_Sans_3,
} from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next"

const sourceSans3 = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-source-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-vg-body",
  display: "swap",
});

export const mrDafoe = Mr_Dafoe({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-vg-script",
  display: "swap",
});

export const pricedown = localFont({
  src: "./fonts/pricedown_bl.otf",
  weight: "900",
  variable: "--font-pricedown",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Arshit rupani | Portfolio",
  description:
    "Full Stack Developer skilled in building scalable and responsive web applications using React.js, Node.js, Express.js, and MongoDB/MySQL.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" style={{ colorScheme: "dark" }}>
      <body
        className={`${sourceSans3.variable} ${jetbrainsMono.variable} ${instrumentSans.variable} ${mrDafoe.variable} ${pricedown.variable} font-sans antialiased`}
      >
        <div className="flex min-h-screen flex-col">
          <div className="flex flex-1 flex-col">{children}</div>
        </div>
        <Analytics />
      </body>
    </html>
  );
}
