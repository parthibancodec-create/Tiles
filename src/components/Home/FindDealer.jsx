
import React, { useEffect, useRef, useState } from 'react';
import HomePageBgTwo from '../../assets/FindDealer.webp';
import CustomButton from '../Custom/CustomButton';

const FindDealer = () => {
    const sectionRef = useRef(null);
    const [revealProgress, setRevealProgress] = useState(0.2);


    useEffect(() => {
        const handleScroll = () => {
            if (!sectionRef.current) return;

            const rect = sectionRef.current.getBoundingClientRect();
            const scrolledDistance = window.innerHeight * 0.7 - rect.top;

            const progress = 0.2 + Math.min(
                0.8,
                Math.max(0, scrolledDistance / 500) * 0.8
            );

            setRevealProgress(progress);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        window.addEventListener('resize', handleScroll);

        handleScroll();

        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('resize', handleScroll);
        };
    }, []);


    return (
        <section
            ref={sectionRef}
            className="relative flex min-h-[450px] w-full items-center justify-center overflow-hidden bg-white px-5 py-20"
        >
            <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{
                    backgroundImage: `url(${HomePageBgTwo})`,
                    clipPath: `circle(${revealProgress * 150}% at 50% 100%)`,
                }}
            />

            <div
                className="absolute inset-0 bg-black/60"
                style={{
                    clipPath: `circle(${revealProgress * 150}% at 50% 100%)`,
                }}
            />

            <div className="relative z-10 mx-auto max-w-[900px] text-center">
                <h2
                    className={`text-[26px] font-semibold leading-tight sm:text-[30px] md:text-[34px] transition-all duration-500 ${revealProgress > 0.2
                            ? ' text-white'
                            : 'text-black'
                        }`}
                >
                    Your Dream Tiles Are Closer Than You Think
                </h2>

                <p
                    className={`mx-auto mt-2 text-[14px] sm:text-[16px] md:text-[18px] leading-7 transition-all duration-500 ${revealProgress > 0.2
                            ? ' text-white'
                            : 'text-black'
                        }`}
                >
                    Connect with an authorized KAG Tiles dealer near you and
                    explore our collections in person
                </p>

                <div className="mt-8">
                    <CustomButton
                        text="Find a Dealer"
                        variant="buttonTwo"
                    />
                </div>
            </div>
        </section>
    );
};

export default FindDealer;
