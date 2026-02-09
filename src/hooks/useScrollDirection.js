import { useState, useEffect } from 'react';

/**
 * Hook to detect scroll direction
 * @param {number} threshold - Minimum scroll amount to trigger direction change
 * @returns {object} - { scrollDirection, scrollY }
 */
export const useScrollDirection = (threshold = 10) => {
  const [scrollDirection, setScrollDirection] = useState(null);
  const [scrollY, setScrollY] = useState(0);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const updateScrollDirection = () => {
      const currentScrollY = window.scrollY;
      
      setScrollY(currentScrollY);

      if (Math.abs(currentScrollY - lastScrollY) < threshold) {
        return;
      }

      const direction = currentScrollY > lastScrollY ? 'down' : 'up';
      
      if (direction !== scrollDirection && (currentScrollY > threshold || direction === 'up')) {
        setScrollDirection(direction);
      }
      
      setLastScrollY(currentScrollY > 0 ? currentScrollY : 0);
    };

    const onScroll = () => {
      window.requestAnimationFrame(updateScrollDirection);
    };

    window.addEventListener('scroll', onScroll);

    return () => window.removeEventListener('scroll', onScroll);
  }, [scrollDirection, lastScrollY, threshold]);

  return { scrollDirection, scrollY };
};

export default useScrollDirection;
