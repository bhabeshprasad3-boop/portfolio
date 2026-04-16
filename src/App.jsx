import React from 'react';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Hero } from './sections/Hero';
import { Projects } from './sections/Projects';
import { Skills } from './sections/Skills';
import { About } from './sections/About';
import { Workflow } from './sections/Workflow';
import { Contact } from './sections/Contact';

function App() {
  return (
    <>
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <Skills />
        <About />
        <Workflow />
        <Contact />
      </main>
      
      <footer style={{ 
        padding: '2rem 0', 
        textAlign: 'center', 
        backgroundColor: 'var(--surface)',
        borderTop: '1px solid rgba(72, 72, 72, 0.2)',
        color: 'var(--on-surface-variant)',
        fontSize: '0.875rem'
      }}>
        <p>&copy; {new Date().getFullYear()} Backend Architect. All rights reserved.</p>
        <p style={{ marginTop: '0.5rem', opacity: 0.7 }}>Designed with highly available architectural depth.</p>
      </footer>
    </>
  );
}

export default App;
