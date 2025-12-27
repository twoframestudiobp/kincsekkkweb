
import React from "react";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kincsek Művészeti Klub | Gyermekfoglalkozások és Néptánc Budapesten",
  description: "Kincsek Művészeti Klub Budapest szívében. Néptánc, érzelmi intelligencia fejlesztés és kreatív kézműves foglalkozások gyermekeknek 3-10 éves korig.",
  keywords: ["gyermekfoglalkozás Budapest", "néptánc gyerekeknek", "kézműves szakkör", "érzelmi intelligencia fejlesztés", "Suki Edina", "Suki Zita"],
  authors: [{ name: "Kincsek Művészeti Klub" }],
  openGraph: {
    title: "Kincsek Művészeti Klub | A Jövő Hagyománya",
    description: "Csatlakozz te is a kincskeresőkhöz! Néptánc és kreatív művészeti foglalkozások Budapesten.",
    images: ["https://picsum.photos/seed/kincsek-seo/1200/630"],
    url: "https://kincsekklub.hu",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kincsek Művészeti Klub",
    description: "Néptánc és kreatív művészeti foglalkozások gyermekeknek Budapesten.",
    images: ["https://picsum.photos/seed/kincsek-seo/1200/630"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="hu">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "name": "Kincsek Művészeti Klub",
              "image": "https://picsum.photos/seed/kincsek-logo/500/500",
              "@id": "https://kincsekklub.hu",
              "url": "https://kincsekklub.hu",
              "telephone": "+36205232799",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Tűzoltó utca 68.",
                "addressLocality": "Budapest",
                "postalCode": "1094",
                "addressCountry": "HU"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": 47.4812,
                "longitude": 19.0744
              },
              "openingHoursSpecification": [
                {
                  "@type": "OpeningHoursSpecification",
                  "dayOfWeek": ["Tuesday", "Thursday"],
                  "opens": "16:00",
                  "closes": "19:00"
                }
              ],
              "sameAs": [
                "https://www.facebook.com/kincsekmuveszetiklub"
              ]
            }),
          }}
        />
      </head>
      <body className="antialiased">
        <div className="blob-bg bg-red-400 w-96 h-96 top-0 -left-20 pointer-events-none"></div>
        <div className="blob-bg bg-teal-400 w-96 h-96 bottom-0 -right-20 pointer-events-none"></div>
        {children}
      </body>
    </html>
  );
}
