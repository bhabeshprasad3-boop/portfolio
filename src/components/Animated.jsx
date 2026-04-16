import React from 'react';
import { motion } from 'framer-motion';

// Basic Fade & Slide Up Animation for individual elements
export function FadeUp({ children, className = '', delay = 0, yOffset = 30, duration = 0.6 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Container for staggering children (Cards, List items)
export function StaggerContainer({ children, className = '', delayChildren = 0.1, staggerChildren = 0.15 }) {
  const variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren,
        delayChildren,
      }
    }
  };

  return (
    <motion.div
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-10%" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// The item to be staggered within StaggerContainer
export function StaggerItem({ children, className = '', yOffset = 30 }) {
  const itemVariants = {
    hidden: { opacity: 0, y: yOffset },
    show: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } 
    }
  };

  return (
    <motion.div variants={itemVariants} className={className}>
      {children}
    </motion.div>
  );
}
