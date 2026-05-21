import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Hardstone Mineradora | Extração de Ouro e Pedras",
    template: "%s | Hardstone Mineradora",
  },
  description:
    "Extração responsável de ouro e pedras ornamentais em sete estados brasileiros desde 2011. Operação verticalizada, cadeia de custódia auditável e conformidade integral com ANM, IBAMA e LBMA.",
  keywords: [
    "mineradora",
    "extração de ouro",
    "pedras ornamentais",
    "Hardstone",
    "mineração responsável",
    "Brasil",
    "ANM",
    "IBAMA",
    "LBMA",
    "ISO 17025",
  ],
  metadataBase: new URL("https://hardstone.com.br"),
  alternates: {
    canonical: "/",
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
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://hardstone.com.br",
    siteName: "Hardstone Mineradora",
    title: "Hardstone Mineradora | Extração de Ouro e Pedras",
    description:
      "Extração responsável de ouro e pedras ornamentais em sete estados brasileiros desde 2011.",
    images: [
      {
        url: "https://hardstone.com.br/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Hardstone Mineradora — Extração de Ouro e Pedras",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@hardstonemineradora",
    title: "Hardstone Mineradora | Extração de Ouro e Pedras",
    description:
      "Extração responsável de ouro e pedras ornamentais em sete estados brasileiros desde 2011.",
    images: ["https://hardstone.com.br/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="h-full antialiased" suppressHydrationWarning>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
