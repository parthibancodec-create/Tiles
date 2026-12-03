
import React, { useEffect, useState } from 'react';
import { Icon } from '@iconify/react';
import homePageBg from '../../assets/HomeOneBg.webp';
import CustomButton from '../Custom/CustomButton';

export const HomePageOne = () => {
  const text = 'Transform Your Space With The Perfect Tiles';

  const [displayText, setDisplayText] = useState('');
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < text.length) {
      const timer = setTimeout(() => {
        setDisplayText((prev) => prev + text[index]);
        setIndex((prev) => prev + 1);
      }, 65);

      return () => clearTimeout(timer);
    }
  }, [index]);

  const exploreIcons = [
    'uix-solid:lab-sink',
    'solar:bath-bold',
    'solar:home-bold',
    'solar:armchair-bold',
  ];

  return (
    <section id="home-page-one"
      className="relative w-full min-h-[calc(100svh)] flex items-center justify-center overflow-hidden bg-cover bg-center bg-no-repeat px-8 sm:px-6 lg:px-10 py-16 sm:py-20"
      style={{ backgroundImage: `url(${homePageBg})` }}
    >

      <div
        className="absolute inset-0 z-0 grid grid-cols-7 grid-rows-3"
        aria-hidden="true"
      >
        {Array.from({ length: 21 }, (_, i) => (
          <div
            key={i}
            className={`${(Math.floor(i / 7) + (i % 7)) % 2 === 0
                ? 'bg-transparent'
                : 'bg-[#D9D9D9]/[0.10]'
              }`}
          />
        ))}
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto text-center text-white">

    <h1 className="text-[36px] font-semibold leading-tight tracking-wide md:text-[48px]">
    {displayText}
</h1>

        <p className="mt-4 max-w-5xl mx-auto text-[16px] md:text-[18px] text-white/85 leading-relaxed">
          Discover premium tile collections designed to bring beauty,
          elegance and durability to every corner of your home.
        </p>

  <div className="mt-12 flex flex-col items-center justify-center gap-6 sm:mt-10 sm:flex-row sm:gap-8">

    <button
        className="group flex h-[55px] w-full max-w-[260px] shrink-0 items-center justify-center gap-3 border border-white bg-[#FFFFFF29] px-6 text-white transition-colors duration-300 hover:bg-white/20 sm:w-[210px] sm:max-w-none"
    >
        <span className="relative h-6 w-6 shrink-0 overflow-hidden">
            <span className="absolute inset-0 flex animate-[iconSlide_4.5s_ease-in-out_infinite] flex-col items-center">
                {exploreIcons.map((iconName) => (
                    <span
                        key={iconName}
                        className="flex h-6 w-6 shrink-0 items-center justify-center"
                    >
                        <Icon icon={iconName} className="h-6 w-6" />
                    </span>
                ))}
            </span>
        </span>

        <span className="whitespace-nowrap">Explore Collections</span>
    </button>

    <div className="w-full max-w-[260px] sm:w-[210px] sm:max-w-none">
        <CustomButton
            text="Visualize in 3D"
            variant="buttonTwo"
        />
    </div>

</div>

      </div>

    </section>
  );
};

export default HomePageOne;
