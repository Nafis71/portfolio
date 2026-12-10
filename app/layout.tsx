import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SmoothScrollProvider from "./SmoothScrollProvider";
import ScrollAnimations from "./ScrollAnimations";
import InitialReveal from "./InitialReveal";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_URL = "https://nafishasantonmoy.vercel.app";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: "Nafis Hasan Tonmoy",
      description:
        "Portfolio of Nafis Hasan Tonmoy, Flutter developer in Dhaka, Bangladesh.",
      publisher: { "@id": `${SITE_URL}/#person` },
      inLanguage: "en",
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Nafis Hasan Tonmoy",
      alternateName: "Md. Nafis Hasan Tonmoy",
      url: `${SITE_URL}/`,
      image: `${SITE_URL}/tonmoy.png`,
      jobTitle: "Flutter Developer",
      worksFor: {
        "@type": "Organization",
        name: "SaraTech Ltd.",
        url: "https://saratech.com.bd",
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Bangladesh University of Business and Technology",
        url: "https://www.bubt.edu.bd/",
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Dhaka",
        addressCountry: "BD",
      },
      sameAs: [
        "https://www.wikidata.org/wiki/Q142442317",
        "https://www.linkedin.com/in/nafishasantonmoy",
        "https://github.com/Nafis71",
      ],
    },
  ],
};

export const metadata: Metadata = {
  title: "Nafis Hasan Tonmoy",
  description:
    "Nafis Hasan Tonmoy — Flutter developer building cross-platform mobile apps in Dhaka, Bangladesh.",
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <SmoothScrollProvider>
          <InitialReveal />
          <ScrollAnimations />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
