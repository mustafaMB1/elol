import type { Metadata } from "next";
import "@/app/globals.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export const metadata: Metadata = {
  // metadataBase: new URL("https://coffeeshop-ui-2.vercel.app"),
  title: {
    default: "أيلول كوفي | قهوة مختصة وجلسات هادئة",
    template: "%s | أيلول كوفي",
  },
  description:
    "أيلول كوفي مساحة هادئة لعشاق القهوة المختصة، نقدّم مشروبات طازجة بنكهات متوازنة وجلسات مريحة للعمل واللقاءات اليومية.",
  authors: [
    { name: "Arnob Mahmud", url: "https://www.arnobmahmud.com" },
    { name: "Arnob Mahmud", url: "mailto:contact@arnobmahmud.com" },
  ],
  creator: "Arnob Mahmud",
  publisher: "Arnob Mahmud",
  keywords: [
    "أيلول كوفي",
    "قهوة",
    "كافيه",
    "إسبريسو",
    "أمريكانو",
    "كابتشينو",
    "قهوة مختصة",
    "مقهى",
    "بن طازج",
    "باريستا",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
  ],
  openGraph: {
    title: "أيلول كوفي | قهوة مختصة وجلسات هادئة",
    description:
      "استمتع بقهوة مختصة تُحضّر بعناية وأجواء مريحة تناسب صباحك، عملك، ولقاءاتك.",
    type: "website",
    images: [
      { url: "/coffee_logo.png", alt: "شعار أيلول كوفي" },
      { url: "/favicon.ico", alt: "أيقونة أيلول كوفي" },
    ],
    // url: "https://coffeeshop-ui-2.vercel.app/",
    // siteName: "أيلول كوفي",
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
  // alternates: {
  //   canonical: "https://coffeeshop-ui-2.vercel.app/",
  // },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body
        className="bg-white duration-200 overflow-x-hidden antialiased"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
