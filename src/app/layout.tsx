import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import AOSInit from "@/components/AOSInit";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Colegio San Andrés — Formando líderes para Chile y el mundo",
  description:
    "Colegio San Andrés es una institución educativa de excelencia en Chile, comprometida con el desarrollo integral de cada estudiante a través de relaciones significativas y oportunidades únicas.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${dmSans.variable} ${playfair.variable}`}>
      <body className="bg-white text-[#1a1a1a] antialiased">
        <AOSInit />
        {children}
      </body>
    </html>
  );
}
