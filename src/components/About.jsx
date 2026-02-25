import React, { useEffect, useRef, useState } from 'react';
import { PERSONAL_INFO, EXPERIENCE, EDUCATION, SKILLS } from '../utils/constants';
import { aboutAnimations } from '../animations/gsapAnimations';
import { AboutScene, ThreeCanvas } from '../animations/threeScenes.jsx';
import { User, MapPin, Calendar, Award, Book, Briefcase, Code } from 'lucide-react';

const About = () => {
  const aboutRef = useRef(null);
  const [activeTab, setActiveTab] = useState('experience');

  useEffect(() => {
    // Remove opacity-0 from all animate-on-scroll elements after page load
    setTimeout(() => {
      const elements = aboutRef.current?.querySelectorAll('.animate-on-scroll');
      elements?.forEach((el) => {
        el.classList.remove('opacity-0');
        el.classList.add('animate-fadeInUp');
      });
    }, 100);
  }, []);

  useEffect(() => {
    // Handle tab changes - remove opacity from new timeline items
    setTimeout(() => {
      const timelineItems = aboutRef.current?.querySelectorAll('.timeline-item');
      timelineItems?.forEach((item, index) => {
        setTimeout(() => {
          item.classList.remove('opacity-0');
          item.classList.add('animate-fadeInUp');
        }, index * 100);
      });
    }, 50);
  }, [activeTab]);

  const TimelineItem = ({ item, index }) => (
    <div className="timeline-item relative flex items-center mb-8 opacity-0 animate-on-scroll" style={{ animationDelay: `${index * 0.1}s` }}>
      <div className="absolute left-0 w-4 h-4 rounded-full z-10" style={{ backgroundColor: 'var(--color-accent-fg)' }}></div>
      <div className="absolute left-2 w-0.5 h-full" style={{ background: 'linear-gradient(to bottom, var(--color-accent-fg), transparent)' }}></div>
      
      <div className="ml-8 card p-6 flex-1">
        <div className="flex items-center justify-between mb-2">
          <h4 className="text-xl font-semibold" style={{ color: 'var(--color-header-text)' }}>
            {item.title || item.degree}
          </h4>
          <span className="text-sm px-3 py-1 rounded-full" style={{ 
            backgroundColor: 'var(--color-accent-emphasis)',
            color: 'var(--color-accent-fg)'
          }}>
            {item.period}
          </span>
        </div>
        
        {item.company && (
          <p className="text-lg mb-2" style={{ color: 'var(--color-accent-fg)' }}>
            {item.company}
          </p>
        )}
        
        {item.institution && (
          <p className="text-lg mb-2" style={{ color: 'var(--color-accent-fg)' }}>
            {item.institution}
          </p>
        )}
        
        {item.location && (
          <p className="text-sm text-muted mb-3">
            📍 {item.location}
          </p>
        )}
        
        {item.field && (
          <p className="text-sm text-muted mb-3">
            📚 {item.field}
          </p>
        )}
        
        <p className="text-muted mb-4">
          {item.description}
        </p>
        
        {item.achievements && (
          <div className="space-y-2">
            {item.achievements.map((achievement, idx) => (
              <div key={idx} className="flex items-center gap-2 text-sm text-muted">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--color-success-fg)' }}></div>
                <span>{achievement}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  const SkillBadge = ({ skill, index }) => (
    <div
      key={skill.name}
      className="skill-badge floating-element glass px-4 py-2 rounded-full border border-gray-700 hover:border-neon-purple/50 transition-all duration-300 cursor-pointer"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <div className="flex items-center gap-2">
        <Code size={14} className="text-neon-purple" />
        <span className="text-white text-sm font-medium">{skill.name}</span>
        <span className="text-neon-cyan text-xs">{skill.level}%</span>
      </div>
    </div>
  );

  return (
    <section
      ref={aboutRef}
      id="about"
      className="section relative overflow-hidden space-background"
    >

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-poppins font-bold mb-4">
            <span className="bg-gradient-to-r from-neon-purple to-neon-blue bg-clip-text text-transparent">
              About Me
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Passionate Frontend Developer with expertise in building modern, responsive web applications
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Profile Card */}
          <div className="profile-card glass p-8 rounded-2xl border border-gray-700 hover:border-neon-purple/50 transition-all duration-300">
            <div className="flex flex-col items-center text-center">
              {/* Profile Image Placeholder */}
              <div className="w-32 h-32 rounded-full bg-gradient-to-br from-neon-purple to-neon-blue p-1 mb-6">
                <div className="w-full h-full rounded-full bg-dark-bg flex items-center justify-center">
                  <User size={48} className="text-neon-purple" />
                </div>
              </div>

              <h3 className="text-2xl font-poppins font-semibold text-white mb-2">
                {PERSONAL_INFO.name}
              </h3>
              <p className="text-neon-purple font-medium mb-4">{PERSONAL_INFO.role}</p>
              
              <div className="space-y-2 text-gray-400 mb-6">
                <div className="flex items-center justify-center gap-2">
                  <MapPin size={16} className="text-neon-blue" />
                  <span>{PERSONAL_INFO.location}</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <Calendar size={16} className="text-neon-cyan" />
                  <span>{PERSONAL_INFO.experience} experience</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <Award size={16} className="text-neon-pink" />
                  <span>Available for opportunities</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 justify-center">
                <span className="px-3 py-1 rounded-full bg-neon-purple/20 text-neon-purple text-xs border border-neon-purple/30">
                  React
                </span>
                <span className="px-3 py-1 rounded-full bg-neon-blue/20 text-neon-blue text-xs border border-neon-blue/30">
                  JavaScript
                </span>
                <span className="px-3 py-1 rounded-full bg-neon-cyan/20 text-neon-cyan text-xs border border-neon-cyan/30">
                  Tailwind CSS
                </span>
                <span className="px-3 py-1 rounded-full bg-neon-pink/20 text-neon-pink text-xs border border-neon-pink/30">
                  GSAP
                </span>
              </div>
            </div>
          </div>

          {/* Timeline Section */}
          <div>
            {/* Tab Navigation */}
            <div className="flex gap-4 mb-8">
              <button
                onClick={() => setActiveTab('experience')}
                className={`btn transition-all duration-200 ${
                  activeTab === 'experience'
                    ? 'btn-primary'
                    : ''
                }`}
              >
                <Briefcase size={16} className="mr-2" />
                Experience
              </button>
              <button
                onClick={() => setActiveTab('education')}
                className={`btn transition-all duration-200 ${
                  activeTab === 'education'
                    ? 'btn-primary'
                    : ''
                }`}
              >
                <Book size={16} className="mr-2" />
                Education
              </button>
            </div>

            {/* Timeline Content */}
            <div className="space-y-8">
              {activeTab === 'experience' && EXPERIENCE.map((item, index) => (
                <TimelineItem key={item.id} item={item} index={index} />
              ))}
              {activeTab === 'education' && EDUCATION.map((item, index) => (
                <TimelineItem key={item.id} item={item} index={index} />
              ))}
            </div>
          </div>
        </div>

        {/* Skills Section */}
        <div className="mt-16">
          <h3 className="text-2xl font-poppins font-semibold text-white mb-8 text-center">
            Technical Skills
          </h3>
          
          <div className="space-y-8">
            {/* Frontend Skills */}
            <div>
              <h4 className="text-lg font-medium text-neon-purple mb-4">Frontend</h4>
              <div className="flex flex-wrap gap-3">
                {SKILLS.frontend.map((skill, index) => (
                  <SkillBadge key={skill.name} skill={skill} index={index} />
                ))}
              </div>
            </div>

            {/* Tools */}
            <div>
              <h4 className="text-lg font-medium text-neon-blue mb-4">Tools</h4>
              <div className="flex flex-wrap gap-3">
                {SKILLS.tools.map((skill, index) => (
                  <SkillBadge key={skill.name} skill={skill} index={index + SKILLS.frontend.length} />
                ))}
              </div>
            </div>

            {/* Learning */}
            <div>
              <h4 className="text-lg font-medium text-neon-cyan mb-4">Currently Learning</h4>
              <div className="flex flex-wrap gap-3">
                {SKILLS.learning.map((skill, index) => (
                  <SkillBadge key={skill.name} skill={skill} index={index + SKILLS.frontend.length + SKILLS.tools.length} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
