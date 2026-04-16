import React from 'react';
import { Section } from '../components/Section';
import { Card, CardHeader, CardBody } from '../components/Card';
import { ExternalLink, Database, Lock as LockIcon, Server } from 'lucide-react';
import { FadeUp, StaggerContainer, StaggerItem } from '../components/Animated';
import styles from './Projects.module.css';

const projects = [
  {
    title: 'Distributed Order Service',
    description: 'Engineered a microservice to handle high-throughput order processing during peak traffic, resolving previous monolithic bottlenecks.',
    icon: <Database className={styles.icon} />,
    features: ['Idempotent API Design', 'Event-Driven Architecture'],
    link: '#'
  },
  {
    title: 'Secure Auth Gateway',
    description: 'Centralized authentication logic across multiple internal tools, implementing strict RBAC and token lifecycle management.',
    icon: <LockIcon className={styles.icon} />,
    features: ['Custom JWT Auth Flow', 'Redis-backed Rate Limiting'],
    link: '#'
  },
  {
    title: 'Real-Time Logging Pipeline',
    description: 'Built a high-availability logging aggregation service capturing millions of events per minute with minimal latency.',
    icon: <Server className={styles.icon} />,
    features: ['gRPC Streams', 'ElasticSearch Integration'],
    link: '#'
  }
];

export function Projects() {
  return (
    <Section id="projects" className={styles.section}>
      <FadeUp className={styles.header}>
        <h2 className="display-md">Selected Projects</h2>
        <p className="body-lg">Selected backend systems and API solutions.</p>
      </FadeUp>

      <StaggerContainer className={styles.grid}>
        {projects.map((project, index) => (
          <StaggerItem key={index}>
            <Card className={styles.cardWrapper}>
              <div className={styles.topRow}>
                {project.icon}
                <a href={project.link} className={styles.linkIcon} aria-label="View Project">
                  <ExternalLink size={20} />
                </a>
              </div>
              
              <CardHeader className={styles.cardHeader}>
                <h3>{project.title}</h3>
              </CardHeader>
              
              <CardBody>
                <p className={styles.description}>{project.description}</p>
                
                <div className={styles.features}>
                  {project.features.map((feature, i) => (
                    <span key={i} className="pill">{feature}</span>
                  ))}
                </div>
              </CardBody>
            </Card>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </Section>
  );
}
