
import React, { useRef, useState } from 'react';
import { Icon } from '@iconify/react';
import TestimonialBg from '../../assets/TestimonialBg.webp';
import ImageOne from '../../assets/Applications/ImageOne.webp';
import ImageTwo from '../../assets/Applications/ImageTwo.webp';
import ImageThree from '../../assets/Applications/ImageThree.webp';
import ImageFour from '../../assets/Applications/ImageFour.webp';

const testimonials = [
    {
        id: 1,
        text: 'The quality and finish exceeded our expectations. Our space looks absolutely beautiful now.',
        name: 'Arun Kumar',
        country: 'India',
        rating: 5.0,
        images: [ImageOne],
        userImage: 'https://i.pravatar.cc/100?img=12',
    },
    {
        id: 2,
        text: 'Amazing designs and excellent service. The team helped us create our dream home.',
        name: 'Priya Sharma',
        country: 'India',
        rating: 4.6,
        images: [ImageTwo, ImageThree],
        userImage: 'https://i.pravatar.cc/100?img=44',
    },
    {
        id: 3,
        text: 'From choosing the right design to the final result, everything was perfect.',
        name: 'Rahul Menon',
        country: 'India',
        rating: 4.4,
        images: [ImageThree, ImageFour, ImageOne],
        userImage: 'https://i.pravatar.cc/100?img=11',
    },
    {
        id: 4,
        text: 'I recently replaced my ground floor with Asian’s large-format glazed vitrified tiles, and the transformation is incredible. The seamless finish makes the space feel larger, and even with kids and pets, maintenance is effortless.',
        name: 'Sneha Patel',
        country: 'India',
        rating: 4.7,
        images: [ImageFour],
        userImage: 'https://i.pravatar.cc/100?img=49',
    },
    {
        id: 5,
        text: 'A wonderful experience from start to finish. The designs transformed our home.',
        name: 'Vikram Raj',
        country: 'India',
        rating: 5.0,
        images: [ImageOne, ImageTwo],
        userImage: 'https://i.pravatar.cc/100?img=53',
    },
    {
        id: 6,
        text: 'Beautiful collection, great finish, and a very professional team.',
        name: 'Divya Kumar',
        country: 'India',
        rating: 5.0,
        images: [ImageTwo, ImageThree, ImageFour],
        userImage: 'https://i.pravatar.cc/100?img=25',
    },
    {
        id: 7,
        text: 'The final outcome was even better than we imagined. Great experience.',
        name: 'Karthik S',
        country: 'India',
        rating: 5.0,
        images: [ImageThree],
        userImage: 'https://i.pravatar.cc/100?img=68',
    },
    {
        id: 8,
        text: 'Fantastic designs and quality. We are extremely happy with the result.',
        name: 'Meera Nair',
        country: 'India',
        rating: 5.0,
        images: [ImageFour, ImageOne],
        userImage: 'https://i.pravatar.cc/100?img=32',
    },
];

