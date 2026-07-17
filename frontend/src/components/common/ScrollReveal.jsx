import React, { useEffect, useRef, useState } from 'react';

const ScrollReveal = ({ children, delay = 0, variant = 'fade-up', className = '' }) => {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { 
        threshold: 0.1, 
        rootMargin: "0px 0px -50px 0px"
      }
    );

    const currentRef = domRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  const getHiddenClasses = () => {
    switch (variant) {
      case 'fade-left': return 'opacity-0 -translate-x-12';
      case 'fade-right': return 'opacity-0 translate-x-12';
      case 'zoom-in': return 'opacity-0 scale-95';
      case 'blur-in': return 'opacity-0 blur-md translate-y-8';
      case 'fade-up':
      default: return 'opacity-0 translate-y-12';
    }
  };
  
  const getVisibleClasses = () => {
    switch (variant) {
      case 'fade-left': return 'opacity-100 translate-x-0';
      case 'fade-right': return 'opacity-100 translate-x-0';
      case 'zoom-in': return 'opacity-100 scale-100';
      case 'blur-in': return 'opacity-100 blur-0 translate-y-0';
      case 'fade-up':
      default: return 'opacity-100 translate-y-0';
    }
  };

  return (
    <div
      ref={domRef}
      className={`transition-all duration-1000 ease-out ${
        isVisible ? getVisibleClasses() : getHiddenClasses()
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

export default ScrollReveal;
