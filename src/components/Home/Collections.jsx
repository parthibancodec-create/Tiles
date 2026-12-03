
import React from 'react';
import { motion } from 'framer-motion';
import CustomButton from '../Custom/CustomButton';

import ImageOne from '../../assets/HomePageFive/ImageOne.png';
import ImageTwo from '../../assets/HomePageFive/ImageTwo.png';
import ImageThree from '../../assets/HomePageFive/ImageThree.png';
import ImageFour from '../../assets/HomePageFive/ImageFour.png';
import ImageFive from '../../assets/HomePageFive/ImageFive.png';
import { Icon } from '@iconify/react';

const products = [
    {
        image: ImageOne,
        name: 'Modern Marble',
        description: 'Elegant designs for sophisticated spaces.',
    },
    {
        image: ImageTwo,
        name: 'Classic Collection',
        description: 'Timeless patterns with a modern touch.',
    },
    {
        image: ImageThree,
        name: 'Premium Tiles',
        description: 'Beautiful finishes for everyday living.',
    },
    {
        image: ImageFour,
        name: 'Luxury Collection',
        description: 'Create stunning and stylish interiors.',
    },
    {
        image: ImageFive,
        name: 'Designer Collection',
        description: 'Unique designs to transform your space.',
    },
];

const Collections = () => {
    const text = ['New Arrivals', 'Trending Collection'];

    return (
        <section className="w-full overflow-hidden py-6 sm:py-8 lg:py-10">

            {/* Infinite Moving Text */}
            <motion.div
                className="flex w-max"
                animate={{ x: '-25%' }}
                transition={{
                    duration: 12,
                    ease: 'linear',
                    repeat: Infinity,
                }}
            >
                {[...Array(8)].map((_, index) => (
                    <div
                        key={index}
                        className="flex shrink-0 items-center"
                    >
                        {text.map((item) => (
                            <h2
                                key={`${index}-${item}`}
                           className="bg-gradient-to-r from-[#D90050] via-[#B000A8] to-[#0757C7] bg-clip-text text-transparent text-[20px] sm:text-[24px] md:text-[28px] lg:text-[32px] font-bold whitespace-nowrap pr-10 sm:pr-14 md:pr-20"  >
                                {item}
                            </h2>
                        ))}
                    </div>
                ))}
            </motion.div>

            {/* Description and See All */}
            <div className="px-4 sm:px-6 md:px-8 lg:px-12 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 sm:gap-5 mt-5 sm:mt-6 mb-7 sm:mb-8 lg:mb-10">

                <p className="text-[#5F5F5F] text-[14px] sm:text-[16px] md:text-[18px] font-normal">
                    Discover trending tile designs that redefine modern spaces.
                </p>

                <CustomButton
                    text="See All"
                    variant="buttonFour"
                />
            </div>

            {/* Product Images */}
            <div className="px-4 sm:px-6 md:px-8 lg:px-12 grid grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 sm:gap-5 lg:gap-6">

                {products.map((product, index) => (
                    <div key={index} className="min-w-0">

                        <motion.div
                            className="relative h-[280px] sm:h-[300px] md:h-[320px] lg:h-[340px] xl:h-[320px] bg-white overflow-hidden group"
                            initial="initial"
                            whileHover="hover"
                            variants={{
                                initial: { scale: 1 },
                                hover: { scale: 0.95 },
                            }}
                            transition={{ duration: 0.4, ease: 'easeInOut' }}
                        >
                            {/* Image */}
                            <motion.div
                                className="absolute top-0 left-0 w-full overflow-hidden z-10"
                                variants={{
                                    initial: { height: '100%' },
                                    hover: { height: '20%' },
                                }}
                                transition={{
                                    duration: 0.7,
                                    ease: 'easeInOut',
                                }}
                            >
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-full h-[280px] sm:h-[300px] md:h-[320px] lg:h-[340px] xl:h-[320px] object-cover"
                                />
                            </motion.div>

                            {/* Product Name and Description */}
                            <div className="absolute inset-0 flex flex-col justify-start items-start text-start px-3 sm:px-4 pt-20 sm:pt-24">
                                <h3 className="text-[#000000] text-[16px] sm:text-[17px] md:text-[18px] font-semibold">
                                    {product.name}
                                </h3>

                                <p className="text-[#858585] text-[12px] sm:text-[13px] md:text-[14px] mt-1 leading-relaxed">
                                    {product.description}
                                </p>
                            </div>

                            {/* Enquiry Button */}
                            <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-2 z-20 px-2">
                                <CustomButton
                                    text="Enquiry Now"
                                    variant="buttonFour"
                                />

                                <div className="cursor-pointer h-[42px] w-[42px] sm:h-[48px] sm:w-[48px] md:h-[55px] md:w-[55px] shrink-0 bg-white flex items-center justify-center transition-all duration-500 group-hover:bg-black">
                                    <Icon
                                        icon="mdi:arrow-right"
                                        className="text-black text-xl sm:text-2xl transition-all duration-500 group-hover:text-white -rotate-45 group-hover:rotate-0"
                                    />
                                </div>
                            </div>
                        </motion.div>

                    </div>
                ))}
            </div>

        </section>
    );
};

export default Collections;
