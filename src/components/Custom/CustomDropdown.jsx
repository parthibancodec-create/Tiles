
import React, { useState, useRef, useEffect } from 'react';
import { Icon } from '@iconify/react';
import { AnimatePresence, motion } from 'motion/react';

const CustomDropdown = ({
    options = [],
    value = '',
    onChange,
    placeholder = 'Select an option',
    className = '',
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const [search, setSearch] = useState('');
    const dropdownRef = useRef(null);

    const selectedOption = options.find(
        (option) => option.value === value
    );

    const filteredOptions = options.filter((option) =>
        option.label.toLowerCase().includes(search.toLowerCase())
    );

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target)
            ) {
                setIsOpen(false);
                setSearch('');
            }
        };

        document.addEventListener('mousedown', handleClickOutside);

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const handleSelect = (option) => {
        onChange?.(option.value);
        setSearch('');
        setIsOpen(false);
    };

    const handleOpen = () => {
        setIsOpen(true);
        setSearch('');
    };

    return (
        <div ref={dropdownRef} className={`relative w-full ${className}`}>
            <div className="relative">
                <input
                    type="text"
                    value={isOpen ? search : selectedOption?.label || ''}
                    placeholder={placeholder}
                    onClick={handleOpen}
                    onChange={(e) => {
                        setSearch(e.target.value);
                        setIsOpen(true);
                    }}
                    className="h-[55px] w-full border-2 border-[#000000] bg-white px-4 pr-12 text-[18px] font-normal text-[#272727] outline-none placeholder:text-[#00000080]"
                />

                <button
                    type="button"
                    onClick={() => {
                        if (isOpen) {
                            setIsOpen(false);
                            setSearch('');
                        } else {
                            handleOpen();
                        }
                    }}
                    className="absolute bg-black right-0 top-0 flex h-full w-10 items-center justify-center"
                >
                    <Icon
                        icon="boxicons:caret-down"
                        width={22}
                        className={`text-white transition-transform duration-300 ${isOpen ? 'rotate-180' : ''
                            }`}
                    />
                </button>
            </div>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.2 }}
                        className="absolute left-0 top-full z-[999] mt-2 w-full border border-[#DFDFDF] bg-white shadow-lg"
                    >
                        <div
                            data-lenis-prevent
                            onWheel={(e) => e.stopPropagation()}
                            className="max-h-[220px] overflow-y-auto overscroll-contain py-1
        [&::-webkit-scrollbar]:w-[4px]
        [&::-webkit-scrollbar-thumb]:rounded-full
        [&::-webkit-scrollbar-thumb]:bg-[#BBBBBB]
        [&::-webkit-scrollbar-track]:bg-transparent
        [scrollbar-width:thin]
        [scrollbar-color:#BBBBBB_transparent]"
                        >
                            {filteredOptions.length > 0 ? (
                                filteredOptions.map((option) => (
                                    <button
                                        key={option.value}
                                        type="button"
                                        onClick={() => handleSelect(option)}
                                        className={`w-full px-4 py-3 text-left text-[15px] transition-colors hover:bg-[#F5F5F5] ${value === option.value
                                                ? 'bg-[#F5F5F5] font-medium text-black'
                                                : 'text-[#272727]'
                                            }`}
                                    >
                                        {option.label}
                                    </button>
                                ))
                            ) : (
                                <p className="px-4 py-4 text-center text-[14px] text-[#999999]">
                                    No options found
                                </p>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

        </div>
    );
};

export default CustomDropdown;
