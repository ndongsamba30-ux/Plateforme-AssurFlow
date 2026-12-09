import "./globals.css";
import type { Metadata } from "next";
import { Providers } from "./providers";
import { Instrument_Sans, Poppins, Red_Hat_Text, Source_Code_Pro } from "next/font/google";
import { siteConfig } from "@/data/data";

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-instrument-sans",
  display: "swap",
});

const redHatText = Red_Hat_Text({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-red-hat-text",
  display: "swap",
});

const sourceCodePro = Source_Code_Pro({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--font-source-code-pro",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const BASE_URL = siteConfig.url;

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "AssurFlow — Gestion de cabinet d'assurance",
    template: "%s | AssurFlow",
  },
  description:
    "Système de gestion pour cabinets et courtiers d'assurance en Afrique francophone : portefeuille clients, contrats, échéances, sinistres et documents.",
  keywords: [
    "AssurFlow",
    "Courtage assurance",
    "Cabinet d'assurance",
    "Afrique francophone",
    "Code CIMA",
    "Comptes courants",
    "Bordereaux",
    "Sinistres",
    "Next.js",
  ],
  authors: [{ name: "AssurFlow", url: BASE_URL }],
  creator: "AssurFlow",
  publisher: "AssurFlow",
  openGraph: {
    title: "AssurFlow — Gestion de cabinet d'assurance",
    description:
      "Système de gestion pour cabinets et courtiers d'assurance en Afrique francophone : portefeuille clients, contrats, échéances, sinistres et documents.",
    url: BASE_URL,
    siteName: "AssurFlow",
    images: [
      {
        url: "/media/placeholder.webp",
        width: 1200,
        height: 630,
        alt: "AssurFlow — Gestion de cabinet d'assurance",
      },
    ],
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AssurFlow — Gestion de cabinet d'assurance",
    description:
      "Système de gestion pour cabinets et courtiers d'assurance en Afrique francophone : portefeuille clients, contrats, échéances, sinistres et documents.",
    images: ["/media/placeholder.webp"],
  },
  alternates: {
    canonical: BASE_URL,
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="fr"
      suppressHydrationWarning
      className={`${instrumentSans.variable} ${redHatText.variable} ${sourceCodePro.variable} ${poppins.variable}`}
    >
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block"
          rel="stylesheet"
        />
      </head>
      <body className="bg-light-surface text-light-on-surface font-body antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
