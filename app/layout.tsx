import type { Metadata } from "next";
import { Inter, Outfit, Poppins } from "next/font/google";
import "./globals.css";

/* ============================================
   Font Configuration
   ============================================ */
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const poppins = Poppins({
  weight: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
});

/* ============================================
   SEO Metadata
   ============================================ */
export const metadata: Metadata = {
  title: "BSR Solar Security Systems | Solar Fencing, Water Heaters & Street Lights",
  description:
    "BSR Solar Security Systems — Expert solar fencing, water heaters, and street light installation in Piduguralla, Palnadu District, Andhra Pradesh. Protect your farm, home, and business with eco-friendly solar solutions. Premium solar installations by trusted local service provider. సోలార్ ఫెన్సింగ్, వాటర్ హీటర్లు & స్ట్రీట్ లైట్లు.",
  keywords: [
    "solar fencing",
    "solar water heater",
    "solar street lights",
    "Piduguralla",
    "Palnadu",
    "Andhra Pradesh",
    "BSR Solar",
    "solar security",
    "farm protection",
    "సోలార్ ఫెన్సింగ్",
    "solar installation",
    "renewable energy",
    "eco-friendly",
  ],
  openGraph: {
    title: "BSR Solar Security Systems | Premium Solar Solutions",
    description: "Power Your Protection with Solar Energy - Premium solar fencing, water heaters & street lights installation",
    type: "website",
    url: "https://bsrsolar.com",
    siteName: "BSR Solar Security Systems",
  },
  twitter: {
    card: "summary_large_image",
    title: "BSR Solar Security Systems",
    description: "Premium solar solutions for farms, homes & businesses",
  },
  viewport: "width=device-width, initial-scale=1.0",
};

/* ============================================
   Root Layout
   ============================================ */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${outfit.variable} ${poppins.variable} scroll-smooth`}
    >
      <head>
        <meta charSet="utf-8" />
        {/* Preconnect to Google Fonts for better performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* Canonical URL */}
        <link rel="canonical" href="https://bsrsolar.com" />
        {/* Favicon placeholder */}
        <link rel="icon" href="/favicon.ico" />
        {/* Add touch icon for mobile */}
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        {/* Theme color for mobile browsers */}
        <meta name="theme-color" content="#0a1628" />
      </head>
      <body className="bg-white">
        {children}
      </body>
    </html>
  );
}
