import { useState, useEffect, useCallback } from 'react';
import PropTypes from 'prop-types';
import styles from './Carousel.module.css';

const Carousel = ({ 
  children, 
  autoPlay = true,
  interval = 5000,
  showDots = true,
  showArrows = true,
  slidesToShow = 1,
  className = ''
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  
  const childrenArray = Array.isArray(children) ? children : [children];
  const totalSlides = childrenArray.length;
  const maxIndex = Math.max(0, totalSlides - slidesToShow);

  const goToNext = useCallback(() => {
    setCurrentIndex(prev => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex]);

  const goToPrev = useCallback(() => {
    setCurrentIndex(prev => (prev <= 0 ? maxIndex : prev - 1));
  }, [maxIndex]);

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  useEffect(() => {
    if (!autoPlay || isPaused || totalSlides <= slidesToShow) return;

    const timer = setInterval(goToNext, interval);
    return () => clearInterval(timer);
  }, [autoPlay, isPaused, interval, goToNext, totalSlides, slidesToShow]);

  const slideWidth = 100 / slidesToShow;
  const translateX = -(currentIndex * slideWidth);

  return (
    <div 
      className={`${styles.carousel} ${className}`}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className={styles.track}>
        <div 
          className={styles.slides}
          style={{ 
            transform: `translateX(${translateX}%)`,
            width: `${(totalSlides / slidesToShow) * 100}%`
          }}
        >
          {childrenArray.map((child, index) => (
            <div 
              key={index} 
              className={styles.slide}
              style={{ width: `${100 / totalSlides}%` }}
            >
              {child}
            </div>
          ))}
        </div>
      </div>

      {showArrows && totalSlides > slidesToShow && (
        <>
          <button 
            className={`${styles.arrow} ${styles.prevArrow}`}
            onClick={goToPrev}
            aria-label="Previous slide"
          >
            <i className="fas fa-chevron-left"></i>
          </button>
          <button 
            className={`${styles.arrow} ${styles.nextArrow}`}
            onClick={goToNext}
            aria-label="Next slide"
          >
            <i className="fas fa-chevron-right"></i>
          </button>
        </>
      )}

      {showDots && totalSlides > slidesToShow && (
        <div className={styles.dots}>
          {Array.from({ length: maxIndex + 1 }, (_, index) => (
            <button
              key={index}
              className={`${styles.dot} ${index === currentIndex ? styles.activeDot : ''}`}
              onClick={() => goToSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

Carousel.propTypes = {
  children: PropTypes.node.isRequired,
  autoPlay: PropTypes.bool,
  interval: PropTypes.number,
  showDots: PropTypes.bool,
  showArrows: PropTypes.bool,
  slidesToShow: PropTypes.number,
  className: PropTypes.string
};

export default Carousel;
