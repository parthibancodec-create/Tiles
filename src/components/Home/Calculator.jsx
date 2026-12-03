
import React, { useState } from 'react';
import { Icon } from '@iconify/react';
import HomePageSixBg from '../../assets/HomePageSixBg.webp';
import CustomButton from '../Custom/CustomButton';

const Calculator = () => {
    const [formData, setFormData] = useState({
        roomLength: '',
        roomLengthUnit: 'ft',
        roomWidth: '',
        roomWidthUnit: 'ft',
        tileLength: '',
        tileWidth: '',
        tileSizeUnit: 'inch',
        wastage: '0',
        price: '',
        discount: '0',
    });

    const [results, setResults] = useState(null);

    const [showResults, setShowResults] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));

        setShowResults(false);
    };


    const handleCalculate = (e) => {
        e.preventDefault();

        const length = Number(formData.roomLength);
        const width = Number(formData.roomWidth);
        const tileLength = Number(formData.tileLength);
        const tileWidth = Number(formData.tileWidth);
        const wastage = Number(formData.wastage);
        const price = Number(formData.price);

        const lengthUnit = formData.roomLengthUnit || 'ft';
        const widthUnit = formData.roomWidthUnit || 'ft';
        const tileUnit = formData.tileSizeUnit || 'inch';

        if (
            !Number.isFinite(length) ||
            !Number.isFinite(width) ||
            !Number.isFinite(tileLength) ||
            !Number.isFinite(tileWidth) ||
            !Number.isFinite(wastage) ||
            !Number.isFinite(price) ||
            length <= 0 ||
            width <= 0 ||
            tileLength <= 0 ||
            tileWidth <= 0 ||
            wastage < 0 ||
            price <= 0
        ) {
            return;
        }

        const convertToFeet = (value, unit) => {
            switch (unit) {
                case 'm':
                    return value * 3.280839895;
                case 'inch':
                    return value / 12;
                default:
                    return value;
            }
        };

        const convertTileToFeet = (value, unit) => {
            switch (unit) {
                case 'cm':
                    return value / 30.48;
                case 'mm':
                    return value / 304.8;
                case 'inch':
                    return value / 12;
                default:
                    return value / 12;
            }
        };

        const lengthInFeet = convertToFeet(length, lengthUnit);
        const widthInFeet = convertToFeet(width, widthUnit);

        const totalArea = lengthInFeet * widthInFeet;

        const tileLengthInFeet = convertTileToFeet(tileLength, tileUnit);
        const tileWidthInFeet = convertTileToFeet(tileWidth, tileUnit);

        const tileArea = tileLengthInFeet * tileWidthInFeet;

        const areaWithWastage = totalArea * (1 + wastage / 100);

        const tileQuantity = Math.ceil(areaWithWastage / tileArea);

        const discount = Number(formData.discount);

        if (
            !Number.isFinite(discount) ||
            discount < 0 ||
            discount > 100
        ) {
            return;
        }

        const subtotal = areaWithWastage * price;
        const discountAmount = subtotal * (discount / 100);

        const estimatedCost = subtotal - discountAmount;

        setResults({
            totalArea,
            tileQuantity,
            areaWithWastage,
            subtotal,
            discount,
            discountAmount,
            estimatedCost,
        });

        setShowResults(true);
    };


    const handleShare = async () => {
        if (!results) return;

        const shareText = `Tile Calculation Results
Total Area: ${results.totalArea.toFixed(2)} sq.ft
Tile Quantity: ${results.tileQuantity}
Area Including Wastage: ${results.areaWithWastage.toFixed(2)} sq.ft
Estimated Cost: ₹${results.estimatedCost.toFixed(2)}
You Saved: ₹${results.discountAmount.toFixed(2)}`;

        if (navigator.share) {
            try {
                await navigator.share({
                    title: 'Tile Calculation Results',
                    text: shareText,
                });
            } catch (error) {
                if (error.name !== 'AbortError') {
                    console.error(error);
                }
            }
        } else {
            await navigator.clipboard.writeText(shareText);
        }
    };

    const inputFields = [
        {
            label: 'Room Length',
            name: 'roomLength',
            placeholder: 'Enter room length',
            icon: 'uix-sharp:layout-full-width',
            suffix: 'ft',
        },
        {
            label: 'Room Width',
            name: 'roomWidth',
            placeholder: 'Enter room width',
            icon: 'uix-sharp:layout-full-width',
            suffix: 'ft',
        },
        {
            label: 'Tile Size',
            name: 'tileLength',
            placeholder: 'Length',
            icon: 'bi:grid',
            suffix: 'inch',
        },
        {
            label: 'Wastage Allowance',
            name: 'wastage',
            placeholder: 'Enter wastage',
            suffix: '%',
        },
        {
            label: 'Price Per Sq.ft',
            name: 'price',
            placeholder: 'Enter price',
            suffix: '₹',
        },
        {
            label: 'Discount',
            name: 'discount',
            placeholder: 'Enter discount',
            suffix: '%',
        },

    ];


    const resultItems = results
        ? [
            {
                label: 'Tot. Area Details',
                value: `${results.totalArea.toFixed(2)} sq.ft`,
                icon: 'lucide:ruler',
            },
            {
                label: 'Room Tile Qty',
                value: `${results.tileQuantity} Tiles`,
                icon: 'lucide:layout-grid',
            },
            {
                label: 'Area Incl. Wastage',
                value: `${results.areaWithWastage.toFixed(2)} sq.ft`,
                icon: 'lucide:chart-area',
            },
            {
                label: 'Estimated Cost',
                value: `₹${results.estimatedCost.toLocaleString('en-IN', {
                    maximumFractionDigits: 2,
                })}`,
                icon: 'lucide:indian-rupee',
            },
        ]
        : [];

    return (
        <section id="home-page-six" className="w-full min-h-[calc(100svh-110px)] grid grid-cols-1 md:grid-cols-[44%_56%] bg-white">

            {/* LEFT SIDE */}
            <div className="relative min-h-[calc(100svh-110px)] overflow-hidden">
                <img
                    src={HomePageSixBg}
                    alt=""
                    className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-[#00000091]" />
                <div
                    className="absolute inset-0 z-0 grid grid-cols-5 grid-rows-2"
                    aria-hidden="true"
                >
                    {Array.from({ length: 10 }, (_, i) => (
                        <div
                            key={i}
                            className={`${(Math.floor(i / 5) + (i % 5)) % 2 === 0
                                ? 'bg-transparent'
                                : 'bg-[#FFFFFF0A]'
                                }`}
                        />
                    ))}
                </div>

                <div className="relative z-10 flex min-h-[calc(100svh-110px)] flex-col justify-between p-6 sm:p-10 lg:p-12">
                    <div>
                        <h2 className="text-white text-[23px] sm:text-[26px] md:text-[28px] font-semibold">
                            Calculate Your Tile Needs
                        </h2>

                        <p className="text-[14px] sm:text-[15px] mt-2 md:text-[17px] text-white font-normal leading-relaxed">
                            Get an instant estimate for your space with just a few details.
                        </p>
                    </div>

                    <div className="mt-16 text-[14px] text-white font-normal bg-white/[0.01] backdrop-blur-md border-x border-white/40 px-4 py-3">
                        This is just a calculation. For detailed consultation, contact our team{' '}
                        <a
                            className="font-normal text-white underline decoration-dotted underline-offset-4"
                        >
                            Click here to <span className="font-medium">Reach us.</span>
                        </a>
                    </div>
                </div>
            </div>

            {/* RIGHT SIDE */}
            <div className="relative min-h-[calc(100svh-110px)] overflow-hidden bg-white">

                {/* CALCULATOR CONTENT */}
                <div className="relative z-10 w-full px-8 py-6">

                    <h2 className="text-[18px] font-semibold text-[#272727] mb-7">
                        Calculator
                    </h2>

                    <form onSubmit={handleCalculate}>
                        <div className="grid grid-cols-1 gap-x-6 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
                            {inputFields.map((field) => (
                                <div
                                    key={field.name}
                                    className="flex flex-col gap-2"
                                >
                                    {field.name === 'tileWidth' ? (
                                        <label className="text-[15px] font-medium text-[#202020]">
                                            &nbsp;
                                        </label>
                                    ) : (
                                        <label
                                            htmlFor={field.name}
                                            className={`flex items-center gap-2 text-[15px] font-medium text-[#202020]`}
                                        >
                                            {field.icon && (
                                                <Icon
                                                    icon={field.icon}
                                                    className="text-[18px] text-[#777777]"
                                                />
                                            )}
                                            {field.label}
                                        </label>
                                    )}

                                    {field.name === 'tileLength' ? (
                                        <div className="flex h-[42px] w-full border border-[#D3D3D3] bg-white focus-within:border-black">
                                            <input
                                                type="number"
                                                name="tileLength"
                                                value={formData.tileLength}
                                                onChange={handleChange}
                                                placeholder="Length"
                                                min="0"
                                                step="any"
                                                required
                                                className="h-full w-full min-w-0 border-0 bg-transparent px-3 text-[14px] text-black outline-none placeholder:text-[#ACACAC] appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-moz-appearance]:textfield"
                                            />

                                            <div className="flex h-full w-px items-center bg-[#D3D3D3]" />

                                            <input
                                                type="number"
                                                name="tileWidth"
                                                value={formData.tileWidth}
                                                onChange={handleChange}
                                                placeholder="Width"
                                                min="0"
                                                step="any"
                                                required
                                                className="h-full w-full min-w-0 border-0 bg-transparent px-3 text-[14px] text-black outline-none placeholder:text-[#ACACAC] appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-moz-appearance]:textfield"
                                            />

                                            <div className="relative h-full shrink-0">
                                                <select
                                                    value={formData.tileSizeUnit}
                                                    onChange={(e) =>
                                                        setFormData((prev) => ({
                                                            ...prev,
                                                            tileSizeUnit: e.target.value,
                                                        }))
                                                    }
                                                    className="h-full cursor-pointer appearance-none border-l border-[#D3D3D3] bg-[#F1F1F1] pl-3 pr-9 text-[14px] text-black outline-none"
                                                >
                                                    {['inch', 'cm', 'mm'].map((unit) => (
                                                        <option key={unit} value={unit}>
                                                            {unit}
                                                        </option>
                                                    ))}
                                                </select>

                                                <Icon
                                                    icon="lucide:chevron-down"
                                                    className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-[14px] text-[#555555]"
                                                />
                                            </div>
                                        </div>
                                    ) : field.name === 'tileWidth' ? null : (
                                        <div className="flex h-[42px] w-full border border-[#D3D3D3] bg-white focus-within:border-black">
                                            <input
                                                id={field.name}
                                                type="number"
                                                name={field.name}
                                                value={formData[field.name]}
                                                onChange={handleChange}
                                                placeholder={field.placeholder}
                                                min="0"
                                                step="any"
                                                required
                                                className="h-full w-full min-w-0 border-0 bg-transparent px-3 text-[14px] text-black outline-none placeholder:text-[#ACACAC] appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-moz-appearance]:textfield"
                                            />

                                            {['roomLength', 'roomWidth'].includes(field.name) ? (
                                                <div className="relative h-full shrink-0">
                                                    <select
                                                        value={formData[`${field.name}Unit`]}
                                                        onChange={(e) =>
                                                            setFormData((prev) => ({
                                                                ...prev,
                                                                [`${field.name}Unit`]: e.target.value,
                                                            }))
                                                        }
                                                        className="h-full cursor-pointer appearance-none border-l border-[#D3D3D3] bg-[#F1F1F1] pl-3 pr-9 text-[14px] text-black outline-none"
                                                    >
                                                        {['ft', 'm', 'inch'].map((unit) => (
                                                            <option key={unit} value={unit}>
                                                                {unit}
                                                            </option>
                                                        ))}
                                                    </select>

                                                    <Icon
                                                        icon="lucide:chevron-down"
                                                        className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-[14px] text-[#555555]"
                                                    />
                                                </div>
                                            ) : (
                                                <span className="flex h-full min-w-[55px] items-center justify-center border-l border-[#D3D3D3] bg-[#F1F1F1] px-3 text-[14px] text-black">
                                                    {field.suffix}
                                                </span>
                                            )}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>

                        <div className="mt-8 flex justify-end">
                            <CustomButton
                                text="Calculate"
                                variant="buttonFour"
                            />
                        </div>

                    </form>
                </div>

                {/* CALCULATION RESULTS SLIDE PANEL */}
                <div
                    className={`absolute inset-x-0 bottom-0 z-20 mb-0 transition-all duration-700 ease-in-out ${showResults
                        ? 'translate-y-0 opacity-100 visible'
                        : 'translate-y-full opacity-0 invisible pointer-events-none'
                        }`}
                >
                    <div className="bg-[#FAFAFA] px-5 py-5">

                        <div className="flex items-center justify-between gap-3 mb-4">
                            <h3 className="text-[17px] font-semibold text-[#000000]">
                                Calculation Results
                            </h3>

                            <div className="flex items-center gap-3">
                              <p className=" bg-green-50 px-2 py-1 text-[13px] font-medium text-green-600">
    You saved <span className="pl-1 font-semibold">
        ₹{results?.discountAmount?.toLocaleString('en-IN', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        })}
    </span>
</p>
                                <button
                                    type="button"
                                    onClick={handleShare}
                                    className="w-9 h-9 cursor-pointer flex items-center justify-center bg-white text-[#333333] transition-all"
                                    aria-label="Share calculation results"
                                >
                                    <Icon icon="fa6-solid:share" className="text-[16px]" />
                                </button>
                            </div>

                        </div>

                        <div className="grid grid-cols-4 divide-x divide-[#0000002E]">
                            {resultItems.map((item) => (
                                <div
                                    key={item.label}
                                    className="mx-auto flex w-full max-w-[200px] min-w-0 flex-col items-center px-4 text-center"
                                >
                                    <Icon icon={item.icon} className="text-[18px]" />

                                    <p className="mt-2 w-full truncate text-[14px] font-medium text-[#000000]">
                                        {item.label}
                                    </p>

                                    <h4 className="mt-2 w-full truncate text-[16px] font-semibold text-[#000000]">
                                        {item.value}
                                    </h4>
                                </div>
                            ))}
                        </div>

                    </div>
                </div>

            </div>
        </section>
    );
};

export default Calculator;
