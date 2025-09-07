"use client";
import React, { useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Button } from '@/components/common/Button/Button';

const CTASection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.2 });

  const images = [
    {
      id: 1,
      src: "/imgs/carrousels/vertical/sausages.png",
      alt: "WingRack with sausages"
    },
    {
      id: 2,
      src: "/imgs/carrousels/vertical/rack.png",
      alt: "Multiple WingRacks on grill"
    },
    {
      id: 3,
      src: "/imgs/carrousels/vertical/rackOnFire.png",
      alt: "WingRack on grill with flames"
    },
    {
      id: 4,
      src: "/imgs/carrousels/vertical/grab.png",
      alt: "Grabbing WingRack with tongs"
    },
    {
      id: 5,
      src: "/imgs/carrousels/vertical/emptyRack.png",
      alt: "Empty WingRack"
    }
  ];

  // Auto-scroll carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 3000); // Change image every 3 seconds

    return () => clearInterval(interval);
  }, [images.length]);

  // Get visible images for desktop vertical stack (3 images: previous, current, next)
  const getVisibleImages = () => {
    const visibleImages = [];
    for (let i = -1; i <= 1; i++) {
      const index = (currentIndex + i + images.length) % images.length;
      visibleImages.push({
        ...images[index],
        position: i // -1 = top, 0 = center, 1 = bottom
      });
    }
    return visibleImages;
  };

  // Navigation functions for mobile
  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { 
      opacity: 0,
      y: 40,
      scale: 0.95
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    }
  };

  const contentVariants = {
    hidden: { 
      opacity: 0,
      x: -50
    },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94],
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const textVariants = {
    hidden: { 
      opacity: 0,
      y: 30
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    }
  };

  const carouselVariants = {
    hidden: { 
      opacity: 0,
      x: 50,
      scale: 0.9
    },
    visible: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94],
        delay: 0.3
      }
    }
  };

  return (
    <motion.section 
      ref={ref}
      className="overflow-hidden bg-neutral-0 py-14"
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
    >
      <motion.div 
        className="max-w-7xl mx-auto bg-neutral-900 rounded-2xl relative"
        variants={cardVariants}
      >
        
        {/* Top gradient overlay */}
        <motion.div 
          className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-black/40 via-black/20 to-transparent rounded-t-2xl z-10 pointer-events-none"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        ></motion.div>
        
        {/* Bottom gradient overlay */}
        <motion.div 
          className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black/40 via-black/20 to-transparent rounded-b-2xl z-10 pointer-events-none"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        ></motion.div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[500px] lg:min-h-[600px]">
          
          {/* Left - Content */}
          <motion.div 
            className="flex flex-col justify-center px-6 sm:px-8 lg:px-12 py-12 sm:py-16 lg:py-20 relative z-20"
            variants={contentVariants}
          >
            <div className="max-w-lg space-y-12">
              <motion.h2 
                className="text-3xl sm:text-4xl lg:text-5xl text-white leading-tight"
                variants={textVariants}
              >
                Upgrade Your Grilling Experience Today
              </motion.h2>
              
              <motion.p 
                className="text-base sm:text-lg text-neutral-50 leading-relaxed"
                variants={textVariants}
              >
                Join thousands of satisfied customers who have revolutionized their outdoor cooking with WingRack.
              </motion.p>
              
              <motion.div variants={textVariants}>
                <Button appearance='primary' href={"https://shop.wingrackllc.com/products/"} icon={"arrowRight"}>Shop Now</Button>
              </motion.div>
            </div>
          </motion.div>

          {/* Right - Responsive Carousel */}
          <motion.div 
            className="relative overflow-hidden"
            variants={carouselVariants}
          >
            
            {/* Desktop: Vertical Stack Carousel (lg and up) */}
            <div className="hidden lg:flex items-center justify-end pr-16 h-full">
              <div className="relative flex flex-col items-end justify-center gap-6">
                {getVisibleImages().map((image, index) => {
                  const isCenter = image.position === 0;
                  
                  return (
                    <motion.div
                      key={image.id}
                      layout
                      layoutId={`image-${image.id}`}
                      initial={false}
                      animate={{ 
                        width: isCenter ? 480 : 360,
                        height: isCenter ? 200 : 170,
                        opacity: isCenter ? 1 : 0.65,
                        scale: isCenter ? 1 : 0.88,
                        y: image.position * 20,
                        rotateX: image.position * 5,
                        filter: isCenter ? "blur(0px) brightness(1)" : "blur(0.5px) brightness(0.88)",
                        zIndex: isCenter ? 30 : 20
                      }}
                      transition={{
                        layout: { 
                          duration: 0.9,
                          ease: [0.34, 1.26, 0.64, 1]
                        },
                        width: { 
                          duration: 0.9, 
                          ease: [0.4, 0, 0.2, 1],
                          type: "spring",
                          stiffness: 100,
                          damping: 20
                        },
                        height: { 
                          duration: 0.9, 
                          ease: [0.4, 0, 0.2, 1],
                          type: "spring",
                          stiffness: 100,
                          damping: 20
                        },
                        opacity: { 
                          duration: 0.6, 
                          ease: [0.25, 0.46, 0.45, 0.94] 
                        },
                        scale: { 
                          duration: 0.8, 
                          ease: [0.34, 1.26, 0.64, 1],
                          type: "spring",
                          stiffness: 120,
                          damping: 18
                        },
                        y: { 
                          duration: 0.8, 
                          ease: [0.4, 0, 0.2, 1] 
                        },
                        rotateX: { 
                          duration: 0.8, 
                          ease: [0.4, 0, 0.2, 1] 
                        },
                        filter: { 
                          duration: 0.7, 
                          ease: [0.25, 0.46, 0.45, 0.94] 
                        }
                      }}
                      className="rounded-2xl overflow-hidden shadow-lg will-change-transform"
                      style={{
                        width: isCenter ? 480 : 360,
                        height: isCenter ? 
                          `clamp(200px, 250px, 280px)` : 
                          `clamp(170px, 210px, 240px)`,
                        transformStyle: 'preserve-3d',
                        backfaceVisibility: 'hidden'
                      }}
                      whileHover={isCenter ? {
                        scale: 1.03,
                        rotateY: 3,
                        transition: { duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }
                      } : {}}
                    >
                      <motion.img
                        src={image.src}
                        alt={image.alt}
                        className="w-full h-full object-cover will-change-transform"
                        layoutId={`img-${image.id}`}
                        animate={{ 
                          scale: isCenter ? 1 : 1.08
                        }}
                        transition={{ 
                          duration: 0.8, 
                          ease: [0.34, 1.26, 0.64, 1],
                          type: "spring",
                          stiffness: 90,
                          damping: 20
                        }}
                        style={{
                          backfaceVisibility: 'hidden'
                        }}
                      />
                      
                      {/* Smooth gradient overlay */}
                      <motion.div
                        className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-black/15"
                        animate={{ 
                          opacity: isCenter ? 0 : 0.4
                        }}
                        transition={{ 
                          duration: 0.6,
                          ease: [0.25, 0.46, 0.45, 0.94]
                        }}
                      />
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Mobile & Tablet: Horizontal Single Image Carousel (below lg) */}
            <div className="lg:hidden flex items-center justify-center h-full py-8 px-6 relative z-20">
              <div className="relative w-full max-w-md">
                
                {/* Main Image Container */}
                <motion.div 
                  className="relative h-64 sm:h-80 rounded-2xl overflow-hidden shadow-2xl"
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0.9, opacity: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                >
                  <motion.img
                    key={currentIndex}
                    src={images[currentIndex].src}
                    alt={images[currentIndex].alt}
                    className="w-full h-full object-cover will-change-transform"
                    initial={{ 
                      opacity: 0, 
                      scale: 1.15,
                      filter: "blur(3px) brightness(0.8)",
                      rotateY: -12,
                      x: 30
                    }}
                    animate={{ 
                      opacity: 1, 
                      scale: 1,
                      filter: "blur(0px) brightness(1)",
                      rotateY: 0,
                      x: 0
                    }}
                    exit={{ 
                      opacity: 0, 
                      scale: 0.85,
                      filter: "blur(2px) brightness(0.9)",
                      rotateY: 12,
                      x: -30
                    }}
                    transition={{ 
                      duration: 0.7, 
                      ease: [0.34, 1.26, 0.64, 1],
                      opacity: { 
                        duration: 0.5,
                        ease: [0.25, 0.46, 0.45, 0.94]
                      },
                      scale: { 
                        duration: 0.8, 
                        ease: [0.34, 1.26, 0.64, 1],
                        type: "spring",
                        stiffness: 100,
                        damping: 18
                      },
                      filter: { 
                        duration: 0.6,
                        ease: [0.25, 0.46, 0.45, 0.94]
                      },
                      rotateY: { 
                        duration: 0.7,
                        ease: [0.4, 0, 0.2, 1]
                      },
                      x: {
                        duration: 0.7,
                        ease: [0.4, 0, 0.2, 1]
                      }
                    }}
                    style={{ 
                      transformStyle: 'preserve-3d',
                      backfaceVisibility: 'hidden'
                    }}
                  />
                  
                  {/* Smooth transition overlay */}
                  <motion.div
                    key={`overlay-${currentIndex}`}
                    className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-black/20"
                    initial={{ opacity: 1 }}
                    animate={{ opacity: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                  />
                  
                  {/* Navigation Arrows */}
                  <motion.button
                    onClick={goToPrevious}
                    className="absolute left-2 top-1/2 -translate-y-1/2 bg-black bg-opacity-50 hover:bg-opacity-70 text-white p-2 rounded-full transition-all duration-200 z-40"
                    aria-label="Previous image"
                    initial={{ opacity: 0, x: -10 }}
                    animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                    transition={{ duration: 0.6, delay: 0.8 }}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </motion.button>
                  
                  <motion.button
                    onClick={goToNext}
                    className="absolute right-2 top-1/2 -translate-y-1/2 bg-black bg-opacity-50 hover:bg-opacity-70 text-white p-2 rounded-full transition-all duration-200 z-40"
                    aria-label="Next image"
                    initial={{ opacity: 0, x: 10 }}
                    animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 10 }}
                    transition={{ duration: 0.6, delay: 0.8 }}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </motion.button>
                 
                </motion.div>
                
                {/* Dot Indicators */}
                <motion.div 
                  className="flex justify-center mt-6 space-x-2"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.6, delay: 0.9 }}
                >
                  {images.map((_, index) => (
                    <motion.button
                      key={index}
                      onClick={() => goToSlide(index)}
                      className={`w-3 h-3 rounded-full transition-all duration-200 ${
                        index === currentIndex 
                          ? 'bg-orange-500 scale-110' 
                          : 'bg-white bg-opacity-50 hover:bg-opacity-70'
                      }`}
                      aria-label={`Go to slide ${index + 1}`}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.3, delay: 1 + (index * 0.1) }}
                      whileHover={{ scale: 1.2 }}
                      whileTap={{ scale: 0.9 }}
                    />
                  ))}
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </motion.section>
  );
};

export default CTASection;