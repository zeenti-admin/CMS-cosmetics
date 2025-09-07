import { Button } from '@/components/common/Button/Button';
import React from 'react';

const FamilyBrands = () => {
    return (
        <section
            className="relative h-screen overflow-hidden max-h-[700px]"
            style={{
                backgroundImage: 'url(/imgs/family/Sidekick.png)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat'
            }}
        >
            {/* Dark overlay for better text readability */}
            <div className="absolute inset-0 bg-black/40 z-0"></div>

            <div className='relative w-full max-w-7xl mx-auto h-full'>
                {/* Logo - Top Left */}
                <div className="absolute top-8 left-8 z-10">
                    <img
                        src="/sidekickLogo.svg"
                        alt="Sidekick Logo"
                        className="h-12 w-auto sm:h-16 md:h-20 filter brightness-0 invert"
                    />
                </div>

                {/* Main Content - Centered */}
                <div className="relative z-20 flex items-center justify-center h-full px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-4xl mx-auto space-y-10">
                        {/* Main Heading */}
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl text-white leading-tight">
                            Explore More from Our Family Brands
                        </h2>

                        {/* Description */}
                        <div className="mb-8 md:mb-12 max-w-3xl mx-auto">
                            <p className="text-lg sm:text-xl text-gray-200 leading-relaxed">
                                Visit our sister company,{' '}
                                <a
                                    href="https://sidekickconceptsllc.com"
                                    className="text-white hover:text-blue-400 underline transition-colors duration-200"
                                >
                                    SideKick Concepts
                                </a>
                                , where Joe and Jerry also bring their commitment to quality and customer service to provide innovative docking accessories designed to enhance your waterfront experience.
                            </p>
                        </div>

                        {/* CTA Button */}

                        <Button
                            appearance="secondary"
                            href={'https://sidekickconceptsllc.com/'}
                        >Visit Us Now</Button>

                    </div>
                </div>
            </div>
        </section>
    );
};

export default FamilyBrands;