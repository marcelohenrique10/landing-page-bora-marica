import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";
import { Header } from "@/sections/header";
import { siteConfig } from "@/lib/site";

// Fontes variáveis guardadas no projeto (Red Hat, licença SIL OFL 1.1), para o
// build não depender do Google Fonts.
const display = localFont({
  src: "./fonts/red-hat-display.woff2",
  weight: "300 900",
  variable: "--font-display",
});

const text = localFont({
  src: "./fonts/red-hat-text.woff2",
  weight: "300 700",
  variable: "--font-text",
});

// Aplica o tema antes da primeira pintura, para a tela não piscar.
const themeScript = `try{var t=localStorage.getItem("theme");if(t?t==="dark":matchMedia("(prefers-color-scheme: dark)").matches)document.documentElement.classList.add("dark")}catch(e){}`;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFFFFF" },
    { media: "(prefers-color-scheme: dark)", color: "#0A0A0A" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Bora Maricá | Aplicativo de corridas em Maricá",
    template: "%s | Bora Maricá",
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  alternates: {
    canonical: "/",
    languages: {
      "pt-BR": "/",
    },
  },
  keywords: [
    "Bora Maricá",
    "aplicativo de corrida em Maricá",
    "motorista em Maricá",
    "carro por aplicativo Maricá",
    "transporte executivo Maricá",
    "Maricá RJ",
  ],
  authors: [{ name: "Bora Maricá" }],
  creator: "Bora Maricá",
  publisher: "Bora Maricá",
  icons: {
    icon: [
      { url: "/images/logo.png", sizes: "32x32", type: "image/png" },
      { url: "/images/logo.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [
      { url: "/images/logo.png", sizes: "180x180", type: "image/png" },
    ],
  },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: "Bora Maricá | Aplicativo de corridas em Maricá",
    description: siteConfig.description,
    images: [
      {
        url: "/images/og-bora-marica.jpg",
        width: 1200,
        height: 630,
        alt: "Logo do Bora Maricá",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bora Maricá | Aplicativo de corridas em Maricá",
    description: siteConfig.description,
    images: ["/images/og-bora-marica.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className={`${display.variable} ${text.variable} antialiased`}>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <Header />
        {children}
        {process.env.NEXT_PUBLIC_GA_ID ? (
          <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />
        ) : null}
      </body>
    </html>
  );
}
