import React from 'react';
import styles from './Button.module.css';

export function Button({ 
  children, 
  variant = 'primary', 
  onClick, 
  className = '', 
  href,
  ...props 
}) {
  const baseClass = `${styles.buttonBase} ${styles[variant]} ${className}`;
  
  if (href) {
    return (
      <a href={href} className={baseClass} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={baseClass} {...props}>
      {children}
    </button>
  );
}
