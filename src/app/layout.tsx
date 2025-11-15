import type { Metadata } from "next";
import { DM_Sans, Instrument_Serif, Playfair_Display } from "next/font/google";
import "./globals.css";

const fontSerif = Playfair_Display({
	variable: '--font-instrument',
	subsets: ['latin'],
	weight: '400',
	style: ['italic', 'normal'],
});

const fontSans = DM_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "anagon Studio",
  description: "The easiest way for startups to capture user insights.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${fontSerif.variable} ${fontSans.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
