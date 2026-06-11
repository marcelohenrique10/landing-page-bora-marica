import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";
import { siteConfig } from "@/lib/site";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
  variable: "--font-inter",
});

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
    default: "Bora Maricá | Mobilidade inteligente em Maricá",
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
    "mobilidade urbana",
    "Maricá RJ",
    "transporte público",
    "rotas em tempo real",
    "aplicativo de mobilidade",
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
    title: "Bora Maricá | Mobilidade inteligente em Maricá",
    description: siteConfig.description,
    images: [
      {
        url: "/images/og-bora-marica.svg",
        width: 1200,
        height: 630,
        alt: "Bora Maricá - plataforma de mobilidade urbana inteligente",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bora Maricá | Mobilidade inteligente em Maricá",
    description: siteConfig.description,
    images: ["/images/og-bora-marica.svg"],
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
      <body className={`${inter.variable} antialiased`}>
        {children}
        {process.env.NEXT_PUBLIC_GA_ID ? (
          <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />
        ) : null}
      </body>
    </html>
  );
}
