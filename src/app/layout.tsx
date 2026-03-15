import type { Metadata } from "next";
import "@/app/globals.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://arnob-mahmud.vercel.app"),
  title: "Coffee Cafe - Best Coffee Shop Experience",
  description:
    "Coffee Cafe - Enjoy the best coffee, espresso, americano, and cappuccino. Freshly brewed, cozy ambiance, and premium quality beans.",
  authors: [{ name: "Arnob Mahmud", url: "mailto:arnob_t78@yahoo.com" }],
  keywords:
    "coffee, cafe, espresso, americano, cappuccino, best coffee, coffee shop, coffee beans, fresh coffee, barista",
  openGraph: {
    title: "Coffee Cafe - Best Coffee Shop Experience",
    description:
      "Enjoy the best coffee, espresso, americano, and cappuccino at Coffee Cafe. Freshly brewed and premium quality.",
    type: "website",
    images: ["/coffee_logo.png"],
    url: "https://arnob-mahmud.vercel.app/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Coffee Cafe - Best Coffee Shop Experience",
    description:
      "Enjoy the best coffee, espresso, americano, and cappuccino at Coffee Cafe. Freshly brewed and premium quality.",
    images: ["/coffee_logo.png"],
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-white dark:bg-gray-900 dark:text-white duration-200 overflow-x-hidden antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
