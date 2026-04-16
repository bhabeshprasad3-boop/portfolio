import React, { useState, useEffect } from 'react';
import { Section } from '../components/Section';
import { Button } from '../components/Button';
import { ArrowRight, Server, Database, Shield, Zap, Download, Lock as LockIcon } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FadeUp, StaggerContainer, StaggerItem } from '../components/Animated';
import styles from './Hero.module.css';

const ROLES = ["Backend Developer", "API Engineer", "Systems Architect", "Data Infrastructure"];

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [isFading, setIsFading] = useState(false);
  
  const { scrollY } = useScroll();
  // Parallax transforms based on scroll
  const blob1Y = useTransform(scrollY, [0, 1000], [0, 150]);
  const blob1Scale = useTransform(scrollY, [0, 1000], [1, 1.2]);
  
  const blob2Y = useTransform(scrollY, [0, 1000], [0, -100]);
  
  const gridOpacity = useTransform(scrollY, [0, 800], [1, 0.2]);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsFading(true);
      setTimeout(() => {
        setRoleIndex((prev) => (prev + 1) % ROLES.length);
        setIsFading(false);
      }, 500);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  return (
    <Section id="home" className={styles.heroSection} containerClass={styles.heroContainer}>
      {/* Background Ambient Elements with Parallax */}
      <motion.div className={styles.ambientGrid} style={{ opacity: gridOpacity }}></motion.div>
      <motion.div className={styles.ambientBlob1} style={{ y: blob1Y, scale: blob1Scale }}></motion.div>
      <motion.div className={styles.ambientBlob2} style={{ y: blob2Y }}></motion.div>

      <div className={styles.splitLayout}>
        {/* Content Column */}
        <div className={styles.contentColumn}>
          <FadeUp delay={0.1}>
            <div className="label-metadata">
              System Architecture & Engineering
            </div>
          </FadeUp>
          
          <FadeUp delay={0.2}>
            <h1 className="display-lg">
              Hi, I'm a <br />
              <span className={`${styles.roleText} ${isFading ? styles.fadeRole : ''}`}>
                {ROLES[roleIndex]}
              </span>
            </h1>
          </FadeUp>
          
          <FadeUp delay={0.3}>
            <p className={`body-lg ${styles.description}`}>
              I build scalable, secure, and highly available systems. Focused on clean architecture, efficient data flow, and robust API design that powers seamless digital experiences.
            </p>
          </FadeUp>
          
          <FadeUp delay={0.4}>
            <div className={styles.actions}>
              <Button 
                href="/resume.pdf" 
                download="resume.pdf" 
                target="_blank" 
                rel="noreferrer" 
                className={styles.primaryBtn}
                style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
              >
                Download Resume <Download size={18} />
              </Button>
              <Button href="#projects" variant="tertiary" className={styles.tertiaryBtn}>
                View Projects
              </Button>
            </div>
          </FadeUp>
        </div>

        {/* Visual Column */}
        <div className={styles.visualColumn}>
          {/* Glass Card */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className={`glass-panel ghost-border ${styles.glassCard}`}
          >
            <div className={styles.cardHeader}>
              <div className={styles.pulseDot}></div>
              <span className="label-metadata">System Status: Active</span>
            </div>
            <ul className={styles.cardList}>
              <li>
                <Zap size={18} className={styles.cardIcon} /> 
                <span>15M+ Daily Requests</span>
              </li>
              <li>
                <LockIcon size={18} className={styles.cardIcon} /> 
                <span>Zero-Trust Auth Built</span>
              </li>
              <li>
                <Server size={18} className={styles.cardIcon} /> 
                <span>Microservices Expert</span>
              </li>
            </ul>
          </motion.div>

          {/* Floating Badges */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
            className={`glass-panel ghost-border ${styles.floatingBadge} ${styles.badge1}`}
          >
            <Database size={20} className={styles.badgeIcon} /> MongoDB
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className={`glass-panel ghost-border ${styles.floatingBadge} ${styles.badge2}`}
          >
            <Shield size={20} className={styles.badgeIcon} /> JWT / OAuth
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.4, duration: 0.8 }}
            className={`glass-panel ghost-border ${styles.floatingBadge} ${styles.badge3}`}
          >
            <Server size={20} className={styles.badgeIcon} /> Node.js
          </motion.div>
        </div>
      </div>
    </Section>
  );
}
