import type { Metadata } from "next";
import "@/app/globals.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

/**
 * Root layout – wraps every page in the app.
 * Server Component by default: no "use client". Metadata is exported for SEO.
 */
export const metadata: Metadata = {
  metadataBase: new URL("https://coffeeshop-ui-2.vercel.app"),
  title: {
    default: "Coffee Shop Landing Page 2 – Coffee Cafe | Best Coffee Shop Experience",
    template: "%s | Coffee Cafe",
  },
  description:
    "Coffee Cafe – Enjoy the best coffee, espresso, americano, and cappuccino. Freshly brewed, cozy ambiance, and premium quality beans. A modern, responsive coffee shop landing page built with Next.js, TypeScript, and Tailwind CSS.",
  authors: [
    { name: "Arnob Mahmud", url: "https://www.arnobmahmud.com" },
    { name: "Arnob Mahmud", url: "mailto:contact@arnobmahmud.com" },
  ],
  creator: "Arnob Mahmud",
  publisher: "Arnob Mahmud",
  keywords: [
    "coffee",
    "cafe",
    "espresso",
    "americano",
    "cappuccino",
    "best coffee",
    "coffee shop",
    "coffee beans",
    "fresh coffee",
    "barista",
    "coffee landing page",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
  ],
  openGraph: {
    title: "Coffee Shop Landing Page 2 – Coffee Cafe | Best Coffee Shop Experience",
    description:
      "Enjoy the best coffee, espresso, americano, and cappuccino at Coffee Cafe. Freshly brewed and premium quality. Modern responsive coffee shop landing page.",
    type: "website",
    images: [
      { url: "/coffee_logo.png", alt: "Coffee Cafe logo" },
      { url: "/favicon.ico", alt: "Coffee Cafe favicon" },
    ],
    url: "https://coffeeshop-ui-2.vercel.app/",
    siteName: "Coffee Cafe",
  },
  twitter: {
    card: "summary_large_image",
    title: "Coffee Shop Landing Page 2 – Coffee Cafe | Best Coffee Shop Experience",
    description:
      "Enjoy the best coffee, espresso, americano, and cappuccino at Coffee Cafe. Freshly brewed and premium quality.",
    images: ["/coffee_logo.png"],
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://coffeeshop-ui-2.vercel.app/",
  },
};

/**
 * RootLayout – receives `children` (the page content). Renders <html> and <body>.
 * suppressHydrationWarning avoids console errors when browser extensions alter the DOM (e.g. add attributes).
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className="bg-white dark:bg-gray-900 dark:text-white duration-200 overflow-x-hidden antialiased"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
