import type { Metadata } from "next";
import { Playfair_Display, Lato } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-playfair",
  weight: ["400", "500", "600", "700"],
});

const lato = Lato({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-lato",
  weight: ["300", "400", "700"],
});

export const metadata: Metadata = {
  title: "Youngr - Feel Younger, Look Radiant, Live Vibrantly",
  description: "Personalized daily tips on nutrition, skincare, exercises, and brain health—delivered straight to your inbox and accessible anytime.",
  keywords: ["anti-aging", "wellness", "nutrition", "skincare", "exercise", "healthy aging", "women health"],
  authors: [{ name: "Youngr" }],
  openGraph: {
    title: "Youngr - Feel Younger, Look Radiant, Live Vibrantly",
    description: "Personalized daily tips on nutrition, skincare, exercises, and brain health—delivered straight to your inbox and accessible anytime.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${playfair.variable} ${lato.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
