import React from 'react';
import { motion } from 'framer-motion';
import { useIsMobile } from '../../hooks/useMediaQuery';

export interface FadeSlideInProps {
  children: React.ReactNode;
  direction?: 'right' | 'bottom' | 'left' | 'top';
  distance?: number;
  duration?: number;
  delay?: number;
  className?: string;
}

export const FadeSlideIn: React.FC<FadeSlideInProps> = ({
  children,
  direction = 'right',
  distance = 16,
  duration = 0.4,
  delay = 0,
  className = '',
}) => {
  const isMobile = useIsMobile();

  // Adjust distance for mobile if needed
  const adjustedDistance = isMobile ? Math.min(distance, 10) : distance;

  const getInitialPosition = () => {
    switch (direction) {
      case 'right':
        return { opacity: 0, x: adjustedDistance, y: 0 };
      case 'left':
        return { opacity: 0, x: -adjustedDistance, y: 0 };
      case 'bottom':
        return { opacity: 0, x: 0, y: adjustedDistance };
      case 'top':
        return { opacity: 0, x: 0, y: -adjustedDistance };
      default:
        return { opacity: 0, x: adjustedDistance, y: 0 };
    }
  };

  return (
    <motion.div
      className={className}
      initial={getInitialPosition()}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{
        duration,
        delay,
        ease: 'easeOut',
      }}
    >
      {children}
    </motion.div>
  );
};

export interface FadeUpProps {
  children: React.ReactNode;
  distance?: number;
  duration?: number;
  delay?: number;
  className?: string;
}

export const FadeUp: React.FC<FadeUpProps> = ({
  children,
  distance = 20,
  duration = 0.5,
  delay = 0,
  className = '',
}) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: distance }}
    animate={{ opacity: 1, y: 0 }}
    transition={{
      duration,
      delay,
      ease: 'easeOut',
    }}
  >
    {children}
  </motion.div>
);

export interface FadeInProps {
  children: React.ReactNode;
  duration?: number;
  delay?: number;
  className?: string;
}

export const FadeIn: React.FC<FadeInProps> = ({
  children,
  duration = 0.3,
  delay = 0,
  className = '',
}) => (
  <motion.div
    className={className}
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{
      duration,
      delay,
      ease: 'easeOut',
    }}
  >
    {children}
  </motion.div>
);

const FadeAnimations = { FadeSlideIn, FadeUp, FadeIn };
export default FadeAnimations;
