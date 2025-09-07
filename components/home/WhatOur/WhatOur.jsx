"use client"
import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { TbChefHat } from 'react-icons/tb';
import { IoIosSnow } from "react-icons/io";
import { CiEraser } from "react-icons/ci";
import { LuTimer } from "react-icons/lu";
import Gift from './Gift';
import { Button } from '@/components/common/Button/Button';

const WhatOur = () => {
    const sectionRef = useRef(null);
    const isInView = useInView(sectionRef, { once: true, threshold: 0.2 });

    const features = [
        {
            icon: IoIosSnow,
            title: "Even Cooking - No Flipping Needed",
            description: "Get perfectly cooked wings every time with even heat distribution on all sides."
        },
        {
            icon: TbChefHat,
            title: "Versatile - Wings, Peppers, Shrimp & More",
            description: "Not just for wings! Perfect for hot dogs, sausages, shrimp, vegetables, and more."
        },
        {
            icon: LuTimer,
            title: "304 Stainless Steel - Built to Last",
            description: "Premium grade stainless steel construction that withstands high heat and won't rust."
        },
        {
            icon: CiEraser,
            title: "Quick Cleanup",
            description: "Smooth stainless steel surface means easy cleanup and dishwasher safe."
        }
    ];

    // Animation variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                duration: 0.6,
                staggerChildren: 0.15
            }
        }
    };

    const slideInLeft = {
        hidden: { opacity: 0, x: -50 },
        visible: {
            opacity: 1,
            x: 0,
            transition: {
                duration: 0.8,
                ease: "easeOut"
            }
        }
    };

    const slideInRight = {
        hidden: { opacity: 0, x: 50 },
        visible: {
            opacity: 1,
            x: 0,
            transition: {
                duration: 0.8,
                ease: "easeOut"
            }
        }
    };

    const fadeInUp = {
        hidden: { opacity: 0, y: 40 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.8,
                ease: "easeOut"
            }
        }
    };

    const lineAnimation = {
        hidden: { scaleX: 0 },
        visible: {
            scaleX: 1,
            transition: {
                duration: 1,
                ease: "easeOut",
                delay: 0.3
            }
        }
    };

    const cardVariants = {
        hidden: { opacity: 0, y: 30, scale: 0.95 },
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: {
                duration: 0.6,
                ease: "easeOut"
            }
        }
    };

    return (
        <section 
            ref={sectionRef}
            className="bg-white py-16 lg:py-24 px-4 w-full space-y-20 md:space-y-60"
        >
            <motion.div 
                className="max-w-7xl mx-auto flex flex-col"
                variants={containerVariants}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
            >
                <div className="grid grid-cols-1 lg:grid-cols-3">
                    {/* Left - Features Grid (2 columns) */}
                    <motion.div 
                        className="lg:col-span-2"
                        variants={slideInLeft}
                    >
                        <motion.div 
                            className="grid grid-cols-1 md:grid-cols-2 gap-6"
                            variants={{
                                hidden: { opacity: 0 },
                                visible: {
                                    opacity: 1,
                                    transition: {
                                        staggerChildren: 0.1
                                    }
                                }
                            }}
                        >
                            {features.map((feature, index) => (
                                <motion.div
                                    key={index}
                                    className="bg-neutral-100 hover:bg-orange-100 flex flex-col justify-center gap-y-5 rounded-2xl p-6 lg:p-8 h-56 md:h-[360px] transition-colors duration-300 cursor-pointer"
                                    variants={cardVariants}
                                    whileHover={{ 
                                        scale: 1.02,
                                        transition: { duration: 0.2 }
                                    }}
                                >
                                    {/* Icon */}
                                    <motion.div 
                                        className="w-12 h-12 lg:w-14 lg:h-14 bg-orange-500 rounded-full flex items-center justify-center mb-4 lg:mb-6"
                                        variants={{
                                            hidden: { scale: 0, rotate: -180 },
                                            visible: {
                                                scale: 1,
                                                rotate: 0,
                                                transition: {
                                                    duration: 0.6,
                                                    delay: 0.2,
                                                    ease: "easeOut"
                                                }
                                            }
                                        }}
                                    >
                                        <feature.icon className="w-6 h-6 lg:w-7 lg:h-7 text-white" />
                                    </motion.div>

                                    <div className='flex flex-col h-32'>
                                        {/* Title */}
                                        <motion.h3 
                                            className="text-lg lg:text-2xl font-normal text-neutral-900 mb-3 lg:mb-4 leading-tight"
                                            variants={{
                                                hidden: { opacity: 0, y: 20 },
                                                visible: {
                                                    opacity: 1,
                                                    y: 0,
                                                    transition: {
                                                        duration: 0.6,
                                                        delay: 0.3
                                                    }
                                                }
                                            }}
                                        >
                                            {feature.title}
                                        </motion.h3>

                                        {/* Description */}
                                        <motion.p 
                                            className="text-neutral-900 text-sm lg:text-base leading-relaxed"
                                            variants={{
                                                hidden: { opacity: 0, y: 15 },
                                                visible: {
                                                    opacity: 1,
                                                    y: 0,
                                                    transition: {
                                                        duration: 0.6,
                                                        delay: 0.4
                                                    }
                                                }
                                            }}
                                        >
                                            {feature.description}
                                        </motion.p>
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                    </motion.div>

                    {/* Right - Main Content (1 column) */}
                    <motion.div 
                        className="lg:col-span-1 lg:mt-8"
                        variants={slideInRight}
                    >
                        <div className="space-y-6 lg:space-y-8 lg:top-8 mt-10 text-right">
                            {/* Benefits Label with Line */}
                            <motion.div className="relative">
                                <motion.h2 
                                    className="text-orange-500 text-right text-sm lg:text-base font-normal tracking-wider uppercase"
                                    variants={{
                                        hidden: { opacity: 0, y: 20 },
                                        visible: {
                                            opacity: 1,
                                            y: 0,
                                            transition: { duration: 0.6 }
                                        }
                                    }}
                                >
                                    BENEFITS
                                </motion.h2>
                                {/* Orange line that extends to the left to touch the cards */}
                                <motion.div 
                                    className="absolute top-full mt-2 left-0 h-0.5 bg-orange-500 w-full origin-left lg:w-"
                                    variants={lineAnimation}
                                ></motion.div>
                            </motion.div>

                            {/* Main Heading */}
                            <motion.h1 
                                className="text-3xl md:text-4xl lg:text-5xl font-medium leading-tight text-neutral-1000 pt-4"
                                variants={{
                                    hidden: { opacity: 0, y: 30 },
                                    visible: {
                                        opacity: 1,
                                        y: 0,
                                        transition: { duration: 0.8, delay: 0.2 }
                                    }
                                }}
                            >
                                What Our Product Can Do
                            </motion.h1>

                            {/* Description */}
                            <motion.p 
                                className="text-neutral-1000 text-base lg:text-lg leading-relaxed"
                                variants={{
                                    hidden: { opacity: 0, y: 30 },
                                    visible: {
                                        opacity: 1,
                                        y: 0,
                                        transition: { duration: 0.8, delay: 0.4 }
                                    }
                                }}
                            >
                                Engineered for perfection, designed for convenience. Experience the difference quality makes.
                            </motion.p>

                            <motion.div 
                                className='flex justify-end'
                                variants={{
                                    hidden: { opacity: 0, y: 20 },
                                    visible: {
                                        opacity: 1,
                                        y: 0,
                                        transition: { duration: 0.8, delay: 0.6 }
                                    }
                                }}
                            >
                                {/* CTA Button */}
                                <div className="pt-4">
                                    <Button appearance='primary' href={'https://shop.wingrackllc.com/products/'} icon={"arrowRight"}>Shop Now</Button>
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </motion.div>
            <Gift/>
        </section>
    );
};

export default WhatOur;