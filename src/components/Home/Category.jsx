
import React, { useRef, useState } from 'react';
import { Icon } from '@iconify/react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';

import TileOne from '../../assets/TileOne.webp';
import TileTwo from '../../assets/TileTwo.webp';
import TileThree from '../../assets/TileThree.webp';
import TileFour from '../../assets/TileFour.webp';
import TileFive from '../../assets/TileFive.webp';

const Category = () => {
    const [activeIndex, setActiveIndex] = useState(0);
    const sliderRef = useRef(null);
    const navigate = useNavigate();

    const [isScrolling, setIsScrolling] = useState(false);
    const scrollTimeout = useRef(null);
    const [rotationDirection, setRotationDirection] = useState(15);

    const tiles = [
        {
            image: TileOne,
            name: 'Living Room Tiles',
            description: 'Elegant designs for beautiful living spaces.',
        },
        {
            image: TileTwo,
            name: 'Bathroom Tiles',
            description: 'Stylish tiles for a refreshing bathroom.',
        },
        {
            image: TileThree,
            name: 'Kitchen Tiles',
            description: 'Modern finishes for your kitchen.',
        },
        {
            image: TileFour,
            name: 'Bedroom Tiles',
            description: 'Create a comfortable and peaceful space.',
        },
        {
            image: TileFive,
            name: 'Outdoor Tiles',
            description: 'Durable designs for outdoor spaces.',
        },
        {
            image: TileOne,
            name: 'Wall Tiles',
            description: 'Give your walls a stunning appearance.',
        },
        {
            image: TileTwo,
            name: 'Floor Tiles',
            description: 'Beautiful flooring for every space.',
        },
        {
            image: TileThree,
            name: 'Marble Tiles',
            description: 'Luxury-inspired marble finishes.',
        },
        {
            image: TileFour,
            name: 'Wooden Tiles',
            description: 'Natural wooden textures and finishes.',
        },
        {
            image: TileFive,
            name: 'Porcelain Tiles',
            description: 'Premium tiles with timeless appeal.',
        },
        {
            image: TileOne,
            name: 'Mosaic Tiles',
            description: 'Creative patterns for unique interiors.',
        },
        {
            image: TileTwo,
            name: 'Decorative Tiles',
            description: 'Add character to your interiors.',
        },
    ];

    const cardsPerPage = 4.5;
    const totalPages = Math.ceil(tiles.length / cardsPerPage);

    const scrollToPage = (pageIndex, direction = 1) => {
        const slider = sliderRef.current;
        if (!slider) return;

        const card = slider.children[Math.floor(pageIndex * cardsPerPage)];
        if (!card) return;

        setRotationDirection(direction === -1 ? -15 : 15);
        setIsScrolling(true);

        clearTimeout(scrollTimeout.current);

        slider.scrollTo({
            left: card.offsetLeft - slider.offsetLeft,
            behavior: 'smooth',
        });

        setTimeout(() => {
            setIsScrolling(false);
        }, 350);

        scrollTimeout.current = setTimeout(() => {
            setIsScrolling(false);
        }, 700);
    };

    const handlePrev = () => {
        const nextPage = Math.max(activeIndex - 1, 0);
        scrollToPage(nextPage, -1);
    };

    const handleNext = () => {
        const nextPage = Math.min(activeIndex + 1, totalPages - 1);
        scrollToPage(nextPage, 1);
    };

    const handleScroll = () => {
        const slider = sliderRef.current;
        if (!slider) return;

        const maxScroll = slider.scrollWidth - slider.clientWidth;

        if (maxScroll <= 0) {
            setActiveIndex(0);
            return;
        }

        const scrollPercentage = slider.scrollLeft / maxScroll;

        const currentPage = Math.round(
            scrollPercentage * (totalPages - 1)
        );

        setActiveIndex(currentPage);
    };

    return (
        <section className="w-full bg-[#F8F8F8] py-14 sm:py-16 md:py-16 overflow-hidden">

            <div className="max-w-[1440px] mx-auto px-5 sm:px-8 md:px-10 lg:px-20">

                {/* Heading */}
                <h2 className="text-center text-[24px] sm:text-[28px] md:text-[30px] font-semibold leading-tight text-[#272727]">
                    Browse By Category
                </h2>

                {/* Carousel Wrapper */}
                <div className="relative mt-8">

                    {/* Left Arrow */}
                    {activeIndex > 0 && (
                        <button
                            onClick={handlePrev}
                            className="cursor-pointer absolute -left-5 sm:-left-7 lg:-left-12 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black shadow-md border border-[#00000015] flex items-center justify-center text-white hover:bg-gray-600 transition-all duration-300"
                            aria-label="Previous page"
                        >
                            <Icon icon="solar:alt-arrow-left-linear" className="text-xl" />
                        </button>
                    )}
                    {/* Category Cards */}
                    <div
                        ref={sliderRef}
                        onScroll={handleScroll}
                        className="flex gap-10 px-12 overflow-x-auto  scrollbar-hide snap-x snap-mandatory pb-2"
                    >
                        {tiles.map((tile, index) => (
                            <div
                                key={index}
                                className="group relative flex flex-col flex-shrink-0 snap-start rounded-t-[14px] w-[85%] sm:w-[45%] lg:w-[calc((100%-80px)/4.5)] bg-gradient-to-b from-[#FFFFFF] via-[#FFFFFF] to-[#F6F6F6]"
                            >

                                {/* Image Box */}
                                <div className="relative border border-[#00000026] h-[280px] rounded-t-[14px] overflow-hidden">

                                    <motion.div
                                        className="absolute -bottom-8 -left-10 w-[235px] h-[250px] rounded-[10px]"
                                        animate={{
                                            rotate: isScrolling ? rotationDirection : 0,
                                        }}
                                        transition={{
                                            duration: 0.8,
                                            ease: [0.22, 1, 0.36, 1],
                                        }}
                                    >
                                        <img
                                            src={tile.image}
                                            alt={tile.name}
                                            className="w-full h-full object-cover object-center rounded-[10px]"
                                        />
                                    </motion.div>

                                    {/* Arrow Button */}
                                    <button
                                        onClick={() => navigate('/category')}
                                        className="absolute right-2 top-2 w-8 h-8 bg-[#222222] rounded-[6px] flex items-center justify-center transition-all duration-300 shadow-sm z-10"
                                        aria-label={`View ${tile.name}`}
                                    >
                                        <Icon
                                            icon="akar-icons:arrow-up-right"
                                            className="text-xl text-white"
                                        />
                                    </button>

                                </div>

                                {/* Tile Details */}
                                <div className="mt-2 flex flex-1 flex-col bg-[#00000008] rounded-b-[12px] px-3 py-2.5">
                                    <h3 className="text-[16px] font-semibold text-[#202020]">
                                        {tile.name}
                                    </h3>

                                    <p className="mt-1 text-[14px] leading-relaxed text-[#202020B2]">
                                        {tile.description}
                                    </p>
                                </div>

                            </div>
                        ))}
                    </div>

                    {activeIndex < totalPages - 1 && (
                        <button
                            onClick={handleNext}
                            className="absolute -right-5 sm:-right-7 lg:-right-12 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black shadow-md border border-[#00000015] flex items-center justify-center text-white hover:bg-gray-600 transition-all duration-300"
                            aria-label="Next page"
                        >
                            <Icon icon="solar:alt-arrow-right-linear" className="text-xl" />
                        </button>
                    )}

                </div>

                {/* Pagination Dots */}
                <div className="flex items-center justify-center gap-2 mt-7">
                    {Array.from({ length: totalPages }).map((_, index) => (
                        <button
                            key={index}
                            onClick={() => {
                                const direction = index < activeIndex ? -1 : 1;
                                scrollToPage(index, direction);
                            }}
                            aria-label={`Go to page ${index + 1}`}
                            className={`rounded-full transition-all duration-300 ${activeIndex === index
                                ? 'w-7 h-2 bg-black'
                                : 'w-2 h-2 bg-[#D5D5D5] hover:bg-[#999999]'
                                }`}
                        />
                    ))}
                </div>

            </div>

        </section>
    );
};

export default Category;
