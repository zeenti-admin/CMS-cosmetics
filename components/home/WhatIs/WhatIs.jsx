"use client"
import Image from 'next/image';
import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import rack1 from "./assets/rack1.png";
import rack2 from "./assets/rack2.png";
import rack3 from "./assets/rack3.png";
import rack4 from "./assets/rack4.png";

const WhatIs = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, threshold: 0.3 });
  
  const images = [rack1, rack2, rack3, rack4];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => 
        prevIndex === images.length - 1 ? 0 : prevIndex + 1
      );
    }, 3500);

    return () => clearInterval(interval);
  }, [images.length]);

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

  return (
    <section 
      ref={sectionRef}
      className="bg-black text-white h-screen max-h-[900px] flex items-center px-4 lg:px-8"
    >
      <motion.div 
        className="max-w-7xl mx-auto w-full"
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left Content */}
          <motion.div 
            className="space-y-4 lg:space-y-5 relative"
            variants={slideInLeft}
          >
            {/* About Label */}
            <motion.div className="relative">
              <motion.h2 
                className="text-orange-500 text-sm lg:text-base font-normal tracking-wider uppercase"
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.6 }
                  }
                }}
              >
                ABOUT
              </motion.h2>
              {/* Orange line that extends to the right */}
              <motion.div 
                className="absolute top-full mt-2 left-0 h-0.5 bg-orange-500 w-screen origin-left transform -translate-x-0 lg:w-[calc(100vw-50vw-2rem)]"
                variants={lineAnimation}
              ></motion.div>
            </motion.div>

            {/* Main Heading */}
            <motion.h1 
              className="text-3xl md:text-4xl lg:text-5xl font-medium leading-tight pt-4"
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.8, delay: 0.2 }
                }
              }}
            >
              What is WingRack?
            </motion.h1>

            {/* Description */}
            <motion.p 
              className="text-neutral-0 text-base lg:text-lg leading-relaxed max-w-xl"
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.8, delay: 0.4 }
                }
              }}
            >
              WingRack is the revolutionary grilling accessory that transforms how you cook chicken wings, sausages, hotdogs, shrimp, and other foods. Our patented design holds food vertically on stainless steel pins, allowing hot air and heat to circulate evenly around each piece.
            </motion.p>
          </motion.div>

          {/* Right Images */}
          <motion.div 
            className="relative"
            variants={slideInRight}
          >
            <motion.div 
              className="relative aspect-square w-full max-w-[550px] mx-auto"
              variants={{
                hidden: { scale: 0.8, opacity: 0 },
                visible: {
                  scale: 1,
                  opacity: 1,
                  transition: { duration: 0.8, delay: 0.3 }
                }
              }}
            >
              {images.map((image, index) => (
                <motion.div
                  key={index}
                  className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                    index === currentImageIndex ? 'opacity-100' : 'opacity-0'
                  }`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: index === currentImageIndex ? 1 : 0 }}
                  transition={{ duration: 1 }}
                >
                  <Image
                    src={image}
                    alt={`WingRack grilling accessory ${index + 1}`}
                    fill
                    className="object-cover rounded-lg shadow-2xl"
                    priority={index === 0}
                    sizes="(max-width: 640px) 90vw, (max-width: 1024px) 70vw, 550px"
                  />
                </motion.div>
              ))}
              
              {/* Gradient Overlay for better text contrast if needed */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-lg pointer-events-none"></div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default WhatIs;