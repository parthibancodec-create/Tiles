
import React, { useState, useRef } from 'react';
import { Icon } from '@iconify/react';
import HeaderSlider from './HeaderSlider';
import MobileHeaderDrawer from './MobileHeaderDrawer';
import { useNavigate } from 'react-router-dom';

const Header = ({ mobileDrawer, setMobileDrawer }) => {
    const navItems = [
        'Discover',
        'Collections',
        'Applications',
        'Categories',
        'Smart Calculator',
        'Projects',
        'Our Story',
        "Let's Connect",
        "FAQ's",
    ];
const navigate = useNavigate();
    const [activeMenu, setActiveMenu] = useState(null);
    const headerRef = useRef(null);

    const hasDropdown = (item) =>
        item === 'Collections' || item === 'Applications';

    const handleMenuClick = (item) => {
        if (item === 'Discover') {
            setActiveMenu(null);
            setMobileDrawer(false);
            navigate('/');
            return;
        }

        if (hasDropdown(item)) {
            setActiveMenu(activeMenu === item ? null : item);
        } else {
            setActiveMenu(null);
            setMobileDrawer(false);
        }
    };

    return (
        <header ref={headerRef} className="w-full bg-white text-white">
            <div className="relative overflow-hidden bg-[#202020]">
                <div
                    className="pointer-events-none absolute inset-0 opacity-25"
                    style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`,
                    }}
                />

                <div className="relative z-10 flex items-center justify-between gap-2 px-5 py-4 md:px-8">
                    <div className="flex items-center gap-3 md:hidden">
                        <button
                            type="button"
                            onClick={() => setMobileDrawer(true)}
                            className={`shrink-0 text-black bg-white p-2 rounded-md text-2xl transition-all duration-500 ease-in-out ${mobileDrawer
                                ? '-translate-x-12 opacity-0 pointer-events-none'
                                : 'translate-x-0 opacity-100'
                                }`}
                            aria-label="Open menu"
                        >
                            <Icon icon="lucide:menu" />
                        </button>

                        <div
                            className={`flex items-center gap-2 shrink-0 transition-transform duration-500 ease-in-out ${mobileDrawer ? '-translate-x-[52px]' : 'translate-x-0'
                                }`}
                        >
                            <Icon icon="solar:layers-bold" className="text-white text-3xl" />
                            <span className="text-[20px] font-semibold tracking-tight">
                                codec Tiles
                            </span>
                        </div>
                    </div>

                    <div className="hidden md:flex items-center gap-2 shrink-0">
                        <Icon icon="solar:layers-bold" className="text-white text-3xl" />
                        <span className="text-[22px] font-semibold tracking-tight">
                            codec Tiles
                        </span>
                    </div>

                    <div className="hidden xl:flex items-center gap-7 text-[15px] text-white">
                        <a href="#" className="hover:text-gray-300 font-light transition">
                            New Arrivals
                        </a>
                        <span className="h-5 w-px bg-[#FFFFFF63]"></span>
                        <a href="#" className="hover:text-gray-300 font-light transition">
                            Trending Collection
                        </a>
                        <span className="h-5 w-px bg-[#FFFFFF63]"></span>
                        <a href="#" className="hover:text-gray-300 font-light transition">
                            Why Choose Us
                        </a>
                    </div>

                    <div className="hidden md:flex items-center gap-5 lg:gap-8">
                        <div className="flex items-center gap-3 bg-white rounded-[5px] px-4 py-2 max-w-[350px] min-w-[200px] lg:min-w-[300px]">
                            <Icon icon="lucide:search" className="text-black text-[20px]" />
                            <input
                                type="text"
                                placeholder="Search Tiles..."
                                className="w-full bg-transparent outline-none text-[14px] placeholder:text-[13px] text-black placeholder:text-[#000000A8]"
                            />
                        </div>

                        <button className="cursor-pointer flex shrink-0 items-center gap-1.5 text-[15px]">
                            <Icon icon="coolicons:file-download-fill" className="text-[20px]" />
                            <span className="font-extralight">
                                Download Catalogue
                            </span>
                        </button>
                    </div>

                    <button
                        type="button"
                        onClick={() => setMobileDrawer(!mobileDrawer)}
                        className={`md:hidden shrink-0 text-2xl transition-all duration-300 ${mobileDrawer
                            ? 'bg-white text-black p-1.5'
                            : 'pr-2 text-white'
                            }`}
                        aria-label={mobileDrawer ? "Close menu" : "Open menu"}
                    >
                        <Icon
                            icon={mobileDrawer ? "ci:close-md" : "lucide:search"}
                            className="transition-transform duration-300"
                        />
                    </button>
                </div>
            </div>

            <nav className="hidden md:block bg-[#242424]">
                <div className="flex items-center justify-between gap-6 px-8 overflow-x-auto whitespace-nowrap">
                    {navItems.map((item) => {
                        const dropdown = hasDropdown(item);
                        const isActive = activeMenu === item;

                        return (
                            <button
                                key={item}
                                type="button"
                                onClick={() => handleMenuClick(item)}
                                className={`cursor-pointer relative flex items-center gap-1 text-[15px] font-light px-3 py-2.5 overflow-hidden transition-colors duration-300 ${isActive ? 'text-black' : 'text-white'
                                    }`}
                            >
                                <span
                                    className={`absolute inset-x-0 bottom-0 bg-white transition-all duration-500 ${isActive ? 'h-full' : 'h-0'
                                        }`}
                                />

                                <span className="relative z-10">{item}</span>

                                {dropdown && (
                                    <Icon
                                        icon="boxicons:caret-down"
                                        className={`relative z-10 text-[14px] transition-transform duration-500 ${isActive ? 'rotate-180' : ''
                                            }`}
                                    />
                                )}
                            </button>
                        );
                    })}
                </div>
            </nav>

            <MobileHeaderDrawer
                mobileDrawer={mobileDrawer}
                setMobileDrawer={setMobileDrawer}
                navItems={navItems}
                activeMenu={activeMenu}
                handleMenuClick={handleMenuClick}
            />

            <HeaderSlider
                activeMenu={activeMenu}
                onClose={() => setActiveMenu(null)}
                headerRef={headerRef}
            />
        </header>
    );
};

export default Header;
