import React from 'react';
import { motion, useAnimationControls } from 'motion/react';
import { Icon } from '@iconify/react';

const buttonVariants = {
  buttonOne: {
    buttonClass: 'h-[55px] min-w-[140px] px-6',
    bgClass: 'bg-white',
    textClass: 'text-black text-[18px] font-normal',
    radiusClass: 'rounded-none',
    iconSize: 22,
    gap: 'gap-2',
  },

  buttonTwo: {
    buttonClass: 'h-[55px] min-w-[260px] md:min-w-[210px] px-6',
    bgClass: 'bg-white',
    textClass: 'text-black text-[18px] font-normal',
    radiusClass: 'rounded-none',
    iconSize: 22,
    gap: 'gap-2',
  },

  buttonThree: {
    buttonClass: 'h-[55px] min-w-[200px]',
    bgClass: 'bg-[#222222]',
    textClass: 'text-white text-[18px] font-normal',
    radiusClass: 'rounded-none',
    iconSize: 20,
    gap: 'gap-2',
  },

  buttonFour: {
    buttonClass: 'h-[55px] min-w-[140px]',
    bgClass: 'bg-[#222222]',
    textClass: 'text-white text-[18px] font-normal',
    radiusClass: 'rounded-none',
    iconSize: 18,
    gap: 'gap-2',
  },

  buttonFive: {
    buttonClass: 'h-[48px] min-w-[150px]',
    bgClass: 'bg-white',
    textClass: 'text-black text-[18px] font-normal',
    radiusClass: 'rounded-none',
    iconSize: 20,
    gap: 'gap-2',
  },

  buttonSix: {
    buttonClass: 'h-[44px] min-w-[120px]',
    bgClass: 'bg-white',
    textClass: 'text-black text-[14px] font-normal',
    radiusClass: 'rounded-none',
    borderClass: 'border border-black',
    hoverBgClass: 'bg-black',
    hoverTextClass: 'text-white',
    iconSize: 20,
    gap: 'gap-2',
  },
};

const CustomButton = ({
  text,
  icon,
  variant = 'buttonOne',
  onClick,
  buttonClass,
  bgClass,
  textClass,
  isActive = false,
}) => {
  const leftControls = useAnimationControls();
  const rightControls = useAnimationControls();

  const styles = buttonVariants[variant] || buttonVariants.buttonOne;

  const flipIn = () => {
    leftControls.start({
      rotateX: 180,
      transition: { duration: 0.4, ease: 'easeInOut' },
    });

    rightControls.start({
      rotateX: 180,
      transition: { duration: 0.4, delay: 0.3, ease: 'easeInOut' },
    });
  };

  const flipOut = () => {
    leftControls.start({
      rotateX: 0,
      transition: { duration: 0.2, ease: 'easeInOut' },
    });

    rightControls.start({
      rotateX: 0,
      transition: { duration: 0.2, ease: 'easeInOut' },
    });
  };

  return (
    <button
      type="button"
      onClick={onClick}
      onMouseEnter={flipIn}
      onMouseLeave={flipOut}
      className={`group relative cursor-pointer overflow-hidden ${buttonClass || styles.buttonClass
        } ${styles.radiusClass || ''} ${styles.borderClass || ''} ${isActive ? 'bg-black' : 'bg-white'
        }`}
      style={{
        perspective: '1000px',
        backgroundColor: 'transparent',
      }}
    >
      {/* LEFT HALF */}
      <motion.div
        animate={leftControls}
        initial={{ rotateX: 0 }}
        className="absolute left-0 top-0 h-full w-[calc(50%+1px)]"
        style={{
          transformOrigin: 'center center',
          transformStyle: 'preserve-3d',
        }}
      >
        <div
          className={`absolute inset-0 ${isActive ? 'bg-black' : bgClass || styles.bgClass
            }`}
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
          }}
        />

        <div
          className={`absolute inset-0 ${isActive ? 'bg-black' : styles.hoverBgClass || styles.bgClass
            }`}
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            transform: 'rotateX(180deg)',
          }}
        />
      </motion.div>

      {/* RIGHT HALF */}
      <motion.div
        animate={rightControls}
        initial={{ rotateX: 0 }}
        className="absolute right-0 top-0 h-full w-[calc(50%+1px)]"
        style={{
          transformOrigin: 'center center',
          transformStyle: 'preserve-3d',
        }}
      >
        {/* FRONT */}
        <div
          className={`absolute inset-0 ${isActive ? 'bg-black' : bgClass || styles.bgClass
            }`}
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
          }}
        />

        {/* BACK */}
        <div
          className={`absolute inset-0 ${isActive ? 'bg-black' : styles.hoverBgClass || styles.bgClass
            }`}
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            transform: 'rotateX(180deg)',
          }}
        />
      </motion.div>

      <span
        className={`relative z-10 flex h-full items-center justify-center ${styles.gap
          } ${textClass || styles.textClass
          } ${isActive ? '!text-white' : ''
          } ${styles.hoverTextClass && !isActive
            ? 'group-hover:!text-white'
            : ''
          } pointer-events-none`}
      >
        {icon && <Icon icon={icon} width={styles.iconSize} />}
        {text}
      </span>
    </button>
  );
};

export default CustomButton;