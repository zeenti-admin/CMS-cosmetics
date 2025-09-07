"use client";
import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { TbClock, TbHeart, TbChefHat } from 'react-icons/tb';
import { CiEraser } from "react-icons/ci";

const ValueProposition = () => {
    const sectionRef = useRef(null);
    const isInView = useInView(sectionRef, { once: true, threshold: 0.2 });

    const benefits = [
        {
            icon: TbClock,
            title: "Save Time",
            description: "Set it and forget it - no constant attention required"
        },
        {
            icon: TbHeart,
            title: "Family First",
            description: "Focus on conversations and creating memories"
        },
        {
            icon: CiEraser,
            title: "Feed Everyone",
            description: "Cook for your loved ones faster than ever"
        }
    ];

    // Animation variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                duration: 0.6,
                staggerChildren: 0.2
            }
        }
    };

    const slideInLeft = {
        hidden: { opacity: 0, x: -60 },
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
        hidden: { opacity: 0, x: 60 },
        visible: {
            opacity: 1,
            x: 0,
            transition: {
                duration: 0.8,
                ease: "easeOut"
            }
        }
    };

    const imageScale = {
        hidden: { opacity: 0, scale: 0.9 },
        visible: {
            opacity: 1,
            scale: 1,
            transition: {
                duration: 1,
                ease: "easeOut",
                delay: 0.2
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

    const benefitVariants = {
        hidden: { opacity: 0, x: 30 },
        visible: {
            opacity: 1,
            x: 0,
            transition: {
                duration: 0.6,
                ease: "easeOut"
            }
        }
    };

    return (
        <section 
            ref={sectionRef}
            className="bg-white py-12 sm:py-16 lg:py-20 px-4"
        >
            <motion.div 
                className="max-w-7xl mx-auto"
                variants={containerVariants}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
            >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">

                    {/* Left - Image Section */}
                    <motion.div 
                        className="relative order-2 lg:order-1"
                        variants={slideInLeft}
                    >
                        {/* Main Image Container */}
                        <motion.div 
                            className="relative rounded-2xl overflow-hidden"
                            variants={imageScale}
                        >
                            <img
                                src="/imgs/rack.svg"
                                alt="Grilled chicken wings on WingRack"
                                className="w-full h-[600px] sm:h-[800px] lg:h-[1000px] object-cover"
                            />
                        </motion.div>
                    </motion.div>

                    {/* Right - Content Section */}
                    <motion.div 
                        className="flex flex-col gap-y-14 pl-0 lg:pl-10 order-1 lg:order-2"
                        variants={slideInRight}
                    >
                        {/* Header */}
                        <motion.div className="mb-6 sm:mb-8">
                            <motion.div className="relative mb-10">
                                <motion.h3 
                                    className="text-orange-500 text-sm lg:text-base text-right tracking-wider uppercase mb-2"
                                    variants={{
                                        hidden: { opacity: 0, y: 20 },
                                        visible: {
                                            opacity: 1,
                                            y: 0,
                                            transition: { duration: 0.6 }
                                        }
                                    }}
                                >
                                    VALUE PROPOSITION
                                </motion.h3>
                                {/* Orange line that extends to the left */}
                                <motion.div 
                                    className="absolute top-full mt-2 right-0 h-0.5 bg-orange-500 w-full origin-right lg:w-[calc(100%+2rem)]"
                                    variants={lineAnimation}
                                ></motion.div>
                            </motion.div>
                        </motion.div>

                        <motion.div 
                            className='text-right'
                            variants={{
                                hidden: { opacity: 0 },
                                visible: {
                                    opacity: 1,
                                    transition: {
                                        staggerChildren: 0.15
                                    }
                                }
                            }}
                        >
                            <motion.h2 
                                className="text-3xl sm:text-4xl lg:text-5xl font-medium text-neutral-900 leading-tight mb-4 sm:mb-6"
                                variants={{
                                    hidden: { opacity: 0, y: 30 },
                                    visible: {
                                        opacity: 1,
                                        y: 0,
                                        transition: { duration: 0.8, delay: 0.2 }
                                    }
                                }}
                            >
                                More Time for What{' '}
                                <span className="text-orange-500">Matters Most</span>
                            </motion.h2>

                            <motion.p 
                                className="text-base sm:text-lg text-neutral-900 leading-relaxed mb-8 sm:mb-10"
                                variants={{
                                    hidden: { opacity: 0, y: 30 },
                                    visible: {
                                        opacity: 1,
                                        y: 0,
                                        transition: { duration: 0.8, delay: 0.4 }
                                    }
                                }}
                            >
                                Stop babysitting your grill. WingRack gives you the freedom to focus on your guests, enjoy conversations, and create lasting memories while serving perfectly cooked food to everyone.
                            </motion.p>
                        </motion.div>

                        {/* Benefits List */}
                        <motion.div 
                            className="space-y-6 sm:space-y-8"
                            variants={{
                                hidden: { opacity: 0 },
                                visible: {
                                    opacity: 1,
                                    transition: {
                                        staggerChildren: 0.15,
                                        delayChildren: 0.6
                                    }
                                }
                            }}
                        >
                            {benefits.map((benefit, index) => (
                                <motion.div 
                                    key={index} 
                                    className="flex items-start gap-4 sm:gap-5"
                                    variants={benefitVariants}
                                    whileHover={{ 
                                        x: -5,
                                        transition: { duration: 0.2 }
                                    }}
                                >
                                    {/* Icon */}
                                    <motion.div 
                                        className="w-12 h-12 sm:w-14 sm:h-14 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0"
                                        variants={{
                                            hidden: { scale: 0, rotate: -180 },
                                            visible: {
                                                scale: 1,
                                                rotate: 0,
                                                transition: {
                                                    duration: 0.6,
                                                    delay: 0.1,
                                                    ease: "easeOut"
                                                }
                                            }
                                        }}
                                    >
                                        <benefit.icon className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                                    </motion.div>

                                    {/* Content */}
                                    <motion.div 
                                        className="flex-1 pt-1"
                                        variants={{
                                            hidden: { opacity: 0, y: 20 },
                                            visible: {
                                                opacity: 1,
                                                y: 0,
                                                transition: {
                                                    duration: 0.6,
                                                    delay: 0.2
                                                }
                                            }
                                        }}
                                    >
                                        <h3 className="text-lg sm:text-2xl md::text-3xl font-medium text-neutral-900 mb-2">
                                            {benefit.title}
                                        </h3>
                                        <p className="text-sm sm:text-base text-neutral-900 leading-relaxed">
                                            {benefit.description}
                                        </p>
                                    </motion.div>
                                </motion.div>
                            ))}
                        </motion.div>
                    </motion.div>
                </div>
            </motion.div>
        </section>
    );
};

export default ValueProposition;