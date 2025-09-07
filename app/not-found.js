import Image from 'next/image'

export const metadata = {
  metadataBase: new URL('https://cosmeticos.zeenti.com'),
  title: "WingRack | Not Found",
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

export default async function NotFound() {
  return (
    <div className="flex min-h-fit py-28 bg-white">
      <div className="container mx-auto px-4 py-16 md:py-24 flex flex-col md:flex-row items-center justify-center gap-8">
        <div className="w-full md:ml-44 space-y-4">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800">So Sorry!</h1>
          <p className="text-xl text-gray-700 md:pr-12">The page you are looking for cannot be found</p>
          
          <div className="mt-8">
            <h2 className="font-medium text-gray-800 mb-2">Possible Reasons</h2>
            <ul className="space-y-2 list-disc pl-5">
              <li className="text-gray-600">The address may have been typed incorrectly.</li>
              <li className="text-gray-600">It may be a broken or outdated link.</li>
            </ul>
          </div>
          
          <div className="flex flex-wrap gap-4 mt-8">
            <a href="/" className="inline-flex items-center px-5 py-2 rounded-md bg-orange-600 text-white font-medium hover:bg-orange-700 transition-colors">
              Return Home
            </a>
            <a href="/contact" className="inline-flex items-center px-5 py-2 rounded-md border border-gray-300 text-gray-700 font-medium hover:bg-gray-100 transition-colors">
              Help
            </a>
          </div>
        </div>
        
        <div className="w-full md:w-1/2 flex justify-center">
          <div className="relative w-64 h-64 md:w-80 md:h-80">
            <div className="absolute inset-0 bg-orange-600 rounded-full"></div>
            <div className="absolute top-6 left-10 w-12 h-4 bg-white rounded-full transform -rotate-12"></div>
            <div className="absolute top-6 right-10 w-12 h-4 bg-white rounded-full transform rotate-12"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-40 h-32 bg-white rounded-lg shadow-md flex flex-col items-center justify-center">
                <div className="w-36 h-1 bg-gray-200 mb-4"></div>
                <div className="flex space-x-6">
                  <div className="w-2 h-2 bg-black rounded-full"></div>
                  <div className="w-6 h-1 bg-black rounded-full transform -rotate-12"></div>
                  <div className="w-2 h-2 bg-black rounded-full"></div>
                </div>
              </div>
            </div>
            <div className="absolute bottom-10 left-6 w-12 h-10 bg-white transform rotate-12 rounded-sm shadow-md"></div>
            <div className="absolute bottom-16 right-10 w-12 h-10 bg-white transform -rotate-12 rounded-sm shadow-md"></div>
            <div className="absolute bottom-6 right-24 w-12 h-10 bg-white transform rotate-6 rounded-sm shadow-md"></div>
          </div>
        </div>
      </div>
    </div>
  );
}