import { useState, useEffect, useRef } from 'react';

/**
 * Hook to detect if element is in viewport
 * @param {object} options - Intersection Observer options
 * @returns {array} - [ref, isInView]
 */
export const useInView = (options = {}) => {
  const [isInView, setIsInView] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setIsInView(entry.isIntersecting);
    }, { 
      threshold: 0.1,
      rootMargin: '0px',
      ...options 
    });

    const currentRef = ref.current;
    
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
      observer.disconnect();
    };
  }, [options]);

  return [ref, isInView];
};

/**
 * Hook to detect if element has been in viewport (once)
 * @param {object} options - Intersection Observer options
 * @returns {array} - [ref, hasBeenInView]
 */
export const useInViewOnce = (options = {}) => {
  const [hasBeenInView, setHasBeenInView] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !hasBeenInView) {
        setHasBeenInView(true);
      }
    }, { 
      threshold: 0.1,
      rootMargin: '0px',
      ...options 
    });

    const currentRef = ref.current;
    
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
      observer.disconnect();
    };
  }, [hasBeenInView, options]);

  return [ref, hasBeenInView];
};

export default useInView;
