import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const SITE_URL = "https://garage.zicozema.my.id";
const CITY = "Tangerang";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a0a0a",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `Bengkel Spesialis Motor - ${CITY} | Perawatan Presisi & Diagnosa Akurat`,
    template: `%s | Garageprmd`,
  },
  description: `Spesialis perawatan dan perbaikan ringan sepeda motor di ${CITY}. Diagnosa akurat oleh Mechanical Engineer, standar teknik mesin, quick & precise service di private garage.`,
  keywords: [
    "bengkel motor tangerang",
    "bengkel spesialis motor tangerang",
    "service motor tangerang",
    "perbaikan motor tangerang",
    "tune up motor tangerang",
    "diagnosa kelistrikan motor tangerang",
    "bengkel motor private tangerang",
    "mechanical engineer motor tangerang",
    "perbaikan ringan motor tangerang",
  ],
  authors: [{ name: "Garageprmd" }],
  creator: "Garageprmd",
  publisher: "Garageprmd",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: SITE_URL,
    siteName: "Garageprmd",
    title: `Bengkel Spesialis Motor - ${CITY} | Perawatan Presisi & Diagnosa Akurat`,
    description: `Spesialis perawatan dan perbaikan ringan sepeda motor. Diagnosa akurat, quick & precise service di private garage.`,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Garageprmd - Bengkel Spesialis Motor Presisi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Bengkel Spesialis Motor - ${CITY}`,
    description: `Quick & precise service untuk perawatan motor Anda. Diagnosa oleh Mechanical Engineer.`,
    images: ["/og-image.png"],
  },
  alternates: {
    canonical: SITE_URL,
  },
  icons: {
    icon: "/favicon.svg",
    apple: "/apple-touch-icon.png",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": SITE_URL,
  name: "Garageprmd",
  description: `Spesialis perawatan dan perbaikan ringan sepeda motor di ${CITY} dengan Mechanical Engineer. Quick & precise service di private garage.`,
  url: SITE_URL,
  telephone: "+6285770207572",
  email: "permadihome@gmail.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Jl. Marsekal Surya Dharma No.62",
    addressLocality: CITY,
    addressRegion: "Banten",
    postalCode: "14350",
    addressCountry: "ID",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: "-6.1397",
    longitude: "106.8312",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "08:00",
      closes: "17:00",
    },
  ],
  priceRange: "Rp 150.000 - Rp 350.000",
  image: `${SITE_URL}/og-image.png`,
  sameAs: [],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Motorcycle Services",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Precision Tune-Up" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Electrical Diagnostics" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Light Mechanical Repair" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Consultation & Engineering Check" } },
    ],
  },
  serviceType: [
    "Motorcycle Tune-Up",
    "Motorcycle Electrical Diagnostics",
    "Motorcycle Light Repair",
    "Motorcycle Consultation",
    "Brake System Service",
    "CVT/Chain Service",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
