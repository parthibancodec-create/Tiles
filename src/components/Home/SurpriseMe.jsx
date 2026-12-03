
import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Icon } from '@iconify/react';
import CustomButton from '../Custom/CustomButton';
import ImageOne from '../../assets/HomePageSeven/ImageOne.png';
import ImageTwo from '../../assets/HomePageSeven/ImageTwo.png';
import CustomDropdown from '../Custom/CustomDropdown';

const roomImages = {
    'living-room': ImageOne,
    'master-bedroom': ImageTwo,
    bedroom: ImageTwo,
    kitchen: ImageOne,
    'dining-room': ImageOne,
    bathroom: ImageTwo,
    balcony: ImageOne,
    'pooja-room': ImageTwo,
    'office-room': ImageOne,
};

const allImages = [ImageOne, ImageTwo];

const SurpriseMe = () => {
    const [showImage, setShowImage] = useState(false);
    const [animatedTiles, setAnimatedTiles] = useState([]);
    const [currentImage, setCurrentImage] = useState(ImageOne);
    const [room, setRoom] = useState('');
    const [isFullscreen, setIsFullscreen] = useState(false);

    const sectionRef = useRef(null);

    const options = [
        { label: 'Living Room', value: 'living-room' },
        { label: 'Master Bedroom', value: 'master-bedroom' },
        { label: 'Bedroom', value: 'bedroom' },
        { label: 'Kitchen', value: 'kitchen' },
        { label: 'Dining Room', value: 'dining-room' },
        { label: 'Bathroom', value: 'bathroom' },
        { label: 'Balcony', value: 'balcony' },
        { label: 'Pooja Room', value: 'pooja-room' },
        { label: 'Office Room', value: 'office-room' },
    ];

    const rows = 3;
    const columns = 5;

    const tiles = Array.from(
        { length: rows * columns },
        (_, index) => ({ id: index })
    );

    const playRevealAnimation = (image) => {
        const shuffledTiles = tiles.map((tile) => ({
            id: `${tile.id}-${Date.now()}-${Math.random()}`,
            delay: Math.random() * 0.8,
        }));

        setCurrentImage(image);
        setAnimatedTiles([]);

        requestAnimationFrame(() => {
            setAnimatedTiles(shuffledTiles);
            setShowImage(true);
        });
    };

    const revealRandomImage = () => {
        const randomImage =
            allImages[Math.floor(Math.random() * allImages.length)];

        playRevealAnimation(randomImage);
    };

    const handleRoomChange = (value) => {
        setRoom(value);

        const selectedImage = roomImages[value] || ImageOne;
        playRevealAnimation(selectedImage);
    };

    const surpriseAgain = () => {
        revealRandomImage();
    };

    const closeImage = async () => {
        if (document.fullscreenElement) {
            await document.exitFullscreen();
        }

        setShowImage(false);
        setAnimatedTiles([]);
    };

    const handleFullscreen = async () => {
        try {
            if (!document.fullscreenElement) {
                await sectionRef.current?.requestFullscreen();
            } else {
                await document.exitFullscreen();
            }
        } catch (error) {
            console.error('Fullscreen error:', error);
        }
    };

    const handleDownload = () => {
        const link = document.createElement('a');

        link.href = currentImage;
        link.download = 'surprise-tile-design.png';

        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const handleShare = async () => {
        try {
            if (navigator.share) {
                await navigator.share({
                    title: 'Surprise Tile Design',
                    text: 'Check out this tile design!',
                    url: window.location.href,
                });
            } else if (navigator.clipboard) {
                await navigator.clipboard.writeText(window.location.href);
                alert('Link copied to clipboard');
            }
        } catch (error) {
            if (error.name !== 'AbortError') {
                console.error('Share error:', error);
            }
        }
    };


    useEffect(() => {
        const handleFullscreenChange = () => {
            setIsFullscreen(!!document.fullscreenElement);
        };

        document.addEventListener('fullscreenchange', handleFullscreenChange);

        return () => {
            document.removeEventListener('fullscreenchange', handleFullscreenChange);
        };
    }, []);

    return (
        <section
            ref={sectionRef}
            className="relative min-h-[calc(95svh)] w-full bg-white overflow-hidden"
        >
            <AnimatePresence mode="wait">
                {!showImage && (
                    <motion.div
                        key="content"
                        initial={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.4 }}
                        className="min-h-[calc(100svh-90px)] w-full px-6 py-20 md:py-28 flex flex-col items-center justify-center"
                    >
                        <div className="max-w-4xl mx-auto flex flex-col items-center text-center">
                            <h2 className="text-[32px] sm:text-[40px] md:text-[52px] leading-tight font-semibold text-[#202020] tracking-tight">
                                Find Your Perfect Tile Style
                            </h2>

                            <p className="mt-5 max-w-4xl text-[18px] leading-7 text-[#202020B2]">
                                Explore unique tile and wall design combinations for your
                                favourite space. Choose a room and let us surprise you
                                with beautiful design ideas!
                            </p>

                            <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-10">
                                <div className="w-[300px]">
                                    <CustomDropdown
                                        options={options}
                                        value={room}
                                        onChange={handleRoomChange}
                                        placeholder="Choose Your Room"
                                    />
                                </div>

                                <div onClick={revealRandomImage}>
                                    <CustomButton
                                        icon={"boxicons:gift-filled"}
                                        text="Surprise Me"
                                        variant="buttonThree"
                                    />
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <AnimatePresence>
                {showImage && (
                    <motion.div
                        key="image"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.4 }}
                        className="absolute min-h-[calc(95svh)] inset-0 w-full h-full overflow-hidden"
                    >
                        {!isFullscreen && (
                            <div className="absolute top-24 left-6 z-30 w-[230px]">
                                <CustomDropdown
                                    options={options}
                                    value={room}
                                    onChange={handleRoomChange}
                                    placeholder="Choose Your Room"
                                />
                            </div>
                        )}

                        <img
                            src={currentImage}
                            alt="Surprise tile design"
                            className="absolute inset-0 w-full h-full object-cover"
                        />

                        <div
                            className="absolute inset-0 grid pointer-events-none"
                            style={{
                                gridTemplateColumns: `repeat(${columns}, 1fr)`,
                                gridTemplateRows: `repeat(${rows}, 1fr)`,
                            }}
                        >
                            {animatedTiles.map((tile) => (
                                <motion.div
                                    key={tile.id}
                                    className="bg-white"
                                    initial={{ backgroundColor: '#ffffff' }}
                                    animate={{
                                        backgroundColor: 'rgba(255, 255, 255, 0)',
                                    }}
                                    transition={{
                                        duration: 0.8,
                                        delay: tile.delay,
                                        ease: 'easeInOut',
                                    }}
                                />
                            ))}
                        </div>

                        <div className={`${isFullscreen ? "top-16  right-8" : "top-1/2 right-6"} absolute  -translate-y-1/2 z-20 flex flex-col items-center gap-4`}>

                            {!isFullscreen && (
                                <button
                                    type="button"
                                    onClick={closeImage}
                                    aria-label="Close image"
                                    className="w-12 h-12 bg-white shadow-lg flex items-center justify-center hover:bg-gray-100 transition"
                                >
                                    <Icon
                                        icon="mdi:close"
                                        className="text-2xl text-[#202020]"
                                    />
                                </button>
                            )}

                            <button
                                type="button"
                                onClick={handleFullscreen}
                                aria-label="Toggle fullscreen"
                                className="w-12 h-12 bg-white shadow-lg flex items-center justify-center hover:bg-gray-100 transition"
                            >
                                <Icon
                                    icon={isFullscreen ? "mdi:fullscreen-exit" : "mdi:fullscreen"}
                                    className="text-2xl text-[#202020]"
                                />
                            </button>

                            {!isFullscreen && (
                                <>
                                    <button
                                        type="button"
                                        onClick={handleDownload}
                                        aria-label="Download image"
                                        className="w-12 h-12 bg-white shadow-lg flex items-center justify-center hover:bg-gray-100 transition"
                                    >
                                        <Icon icon="mdi:download" className="text-2xl text-[#202020]" />
                                    </button>

                                    <button
                                        type="button"
                                        onClick={handleShare}
                                        aria-label="Share image"
                                        className="w-12 h-12 bg-white shadow-lg flex items-center justify-center hover:bg-gray-100 transition"
                                    >
                                        <Icon icon="mdi:share-variant" className="text-2xl text-[#202020]" />
                                    </button>
                                </>
                            )}
                        </div>

                        <div className="absolute bottom-8 left-8 z-20 flex flex-col gap-2 bg-white/[0.01] backdrop-blur-md border-x border-white/40 px-4 py-3">
                            <p className="text-[14px] font-semibold text-white">
                                Floor Tiles: <span className="font-normal">Product name, size and finish</span>
                            </p>

                            <p className="text-[14px] font-semibold text-white">
                                Wall Design: <span className="font-normal">Tile or wall finish name</span>
                            </p>
                        </div>

                        <div
                            className="absolute bottom-8 right-8 z-20"
                            onClick={surpriseAgain}
                        >
                            <CustomButton
                                text="Surprise Me Again"
                                variant="buttonTwo"
                                icon="mdi:autorenew"
                            />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default SurpriseMe;
