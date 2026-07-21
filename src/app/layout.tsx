import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingButtons from "@/components/ui/FloatingButtons";
import { Toaster } from "react-hot-toast";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: {
    default: "Sanvariya The Iron Company | Premium Laundry & Dry Cleaning in Indore",
    template: "%s | Sanvariya The Iron Company",
  },
  description:
    "Premium laundry, steam press & dry cleaning services in Indore. Doorstep pickup & delivery. Normal press, steam press, dry cleaning. Call now: 6262505014",
  keywords: [
    "laundry service Indore",
    "dry cleaning Indore",
    "steam press Indore",
    "doorstep laundry Indore",
    "ironing service Indore",
    "clothes washing Indore",
    "Sanvariya Iron Company",
    "premium laundry",
    "affordable laundry",
  ],
  authors: [{ name: "Sanvariya The Iron Company" }],
  creator: "Sanvariya The Iron Company",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: "Sanvariya The Iron Company",
    title: "Sanvariya The Iron Company | Premium Laundry & Dry Cleaning",
    description:
      "Premium laundry, steam press & dry cleaning services in Indore. Doorstep pickup & delivery.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Sanvariya The Iron Company - Premium Laundry Services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sanvariya The Iron Company | Premium Laundry",
    description: "Premium laundry, steam press & dry cleaning services in Indore.",
  },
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
  verification: {
    google: "your-google-verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#6B9080" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: "Sanvariya The Iron Company",
              description:
                "Premium laundry, steam press & dry cleaning services in Indore, Madhya Pradesh.",
              url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
              telephone: "+916262505014",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Amirat Palace Shop 13",
                addressLocality: "Indore",
                addressRegion: "Madhya Pradesh",
                postalCode: "452010",
                addressCountry: "IN",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: "22.7196",
                longitude: "75.8577",
              },
              openingHours: "Mo-Su 08:00-20:00",
              priceRange: "₹7-₹500",
              servesCuisine: "Laundry & Dry Cleaning",
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "4.8",
                reviewCount: "247",
              },
            }),
          }}
        />
      </head>
      <body className={outfit.className}>
        <ThemeProvider>
          <Navbar />
          <div className="h-16 lg:h-[4.5rem] shrink-0" aria-hidden="true" />
          <main>{children}</main>
          <Footer />
          <FloatingButtons />
          <Toaster
            position="top-right"
            toastOptions={{
              style: {
                fontFamily: "Outfit, sans-serif",
                borderRadius: "14px",
                padding: "14px 20px",
                fontSize: "14px",
              },
              success: {
                style: { background: "#6B9080", color: "white" },
              },
              error: {
                style: { background: "#dc2626", color: "white" },
              },
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
