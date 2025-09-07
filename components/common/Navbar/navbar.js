'use client'

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { PiShoppingCart } from "react-icons/pi";
import { RxHamburgerMenu } from 'react-icons/rx';
import { IoClose } from 'react-icons/io5';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

// Logo import
import logoLight from '@/public/logo.svg';
import { Button } from '../Button/Button';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuVariants = {
    open: {
      opacity: 1,
      height: "auto",
      transition: {
        duration: 0.3,
        ease: "easeInOut"
      }
    },
    closed: {
      opacity: 0,
      height: 0,
      transition: {
        duration: 0.3,
        ease: "easeInOut"
      }
    }
  };

  const navItemVariants = {
    hover: {
      scale: 1.05,
      y: -2,
      transition: {
        duration: 0.2
      }
    }
  };

  // Function to determine if a link is active
  const isActive = (path) => {
    return pathname === path;
  };

  return (
    <nav className="fixed top-0 z-50 w-full backdrop-blur-2xl  bg-black/60">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center  h-20 md:h-20">
          {/* Logo */}
          <motion.div
            className="flex-shrink-0"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link href="/" className="flex items-center">
              <Image
                src={logoLight}
                alt="Wingrack Logo"
                width={180}
                height={55}
                className="h-12 w-auto"
              />
            </Link>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {[
              { name: 'PRODUCTS', path: 'https://shop.wingrackllc.com/products/' },
              { name: 'EVENTS', path: '/events' },
              { name: 'CONTACT US', path: '/contact-us' }
            ].map((item, index) => (
              <motion.div
                key={index}
                variants={navItemVariants}
                whileHover="hover"
              >
                <Link
                  href={item.path}
                  className={`transition-colors duration-200 text-sm font-medium tracking-wider ${isActive(item.path)
                      ? 'text-orange-500'
                      : 'text-slate-300 hover:text-orange-500'
                    }`}
                >
                  {item.name}
                </Link>
              </motion.div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                href="https://shop.wingrackllc.com/cart/"
                className="flex items-center justify-center p-2 bg-neutral-0/10 text-neutral-0 border border-neutral-0/15 rounded-full hover:bg-neutral-0/15 transition-colors duration-200 w-12 h-12"
              >
                <PiShoppingCart className="text-xl" />
              </Link>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button appearance='primary' href={"https://shop.wingrackllc.com/products/"} icon="arrowRight">Shop now</Button>
            </motion.div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md text-white hover:text-orange-500 focus:outline-none"
            >
              {isOpen ? (
                <IoClose className="h-6 w-6" />
              ) : (
                <RxHamburgerMenu className="h-6 w-6" />
              )}
            </motion.button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <motion.div
        initial="closed"
        animate={isOpen ? "open" : "closed"}
        variants={menuVariants}
        className="md:hidden absolute w-full top-[78px] overflow-hidden py-4  bg-black/95 shadow-lg"
      >
        <div className="px-4  pt-2 pb-4 space-y-2">
          {[
            { name: 'PRODUCTS', path: 'https://shop.wingrackllc.com/products/' },
            { name: 'EVENTS', path: '/events' },
            { name: 'CONTACT US', path: '/contact-us' }
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, delay: index * 0.1 }}
            >
              <Link
                href={item.path}
                className={`block px-3 py-4 text-lg font-medium transition-colors duration-200 ${isActive(item.path)
                    ? 'text-orange-500 font-medium bg-white rounded-md'
                    : 'text-neutral-0 hover:text-orange-500 hover:bg-gray-50 rounded-md'
                  }`}
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </Link>
            </motion.div>
          ))}

          <div className="space-y-4 pt-2 mt-3 border-t border-gray-200">
            <motion.div
              whileTap={{ scale: 0.95 }}
            >
              <Button appearance='primary' icon="arrowRight" className='w-full'>Shop now</Button>
            </motion.div>

            <motion.div
              whileTap={{ scale: 0.95 }}
            >
              <Link
                href="https://shop.wingrackllc.com/cart/"
                className="w-full text-xl flex items-center justify-center px-4 py-2 bg-neutral-0/10 text-neutral-0 border border-neutral-0/15 rounded-full hover:bg-neutral-0/15 transition-colors duration-200"
                onClick={() => setIsOpen(false)}
              >
                <PiShoppingCart className="mr-2" />
                Cart
              </Link>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </nav>
  );
};

export default Navbar;