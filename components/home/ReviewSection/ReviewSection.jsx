"use client";
import React, { useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const ReviewSection = () => {
    const scrollRef = useRef(null);
    const sectionRef = useRef(null);
    const isInView = useInView(sectionRef, { once: true, threshold: 0.2 });

    const reviews = [
        {
            id: 1,
            name: "Matt Findlay",
            date: "April 18th, 2025",
            avatar: "/imgs/reviews/1.png",
            review: "I bought a small and a large wing rack. Will make cooking at the campground so much easier. Great design and quality product."
        },
        {
            id: 2,
            name: "Aaron Myers",
            date: "December 12th, 2024",
            avatar: "/imgs/reviews/2.png",
            review: "Fits perfectly in my Traeger smoker! Works amazing and makes getting the wings on and off the grill super fast easy! Highly recommend!!"
        },
        {
            id: 3,
            name: "Neil Young",
            date: "December 10th, 2024",
            avatar: "./imgs/reviews/3.png",
            review: "I have smoked and grilled many items and of course chicken wings. This wing rack I purchased is THE BEST. They cook great on all sides and best of all you set it and forget them on the grill. I actually have cooked hotdogs using them. I definitely recommend them."
        },
        {
            id: 4,
            name: "Arnie Kirby",
            date: "February 22nd, 2025",
            avatar: "/imgs/reviews/4.png",
            review: "Game changer for family gatherings. Perfectly cooked wings every single time, and cleanup is so much easier."
        },
        {
            id: 5,
            name: "Mike DePietro",
            date: "December 8th, 2024",
            avatar: "./imgs/reviews/5.png",
            review: "Best way to barbecue wings!! People have come to our barbecues just for the wings!! Love our wing racks!!"
        },
        {
            id: 6,
            name: "T Bowers",
            date: "December 16th, 2024",
            avatar: "/imgs/reviews/6.png",
            review: "Got one for us, and came back for more for gifts!  Everyone loves these and they have held up great over the last year!"
        },
        {
            id: 7,
            name: "Pastor Barry",
            date: "December 19th, 2024",
            avatar: "./imgs/reviews/7.png",
            review: "Absolutely love the WingRack.  Even used it to cook beef hot dogs and they were perfectly cooked.  Meat of any kind seems to cook more even when suspended above the surface of the grill on the WingRack, resulting in tenderness and excellent flavor.  Highly recommend!"
        },
        {
            id: 8,
            name: "Laurale Curtsinger",
            date: "January 18th, 2025",
            avatar: "/imgs/reviews/8.png",
            review: "Love this and so does my husband!"
        }
    ];

    // Duplicate reviews for infinite scroll
    const infiniteReviews = [...reviews, ...reviews];

    useEffect(() => {
        const scrollContainer = scrollRef.current;
        if (!scrollContainer) return;

        let scrollAmount = 0;
        const cardWidth = 460; // Desktop card width
        const gap = 24; // Gap between cards
        const scrollStep = cardWidth + gap;
        const totalWidth = reviews.length * scrollStep;

        const scroll = () => {
            scrollAmount += 1;

            if (scrollAmount >= totalWidth) {
                scrollAmount = 0;
            }

            scrollContainer.scrollLeft = scrollAmount;
        };

        const intervalId = setInterval(scroll, 30); // Smooth scroll speed

        return () => clearInterval(intervalId);
    }, [reviews.length]);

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
                delay: 0.2
            }
        }
    };

    const carouselVariants = {
        hidden: { opacity: 0, y: 50 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.8,
                ease: "easeOut",
                delay: 0.4
            }
        }
    };

    const cardVariants = {
        hidden: { opacity: 0, scale: 0.9, y: 30 },
        visible: {
            opacity: 1,
            scale: 1,
            y: 0,
            transition: {
                duration: 0.6,
                ease: "easeOut"
            }
        }
    };

    return (
        <section 
            ref={sectionRef}
            className="bg-white py-12 sm:py-16 lg:py-20"
        >
            <motion.div 
                className="max-w-7xl mx-auto px-4"
                variants={containerVariants}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
            >
                {/* Header */}
                <motion.div 
                    className="text-center mb-12 sm:mb-16"
                    variants={fadeInUp}
                >
                    <motion.div className="relative mb-6">
                        <motion.h3 
                            className="text-orange-500 text-sm lg:text-base font-normal tracking-wider uppercase mb-2"
                            variants={{
                                hidden: { opacity: 0, y: 20 },
                                visible: {
                                    opacity: 1,
                                    y: 0,
                                    transition: { duration: 0.6 }
                                }
                            }}
                        >
                            REVIEWS
                        </motion.h3>
                        <motion.div 
                            className="absolute top-full mt-2 left-1/2 transform -translate-x-1/2 h-0.5 bg-orange-500 w-24 sm:w-32"
                            variants={lineAnimation}
                        ></motion.div>
                    </motion.div>

                    <motion.h2 
                        className="text-3xl sm:text-4xl lg:text-5xl font-medium text-gray-900 leading-tight mb-4"
                        variants={{
                            hidden: { opacity: 0, y: 30 },
                            visible: {
                                opacity: 1,
                                y: 0,
                                transition: { duration: 0.8, delay: 0.2 }
                            }
                        }}
                    >
                        What Grillers Are Saying
                    </motion.h2>

                    <motion.p 
                        className="text-base sm:text-lg text-neutral-1000 max-w-3xl mx-auto"
                        variants={{
                            hidden: { opacity: 0, y: 20 },
                            visible: {
                                opacity: 1,
                                y: 0,
                                transition: { duration: 0.8, delay: 0.4 }
                            }
                        }}
                    >
                        Join thousands of satisfied customers who have transformed their grilling
                    </motion.p>
                </motion.div>

                {/* Reviews Carousel */}
                <motion.div 
                    className="relative overflow-hidden py-4 -mx-4"
                    variants={carouselVariants}
                >
                    <motion.div
                        ref={scrollRef}
                        className="flex gap-4 sm:gap-6 overflow-x-hidden scrollbar-hide px-4"
                        style={{ scrollBehavior: 'auto' }}
                        variants={{
                            hidden: { opacity: 0 },
                            visible: {
                                opacity: 1,
                                transition: {
                                    staggerChildren: 0.1,
                                    delayChildren: 0.2
                                }
                            }
                        }}
                    >
                        {infiniteReviews.map((review, index) => (
                            <motion.div
                                key={`${review.id}-${index}`}
                                className="flex-shrink-0 w-[280px] sm:w-[380px] lg:w-[460px] h-[300px] sm:h-[380px] lg:h-[415px] bg-neutral-100 rounded-2xl p-4 sm:p-6 lg:p-8 flex flex-col"
                                variants={index < reviews.length ? cardVariants : { hidden: {}, visible: {} }} // Only animate first set of cards
                                whileHover={{ 
                                    scale: 1.02,
                                    boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
                                    transition: { duration: 0.2 }
                                }}
                            >
                                {/* Avatar */}
                                <motion.div 
                                    className="flex items-center mb-4 sm:mb-6"
                                    variants={{
                                        hidden: { opacity: 0, scale: 0.8 },
                                        visible: {
                                            opacity: 1,
                                            scale: 1,
                                            transition: {
                                                duration: 0.5,
                                                delay: 0.1
                                            }
                                        }
                                    }}
                                >
                                    {review.avatar ? (
                                        <img
                                            src={review.avatar}
                                            alt={review.name}
                                            className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover"
                                        /> 
                                    ) : (
                                        <div className="w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 rounded-full object-cover">
                                            <span className="text-white font-semibold text-lg sm:text-xl">
                                                {review.initial}
                                            </span>
                                        </div>
                                    )}
                                </motion.div>

                                {/* Review Text */}
                                <motion.div 
                                    className="flex-1 mb-4 sm:mb-6"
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
                                    <p className="text-neutral-800 text-xs sm:text-sm lg:text-base leading-relaxed">
                                        &quot;{review.review}&quot;
                                    </p>
                                </motion.div>

                                {/* Author Info - Always at bottom left */}
                                <motion.div 
                                    className="mt-auto"
                                    variants={{
                                        hidden: { opacity: 0, y: 15 },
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
                                    <h4 className="text-orange-500 font-semibold text-base sm:text-lg mb-1">
                                        {review.name}
                                    </h4>
                                    <p className="text-neutral-500 text-xs sm:text-sm">
                                        {review.date}
                                    </p>
                                </motion.div>
                            </motion.div>
                        ))}
                    </motion.div>
                </motion.div>
            </motion.div>

            <style jsx>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .line-clamp-6 {
          display: -webkit-box;
          -webkit-line-clamp: 6;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
        </section>
    );
};

export default ReviewSection;