
import React, { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

import ImageOne from '../../assets/HomePageFour/ImageOne.png';
import ImageTwo from '../../assets/HomePageFour/ImageTwo.png';
import ImageThree from '../../assets/HomePageFour/ImageThree.png';
import ImageFour from '../../assets/HomePageFour/ImageFour.png';
import ImageFive from '../../assets/HomePageFour/ImageFive.png';
import ImageSix from '../../assets/HomePageFour/ImageSix.png';
import ImageSeven from '../../assets/HomePageFour/ImageSeven.png';

const categories = [
    { title: 'Bathroom', image: ImageOne },
    { title: 'Living Room', image: ImageTwo },
    { title: 'Hall', image: ImageThree },
    { title: 'Kitchen', image: ImageFour },
    { title: 'Terrace', image: ImageFive },
    { title: 'Balcony', image: ImageSix },
    { title: 'Car Parking', image: ImageSeven },
];

const CategoryRow = ({ items }) => {
    const [activeIndex, setActiveIndex] = useState(null);

    return (
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:flex md:gap-6 md:h-[280px] lg:h-[380px]">
            {items.map((item, index) => (
                <motion.div
                    key={item.title}
                    onMouseEnter={() => setActiveIndex(index)}
                    onMouseLeave={() => setActiveIndex(null)}
                    animate={{
                        flexGrow: activeIndex === null ? 1 : activeIndex === index ? 1.5 : 1,
                        flexShrink: 1,
                        flexBasis: 0,
                    }}
                    transition={{
                        duration: 0.65,
                        ease: [0.22, 1, 0.36, 1],
                    }}
                    className="relative min-w-0 h-[170px] sm:h-[220px] md:h-full overflow-hidden cursor-pointer md:flex-1"
                >
                    <img
                        src={item.image}
                        alt={item.title}
                        className="absolute inset-0 w-full h-full object-cover"
                    />

                    <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.9)_0%,rgba(0,0,0,0.25)_30%,transparent_40%)]" />

                    <div className="absolute bottom-3 left-3 right-2 md:bottom-6 md:left-6 md:right-3">
                        <h3 className="text-white text-[13px] sm:text-[15px] md:text-[18px] font-medium tracking-wide">
                            {item.title}
                        </h3>
                    </div>
                </motion.div>
            ))}
        </div>
    );
};

const Applications = () => {
    const sectionRef = useRef(null);

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ['start end', 'start start'],
    });

    const rotate = useTransform(scrollYProgress, [0, 0.7], [-25, 0]);

    return (
        <div ref={sectionRef} className="w-full">
            <motion.section
                style={{
                    rotate: typeof window !== 'undefined' && window.innerWidth >= 768 ? rotate : 0,
                    transformOrigin: 'right center',
                }}
                className="w-full bg-[#202020] px-3 py-8 sm:px-6 sm:py-10 md:px-20 md:py-12"
            >
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-3 sm:gap-5 mb-6 md:mb-8 px-2">
                    <h2 className="text-white text-[23px] sm:text-[26px] md:text-[28px] font-semibold">
                        Designed for Every Room
                    </h2>

                    <p className="text-[14px] sm:text-[15px] md:text-[17px] text-white font-normal leading-relaxed md:ml-auto text-left md:text-right">
                        Discover tiles that perfectly match the purpose and personality of every space
                    </p>
                </div>

                <div className="mb-4 sm:mb-5 md:mb-6">
                    <CategoryRow items={categories.slice(0, 4)} />
                </div>

                <CategoryRow items={categories.slice(4, 7)} />
            </motion.section>
        </div>
    );
};

export default Applications;
