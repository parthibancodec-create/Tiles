
import React from 'react';
import { Icon } from '@iconify/react';

const MobileHeaderDrawer = ({
    mobileDrawer,
    setMobileDrawer,
    navItems,
    activeMenu,
    handleMenuClick,
}) => {
    const hasDropdown = (item) =>
        item === 'Collections' || item === 'Applications';

    return (
        <>
            <div
                onClick={() => setMobileDrawer(false)}
                className={`fixed inset-0 top-[68px] z-[100] bg-black/60 transition-opacity duration-300 md:hidden ${
                    mobileDrawer
                        ? 'visible opacity-100'
                        : 'invisible opacity-0 pointer-events-none'
                }`}
            />

            <div
                className={`fixed top-[68px] left-0 z-[101] h-[calc(100dvh-68px)] w-[90%] max-w-[380px] overflow-hidden bg-[#242424] text-white shadow-2xl transition-transform duration-500 ease-in-out md:hidden ${
                    mobileDrawer ? 'translate-x-0' : '-translate-x-full'
                }`}
            >
                <div className="absolute inset-0 overflow-y-auto overscroll-contain touch-pan-y">
                    <div className="flex flex-wrap gap-4 px-4 py-3">
                        <button className="flex flex-1 items-center gap-2 bg-[#2F2F2F] px-3 py-2 text-left text-[14px] font-light text-white">
                            <Icon icon="solar:stars-bold" className="text-lg shrink-0" />
                            New Arrivals
                        </button>

                        <button className="flex flex-1 items-center gap-2 bg-[#2F2F2F] px-3 py-2 text-left text-[14px] font-light text-white">
                            <Icon icon="solar:fire-bold" className="text-lg shrink-0" />
                            Why Choose Us
                        </button>

                        <button className="flex items-center gap-2 bg-[#2F2F2F] px-3 py-2 text-left text-[14px] font-light text-white">
                            <Icon icon="solar:medal-star-bold" className="text-lg shrink-0" />
                            Trending Collection
                        </button>
                    </div>

                    <nav className="px-5 pb-6">
                        {navItems.map((item) => {
                            const dropdown = hasDropdown(item);
                            const isActive = activeMenu === item;

                            return (
                                <div key={item} className="border-b border-[#FFFFFF2B]">
                                    <button
                                        type="button"
                                        onClick={() => handleMenuClick(item)}
                                        className={`flex w-full items-center justify-between px-3 py-4 text-left text-[16px] transition-colors ${
                                            isActive ? 'text-white' : 'text-white/85'
                                        }`}
                                    >
                                        {item}

                                            <Icon
                                                icon="boxicons:caret-down"
                                                className={`text-lg transition-transform duration-300 ${
                                                    isActive ? 'rotate-180' : '-rotate-90'
                                                }`}
                                            />
                                       
                                    </button>
                                </div>
                            );
                        })}

                        <button className="mt-6 flex w-full items-center justify-center gap-2 rounded-md bg-white px-4 py-3 text-sm font-medium text-black">
                            <Icon icon="coolicons:file-download-fill" className="text-xl" />
                            Download Catalogue
                        </button>

                        <div className="mt-8 bg-[#1E1E1E] py-4">
                            <p className="mb-4 px-2 text-center text-[15px] font-medium text-white">
                                Follow Us
                            </p>

                            <div className="flex items-center justify-center gap-6 px-2">
                                <a href="#" aria-label="Instagram" className="text-2xl text-white hover:text-gray-400 transition">
                                    <Icon icon="ri:instagram-fill" />
                                </a>

                                <a href="#" aria-label="Facebook" className="text-2xl text-white hover:text-gray-400 transition">
                                    <Icon icon="ri:facebook-fill" />
                                </a>

                                <a href="#" aria-label="X" className="text-2xl text-white hover:text-gray-400 transition">
                                    <Icon icon="ri:twitter-x-fill" />
                                </a>

                                <a href="#" aria-label="WhatsApp" className="text-2xl text-white hover:text-gray-400 transition">
                                    <Icon icon="ri:whatsapp-fill" />
                                </a>
                            </div>
                        </div>
                    </nav>
                </div>
            </div>
        </>
    );
};

export default MobileHeaderDrawer;
