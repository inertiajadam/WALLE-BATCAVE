import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://www.battracker.org"),
  title: { default: "Black Corridor · battracker.org", template: "%s · Black Corridor" },
  description: "A prototype for bat-aware adaptive highway lighting: national bat activity, light pollution, and traffic data combined into a predictive dimming schedule and savings projection.",
  alternates: { canonical: "/" },
  openGraph: { title: "Black Corridor", description: "Bat-aware highway lighting: where bats fly, where lights are bright, and when they can safely dim.", url: "https://www.battracker.org", siteName: "Black Corridor", type: "website" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <Nav />
        <main className="flex-1">{children}</main>
      </body>
    </html>
  );
}
