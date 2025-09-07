import { lazy, Suspense } from 'react';
import Image from 'next/image';

// Importaciones diferidas con lazy
import WhatIs from '@/components/home/WhatIs/WhatIs';
import WhatOur from '@/components/home/WhatOur/WhatOur';
import ValueProposition from '@/components/home/ValueProposition/ValueProposition';
import ReviewSection from '@/components/home/ReviewSection/ReviewSection';
import CTASection from '@/components/home/CTASection/CTASection';
import HowItWorks from '@/components/home/HowItWorks/HowItWorks';
import Hero from '@/components/home/Hero/Hero';
import FamilyBrands from '@/components/home/FamilyBrands/FamilyBrands';

// Componente de carga para Suspense
const LoadingFallback = () => {
  return (
    <div className="flex justify-center items-center bg-white p-4 md:p-6 lg:p-8 w-full min-h-[120px] md:min-h-[150px] lg:min-h-[200px] rounded-lg shadow-md">
      <div className="w-8 h-8 md:w-10 md:h-10 lg:w-12 lg:h-12 border-4 border-[#03255833] border-t-[#032558] rounded-full animate-spin"></div>
    </div>
  );
};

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


export default function Home() {
  return (
    <>
      {/* Sección inicial visible inmediatamente */}
      <Suspense fallback={<LoadingFallback />}>
        <Hero/>
        <WhatIs/>
        <WhatOur/>
        <HowItWorks/>
        <ReviewSection/>
        <ValueProposition/>
        <CTASection/>
        <FamilyBrands/>
      </Suspense>
      
    </>
  );
}