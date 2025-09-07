'use client'

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { FaFacebookF, FaInstagram, FaTiktok, FaDrumstickBite, FaPhone, FaEnvelope } from 'react-icons/fa';
import { IoIosBoat } from "react-icons/io";


// Import logos - update paths as needed
import wingrackLogo from '@/public/orangeLogo.svg';
import zeentiLogo from './assets/zeentiLogo.svg';

const Footer = () => {
    // Navigation links - simplified for the new layout
    const navLinks = [
        { name: 'Products', path: 'https://shop.wingrackllc.com/products/' },
        { name: 'Contact us', path: '/contact-us' }
    ];

    // Social media links with updated styling
    const socialLinks = [
        { 
            name: 'Facebook', 
            icon: <FaFacebookF />, 
            url: 'https://www.facebook.com/people/Wingrack/61568535457308/#',
            hoverColor: 'hover:text-blue-400'
        },
        { 
            name: 'Instagram', 
            icon: <FaInstagram />, 
            url: 'https://www.instagram.com/wing.rack/',
            hoverColor: 'hover:text-pink-400'
        },
        { 
            name: 'Sidekick Concepts', 
            icon: <IoIosBoat />, 
            url: 'https://sidekickconceptsllc.com/',
            hoverColor: 'hover:text-blue-400'
        }
    ];

    // Animation variants
    const fadeInUp = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
    };

    const staggerContainer = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const iconHover = {
        rest: { scale: 1 },
        hover: { scale: 1.1, transition: { duration: 0.2 } }
    };

    return (
        <footer className="bg-[#141414] text-white py-16">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <motion.div 
                    className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12"
                    initial="hidden"
                    animate="visible"
                    variants={staggerContainer}
                >
                    {/* Logo and Description Section */}
                    <motion.div 
                        className="lg:col-span-4 mb-8 lg:mb-0"
                        variants={fadeInUp}
                    >
                        <motion.div 
                            whileHover={{ scale: 1.02 }}
                            className="mb-6"
                        >
                            <Image
                                src={wingrackLogo}
                                alt="Wing Rack Logo"
                                width={200}
                                height={60}
                                className="mb-4"
                            />
                        </motion.div>
                        <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
                            Premium grilling accessories for the perfect BBQ experience.
                        </p>
                    </motion.div>

                    {/* Navigation Section */}
                    <motion.div 
                        className="lg:col-span-2 mb-8 lg:mb-0"
                        variants={fadeInUp}
                    >
                        <h3 className="text-lg font-medium mb-6 text-gray-300">Navigation</h3>
                        <motion.nav variants={staggerContainer}>
                            <ul className="space-y-4">
                                {navLinks.map((link, index) => (
                                    <motion.li 
                                        key={index}
                                        variants={fadeInUp}
                                    >
                                        <Link
                                            href={link.path}
                                            className="text-gray-400 hover:text-white transition-colors duration-200 text-sm"
                                        >
                                            {link.name}
                                        </Link>
                                    </motion.li>
                                ))}
                            </ul>
                        </motion.nav>
                    </motion.div>

                    {/* Contact Section */}
                    <motion.div 
                        className="lg:col-span-3 mb-8 lg:mb-0"
                        variants={fadeInUp}
                    >
                        <h3 className="text-lg font-medium mb-6 text-gray-300">Contact</h3>
                        <div className="space-y-4">
                            <motion.div 
                                className="flex items-center space-x-3"
                                variants={fadeInUp}
                            >
                                <FaEnvelope className="text-gray-500 text-sm" />
                                <Link
                                    href="mailto:Jemiller528@gmail.com"
                                    className="text-gray-400 hover:text-white transition-colors duration-200 text-sm"
                                >
                                    Jemiller528@gmail.com
                                </Link>
                            </motion.div>
                            <motion.div 
                                className="flex items-center space-x-3"
                                variants={fadeInUp}
                            >
                                <FaPhone className="text-gray-500 text-sm" />
                                <Link
                                    href="tel:731-298-9396"
                                    className="text-gray-400 hover:text-white transition-colors duration-200 text-sm"
                                >
                                    731-298-9396
                                </Link>
                            </motion.div>
                        </div>
                    </motion.div>

                    {/* Join Community Section */}
                    <motion.div 
                        className="lg:col-span-3"
                        variants={fadeInUp}
                    >
                        <h3 className="text-lg font-medium mb-6 text-gray-300">Join our community</h3>
                        <motion.div 
                            className="space-y-4"
                            variants={staggerContainer}
                        >
                            {socialLinks.map((social, index) => (
                                <motion.div 
                                    key={index} 
                                    variants={fadeInUp}
                                >
                                    <Link
                                        href={social.url}
                                        className={`text-gray-400 ${social.hoverColor} transition-colors duration-200 flex items-center text-sm`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        <motion.div
                                            variants={iconHover}
                                            whileHover="hover"
                                            initial="rest"
                                            className="text-base mr-3"
                                        >
                                            {social.icon}
                                        </motion.div>
                                        {social.name}
                                    </Link>
                                </motion.div>
                            ))}
                        </motion.div>
                    </motion.div>
                </motion.div>

                {/* Bottom Section with Powered by and Legal Links */}
                <motion.div 
                    className="mt-12 pt-8 border-t border-gray-800"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5, duration: 0.5 }}
                >
                    <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center space-y-4 lg:space-y-0">
                        {/* Design Credit */}
                        <motion.div 
                            className="text-gray-500 text-sm flex items-center"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.7, duration: 0.5 }}
                        >
                            <span>Powered by</span>
                            <Link
                                href="https://zeenti.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="ml-2 hover:opacity-80 transition-opacity duration-200"
                            >
                                <motion.div whileHover={{ scale: 1.05 }}>
                                    <Image
                                        src={zeentiLogo}
                                        alt="Zeenti Logo"
                                        width={70}
                                        height={20}
                                        className="inline-block"
                                    />
                                </motion.div>
                            </Link>
                        </motion.div>

                   
                    </div>
                </motion.div>
            </div>
        </footer>
    );
};

export default Footer;