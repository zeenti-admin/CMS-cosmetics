"use client";
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/common/Button/Button';
import { FiPlay, FiX } from 'react-icons/fi';

const Hero = () => {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [isVideoPopupOpen, setIsVideoPopupOpen] = useState(false);

    // Array of background images - you can replace these with your own
    const backgroundImages = [
        '/imgs/hero/landing/product.png',
        '/imgs/hero/landing/roasting.png',
        '/imgs/hero/landing/familyBbq.png',
        '/imgs/hero/landing/rack.png'
    ];

    // Auto-change background images every 5 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImageIndex((prev) => (prev + 1) % backgroundImages.length);
        }, 5000);

        return () => clearInterval(interval);
    }, [backgroundImages.length]);

    const handleWatchVideo = () => {
        setIsVideoPopupOpen(true);
    };

    const handleCloseVideoPopup = () => {
        setIsVideoPopupOpen(false);
    };

    const handleDotClick = (index) => {
        setCurrentImageIndex(index);
    };

    return (
        <>
            <section className="relative min-h-screen flex items-end overflow-hidden">
                {/* Background Images */}
                <div className="absolute inset-0 w-full h-full">
                    {backgroundImages.map((image, index) => (
                        <motion.div
                            key={index}
                            className="absolute inset-0 w-full h-full"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: index === currentImageIndex ? 1 : 0 }}
                            transition={{ duration: 1 }}
                        >
                            <img
                                src={image}
                                alt={`Background ${index + 1}`}
                                className="w-full h-full object-cover"
                            />
                        </motion.div>
                    ))}

                    {/* Dark overlay */}
                    <div className="absolute inset-0 bg-black/50"></div>
                    {/* Bottom gradient for better text readability */}
                    <div className="absolute bottom-0 left-0 right-0 h-96 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
                </div>

                {/* Navigation Dots - Right Side */}
                <div className="hidden lg:flex absolute right-6 xl:right-8 top-1/2 transform -translate-y-1/2 flex-col gap-4 z-20">
                    {backgroundImages.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => handleDotClick(index)}
                            className={`w-3 h-3 rounded-full transition-all duration-300 ${index === currentImageIndex ? 'bg-white' : 'bg-white/40 hover:bg-white/60'
                                }`}
                        />
                    ))}
                </div>

                {/* Main Content - Positioned at Bottom */}
                <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16 lg:pb-28 w-full">
                    <div className="flex flex-col items-start gap-6">
                        {/* Main Headline */}
                        <motion.h1
                            className="text-4xl sm:text-5xl lg:text-6xl font-medium text-white leading-tight"
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            Perfect Wings. Zero<br />
                            Flipping. Full Flavor.
                        </motion.h1>

                        {/* All Buttons Container */}
                        <motion.div
                            className="flex flex-col sm:flex-row items-start sm:items-center sm:justify-between gap-4 sm:gap-6 w-full"
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                        >
                            {/* CTA Buttons */}
                            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto">
                                <Button
                                    appearance="primary"
                                    icon="arrowRight"
                                    size="default"
                                    className="w-full sm:w-auto"
                                    href={'https://shop.wingrackllc.com/products/'}
                                >
                                    Shop Now
                                </Button>

                            </div>

                            {/* Watch Video Button */}
                            <button
                                onClick={handleWatchVideo}
                                className="flex items-center justify-center gap-3 bg-white rounded-full px-4 sm:px-6 py-2 font-medium hover:bg-white/15 text-neutral-800 hover:text-white transition-all duration-300 w-full sm:w-auto"
                            >
                                <span className="text-base sm:text-lg">Watch Video</span>
                                <div className="flex items-center justify-center w-10 sm:w-12 h-10 sm:h-12 text-white bg-neutral-800 hover:bg-white/20 rounded-full">
                                    <FiPlay className="w-5 sm:w-6 h-5 sm:h-6 ml-0.5" />
                                </div>
                            </button>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Video Popup Modal - Vertical Layout */}
            <AnimatePresence>
                {isVideoPopupOpen && (
                    <motion.div
                        className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={handleCloseVideoPopup}
                    >
                        <motion.div
                            className="relative w-full max-w-sm sm:max-w-md lg:max-w-lg bg-black rounded-lg overflow-hidden"
                            style={{ aspectRatio: '9/16' }} // Vertical aspect ratio for mobile videos
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.8, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Close Button */}
                            <button
                                onClick={handleCloseVideoPopup}
                                className="absolute top-4 right-4 z-10 w-10 h-10 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center text-white transition-all duration-200"
                            >
                                <FiX className="w-6 h-6" />
                            </button>

                            {/* Video Element */}
                            <video
                                className="w-full h-full object-cover"
                                controls
                                autoPlay
                                playsInline
                            >
                                <source src="/videos/hero/productDemo.mp4" type="video/mp4" />
                                Your browser does not support the video tag.
                            </video>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Hero;