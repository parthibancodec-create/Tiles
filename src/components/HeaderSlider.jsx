
import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Icon } from '@iconify/react';

import CollectionOne from '../assets/Collections/ImageOne.png';
import CollectionTwo from '../assets/Collections/ImageTwo.png';
import CollectionThree from '../assets/Collections/ImageThree.png';
import CollectionFour from '../assets/Collections/ImageFour.png';
import CollectionFive from '../assets/Collections/ImageFive.png';
import CollectionSix from '../assets/Collections/ImageSix.png';

import ApplicationOne from '../assets/Applications/ImageOne.webp';
import ApplicationTwo from '../assets/Applications/ImageTwo.webp';
import ApplicationThree from '../assets/Applications/ImageThree.webp';
import ApplicationFour from '../assets/Applications/ImageFour.webp';
import ApplicationFive from '../assets/Applications/ImageFive.webp';
import ApplicationSix from '../assets/Applications/ImageSix.webp';
import CustomButton from './Custom/CustomButton';

const collectionData = [
    { image: CollectionOne, name: 'Collection One', description: 'Explore our exclusive tile collection.' },
    { image: CollectionTwo, name: 'Collection Two', description: 'Discover elegant designs for every space.' },
    { image: CollectionThree, name: 'Collection Three', description: 'Bring timeless beauty to your interiors.' },
    { image: CollectionFour, name: 'Collection Four', description: 'Premium surfaces with unique textures.' },
    { image: CollectionFive, name: 'Collection Five', description: 'Designed to elevate your spaces.' },
    { image: CollectionSix, name: 'Collection Six', description: 'Find the perfect style for your home.' },
];

const applicationData = [
    { image: ApplicationOne, name: 'Living Room', description: 'Explore tiles for beautiful living spaces.' },
    { image: ApplicationTwo, name: 'Bedroom', description: 'Create a comfortable and elegant bedroom.' },
    { image: ApplicationThree, name: 'Bathroom', description: 'Discover stylish bathroom surfaces.' },
    { image: ApplicationFour, name: 'Kitchen', description: 'Upgrade your kitchen with premium tiles.' },
    { image: ApplicationFive, name: 'Outdoor', description: 'Durable surfaces for outdoor spaces.' },
    { image: ApplicationSix, name: 'Commercial', description: 'Explore tiles for commercial projects.' },
];

const HeaderSlider = ({ activeMenu, onClose, headerRef }) => {
    const sliderRef = useRef(null);

  useEffect(() => {
    const handleOutsideClick = (event) => {
        if (
            headerRef.current &&
            !headerRef.current.contains(event.target)
        ) {
            onClose();
        }
    };

    const handleScroll = () => {
        onClose();
    };

    document.addEventListener('mousedown', handleOutsideClick);
    window.addEventListener('scroll', handleScroll);

    return () => {
        document.removeEventListener('mousedown', handleOutsideClick);
        window.removeEventListener('scroll', handleScroll);
    };
}, [onClose, headerRef]);


    const isCollection = activeMenu === 'Collections';

    const title = isCollection ? 'Collections' : 'Applications';
    const description = isCollection
        ? 'Timeless designs. Superior quality. Endless possibilities.'
        : 'Perfect for every space. Designed for modern living.';

    const items = isCollection ? collectionData : applicationData;


    return (
        <AnimatePresence>
            {activeMenu && (
                <motion.div
                    ref={sliderRef}
                    key={activeMenu}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{
                        height: { duration: 0.5, ease: 'easeInOut' },
                        opacity: { duration: 0.3 },
                    }}
                    className="overflow-hidden bg-white text-black"
                >
                    <div className="px-8 py-10">

                        <div className="grid grid-cols-1 lg:grid-cols-[280px_1px_1fr] gap-8 lg:gap-10">

                            <div className="flex flex-col items-start h-full">
                                <span className="text-[14px] font-medium text-[#000000B2]">
                                    EXPLORE OUR
                                </span>

                                <h2 className="text-[30px] font-semibold mt-3 tracking-tight">
                                    {title}
                                </h2>

                                <p className="text-[18px] text-[#000000B2]">
                                    {description}
                                </p>

                                <div className="mt-auto pt-6">
                                    <CustomButton
                                        text={`View All ${title}`}
                                        variant="buttonThree"
                                    />
                                </div>
                            </div>

                            <div className="hidden lg:block w-px bg-[#DDDDDD]" />

                            <div>
                                <div className="grid grid-cols-2 mt-4 sm:grid-cols-3 xl:grid-cols-6 gap-x-5 gap-y-8">
                                    {items.map((item, index) => (
                                        <motion.div
                                            key={`${activeMenu}-${index}`}
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{
                                                duration: 0.4,
                                                delay: index * 0.06,
                                            }}
                                            className="group cursor-pointer min-w-0"
                                        >
                                            <div className="relative h-[100px] w-[100px] overflow-hidden bg-[#F2F2F2]">
                                                <img
                                                    src={item.image}
                                                    alt={item.name}
                                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                                />
                                            </div>

                                            <h3 className="mt-3 text-[15px] font-medium">
                                                {item.name}
                                            </h3>

                                            <p className="mt-1 text-[13px] leading-5 text-[#000000B2]">
                                                {item.description}
                                            </p>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>

                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default HeaderSlider;
