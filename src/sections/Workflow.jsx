import React from 'react';
import { Section } from '../components/Section';
import { LogicStream } from '../components/LogicStream';
import { FadeUp } from '../components/Animated';
import styles from './Workflow.module.css';

const workflowSteps = [
  {
    category: 'PHASE 1',
    title: 'Architecture & System Design',
    description: 'Before writing a single line of code, establishing the core data models, choosing the right persistence layers, and mapping out asynchronous task queues.'
  },
  {
    category: 'PHASE 2',
    title: 'API Development & Integration',
    description: 'Building idempotent, secure endpoints using REST or gRPC, backed by rigorous test-driven parameters and robust validation logic.'
  },
  {
    category: 'PHASE 3',
    title: 'Load Testing & Optimization',
    description: 'Simulating high-throughput traffic, analyzing bottlenecks in query execution, and setting up caching layers like Redis.'
  },
  {
    category: 'PHASE 4',
    title: 'Deployment & CI/CD pipeline',
    description: 'Containerizing services via Docker/Kubernetes and spinning up automated deployment stages through GitHub Actions.'
  }
];

export function Workflow() {
  return (
    <Section id="workflow" className={styles.section}>
      <FadeUp className={styles.header}>
        <h2 className="display-md">How I Build Systems</h2>
        <p className="body-lg">The lifecycle of engineering scalable applications.</p>
      </FadeUp>

      <div className={styles.container}>
        <LogicStream items={workflowSteps} />
      </div>
    </Section>
  );
}
