import React, { useEffect, useRef } from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import { initAnimations, cleanupAnimations } from './animations/gsapAnimations';
import './index.css';

function App() {
  const appRef = useRef(null);

  useEffect(() => {
    // Initialize animations
    initAnimations();

    // Custom cursor
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    const cursorDot = document.createElement('div');
    cursorDot.className = 'custom-cursor-dot';
    document.body.appendChild(cursor);
    document.body.appendChild(cursorDot);

    // Cleanup
    return () => {
      cleanupAnimations();
      if (cursor.parentNode) cursor.parentNode.removeChild(cursor);
      if (cursorDot.parentNode) cursorDot.parentNode.removeChild(cursorDot);
    };
  }, []);

  return (
    <div ref={appRef} className="App">
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Contact />
    </div>
  );
}

export default App;
