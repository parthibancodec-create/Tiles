
import React from 'react';
import { Icon } from '@iconify/react';
import homePageBg from '../../assets/HomeTwoBg.webp';
import CustomButton from '../Custom/CustomButton';
import HomePageBgTwo from '../../assets/HomePageBgTwo.webp';
import { useNavigate } from 'react-router-dom';

const Visualizer = () => {

    const navigate = useNavigate();

    const features = [
        {
            icon: 'solar:cloud-upload-linear',
            text: 'Upload Your Room Photo',
        },
        {
            icon: 'solar:widget-5-linear',
            text: 'Explore Different Tile Design',
        },
        {
            icon: 'solar:palette-linear',
            text: 'Change Finishes, Patterns, Layouts',
        },
        {
            icon: 'solar:box-minimalistic-linear',
            text: 'See Before & After 3D',
        },
    ];

    return (
        <section className="relative w-full bg-[#F8F8F8] overflow-hidden">

            <div className="absolute inset-0 z-0 pointer-events-none m-4">
                <img
                    src={HomePageBgTwo}
                    alt=""
                    className="w-full h-full object-cover"
                />
            </div>


            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2">

                {/* Left Side */}
                <div className="flex flex-col justify-center px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20 py-12 sm:py-14 md:py-16 pt-16 sm:pt-20 md:pt-28">

                    <h2 className="text-[30px] sm:text-[34px] md:text-[36px] lg:text-[36px] font-semibold leading-tight text-[#272727]">
                        See Your Tiles
                        <br />
                        Before You
                        <br />
                        Choose
                    </h2>

                    <div className="mt-6">
                        <CustomButton
                            text="Try Visualize in 3D"
                            variant="buttonThree"
                            onClick={() => navigate("/applications")}
                        />
                    </div>

                    {/* Features */}
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 sm:gap-x-6 gap-y-6 mt-8 w-full">

                        {features.map((feature, index) => (
                            <div key={index} className="flex flex-col items-start w-full">

                                <Icon
                                    icon={feature.icon}
                                    className="text-[26px] flex-shrink-0"
                                />

                                <p className="mt-2 text-[12px] sm:text-[13px] font-medium text-[#202020] leading-snug">
                                    {feature.text}
                                </p>

                            </div>
                        ))}

                    </div>
                </div>

                {/* Right Side Image */}
                <div className="w-full min-h-[300px] sm:min-h-[380px] md:min-h-full p-4 sm:p-5 md:p-8 lg:p-10">

                    <img
                        src={homePageBg}
                        alt="Beautiful tile interior design"
                        className="w-full h-full min-h-[300px] sm:min-h-[380px] md:min-h-full object-cover"
                    />

                </div>

            </div>
        </section>
    );
};

export default Visualizer;
