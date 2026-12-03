import React, { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Icon } from '@iconify/react';


import ImageOne from '../../assets/HomePageFour/ImageEight.png';
import ImageTwo from '../../assets/HomePageFour/ImageTwo.png';
import ImageThree from '../../assets/HomePageFour/ImageThree.png';
import ImageFour from '../../assets/HomePageFour/ImageFour.png';
import ImageFive from '../../assets/HomePageFour/ImageFive.png';
import ImageSix from '../../assets/HomePageFour/ImageSix.png';
import ImageSeven from '../../assets/HomePageFour/ImageSeven.png';
import CustomButton from '../Custom/CustomButton';
import { useNavigate } from 'react-router-dom';

const roomCategories = {
  'Living Room': [ImageOne, ImageTwo, ImageThree, ImageFour, ImageFive, ImageSix],
  Bedroom: [ImageTwo, ImageThree, ImageFour, ImageFive, ImageSix, ImageSeven],
  Kitchen: [ImageFour, ImageOne, ImageThree, ImageFive, ImageSix, ImageSeven],
  Bathroom: [ImageOne, ImageThree, ImageTwo, ImageFour, ImageFive, ImageSix],
  OutDoor: [ImageFive, ImageSix, ImageSeven, ImageOne, ImageTwo, ImageThree],
  Parking: [ImageSeven, ImageSix, ImageFive, ImageFour, ImageThree, ImageTwo],
};

const tabs = [
  'Living Room',
  'Bedroom',
  'Kitchen',
  'Bathroom',
  'OutDoor',
  'Parking',
];


const CategoryRow = ({ items, onUpload, onImageClick }) => {
  const [activeIndex, setActiveIndex] = useState(null);

  const rows = [
    items.slice(0, 3),
    ...Array.from(
      { length: Math.ceil(Math.max(0, items.length - 3) / 4) },
      (_, i) => items.slice(3 + i * 4, 3 + (i + 1) * 4)
    ),
  ];

  let imageIndex = 0;

  return (
    <div className="flex flex-col gap-3 sm:gap-4 md:gap-5">

      {rows.map((rowItems, rowIndex) => (
        <div
          key={rowIndex}
          className="flex flex-col md:flex-row gap-3 sm:gap-4 md:gap-5 md:h-[280px] lg:h-[380px]"
        >
          {rowIndex === 0 && (
            <div className="relative min-w-0 md:flex-1 h-[220px] sm:h-[260px] md:h-full overflow-hidden border border-dashed border-[#CFCFCF] bg-[#FAFAFA] flex flex-col items-center justify-center text-center p-4 md:p-5">
              <Icon
                icon="reicon:gallery-import-filled"
                className="text-black text-[40px]"
              />


              <h3 className="text-[#202020] text-[15px] md:text-[17px] font-semibold my-2">
                Upload Your Room
              </h3>

              <p className="text-[#202020B2] text-[12px] md:text-[14px] leading-relaxed max-w-[210px] mb-8">
                Choose a room photo to preview our tile designs in your space.
              </p>

              <CustomButton
                text="Upload Photo"
                variant="buttonThree"
                onClick={onUpload}
              />
            </div>
          )}

          {/* Room images with original animation */}
          {rowItems.map((image) => {
            const currentIndex = imageIndex++;

            return (
              <motion.div
                key={`${currentIndex}-${image}`}
                onMouseEnter={() => setActiveIndex(currentIndex)}
                onMouseLeave={() => setActiveIndex(null)}
                onClick={() => onImageClick(image)}
                animate={{
                  flexGrow:
                    activeIndex === null
                      ? 1
                      : activeIndex === currentIndex
                        ? 1.5
                        : 1,
                  flexShrink: 1,
                  flexBasis: 0,
                }}
                transition={{
                  duration: 0.65,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative min-w-0 h-[170px] sm:h-[220px] md:h-full overflow-hidden cursor-pointer"
              >
                <img
                  src={image}
                  alt={`Room ${currentIndex + 1}`}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />

                <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.85)_0%,rgba(0,0,0,0.15)_35%,transparent_60%)]" />

                <div className="absolute bottom-3 left-3 right-2 md:bottom-6 md:left-5">
                  <h3 className="text-white text-[14px] sm:text-[15px] md:text-[18px] font-medium tracking-wide">
                    Room {currentIndex + 1}
                  </h3>
                </div>
              </motion.div>
            );
          })}
        </div>
      ))}
    </div>
  );
};


const ApplicationMain = () => {
  const navigate = useNavigate();

  const sectionRef = useRef(null);
  const fileInputRef = useRef(null);

  const [activeTab, setActiveTab] = useState('Living Room');

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'start start'],
  });

  const rotate = useTransform(scrollYProgress, [0, 0.7], [-25, 0]);

  const handleUpload = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];

    if (file) {
      console.log('Uploaded room:', file);
      // Add your room image upload / preview logic here.
    }
  };

  const selectedImages = roomCategories[activeTab] || [];

  const handleImageClick = (image) => {
    navigate('/applications/customizer', {
      state: {
        roomImage: image,
      },
    });
  };

  return (
    <div ref={sectionRef} className="w-full">
      <motion.section
        style={{
          rotate: typeof window !== 'undefined' && window.innerWidth >= 768
            ? rotate
            : 0,
          transformOrigin: 'right center',
        }}
        className="w-full px-3 pt-28 pb-8 sm:px-6 sm:pt-32 sm:pb-10 md:px-20 md:pt-36 md:pb-12"
      >
        {/* Heading */}
        <div className="flex flex-col items-center gap-2 mb-6 md:mb-8 px-2">
          <h2 className="text-[#202020] text-[23px] sm:text-[26px] md:text-[28px] font-semibold text-center">
            Explore Our Sample Rooms
          </h2>

          <p className="text-[14px] sm:text-[15px] md:text-[17px] text-[#202020] font-normal leading-relaxed md:ml-auto text-left md:text-right">
            Don't have a room photo? No worries! Choose from our ready-made room designs and start exploring different tile combinations instantly.
          </p>
        </div>

        {/* Hidden File Input */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFileChange}
        />

        {/* Category Tabs */}
        <div className="flex items-center justify-center gap-2 sm:gap-5 flex-wrap mb-6 md:mb-10">
          {tabs.map((tab) => {
            const isActive = activeTab === tab;

            return (
              <CustomButton
                key={tab}
                text={tab}
                onClick={() => setActiveTab(tab)}
                variant="buttonSix"
                isActive={isActive}
              />
            );
          })}
        </div>

        {/* Room Cards */}
        <CategoryRow
          items={selectedImages}
          onUpload={handleUpload}
          onImageClick={handleImageClick}
        />
      </motion.section>
    </div>
  );
};

export default ApplicationMain;