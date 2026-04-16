import React from 'react';
import styles from './LogicStream.module.css';

/**
 * LogicStream Component
 * A vertical list component for backend logs or project updates.
 * Features a 2px vertical track in surface-container-highest and "nodes" using tertiary color.
 */
export function LogicStream({ items }) {
  return (
    <div className={styles.streamContainer}>
      <div className={styles.track}></div>
      {items.map((item, index) => (
        <div key={index} className={styles.nodeWrapper}>
          <div className={`${styles.node} glow-tertiary`}></div>
          <div className={`${styles.content} ghost-border`}>
            <div className={`label-metadata ${styles.meta}`}>{item.timestamp || item.category}</div>
            <h4 className={styles.title}>{item.title}</h4>
            <p className="body-lg">{item.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
