/**
 * Image Carousel Component
 * A reusable carousel/gallery component for displaying multiple images
 * Supports navigation, keyboard controls, and responsive design
 */

import React, { useState, useCallback, useEffect } from 'react';
import { IconButton } from '@fluentui/react/lib/Button';
import styles from './image-carousel.module.scss';

export interface CarouselImage {
  url: string;
  alt?: string;
  caption?: string;
  title?: string;
}

export interface ImageCarouselProps {
  images: CarouselImage[];
  autoPlay?: boolean;
  autoPlayInterval?: number;
  showThumbnails?: boolean;
  showNavigation?: boolean;
  showIndicators?: boolean;
  className?: string;
  onImageClick?: (index: number) => void;
}

export const ImageCarousel: React.FC<ImageCarouselProps> = ({
  images,
  autoPlay = false,
  autoPlayInterval = 5000,
  showThumbnails = true,
  showNavigation = true,
  showIndicators = true,
  className = '',
  onImageClick,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovering, setIsHovering] = useState(false);

  const goToNext = useCallback(() => {
    setCurrentIndex((prevIndex) =>
      prevIndex === images.length - 1 ? 0 : prevIndex + 1
    );
  }, [images.length]);

  const goToPrevious = useCallback(() => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    );
  }, [images.length]);

  const goToSlide = useCallback((index: number) => {
    setCurrentIndex(index);
  }, []);

  // Auto-play functionality
  useEffect(() => {
    if (!autoPlay || isHovering || images.length <= 1) return;

    const interval = setInterval(goToNext, autoPlayInterval);

    return () => clearInterval(interval);
  }, [autoPlay, autoPlayInterval, isHovering, goToNext, images.length]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') {
        goToPrevious();
      } else if (event.key === 'ArrowRight') {
        goToNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goToNext, goToPrevious]);

  const handleImageClick = () => {
    if (onImageClick) {
      onImageClick(currentIndex);
    }
  };

  if (!images || images.length === 0) {
    return (
      <div className={`${styles.carousel} ${className}`}>
        <div className={styles.emptyState}>No images to display</div>
      </div>
    );
  }

  const currentImage = images[currentIndex];

  return (
    <div
      className={`${styles.carousel} ${className}`}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      {/* Main Image Display */}
      <div className={styles.carouselContainer}>
        <div className={styles.imageWrapper}>
          <img
            src={currentImage.url}
            alt={currentImage.alt || currentImage.title || `Image ${currentIndex + 1}`}
            className={styles.mainImage}
            onClick={handleImageClick}
          />
          
          {currentImage.caption && (
            <div className={styles.caption}>{currentImage.caption}</div>
          )}
        </div>

        {/* Navigation Arrows */}
        {showNavigation && images.length > 1 && (
          <>
            <IconButton
              className={`${styles.navButton} ${styles.navButtonPrev}`}
              iconProps={{ iconName: 'ChevronLeft' }}
              title="Previous"
              ariaLabel="Previous image"
              onClick={goToPrevious}
            />
            <IconButton
              className={`${styles.navButton} ${styles.navButtonNext}`}
              iconProps={{ iconName: 'ChevronRight' }}
              title="Next"
              ariaLabel="Next image"
              onClick={goToNext}
            />
          </>
        )}

        {/* Image Counter */}
        <div className={styles.counter}>
          {currentIndex + 1} / {images.length}
        </div>
      </div>

      {/* Dot Indicators */}
      {showIndicators && images.length > 1 && (
        <div className={styles.indicators}>
          {images.map((_, index) => (
            <button
              key={index}
              className={`${styles.indicator} ${
                index === currentIndex ? styles.indicatorActive : ''
              }`}
              onClick={() => goToSlide(index)}
              aria-label={`Go to image ${index + 1}`}
            />
          ))}
        </div>
      )}

      {/* Thumbnail Strip */}
      {showThumbnails && images.length > 1 && (
        <div className={styles.thumbnails}>
          {images.map((image, index) => (
            <div
              key={index}
              className={`${styles.thumbnail} ${
                index === currentIndex ? styles.thumbnailActive : ''
              }`}
              onClick={() => goToSlide(index)}
            >
              <img
                src={image.url}
                alt={image.alt || image.title || `Thumbnail ${index + 1}`}
                className={styles.thumbnailImage}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ImageCarousel;
