import { Instrument_Sans } from 'next/font/google'
import Script from 'next/script'

// Styles
import "@/globals.css";

// Fonts
const instrumentSans = Instrument_Sans({
  subsets: ["latin"]
});

// Components
import Navbar from "@/components/common/Navbar/navbar";
import Footer from '@/components/common/Footer/footer';
import { Analytics } from "@vercel/analytics/react";


export const metadata = {
  metadataBase: new URL('https://cosmeticos.zeenti.com'),
  title: "WingRack | Revolutionary Grilling Accessory for Perfect Wings",
  description: "Transform your grilling with WingRack - the patented grilling accessory that cooks chicken wings, sausages, and more with perfect even heat distribution. Zero flipping needed, full flavor guaranteed.",
  keywords: [
    "WingRack",
    "grilling accessory",
    "chicken wing rack",
    "grilling wings",
    "BBQ accessories",
    "no flip grilling",
    "stainless steel grill rack",
    "even cooking",
    "wing grilling tool",
    "outdoor cooking",
    "BBQ equipment",
    "grilling innovation",
    "vertical grilling",
    "perfect wings"
  ],
  language: "en",
  subject: "Grilling Accessories and BBQ Equipment",
  coverage: "United States",
  robots: "index, follow",
  author: "WingRack",
  publisher: "WingRack",
  openGraph: {
    type: "website",
    title: "WingRack | Perfect Wings, Zero Flipping, Full Flavor",
    description: "Revolutionary grilling accessory with patented design. Cook chicken wings, sausages, and more with even heat distribution on stainless steel pins. No flipping needed.",
    siteName: "WingRack",
    url: "https://cosmeticos.zeenti.com",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "WingRack grilling accessory in action"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "WingRack | Perfect Wings, Zero Flipping, Full Flavor",
    description: "Revolutionary grilling accessory with patented design for perfect chicken wings every time.",
    images: ["/twitter-image.jpg"]
  },
  alternates: {
    canonical: "https://cosmeticos.zeenti.com",
    languages: {
      'en': '/en'
    }
  },
  other: {
    'product-type': 'Grilling Accessory',
    'target-audience': 'BBQ Enthusiasts, Home Cooks, Outdoor Cooking',
    'primary-benefit': 'Even Cooking Without Flipping'
  }
};
export default function Layout({ children }) {
  return (
    <html lang='es'>
      <body className={`${instrumentSans.className} text-grey-400 mx-auto text-sm md:text-base font-normal relative`}>
        <Navbar />
        <main>
          {children}
        </main>
        <Footer />
        <Analytics />

      </body>
    </html>
  );
}