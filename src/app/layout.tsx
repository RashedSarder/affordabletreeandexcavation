import type { Metadata, Viewport } from "next";
import { Archivo, Playfair_Display, Source_Sans_3 } from "next/font/google";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { MobileActionBar } from "@/components/layout/mobile-action-bar";
import { JsonLd } from "@/components/seo/json-ld";
import { localBusinessSchema } from "@/lib/schema";
import { site } from "@/content/site";
import "./globals.css";

const heading = Archivo({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
  display: "swap",
});

const body = Source_Sans_3({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
});

const accent = Playfair_Display({
  variable: "--font-accent",
  subsets: ["latin"],
  style: ["italic"],
  weight: ["500", "600"],
  display: "swap",
});

const title = "Affordable Tree Service & Excavation LLC | White House, TN";
const description =
  "Need professional tree removal, land clearing, or excavation in White House, TN? Contact Affordable Tree Service & Excavation LLC for property improvement solutions.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s | Affordable Tree Service & Excavation" },
  description,
  applicationName: site.name,
  keywords: [
    "tree removal White House TN",
    "tree service White House Tennessee",
    "stump removal White House TN",
    "tree trimming White House TN",
    "land clearing White House TN",
    "excavation White House TN",
    "excavation contractors White House TN",
    "driveway grading White House TN",
    "drainage solutions White House TN",
    "pond construction White House TN",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: site.name,
    title,
    description,
    url: "/",
  },
  twitter: { card: "summary_large_image", title, description },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#1a2a16",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${heading.variable} ${body.variable} ${accent.variable} antialiased`}
    >
      <body className="flex min-h-dvh flex-col">
        <JsonLd data={localBusinessSchema()} />
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <MobileActionBar />
      </body>
    </html>
  );
}
