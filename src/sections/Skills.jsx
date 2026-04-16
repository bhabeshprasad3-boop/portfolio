import React from 'react';
import { Section } from '../components/Section';
import { FadeUp, StaggerContainer, StaggerItem } from '../components/Animated';
import styles from './Skills.module.css';

const skillCategories = [
  {
    title: 'Languages',
    skills: ['Go', 'TypeScript', 'Python', 'Rust']
  },
  {
    title: 'Infrastructure',
    skills: ['Kubernetes', 'Docker', 'Terraform', 'AWS', 'GCP']
  },
  {
    title: 'Databases',
    skills: ['PostgreSQL', 'Redis', 'MongoDB', 'ElasticSearch']
  },
  {
    title: 'Architecture',
    skills: ['Microservices', 'Event Sourcing', 'gRPC', 'GraphQL', 'REST']
  }
];

export function Skills() {
  return (
    <Section id="skills" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.sidebar}>
          <FadeUp>
            <h2 className="display-md">Core Competencies</h2>
            <p className="body-lg">The tools and languages I use to build robust infrastructure.</p>
          </FadeUp>
        </div>
        
        <StaggerContainer className={styles.content}>
          {skillCategories.map((category, index) => (
            <StaggerItem key={index} className={styles.category}>
              <h3 className={`label-metadata ${styles.categoryTitle}`}>{category.title}</h3>
              <div className={styles.skillList}>
                {category.skills.map((skill, i) => (
                  <span key={i} className={`pill ${styles.skillPill}`}>{skill}</span>
                ))}
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </Section>
  );
}
