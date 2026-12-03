
import React from 'react';
import { Icon } from '@iconify/react';
import CustomButton from './Custom/CustomButton';

const Footer = () => {
    const quickLinks = [
        'Discover',
        'Collections',
        'Applications',
        'Projects',
        'Smart Calculator',
        'Our Story',
    ];

    const categories = [
        'Living Room Tiles',
        'Bedroom Tiles',
        'Bathroom Tiles',
        'Kitchen Tiles',
        'Outdoor Tiles',
        'Commercial Tiles',
    ];

    const subCategories = [
        'Floor Tiles',
        'Wall Tiles',
        'Wooden Tiles',
        'Marble Tiles',
    ];

    return (
        <footer className="w-full overflow-hidden text-white">
            <div className="bg-[#202020] px-16 py-12">
                <div className="mx-auto flex flex-col gap-8 md:flex-row md:items-center md:justify-between md:gap-12">
                    <div>
                        <h2 className="text-[22px] font-semibold leading-tight">
                            Stay Inspired with Royal Asian Tiles
                        </h2>
                        <p className="mt-2 text-[14px] leading-7 text-white sm:text-[14px]">
                            Subscribe to receive the latest tile collections,
                            design inspirations and exclusive updates.
                        </p>
                    </div>

                    <form
                        onSubmit={(e) => e.preventDefault()}
                        className="flex border border-white w-full max-w-[400px] flex-row"
                    >
                        <input
                            type="email"
                            placeholder="Enter your email address"
                            required
                            className="h-[54px] min-w-0 flex-1  px-5 text-[16px] text-white outline-none placeholder:text-[#FFFFFFB2] focus:border-white/60"
                        />

                        <div>
                            <CustomButton
                                text="Subscribe"
                                variant="buttonOne"
                            />
                        </div>


                    </form>
                </div>
            </div>

            <div
                className="relative bg-[#272727] px-16 py-12"
                style={{
                    backgroundImage:
                        'radial-gradient(#72727240 0.5px, transparent 0.5px)',
                    backgroundSize: '5px 5px',
                }}
            >
                <div className="mx-auto grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-[2.0fr_0.8fr_0.9fr_0.8fr_1.3fr] lg:gap-10">
                    <div className="max-w-[340px]">
                        <h3 className="text-[24px] font-bold tracking-wide">
                            Codec Tile
                        </h3>

                        <p className="mt-2 text-[14px] leading-7 text-white">
                            Transform your spaces with timeless elegance.
                            Explore our premium collection of floor and wall
                            tiles.
                        </p>

                        <div className="mt-5 flex items-center gap-5">
                            <a href="#" aria-label="WhatsApp" className="text-white transition-colors hover:text-[#25D366]">
                                <Icon icon="ri:whatsapp-fill" width="25" />
                            </a>
                            <a href="#" aria-label="Facebook" className="text-white transition-colors hover:text-[#1877F2]">
                                <Icon icon="ri:facebook-fill" width="25" />
                            </a>
                            <a href="#" aria-label="Instagram" className="text-white transition-colors hover:text-[#E4405F]">
                                <Icon icon="ri:instagram-fill" width="25" />
                            </a>
                            <a href="#" aria-label="X" className="text-white transition-colors hover:text-white/60">
                                <Icon icon="ri:twitter-x-fill" width="25" />
                            </a>
                        </div>
                    </div>

                    <div>
                        <h4 className="text-[15px] font-semibold">Quick Links</h4>
                        <ul className="mt-6 space-y-4">
                            {quickLinks.map((link) => (
                                <li key={link}>
                                    <a
                                        href="#"
                                        className="text-[14px] text-white transition-colors hover:text-white"
                                    >
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-[15px] font-semibold">Categories</h4>
                        <ul className="mt-6 space-y-4">
                            {categories.map((category) => (
                                <li key={category}>
                                    <a
                                        href="#"
                                        className="text-[14px] text-white transition-colors hover:text-white"
                                    >
                                        {category}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-[15px] font-semibold">Sub-Categories</h4>
                        <ul className="mt-6 space-y-4">
                            {subCategories.map((category) => (
                                <li key={category}>
                                    <a
                                        href="#"
                                        className="text-[14px] text-white transition-colors hover:text-white"
                                    >
                                        {category}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="max-w-[340px]">
                        <h4 className="text-[15px] font-semibold">Contact Us</h4>

                        <h5 className="mt-6 text-[14px] font-normal leading-6">
                            Royale Asian Tiles Private Limited
                        </h5>

                        <p className="mt-3 text-[14px] leading-6 text-white">
                            1234/3 D Block, Asian Garden,
                            <br />
                            Nehru Salai, Gandhipuram,
                            <br />
                            Coimbatore 641001, Tamil Nadu, India.
                        </p>

                        <div className="mt-4 space-y-4">
                            <a
                                href="tel:+91XXXXXXXXXX"
                                className="flex items-center gap-3 text-[14px] text-white"
                            >
                                <Icon icon="ri:phone-fill" width="18" />
                                +91 XXXXX XXXXX
                            </a>

                            <a
                                href="#"
                                className="flex items-center gap-3 text-[14px] text-white"
                            >
                                <Icon icon="ri:whatsapp-fill" width="18" />
                                WhatsApp
                            </a>

                            <a
                                href="mailto:info@example.com"
                                className="flex items-center gap-3 text-[14px] text-white"
                            >
                                <Icon icon="ri:mail-fill" width="18" />
                                info@example.com
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-[#272727] px-5 pb-4 sm:px-8 lg:px-16">
                <div className="mx-auto max-w-[1500px] border-t border-white/[0.14] py-6">
                    <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
                       <p className="flex items-center gap-2 text-[12px] text-white sm:text-[14px]">
    <Icon icon="mdi:copyright" className="text-[18px]" />
    2026 Asian Tiles. All rights reserved.
</p>

                        <p className="text-[12px] text-[#FFFFFFB2] sm:text-[14px]">
                            Website by <span className="font-semibold text-white">Codec ECOM</span>
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
