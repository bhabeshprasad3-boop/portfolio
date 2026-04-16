import React from 'react';
import { Section } from '../components/Section';
import { FadeUp } from '../components/Animated';
import styles from './About.module.css';

export function About() {
  return (
    <Section id="about" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.content}>
          <FadeUp>
            <h2 className="display-md">About the Architect</h2>
            <p className="body-lg">
              I am a Backend Engineer specializing in distributed systems and cloud infrastructure. 
              My approach is rooted in creating simple solutions to complex problems, ensuring high availability, and optimizing for both performance and developer experience.
            </p>
            <p className="body-lg">
              When I'm not architecting APIs or fine-tuning database indexes, I'm contributing to open-source tools and exploring the latest patterns in microservices orchestration.
            </p>
          </FadeUp>
          
          <FadeUp delay={0.2}>
            <div className={styles.statsRow}>
              <div className={styles.statBox}>
                <div className={styles.statValue}>8+</div>
                <div className="label-metadata">Years Exp</div>
              </div>
              <div className={styles.statBox}>
                <div className={styles.statValue}>15M</div>
                <div className="label-metadata">Req/Day Max</div>
              </div>
              <div className={styles.statBox}>
                <div className={styles.statValue}>99.9%</div>
                <div className="label-metadata">Uptime SLA</div>
              </div>
            </div>
          </FadeUp>
        </div>
        
        <div className={styles.visualColumn}>
          <FadeUp delay={0.4}>
            <div className={`${styles.imageWrapper} ghost-border`}>
              {/* Using a placeholder visual since we don't have an image, generating an architectural structural element */}
              <div className={styles.architecturalGrid}>
                {[...Array(9)].map((_, i) => (
                  <div key={i} className={styles.gridCell}></div>
                ))}
              </div>
            </div>
          </FadeUp>
        </div>
      </div>
    </Section>
  );
}
