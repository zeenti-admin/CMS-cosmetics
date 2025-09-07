import React from 'react';
import { TbGift, TbHeart } from 'react-icons/tb';
import { MdOutlineChurch } from "react-icons/md";
import { IoAmericanFootballOutline } from "react-icons/io5";
import { Button } from '@/components/common/Button/Button';

const GiftSection = () => {
  const occasions = [
    {
      icon: TbGift,
      label: "Gifts"
    },
    {
      icon: MdOutlineChurch,
      label: "Birthdays"
    },
    {
      icon: TbHeart,
      label: "Holidays"
    },
    {
      icon: IoAmericanFootballOutline,
      label: "Tailgating"
    }
  ];

  return (
    <section className="relative max-w-7xl mx-auto overflow-hidden rounded-xl">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('./imgs/familyBack.png')"
        }}
      ></div>

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-[#974D1C]/70 bg-opacity-60"></div>

      <div className="relative px-4 py-8 sm:py-12 lg:py-14">
        <div className="max-w-7xl mx-auto text-center">
          {/* Main Heading */}
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-white mb-4 sm:mb-6 leading-tight">
            The Gift Every Griller Will Love
          </h2>

          {/* Subtitle */}
          <p className="text-sm sm:text-base lg:text-lg text-white mb-8 sm:mb-12 lg:mb-14 max-w-3xl mx-auto leading-relaxed">
            Share the magic of cooking, connecting, and creating unforgettable moments with the people who matter most.
          </p>

          {/* Occasions Grid */}
          <div className="flex flex-wrap justify-center items-start gap-4 sm:gap-6 lg:gap-8 mb-8 sm:mb-12 max-w-4xl mx-auto">
            {occasions.map((occasion, index) => (
              <div
                key={index}
                className="flex flex-col items-center group cursor-pointer min-w-[80px] max-w-[120px]"
              >
                {/* Icon Circle */}
                <div className="w-12 h-12 bg-orange-500 hover:bg-orange-600 rounded-full flex items-center justify-center mb-2 sm:mb-3 transition-all duration-300 transform">
                  <occasion.icon className="w-5 h-5 text-white" />
                </div>

                {/* Label */}
                <span className="text-white text-sm sm:text-base transition-colors duration-300 text-center">
                  {occasion.label}
                </span>
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <div className="flex justify-center">
            <Button appearance='primary' href={'https://shop.wingrackllc.com/products/'}>Shop Now</Button>
          </div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-4 left-4 w-2 h-2 bg-amber-300 rounded-full opacity-30"></div>
      <div className="absolute top-8 right-8 w-3 h-3 bg-amber-400 rounded-full opacity-20"></div>
      <div className="absolute bottom-6 left-8 w-2 h-2 bg-amber-200 rounded-full opacity-40"></div>
      <div className="absolute bottom-12 right-4 w-1 h-1 bg-white rounded-full opacity-30"></div>
    </section>
  );
};

export default GiftSection;