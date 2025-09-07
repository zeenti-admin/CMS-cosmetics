"use client";
import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

const HowItWorks = () => {
  const steps = [
    {
      id: 1,
      number: "01",
      title: "Place Wings on Pins",
      description: "Spray with non-stick cooking spray, then simply slide your wings onto the stainless steel pins — the smart design holds them securely in place.",
      image: "/imgs/rackChicken.png",
      alt: "Raw chicken wings placed on cooking rack pins"
    },
    {
      id: 2,
      number: "02",
      title: "Place the Rack in the Grill",
      description: "Place the rack inside your grill or smoker at the right temperature for perfectly even cooking — works great in both.",
      image: "/imgs/rack.png",
      alt: "Cooking rack with wings placed on grill grates"
    },
    {
      id: 3,
      number: "03",
      title: "Serve Your Delicious Wings",
      description: "Take the wings off the rack and serve your perfectly grilled wings to begin eating!",
      image: "/imgs/chickenBowl.png",
      alt: "Perfectly cooked buffalo wings served in a basket"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    }
  };

  return (
    <section className="bg-[#181818] py-16 sm:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16 lg:mb-20"
        >
          <div className="text-orange-500 text-sm sm:text-base font-medium tracking-wider uppercase mb-4">
            FUNCTIONALITY
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium text-white mb-4 sm:mb-6">
            How It Works
          </h2>
          <p className="text-neutral-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Three simple steps for grilled wings. It's really that easy!
          </p>
        </motion.div>

        {/* Steps */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="space-y-16 sm:space-y-20 lg:space-y-24"
        >
          {steps.map((step, index) => {
            const isEven = index % 2 === 1;
            
            return (
              <motion.div
                key={step.id}
                variants={itemVariants}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center ${
                  isEven ? 'lg:grid-flow-dense' : ''
                }`}
              >
                
                {/* Content */}
                <div className={`space-y-6 sm:space-y-8 ${isEven ? 'lg:col-start-2' : ''}`}>
                  
                  {/* Step Number */}
                  <div className="flex items-center gap-4 sm:gap-6">
                    <div className="flex-shrink-0 w-16 h-16 sm:w-20 sm:h-20 bg-orange-500 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-xl sm:text-2xl">
                        {step.number}
                      </span>
                    </div>
                    <div className="h-px bg-gradient-to-r from-orange-500 to-transparent flex-1"></div>
                  </div>

                  {/* Title and Description */}
                  <div className="space-y-4 sm:space-y-6">
                    <h3 className="text-2xl sm:text-3xl lg:text-4xl text-white leading-tight">
                      {step.title}
                    </h3>
                    <p className="text-neutral-50 text-base sm:text-lg leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>

                {/* Image */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className={`relative ${isEven ? 'lg:col-start-1 lg:row-start-1' : ''}`}
                >
                  <div className="relative overflow-hidden rounded-2xl aspect-[4/3] sm:aspect-[5/4] lg:aspect-[4/3]">
                    <Image
                      src={step.image}
                      alt={step.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 40vw"
                      className="object-cover transition-transform duration-500 hover:scale-105"
                      priority={index === 0} // Only prioritize the first image
                    />
                    
                    {/* Subtle overlay for better text contrast */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
                  </div>

                </motion.div>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
};

export default HowItWorks;