const Testimonial = () => {
    const [activeIndex, setActiveIndex] = useState(0);
    const sliderRef = useRef(null);

    const getItemsPerPage = () => {
        if (window.innerWidth >= 1024) return 4;
        if (window.innerWidth >= 640) return 2;
        return 1;
    };

    const [itemsPerPage, setItemsPerPage] = useState(getItemsPerPage);

    React.useEffect(() => {
        const handleResize = () => setItemsPerPage(getItemsPerPage());

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const totalPages = Math.ceil(testimonials.length / itemsPerPage);

    const scrollToCard = (index) => {
        const slider = sliderRef.current;
        if (!slider) return;

        const card = slider.children[index];
        if (!card) return;

        slider.scrollTo({
            left: card.offsetLeft - slider.offsetLeft,
            behavior: 'smooth',
        });
    };

const handlePrevious = () => {
    const nextIndex = Math.max(activeIndex - itemsPerPage, 0);
    scrollToCard(nextIndex);
};

const handleNext = () => {
    const nextIndex = Math.min(
        activeIndex + itemsPerPage,
        testimonials.length - itemsPerPage
    );
    scrollToCard(nextIndex);
};

 const handleScroll = () => {
    const slider = sliderRef.current;
    if (!slider) return;

    const cards = Array.from(slider.children);
    if (!cards.length) return;

    const sliderLeft = slider.getBoundingClientRect().left;
    let closestIndex = 0;
    let closestDistance = Infinity;

    cards.forEach((card, index) => {
        const distance = Math.abs(
            card.getBoundingClientRect().left - sliderLeft
        );

        if (distance < closestDistance) {
            closestDistance = distance;
            closestIndex = index;
        }
    });

    setActiveIndex(closestIndex);
};

    return (
        <section
            className="relative w-full overflow-hidden bg-cover bg-center bg-no-repeat px-4 py-12 sm:px-6 sm:py-16 md:px-10 md:py-20 lg:px-20"
            style={{ backgroundImage: `url(${TestimonialBg})` }}
        >
            <div className="mx-auto max-w-[1400px]">
                <div className="mb-9 text-center sm:mb-12 md:mb-14">
                    <h2 className="text-[26px] font-semibold leading-tight text-[#202020] sm:text-[30px] md:text-[34px]">
                        What Our Customers Say
                    </h2>
                    <p className="mt-2 text-[14px] text-[#000000B2] sm:text-[16px] md:text-[18px]">
                        Real Stories. Real Spaces. Real Satisfaction
                    </p>
                </div>

                <div className="relative">
                    {activeIndex > 0 && (
                        <button
                            type="button"
                            onClick={handlePrevious}
                            aria-label="Previous testimonials"
                            className="absolute cursor-pointer left-0 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center bg-black text-white transition hover:bg-gray-800 sm:h-10 sm:w-10 md:-left-12"
                        >
                            <Icon
                                icon="basil:arrow-left-solid"
                                className="text-[27px] sm:text-[32px]"
                            />
                        </button>
                    )}

                    <div
                        ref={sliderRef}
                        onScroll={handleScroll}
                        className="flex snap-x mx-4 snap-mandatory gap-5 overflow-x-auto px-0 pb-2 scrollbar-hide sm:gap-6 md:gap-6 lg:gap-8"
                    >
                        {testimonials.map((testimonial) => (
                            <div
                                key={testimonial.id}
                                className="flex min-w-0 rounded-[10px] flex-shrink-0 snap-start flex-col bg-white p-4 w-full sm:w-[calc((100%-24px)/2)] lg:w-[calc((100%-96px)/4)] sm:p-5"                            >
                              <div className="flex items-start justify-end gap-2">
    <div className="flex shrink-0 items-center gap-1 bg-[#D9D9D929] px-2 py-[2px]">
        <Icon
            icon="flat-color-icons:google"
            className="text-[14px]"
        />
        <span className="pl-1 text-[12px] font-medium text-[#272727] sm:text-[13px]">
            {Number(testimonial.rating).toFixed(1)}
        </span>
        <Icon
            icon="bitcoin-icons:star-filled"
            className="text-[13px] text-[#FFBD67]"
        />
    </div>
</div>

                                <div className="my-4 flex-1 sm:my-5">
                                    <p className="text-[13px] font-normal italic leading-6 text-[#444444] sm:leading-7">
                                        "{testimonial.text}"
                                    </p>
                                </div>

                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <div className="flex min-w-0 items-center gap-2">
                                        <img
                                            src={testimonial.userImage}
                                            alt={testimonial.name}
                                            className="h-7 w-7 shrink-0 rounded-full object-cover"
                                        />
                                        <h3 className="text-[13px] font-normal text-[#000000B2]">
                                            {testimonial.name}
                                        </h3>
                                    </div>

                                    <span className="text-[13px] font-normal text-[#000000B2]">
                                        {testimonial.country}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>

                    {activeIndex < totalPages - 1 && (
                        <button
                            type="button"
                            onClick={handleNext}
                            aria-label="Next testimonials"
                            className="absolute cursor-pointer right-0 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center bg-black text-white transition hover:bg-gray-800 sm:h-10 sm:w-10 md:-right-12"
                        >
                            <Icon
                                icon="solar:arrow-right-linear"
                                className="text-2xl"
                            />
                        </button>
                    )}
                </div>

                <div className="mt-7 flex items-center justify-center gap-2 sm:mt-8">
                    {Array.from({ length: totalPages }).map((_, index) => (
                        <button
                            key={index}
                            type="button"
                            onClick={() => scrollToCard(index * itemsPerPage)}
                            aria-label={`Go to page ${index + 1}`}
                            className={`h-2 rounded-full cursor-pointer transition-all duration-300 ${Math.floor(activeIndex / itemsPerPage) === index
                                ? 'w-7 bg-black'
                                : 'w-2 bg-[#D5D5D5] hover:bg-[#999999]'
                                }`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonial;
