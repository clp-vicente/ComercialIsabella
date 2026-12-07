import type { Metadata, Viewport } from "next";
import { Archivo, Fraunces } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["italic"],
  variable: "--font-display",
  display: "swap",
});

const siteDescription =
  "Productos para el hogar, cocina, dormitorio, decoración y organización. Descubre ideas y favoritos con despacho a todo Chile.";

export const metadata: Metadata = {
  title: {
    default: "Comercializadora Isabella | Productos para el hogar",
    template: "%s | Comercializadora Isabella",
  },
  description: siteDescription,
  applicationName: "Comercializadora Isabella",
  keywords: [
    "comercializadora isabella",
    "productos para el hogar",
    "dormitorio",
    "cocina y menaje",
    "decoración",
    "organización",
    "hogar Chile",
  ],
  openGraph: {
    title: "Comercializadora Isabella | Productos para el hogar",
    description: siteDescription,
    type: "website",
    locale: "es_CL",
    siteName: "Comercializadora Isabella",
  },
  twitter: {
    card: "summary_large_image",
    title: "Comercializadora Isabella | Productos para el hogar",
    description: siteDescription,
  },
  formatDetection: {
    telephone: false,
  },
};

export const viewport: Viewport = {
  themeColor: "#141412",
  colorScheme: "light",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-CL" className={`${archivo.variable} ${fraunces.variable}`}>
      <body>
        <a className="skip-link" href="#contenido">
          Saltar al contenido
        </a>
        <SiteHeader />
        <main id="contenido">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
