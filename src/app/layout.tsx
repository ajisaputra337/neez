import "~/styles/globals.css";

import { type Metadata } from "next";
import { Geist } from "next/font/google";
import InteractiveBackground from "~/components/InteractiveBackground";

export const metadata: Metadata = {
  title: "Neez - Professional Design Portfolio",
  description: "Realisasikan Kreativitas Brand Anda Bersama Neez.",
  icons: [{ rel: "icon", url: "/favicon.ico" }],
};

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

import { FramerProvider } from "~/components/FramerProvider";

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geist.variable}`}>
      <body className="bg-black text-white antialiased">
        <FramerProvider>
          <InteractiveBackground />
          {children}
        </FramerProvider>
      </body>
    </html>
  );
}
