import React from 'react';
import styles from './Section.module.css';

export function Section({ id, children, className = '', containerClass = '' }) {
  return (
    <section id={id} className={`${styles.section} ${className}`}>
      <div className={`${styles.container} ${containerClass}`}>
        {children}
      </div>
    </section>
  );
}
