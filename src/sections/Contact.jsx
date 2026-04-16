import React, { useState } from 'react';
import { Section } from '../components/Section';
import { Button } from '../components/Button';
import { Mail, Globe, MessageSquare, Terminal } from 'lucide-react';
import { FadeUp, StaggerContainer, StaggerItem } from '../components/Animated';
import styles from './Contact.module.css';

export function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Message sent by ${formData.name}`);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <Section id="contact" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.info}>
          <FadeUp>
            <h2 className="display-md">System Interface</h2>
            <p className="body-lg">
              Looking to architect a new solution or scale an existing platform? Initiate a handshake protocol.
            </p>
          </FadeUp>

          <StaggerContainer className={styles.socials} delayChildren={0.2}>
            <StaggerItem>
              <a href="#" className={`ghost-border ${styles.socialIcon}`} aria-label="Web">
                <Globe size={24} />
              </a>
            </StaggerItem>
            <StaggerItem>
              <a href="#" className={`ghost-border ${styles.socialIcon}`} aria-label="Social">
                <MessageSquare size={24} />
              </a>
            </StaggerItem>
            <StaggerItem>
              <a href="#" className={`ghost-border ${styles.socialIcon}`} aria-label="Email">
                <Mail size={24} />
              </a>
            </StaggerItem>
            <StaggerItem>
              <a href="#" className={`ghost-border ${styles.socialIcon}`} aria-label="System Status">
                <Terminal size={24} />
              </a>
            </StaggerItem>
          </StaggerContainer>
        </div>

        <FadeUp delay={0.3} className={styles.formWrapper}>
          <div className="glass-panel ghost-border" style={{ padding: '3rem', borderRadius: '1rem' }}>
            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.inputGroup}>
                <label htmlFor="name" className="label-metadata">Identifier (Name)</label>
                <input 
                  type="text" 
                  id="name"
                  required
                  className={styles.input}
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  placeholder="John Doe"
                />
              </div>

              <div className={styles.inputGroup}>
                <label htmlFor="email" className="label-metadata">Return Address (Email)</label>
                <input 
                  type="email" 
                  id="email"
                  required
                  className={styles.input}
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  placeholder="john@example.com"
                />
              </div>

              <div className={styles.inputGroup}>
                <label htmlFor="message" className="label-metadata">Payload (Message)</label>
                <textarea 
                  id="message"
                  required
                  rows="4"
                  className={styles.input}
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  placeholder="Describe the system requirements..."
                ></textarea>
              </div>

              <Button type="submit" variant="primary" style={{ width: '100%', marginTop: '1rem' }}>
                Transmit Payload
              </Button>
            </form>
          </div>
        </FadeUp>
      </div>
    </Section>
  );
}
