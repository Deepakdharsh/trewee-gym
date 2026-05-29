import type { Metadata } from "next";
import "./globals.css";

import ErrorReporter from "@/components/ErrorReporter";
import SmoothScroll from "@/components/ui/SmoothScroll";
import WhatsAppButton from "@/components/WhatsAppButton";
import StructuredData from "@/components/StructuredData";
import Script from "next/script";

const contactPhone = process.env.NEXT_PUBLIC_CONTACT_PHONE || "";

export const metadata: Metadata = {
  metadataBase: new URL('https://trewefitgym.com'),
  title: {
    default: "Trewe Fit | Gym & Yoga Studio",
    template: "%s | Trewe Fit"
  },
  description: `Join Trewe Fit Gym & Yoga Studio - Premier fitness center in Balussery, Kozhikode. 4.9★ (45 reviews). State-of-the-art equipment, expert trainers, yoga classes, personal training. Open 6am-11pm. Call ${contactPhone}`,
  keywords: [
    "gym Balussery",
    "fitness center Kozhikode",
    "yoga studio Balussery",
    "personal training Kerala",
    "gym near me",
    "fitness classes Kozhikode",
    "weight training Calicut",
    "gym membership Kerala",
    "Trewe Fit Gym",
    "best gym Kozhikode"
  ],
  authors: [{ name: "Trewe Fit" }],
  creator: "Trewe Fit",
  publisher: "Trewe Fit",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://trewefitgym.com",
    siteName: "Trewe Fit Gym & Yoga Studio",
    title: "Trewe Fit | Gym & Yoga Studio - Balussery",
    description: "Premium fitness center in Balussery with 4.9★ rating (45 reviews). Expert trainers, yoga classes, modern equipment, personal training. Open 6am-11pm daily!",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Trewe Fit - Gym "
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Trewe Fit | Gym & Yoga Studio",
    description: "Trewe Fit - 4.9★ rated gym in Balussery. Expert trainers, yoga, fitness classes. Open 6am-11pm. Join now!",
    images: ["/twitter-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
  alternates: {
    canonical: 'https://trewefitgym.com',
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
        <StructuredData />
      </head>
      <body className="antialiased" suppressHydrationWarning>
        <Script
          id="orchids-browser-logs"
          src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/scripts/orchids-browser-logs.js"
          strategy="afterInteractive"
          data-orchids-project-id="c433bee3-8099-4ea8-801c-2a29545c0d97"
        />
        <ErrorReporter />
        <Script
          src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/scripts//route-messenger.js"
          strategy="afterInteractive"
          data-target-origin="*"
          data-message-type="ROUTE_CHANGE"
          data-include-search-params="true"
          data-only-in-iframe="true"
          data-debug="true"
          data-custom-data='{"appName": "YourApp", "version": "1.0.0", "greeting": "hi"}'
        />
        <SmoothScroll>
          {children}
        </SmoothScroll>
        <WhatsAppButton />

      </body>
    </html>
  );
}
