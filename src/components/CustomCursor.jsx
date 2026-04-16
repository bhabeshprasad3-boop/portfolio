import React, { useEffect, useRef, useState } from 'react';
import styles from './CustomCursor.module.css';

export function CustomCursor() {
  const dotWrapperRef = useRef(null);
  const trailerWrapperRef = useRef(null);
  const requestRef = useRef(null);
  
  const mouse = useRef({ x: 0, y: 0 });
  const trailingMouse = useRef({ x: 0, y: 0 });
  
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  
  // Check if we are on a device with a fine pointer (exclude mobile devices)
  const isPointerFine = typeof window !== 'undefined' && matchMedia('(pointer: fine)').matches;

  useEffect(() => {
    if (!isPointerFine) return;
    
    // Setup initial position center screen or wait for mouse move
    const onMouseMove = (e) => {
      if (!isVisible) setIsVisible(true);
      mouse.current = { x: e.clientX, y: e.clientY };
      
      // Update dot instantly
      if (dotWrapperRef.current) {
        dotWrapperRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
    };
    
    const onMouseOver = (e) => {
      // Check if target or parent is an interactive element
      const interactiveEls = ['a', 'button', 'input', 'textarea', 'select'];
      const tag = e.target.tagName?.toLowerCase();
      
      if (
        interactiveEls.includes(tag) || 
        e.target.closest('a') || 
        e.target.closest('button') ||
        e.target.closest('.ghost-border') ||
        getComputedStyle(e.target).cursor === 'pointer'
      ) {
        setIsHovering(true);
      }
    };
    
    const onMouseOut = () => {
      setIsHovering(false);
    };

    const animateTrailer = () => {
      // Linear interpolation for smooth trailing
      const ease = 0.15;
      trailingMouse.current.x += (mouse.current.x - trailingMouse.current.x) * ease;
      trailingMouse.current.y += (mouse.current.y - trailingMouse.current.y) * ease;
      
      if (trailerWrapperRef.current) {
        trailerWrapperRef.current.style.transform = `translate3d(${trailingMouse.current.x}px, ${trailingMouse.current.y}px, 0)`;
      }
      
      requestRef.current = requestAnimationFrame(animateTrailer);
    };
    
    document.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseover', onMouseOver, { passive: true });
    document.addEventListener('mouseout', onMouseOut, { passive: true });
    
    requestRef.current = requestAnimationFrame(animateTrailer);
    
    return () => {
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseover', onMouseOver);
      document.removeEventListener('mouseout', onMouseOut);
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [isPointerFine, isVisible]);
  
  if (!isPointerFine) return null;
  
  return (
    <>
      <div 
        ref={trailerWrapperRef} 
        className={`${styles.wrapper} ${isVisible ? styles.visible : ''}`}
      >
        <div className={`${styles.trailer} ${isHovering ? styles.hoveringTrailer : ''}`} />
      </div>
      <div 
        ref={dotWrapperRef} 
        className={`${styles.wrapper} ${isVisible ? styles.visible : ''}`}
      >
        <div className={`${styles.dot} ${isHovering ? styles.hoveringDot : ''}`} />
      </div>
    </>
  );
}
