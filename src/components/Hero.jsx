import React, { useEffect, useRef, useState } from 'react';
import { PERSONAL_INFO, SOCIAL_LINKS } from '../utils/constants';
import { Github, Linkedin, Mail, Download, ArrowDown, ExternalLink } from 'lucide-react';
import { ThreeCanvas, SpaceScene } from '../animations/threeScenes.jsx';

const Hero = () => {
  const heroRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    
    // Remove opacity-0 from all animate-on-scroll elements after page load
    setTimeout(() => {
      const elements = heroRef.current?.querySelectorAll('.animate-on-scroll');
      elements?.forEach((el) => {
        el.classList.remove('opacity-0');
        el.classList.add('animate-fadeInUp');
      });
    }, 100);
    
    // Intersection Observer for animations
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove('opacity-0');
            entry.target.classList.add('animate-fadeInUp');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = heroRef.current?.querySelectorAll('.animate-on-scroll');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const scrollToNext = () => {
    const nextSection = document.querySelector('#about');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={heroRef}
      id="hero"
      className="section min-h-screen flex items-center justify-center relative overflow-hidden space-background"
    >

      <div className="container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Greeting */}
            <div className="animate-on-scroll opacity-0">
              <p className="text-lg font-medium text-muted mb-2">
                Hi there, I'm
              </p>
            </div>

            {/* Name */}
            <div className="animate-on-scroll opacity-0" style={{ animationDelay: '0.1s' }}>
              <h1 className="text-5xl lg:text-6xl font-bold mb-4" style={{ color: 'var(--color-header-text)' }}>
                {PERSONAL_INFO.name}
              </h1>
            </div>

            {/* Role */}
            <div className="animate-on-scroll opacity-0" style={{ animationDelay: '0.2s' }}>
              <h2 className="text-2xl lg:text-3xl font-semibold mb-4" style={{ color: 'var(--color-accent-fg)' }}>
                {PERSONAL_INFO.role}
              </h2>
            </div>

            {/* Description */}
            <div className="animate-on-scroll opacity-0" style={{ animationDelay: '0.3s' }}>
              <p className="text-lg text-muted mb-6 leading-relaxed">
                Passionate frontend developer with {PERSONAL_INFO.experience} of experience building 
                modern, responsive web applications. I specialize in React, JavaScript, and creating 
                exceptional user experiences.
              </p>
            </div>

            {/* Stats */}
            <div className="animate-on-scroll opacity-0" style={{ animationDelay: '0.4s' }}>
              <div className="flex flex-wrap gap-6 mb-8">
                <div>
                  <div className="text-2xl font-bold" style={{ color: 'var(--color-accent-fg)' }}>
                    13+
                  </div>
                  <div className="text-sm text-muted">Projects Completed</div>
                </div>
                <div>
                  <div className="text-2xl font-bold" style={{ color: 'var(--color-success-fg)' }}>
                    2.5+
                  </div>
                  <div className="text-sm text-muted">Years Experience</div>
                </div>
                <div>
                  <div className="text-2xl font-bold" style={{ color: 'var(--color-sponsors-fg)' }}>
                    15+
                  </div>
                  <div className="text-sm text-muted">Happy Clients</div>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="animate-on-scroll opacity-0 flex flex-col sm:flex-row gap-4" style={{ animationDelay: '0.5s' }}>
              <a
                href="#projects"
                className="btn btn-primary text-lg px-8 py-3"
              >
                View Projects
                <ExternalLink size={18} className="ml-2" />
              </a>
              <a
                href="#contact"
                className="btn text-lg px-8 py-3"
              >
                Get In Touch
              </a>
            </div>

            {/* Social Links */}
            <div className="animate-on-scroll opacity-0" style={{ animationDelay: '0.6s' }}>
              <div className="flex items-center gap-6">
                <span className="text-sm text-muted">Connect with me:</span>
                <div className="flex gap-4">
                  {SOCIAL_LINKS.slice(0, 3).map((link, index) => (
                    <a
                      key={link.name}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link hover-glow p-2 rounded-lg transition-all"
                      style={{ color: 'var(--color-fg-muted)' }}
                    >
                      <link.icon size={20} />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Content - Code Editor Style */}
          <div className="animate-on-scroll opacity-0" style={{ animationDelay: '0.3s' }}>
            <div className="card" style={{ background: 'var(--color-canvas-subtle)' }}>
              {/* Editor Header */}
              <div className="flex items-center justify-between mb-4 pb-4 border-b" style={{ borderColor: 'var(--color-border-default)' }}>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#ff5f56' }}></div>
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#ffbd2e' }}></div>
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#27c93f' }}></div>
                  <span className="ml-4 text-sm text-muted">about-me.js</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-muted">JavaScript</span>
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--color-success-fg)' }}></div>
                </div>
              </div>

              {/* Code Content */}
              <div className="space-y-4 font-mono text-sm">
                <div>
                  <span style={{ color: 'var(--color-accent-fg)' }}>const</span>
                  <span className="ml-2" style={{ color: 'var(--color-header-text)' }}>developer</span>
                  <span className="ml-2">=</span>
                  <span className="ml-2">{'{'}</span>
                </div>
                
                <div className="ml-6">
                  <span style={{ color: 'var(--color-accent-fg)' }}>name</span>
                  <span className="ml-2">:</span>
                  <span className="ml-2" style={{ color: 'var(--color-success-fg)' }}>'{PERSONAL_INFO.name}'</span>
                  <span>,</span>
                </div>
                
                <div className="ml-6">
                  <span style={{ color: 'var(--color-accent-fg)' }}>role</span>
                  <span className="ml-2">:</span>
                  <span className="ml-2" style={{ color: 'var(--color-success-fg)' }}>'{PERSONAL_INFO.role}'</span>
                  <span>,</span>
                </div>
                
                <div className="ml-6">
                  <span style={{ color: 'var(--color-accent-fg)' }}>experience</span>
                  <span className="ml-2">:</span>
                  <span className="ml-2" style={{ color: 'var(--color-attention-fg)' }}>{PERSONAL_INFO.experience}</span>
                  <span>,</span>
                </div>
                
                <div className="ml-6">
                  <span style={{ color: 'var(--color-accent-fg)' }}>location</span>
                  <span className="ml-2">:</span>
                  <span className="ml-2" style={{ color: 'var(--color-success-fg)' }}>'{PERSONAL_INFO.location}'</span>
                  <span>,</span>
                </div>
                
                <div className="ml-6">
                  <span style={{ color: 'var(--color-accent-fg)' }}>skills</span>
                  <span className="ml-2">:</span>
                  <span className="ml-2">[</span>
                </div>
                
                <div className="ml-12">
                  <span style={{ color: 'var(--color-success-fg)' }}>'React'</span>
                  <span>,</span>
                  <span className="ml-2" style={{ color: 'var(--color-success-fg)' }}>'JavaScript'</span>
                  <span>,</span>
                  <span className="ml-2" style={{ color: 'var(--color-success-fg)' }}>'CSS'</span>
                  <span>,</span>
                  <span className="ml-2" style={{ color: 'var(--color-success-fg)' }}>'HTML'</span>
                </div>
                
                <div className="ml-6">
                  <span>]</span>
                  <span>,</span>
                </div>
                
                <div className="ml-6">
                  <span style={{ color: 'var(--color-accent-fg)' }}>passionate</span>
                  <span className="ml-2">:</span>
                  <span className="ml-2" style={{ color: 'var(--color-done-fg)' }}>true</span>
                  <span>,</span>
                </div>
                
                <div className="ml-6">
                  <span style={{ color: 'var(--color-accent-fg)' }}>available</span>
                  <span className="ml-2">:</span>
                  <span className="ml-2" style={{ color: 'var(--color-done-fg)' }}>true</span>
                </div>
                
                <div>{'}'}</div>
                
                <div className="mt-4">
                  <span style={{ color: 'var(--color-accent-fg)' }}>if</span>
                  <span className="ml-2">(</span>
                  <span style={{ color: 'var(--color-header-text)' }}>developer</span>
                  <span>.</span>
                  <span style={{ color: 'var(--color-accent-fg)' }}>available</span>
                  <span>)</span>
                  <span className="ml-2">{'{'}</span>
                </div>
                
                <div className="ml-6">
                  <span style={{ color: 'var(--color-accent-fg)' }}>console</span>
                  <span>.</span>
                  <span style={{ color: 'var(--color-header-text)' }}>log</span>
                  <span>(</span>
                  <span style={{ color: 'var(--color-success-fg)' }}>'Open to opportunities!'</span>
                  <span>);</span>
                </div>
                
                <div>{'}'}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-center">
          <button
            onClick={scrollToNext}
            className="btn hover-glow mb-2"
          >
            <ArrowDown size={20} />
          </button>
          <p className="text-xs text-muted">Scroll to explore</p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
