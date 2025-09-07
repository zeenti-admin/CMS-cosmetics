'use client'

import { useState, useEffect, } from "react";
import Logo from "@/components/common/Navbar/assets/Logo";
import { CtaButton } from "@/components/common/Buttons/CtaButton";
import bgImage from './bg-image.webp'

export function ServicePageLayout({ heroImage = bgImage, heroImageMobile = bgImage, serviceHref, serviceTitle }) {

    const [backgroundImage, setBackgroundImage] = useState(heroImage);

    useEffect(() => {
        // Function to update the background based on the window width
        const handleResize = () => {
            if (window.innerWidth < 500) {
                setBackgroundImage(heroImageMobile);
            } else {
                setBackgroundImage(heroImage);
            }
        };

        // Set the correct background image on mount
        handleResize();

        // Add event listener for window resize
        window.addEventListener('resize', handleResize);

        // Cleanup function to remove the event listener
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const bgImageStyle = {
        backgroundImage: `url(${backgroundImage.src})`,
    };

    return (
        <div style={bgImageStyle} className="bg-cover">
            <section className="flex px-7 md:px-[100px] flex-col items-start justify-center gap-10 pt-32 pb-12 md:py-24 max-w-[1440px] mx-auto text-white md:min-h-[700px]">
                <Logo className='w-72' />
                <h1 className="text-3xl md:text-5xl md:max-w-[40dvw] font-medium">Learn About <span className="font-semibold">{serviceTitle}</span></h1>
                <CtaButton href={`/request-a-quote/${serviceHref}`}>Request a Quote</CtaButton>
            </section>
        </div>
    )
}